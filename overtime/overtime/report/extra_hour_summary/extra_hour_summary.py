# Copyright (c) 2026, lakshmi and contributors
# For license information, please see license.txt

# import frappe


import calendar
from collections import defaultdict

import frappe
from frappe import _
from frappe.utils import cint, flt, get_last_day, getdate

# the same settings the claim form uses, so the report always follows the same rules
from overtime.overtime.doctype.extra_hour_claim.extra_hour_claim import (
    MIN_DAY_MINUTES,
    MINUTES_PER_COMP_OFF,
    NOT_RESERVING_STATES,
    OUTSTATION,
    outstation_minutes,
    outstation_ready,
)

ATTENDANCE_MINUTES = "custom__total_extra_working_minutes"
MONTHS = list(calendar.month_name)   # ['', 'January', ..., 'December']


def fmt(minutes):
    minutes = cint(round(minutes))
    return f"{minutes // 60}h {minutes % 60}m"


def hours(minutes):
    return flt(minutes / 60, 4)       # exact; the report screen shows it as "Xh Ym"


def get_columns():
    return [
        {"label": _("Employee"), "fieldname": "employee", "fieldtype": "Link",
         "options": "Employee", "width": 120},
        {"label": _("Employee Name"), "fieldname": "employee_name", "fieldtype": "Data", "width": 180},
        {"label": _("Department"), "fieldname": "department", "fieldtype": "Link",
         "options": "Department", "width": 180},
        {"label": _("Extra Hours"), "fieldname": "extra_hours", "fieldtype": "Float",
         "precision": 2, "width": 110},
        {"label": _("Applied Hours"), "fieldname": "applied_hours", "fieldtype": "Float",
         "precision": 2, "width": 110},
        {"label": _("Comp Offs Credited"), "fieldname": "credited", "fieldtype": "Int", "width": 130},
        {"label": _("Comp Offs Waiting Approval"), "fieldname": "waiting", "fieldtype": "Int", "width": 170},
        {"label": _("Hours Used for Comp Offs"), "fieldname": "used_hours", "fieldtype": "Float",
         "precision": 2, "width": 160},
        {"label": _("Balance Hours for Encashment"), "fieldname": "balance_hours", "fieldtype": "Float",
         "precision": 2, "width": 190},
    ]


def attendance_minutes(start, end):
    """Extra minutes per employee from attendance days with more than 1 hour."""
    rows = frappe.db.sql(
        f"""select employee, sum(cast(`{ATTENDANCE_MINUTES}` as signed)) as minutes
            from `tabAttendance`
            where docstatus = 1 and attendance_date between %s and %s
              and cast(`{ATTENDANCE_MINUTES}` as signed) > %s
            group by employee""",
        (start, end, MIN_DAY_MINUTES))
    return {r[0]: cint(r[1]) for r in rows}


def outstation_minutes_by_employee(start, end):
    """Extra minutes per employee from approved outstation duties with more than 1 hour."""
    if not outstation_ready():
        return {}
    o = OUTSTATION
    fields = ["name", o["employee"]] + \
        [o[k] for k in ("minutes", "hours", "from_time", "to_time", "status") if o[k]]
    filters = {o["date"]: ["between", [start, end]]}
    if o["status"]:
        approved = o["approved"]
        filters[o["status"]] = ["in", list(approved)] if isinstance(approved, (list, tuple)) else approved
        filters["docstatus"] = ["<", 2]
    else:
        filters["docstatus"] = 1

    out = defaultdict(int)
    for r in frappe.get_all(o["doctype"], filters=filters, fields=list(dict.fromkeys(fields))):
        minutes = outstation_minutes(r)
        if minutes > MIN_DAY_MINUTES:
            out[r.get(o["employee"])] += minutes
    return out


def claim_totals(month, year):
    """Applied hours and comp offs per employee from the month's claims."""
    free = tuple(NOT_RESERVING_STATES) + ("",)
    rows = frappe.db.sql(
        """select employee, docstatus, ifnull(workflow_state, '') as state,
                  total_minutes, comp_offs_to_allocate
           from `tabExtra hour Claim`
           where month = %s and year = %s and docstatus < 2""",
        (month, year), as_dict=True)

    out = defaultdict(lambda: {"applied": 0, "credited": 0.0, "waiting": 0.0})
    for r in rows:
        if r.docstatus == 1:
            key = "credited"                   # approved
        elif r.state not in free:
            key = "waiting"                    # applied, waiting for approval
        else:
            continue                           # draft or rejected: holds nothing
        t = out[r.employee]
        t["applied"] += cint(r.total_minutes)
        t[key] += flt(r.comp_offs_to_allocate)
    return out


def execute(filters=None):
    filters = frappe._dict(filters or {})
    month, year = filters.get("month"), cint(filters.get("year"))
    if month not in MONTHS[1:] or not year:
        frappe.throw(_("Please select a month and a year."))

    start = getdate(f"{year}-{MONTHS.index(month):02d}-01")
    end = get_last_day(start)

    extra = defaultdict(int)
    for emp, minutes in attendance_minutes(start, end).items():
        extra[emp] += minutes
    for emp, minutes in outstation_minutes_by_employee(start, end).items():
        extra[emp] += minutes
    claims = claim_totals(month, year)

    columns = get_columns()
    employees = set(extra) | set(claims)
    if not employees:
        return columns, []

    # only the employees the user is allowed to see, narrowed by the optional filters
    emp_filters = {"name": ["in", list(employees)]}
    if filters.get("employee"):
        emp_filters["name"] = ["in", [e for e in employees if e == filters.employee]]
    if filters.get("company"):
        emp_filters["company"] = filters.company
    if filters.get("department"):
        emp_filters["department"] = filters.department
    info = {e.name: e for e in frappe.get_list(
        "Employee", filters=emp_filters,
        fields=["name", "employee_name", "department"], limit_page_length=0)}

    data = []
    totals = defaultdict(float)
    for emp in sorted(info, key=lambda e: (info[e].employee_name or e).lower()):
        ex = extra.get(emp, 0)
        c = claims.get(emp, {"applied": 0, "credited": 0.0, "waiting": 0.0})
        used = (c["credited"] + c["waiting"]) * MINUTES_PER_COMP_OFF
        balance = max(0, ex - used)

        data.append({
            "employee": emp,
            "employee_name": info[emp].employee_name,
            "department": info[emp].department,
            "extra_hours": hours(ex),
            "applied_hours": hours(c["applied"]),
            "credited": cint(c["credited"]),
            "waiting": cint(c["waiting"]),
            "used_hours": hours(used),
            "balance_hours": hours(balance),
        })
        totals["extra"] += ex
        totals["applied"] += c["applied"]
        totals["credited"] += c["credited"]
        totals["waiting"] += c["waiting"]
        totals["balance"] += balance

    message = _("Balance for encashment = extra hours minus the hours used for comp offs "
                "(credited + waiting for approval, 8h each). Only days with more than 1 hour count.")
    summary = [
        {"value": fmt(totals["extra"]), "label": _("Total Extra Hours"),
         "datatype": "Data", "indicator": "blue"},
        {"value": fmt(totals["applied"]), "label": _("Applied Hours"),
         "datatype": "Data", "indicator": "orange"},
        {"value": cint(totals["credited"]), "label": _("Comp Offs Credited"),
         "datatype": "Int", "indicator": "green"},
        {"value": fmt(totals["balance"]), "label": _("Balance for Encashment"),
         "datatype": "Data", "indicator": "red"},
    ]
    return columns, data, message, None, summary