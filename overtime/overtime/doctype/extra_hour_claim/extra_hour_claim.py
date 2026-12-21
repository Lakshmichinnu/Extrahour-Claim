
# import calendar

# import frappe
# from frappe import _
# from frappe.model.document import Document
# from frappe.utils import (
#     add_months, cint, cstr, flt, get_first_day, get_last_day, getdate, now_datetime,
#     to_timedelta,
# )

# from hrms.hr.utils import (
#     create_additional_leave_ledger_entry,
#     get_holidays_for_employee,
#     get_leave_period,
# )

# # ---------------- settings you can change ----------------
# MIN_DAY_MINUTES = 60          # a day counts only if more than 1 hour
# MINUTES_PER_COMP_OFF = 480    # 8 hours = 1 comp off
# MAX_PER_MONTH = 2             # max comp offs credited per claim month
# LOOKBACK_MONTHS = 0           # 0 = only the selected month's days are listed
# # Leftover hours after a claim: 0 = valid only for more claims of the same claim month
# # (they are NOT carried to the next month), 1 = also next month, None = no expiry.
# CARRY_FORWARD_MONTHS = 0
# EXCLUDE_HOLIDAYS = False      # True = hide holiday dates from the list

# # a claim in one of these workflow states does NOT hold its days or comp offs
# NOT_RESERVING_STATES = ("Draft", "Rejected", "Cancelled")

# OUTSTATION = {
#     "doctype": "Extra Hour Outstation Duty",
#     "employee": "employee",
#     "date": "date",
#     "minutes": "extra_minutes",   # extra time outside office hours
#     "hours": None,
#     "from_time": "from_time",
#     "to_time": "to_time",
#     "reason": "purpose",
#     "status": "workflow_state",
#     "approved": "Approved",
# }
# # -----------------------------------------------------------

# MONTHS = list(calendar.month_name)   # ['', 'January', ..., 'December']


# def fmt_minutes(m):
#     m = cint(m)
#     return f"{m // 60}h {m % 60}m"


# def hhmm(m):
#     m = cint(m)
#     return f"{m // 60:02d}:{m % 60:02d}"


# def month_range(month, year):
#     start = getdate(f"{int(year)}-{MONTHS.index(month):02d}-01")
#     return start, get_last_day(start)


# def month_index(month, year):
#     return int(year) * 12 + MONTHS.index(month)


# def claim_window(month, year):
#     """Days of the claim month (and earlier months, if LOOKBACK_MONTHS > 0) are allowed."""
#     start, end = month_range(month, year)
#     return get_first_day(add_months(start, -LOOKBACK_MONTHS)), end


# def free_states():
#     return tuple(NOT_RESERVING_STATES) + ("",)


# def holding_filter(exclude=""):
#     """SQL condition (table alias p) for claims that hold hours, days and comp offs:
#     approved claims, and claims waiting for approval that were applied earlier than this one."""
#     my_creation = (frappe.db.get_value("Extra hour Claim", exclude, "creation")
#                    if exclude else None) or now_datetime()
#     cond = ("(p.docstatus = 1 or (p.docstatus = 0 "
#             "and ifnull(p.workflow_state, '') not in %s and p.creation < %s))")
#     return cond, (free_states(), my_creation)


# def get_opening_balance(employee, month, year, exclude=""):
#     """Leftover hours of an earlier claim that are still valid for this claim month.
#     With CARRY_FORWARD_MONTHS = 0 only claims of the same month count."""
#     cond, params = holding_filter(exclude)
#     rows = frappe.db.sql(
#         f"""select p.carry_forward_minutes, p.month, p.year from `tabExtra hour Claim` p
#             where p.employee = %s and p.name != %s and {cond}
#             order by p.creation desc""",
#         (employee, exclude or "") + params)

#     target = month_index(month, year)
#     for carry, last_month, last_year in rows:
#         gap = target - month_index(last_month, last_year)
#         if gap < 0:                                   # a claim of a later month
#             continue
#         if CARRY_FORWARD_MONTHS is not None and gap > CARRY_FORWARD_MONTHS:
#             continue                                  # leftover hours have expired
#         return cint(carry)
#     return 0


# def get_granted(employee, month, year, exclude=""):
#     # only Extra hour Claims are counted; holiday-working compensatory leave is not
#     cond, params = holding_filter(exclude)
#     return flt(frappe.db.sql(
#         f"""select coalesce(sum(p.comp_offs_to_allocate), 0) from `tabExtra hour Claim` p
#             where p.employee = %s and p.month = %s and p.year = %s and p.name != %s and {cond}""",
#         (employee, month, year, exclude or "") + params)[0][0])


# def get_reserved(exclude=""):
#     """Days already used by another claim.
#     Returns {("A", attendance name): claim, ("O", outstation duty name): claim}."""
#     cond, params = holding_filter(exclude)
#     rows = frappe.db.sql(
#         f"""select c.source, c.attendance, c.source_name, p.name
#             from `tabComp Off Claim Day` c
#             join `tabExtra hour Claim` p on p.name = c.parent
#             where c.`select` = 1 and p.name != %s and {cond}""",
#         (exclude or "",) + params)

#     reserved = {}
#     for source, attendance, source_name, claim in rows:
#         key = ("O", source_name) if source == "Out of Office" else ("A", attendance)
#         reserved[key] = claim
#     return reserved


# # ---------- Outstation Duty source ----------

# def outstation_ready():
#     return bool(OUTSTATION["doctype"]) and bool(frappe.db.exists("DocType", OUTSTATION["doctype"]))


# def outstation_minutes(row):
#     o = OUTSTATION
#     if o["minutes"]:
#         return cint(row.get(o["minutes"]))
#     if o["hours"]:
#         return int(round(flt(row.get(o["hours"])) * 60))
#     if o["from_time"] and o["to_time"] and row.get(o["from_time"]) and row.get(o["to_time"]):
#         diff = (to_timedelta(row.get(o["to_time"])) - to_timedelta(row.get(o["from_time"]))).total_seconds() / 60
#         if diff < 0:
#             diff += 1440
#         return int(diff)
#     return 0


# def get_outstation_entries(employee, start, end):
#     """Approved outstation duties for the employee between start and end."""
#     if not outstation_ready():
#         return []
#     o = OUTSTATION
#     fields = ["name", o["date"]] + [o[k] for k in ("minutes", "hours", "from_time", "to_time", "reason", "status") if o[k]]
#     filters = {o["employee"]: employee, o["date"]: ["between", [start, end]]}
#     if o["status"]:
#         approved = o["approved"]
#         filters[o["status"]] = ["in", list(approved)] if isinstance(approved, (list, tuple)) else approved
#         filters["docstatus"] = ["<", 2]
#     else:
#         filters["docstatus"] = 1
#     rows = frappe.get_all(o["doctype"], filters=filters,
#                           fields=list(dict.fromkeys(fields)), order_by=o["date"])
#     return [{
#         "name": r.name,
#         "date": r.get(o["date"]),
#         "minutes": outstation_minutes(r),
#         "reason": (r.get(o["reason"]) if o["reason"] else "") or "",
#     } for r in rows]


# # ---------- API used by the form ----------

# @frappe.whitelist()
# def get_claim_status(employee, month, year, exclude=""):
#     """Leftover hours (same month) and comp offs already earned, shown before any fetch."""
#     frappe.has_permission("Employee", "read", employee, throw=True)
#     return {
#         "opening_minutes": get_opening_balance(employee, month, year, exclude),
#         "already_granted": get_granted(employee, month, year, exclude),
#     }


# @frappe.whitelist()
# def get_eligible_overtime_days(employee, month, year, exclude=""):
#     frappe.has_permission("Employee", "read", employee, throw=True)
#     start, end = claim_window(month, year)
#     reserved = get_reserved(exclude)
#     rows = []

#     # 1. attendance days (check-in based)
#     attendance = frappe.get_all(
#         "Attendance",
#         filters={
#             "employee": employee,
#             "docstatus": 1,
#             "attendance_date": ["between", [start, end]],
#             "custom_comp_off_claim": ["is", "not set"],
#         },
#         fields=["name as attendance", "attendance_date as date",
#                 "custom__total_extra_working_minutes as counted_minutes",
#                 "custom__total_extra_working_hours as extra_hours"])
#     for a in attendance:
#         if ("A", a.attendance) in reserved:          # already in another claim
#             continue
#         minutes = cint(a.counted_minutes)            # may be stored as text
#         if minutes > MIN_DAY_MINUTES:
#             rows.append({"source": "Attendance", "source_name": "", "attendance": a.attendance,
#                          "date": a.date, "counted_minutes": minutes,
#                          "extra_hours": a.extra_hours, "reason": ""})

#     # 2. approved outstation duties (no check-ins needed)
#     for e in get_outstation_entries(employee, start, end):
#         if ("O", e["name"]) in reserved or e["minutes"] <= MIN_DAY_MINUTES:
#             continue
#         rows.append({"source": "Out of Office", "source_name": e["name"], "attendance": "",
#                      "date": e["date"], "counted_minutes": e["minutes"],
#                      "extra_hours": hhmm(e["minutes"]), "reason": e["reason"]})

#     if EXCLUDE_HOLIDAYS:
#         holidays = {cstr(h.holiday_date) for h in
#                     get_holidays_for_employee(employee, start, end, raise_exception=False)}
#         rows = [r for r in rows if cstr(getdate(r["date"])) not in holidays]

#     rows.sort(key=lambda r: getdate(r["date"]))
#     return {
#         "days": rows,
#         "opening_minutes": get_opening_balance(employee, month, year, exclude),
#         "already_granted": get_granted(employee, month, year, exclude),
#     }


# class ExtrahourClaim(Document):
#     def before_validate(self):
#         # claim_month looks like "December 2026"; split it into month and year
#         if self.claim_month:
#             month, year = self.claim_month.rsplit(" ", 1)
#             if month not in MONTHS[1:] or not year.isdigit():
#                 frappe.throw(_("Invalid Claim Month."))
#             self.month, self.year = month, int(year)

#     def validate(self):
#         # employee and claim month are fixed once the claim is applied
#         if not self.is_new():
#             before = self.get_doc_before_save()
#             if before and (before.employee != self.employee or before.claim_month != self.claim_month):
#                 frappe.throw(_("Employee and Claim Month cannot be changed once the claim is applied. "
#                                "Please cancel this claim and create a new one."))

#         start, end = claim_window(self.month, self.year)
#         selected = [d for d in self.days if d.select]
#         entries = {e["name"]: e for e in get_outstation_entries(self.employee, start, end)}
#         reserved = get_reserved(self.name)

#         seen = set()
#         for d in selected:
#             is_out = d.source == "Out of Office"
#             key = ("O", d.source_name) if is_out else ("A", d.attendance)
#             if key in seen:
#                 frappe.throw(_("Row {0}: duplicate entry.").format(d.idx))
#             seen.add(key)

#             if key in reserved:
#                 frappe.throw(_("Row {0}: this day is already included in claim {1}, which is approved "
#                                "or waiting for approval. Please untick it.")
#                              .format(d.idx, reserved[key]))

#             if not (d.reason or "").strip():
#                 frappe.throw(_("Row {0}: please give a reason for the extra time.").format(d.idx))

#             if is_out:
#                 e = entries.get(d.source_name)
#                 if not e:
#                     frappe.throw(_("Row {0}: outstation duty {1} is not approved, "
#                                    "not yours, or not in {2} {3}.")
#                                  .format(d.idx, d.source_name, self.month, self.year))
#                 minutes, work_date = e["minutes"], e["date"]
#             else:
#                 att = frappe.db.get_value(
#                     "Attendance", d.attendance,
#                     ["employee", "attendance_date", "docstatus",
#                      "custom__total_extra_working_minutes", "custom_comp_off_claim"],
#                     as_dict=True)
#                 if not att or att.employee != self.employee or att.docstatus != 1:
#                     frappe.throw(_("Row {0}: invalid attendance.").format(d.idx))
#                 if not (start <= getdate(att.attendance_date) <= end):
#                     frappe.throw(_("Row {0}: this day is not in {1} {2}. Only the days of the "
#                                    "selected month can be claimed.")
#                                  .format(d.idx, self.month, self.year))
#                 if att.custom_comp_off_claim and att.custom_comp_off_claim != self.name:
#                     frappe.throw(_("Row {0}: already claimed in {1}.")
#                                  .format(d.idx, att.custom_comp_off_claim))
#                 minutes, work_date = cint(att.custom__total_extra_working_minutes), att.attendance_date

#             if minutes <= MIN_DAY_MINUTES:
#                 frappe.throw(_("Row {0}: extra time must be more than 1 hour.").format(d.idx))

#             d.date = work_date                      # never trust client values
#             d.counted_minutes = minutes

#         self.total_minutes = sum(cint(d.counted_minutes) for d in selected)
#         self.total_hours = fmt_minutes(self.total_minutes)

#         # block days that are not needed to reach the monthly limit (16h, or 8h)
#         if self.docstatus == 0 and selected:
#             granted = get_granted(self.employee, self.month, self.year, self.name)
#             opening = get_opening_balance(self.employee, self.month, self.year, self.name)
#             cap = cint(max(0, MAX_PER_MONTH - granted) * MINUTES_PER_COMP_OFF)
#             smallest = min(selected, key=lambda d: d.counted_minutes)
#             if cap and opening + self.total_minutes - smallest.counted_minutes >= cap:
#                 frappe.throw(_("Row {0}: this day is not needed, the other days already reach {1}. "
#                                "Please untick it.").format(smallest.idx, fmt_minutes(cap)))

#         # total of everything fetched; it is kept as it was once the unticked rows are gone
#         if self.is_new() or any(not d.select for d in self.days):
#             self.eligible_hours = fmt_minutes(sum(cint(d.counted_minutes) for d in self.days))

#         # keep only the ticked days: an applied claim shows just what was claimed
#         self.set("days", [d for d in self.days if d.select])
#         for i, d in enumerate(self.days, 1):
#             d.idx = i

#         self.opening_minutes = get_opening_balance(self.employee, self.month, self.year, self.name)
#         self.available_minutes = self.opening_minutes + self.total_minutes
#         self.comp_offs_earned = self.available_minutes // MINUTES_PER_COMP_OFF
#         self.already_granted = get_granted(self.employee, self.month, self.year, self.name)
#         self.comp_offs_to_allocate = max(
#             0, min(self.comp_offs_earned, MAX_PER_MONTH - self.already_granted))

#         if self.comp_offs_to_allocate < 1:
#             if self.already_granted >= MAX_PER_MONTH:
#                 frappe.throw(_("The monthly limit of {0} comp offs for {1} {2} is already reached. "
#                                "Please choose another month.")
#                              .format(MAX_PER_MONTH, self.month, self.year))
#             frappe.throw(_("You have {0} available for {1} {2}, but 8h 0m is needed for a comp off. "
#                            "Remaining hours are not carried to the next month.")
#                          .format(fmt_minutes(self.available_minutes), self.month, self.year))

#         self.used_minutes = int(self.comp_offs_to_allocate * MINUTES_PER_COMP_OFF)
#         self.carry_forward_minutes = self.available_minutes - self.used_minutes

#     def before_submit(self):
#         # claims of the same month are approved in the order they were applied
#         earlier = frappe.db.sql_list(
#             """select name from `tabExtra hour Claim`
#                where employee = %s and month = %s and year = %s
#                  and docstatus = 0 and name != %s
#                  and ifnull(workflow_state, '') not in %s
#                  and creation < (select creation from `tabExtra hour Claim` where name = %s)""",
#             (self.employee, self.month, self.year, self.name, free_states(), self.name))
#         if earlier:
#             frappe.throw(_("Please approve or reject the earlier claim(s) for {0} {1} first: {2}")
#                          .format(self.month, self.year, ", ".join(earlier)))

#         for d in self.days:
#             if d.select and d.source != "Out of Office" and d.attendance \
#                     and frappe.db.get_value("Attendance", d.attendance, "custom_comp_off_claim"):
#                 frappe.throw(_("Row {0}: attendance was claimed elsewhere meanwhile.").format(d.idx))

#     def on_submit(self):
#         # the comp off is valid from the day the claim was created
#         valid_from = getdate(self.creation)
#         company = frappe.db.get_value("Employee", self.employee, "company")
#         leave_period = get_leave_period(valid_from, valid_from, company)
#         if not leave_period:
#             frappe.throw(_("No active Leave Period found for {0}. Create one first.").format(valid_from))

#         days = flt(self.comp_offs_to_allocate)
#         existing = frappe.db.get_all(
#             "Leave Allocation",
#             filters={"employee": self.employee, "leave_type": self.leave_type,
#                      "from_date": ["<=", valid_from], "to_date": [">=", valid_from], "docstatus": 1},
#             limit=1)
#         if existing:
#             alloc = frappe.get_doc("Leave Allocation", existing[0].name)
#             alloc.new_leaves_allocated += days
#             alloc.validate()
#             alloc.db_set("new_leaves_allocated", alloc.total_leaves_allocated)
#             alloc.db_set("total_leaves_allocated", alloc.total_leaves_allocated)
#             create_additional_leave_ledger_entry(alloc, days, valid_from)
#         else:
#             alloc = frappe.get_doc(dict(
#                 doctype="Leave Allocation", employee=self.employee,
#                 employee_name=self.employee_name, leave_type=self.leave_type,
#                 from_date=valid_from, to_date=leave_period[0].to_date,
#                 carry_forward=cint(frappe.db.get_value("Leave Type", self.leave_type, "is_carry_forward")),
#                 new_leaves_allocated=days, total_leaves_allocated=days,
#                 description=f"Extra hour Claim {self.name}"))
#             alloc.insert(ignore_permissions=True)
#             alloc.submit()

#         self.db_set("leave_allocation", alloc.name)
#         for d in self.days:
#             if d.select and d.source != "Out of Office" and d.attendance:
#                 frappe.db.set_value("Attendance", d.attendance, "custom_comp_off_claim",
#                                     self.name, update_modified=False)

#     def before_cancel(self):
#         # a later claim of the same month may include this claim's leftover hours
#         later = frappe.db.sql_list(
#             """select name from `tabExtra hour Claim`
#                where employee = %s and month = %s and year = %s
#                  and docstatus = 1 and name != %s
#                  and creation > (select creation from `tabExtra hour Claim` where name = %s)""",
#             (self.employee, self.month, self.year, self.name, self.name))
#         if later:
#             frappe.throw(_("Please cancel the later claim(s) of {0} {1} first: {2}")
#                          .format(self.month, self.year, ", ".join(later)))

#         self.ignore_linked_doctypes = ("Attendance",)
#         self.free_attendance()

#     def on_cancel(self):
#         # take the comp offs back out of the leave balance
#         if self.leave_allocation:
#             days = flt(self.comp_offs_to_allocate)
#             valid_from = getdate(self.creation)
#             alloc = frappe.get_doc("Leave Allocation", self.leave_allocation)
#             alloc.new_leaves_allocated = max(0, alloc.new_leaves_allocated - days)
#             alloc.validate()
#             alloc.db_set("new_leaves_allocated", alloc.total_leaves_allocated)
#             alloc.db_set("total_leaves_allocated", alloc.total_leaves_allocated)
#             create_additional_leave_ledger_entry(alloc, days * -1, valid_from)

#     def on_trash(self):
#         # lets a draft or cancelled claim be deleted
#         self.free_attendance()

#     def free_attendance(self):
#         # clears every attendance day pointing at this claim, whatever the table rows say
#         frappe.db.sql("update `tabAttendance` set custom_comp_off_claim = NULL "
#                       "where custom_comp_off_claim = %s", self.name)







import calendar

import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import (
    add_months, cint, cstr, flt, get_first_day, get_last_day, getdate, now_datetime,
    to_timedelta,
)

from hrms.hr.utils import (
    create_additional_leave_ledger_entry,
    get_holidays_for_employee,
    get_leave_period,
)

# ---------------- settings you can change ----------------
MIN_DAY_MINUTES = 60          # a day counts only if more than 1 hour
MINUTES_PER_COMP_OFF = 480    # 8 hours = 1 comp off
MAX_PER_MONTH = 2             # max comp offs credited per claim month
LOOKBACK_MONTHS = 0           # 0 = only the selected month's days are listed
# Leftover hours after a claim: 0 = valid only for more claims of the same claim month
# (they are NOT carried to the next month), 1 = also next month, None = no expiry.
CARRY_FORWARD_MONTHS = 0
EXCLUDE_HOLIDAYS = False      # True = hide holiday dates from the list

# a claim in one of these workflow states does NOT hold its days or comp offs
NOT_RESERVING_STATES = ("Draft", "Rejected", "Cancelled")

OUTSTATION = {
    "doctype": "Extra Hour Outstation Duty",
    "employee": "employee",
    "date": "date",
    "minutes": "extra_minutes",   # extra time outside office hours
    "hours": None,
    "from_time": "from_time",
    "to_time": "to_time",
    "reason": "purpose",
    "status": "workflow_state",
    "approved": "Approved",
}
# -----------------------------------------------------------

MONTHS = list(calendar.month_name)   # ['', 'January', ..., 'December']


def fmt_minutes(m):
    m = cint(m)
    return f"{m // 60}h {m % 60}m"


def hhmm(m):
    m = cint(m)
    return f"{m // 60:02d}:{m % 60:02d}"


def month_range(month, year):
    start = getdate(f"{int(year)}-{MONTHS.index(month):02d}-01")
    return start, get_last_day(start)


def month_index(month, year):
    return int(year) * 12 + MONTHS.index(month)


def claim_window(month, year):
    """Days of the claim month (and earlier months, if LOOKBACK_MONTHS > 0) are allowed."""
    start, end = month_range(month, year)
    return get_first_day(add_months(start, -LOOKBACK_MONTHS)), end


def free_states():
    return tuple(NOT_RESERVING_STATES) + ("",)


def holding_filter(exclude=""):
    """SQL condition (table alias p) for claims that hold hours, days and comp offs:
    approved claims, and claims waiting for approval that were applied earlier than this one."""
    my_creation = (frappe.db.get_value("Extra hour Claim", exclude, "creation")
                   if exclude else None) or now_datetime()
    cond = ("(p.docstatus = 1 or (p.docstatus = 0 "
            "and ifnull(p.workflow_state, '') not in %s and p.creation < %s))")
    return cond, (free_states(), my_creation)


def get_opening_balance(employee, month, year, exclude=""):
    """Leftover hours of an earlier claim that are still valid for this claim month.
    With CARRY_FORWARD_MONTHS = 0 only claims of the same month count."""
    cond, params = holding_filter(exclude)
    rows = frappe.db.sql(
        f"""select p.carry_forward_minutes, p.month, p.year from `tabExtra hour Claim` p
            where p.employee = %s and p.name != %s and {cond}
            order by p.creation desc""",
        (employee, exclude or "") + params)

    target = month_index(month, year)
    for carry, last_month, last_year in rows:
        gap = target - month_index(last_month, last_year)
        if gap < 0:                                   # a claim of a later month
            continue
        if CARRY_FORWARD_MONTHS is not None and gap > CARRY_FORWARD_MONTHS:
            continue                                  # leftover hours have expired
        return cint(carry)
    return 0


def get_granted(employee, month, year, exclude=""):
    # only Extra hour Claims are counted; holiday-working compensatory leave is not
    cond, params = holding_filter(exclude)
    return flt(frappe.db.sql(
        f"""select coalesce(sum(p.comp_offs_to_allocate), 0) from `tabExtra hour Claim` p
            where p.employee = %s and p.month = %s and p.year = %s and p.name != %s and {cond}""",
        (employee, month, year, exclude or "") + params)[0][0])


def get_reserved(exclude=""):
    """Days already used by another claim.
    Returns {("A", attendance name): claim, ("O", outstation duty name): claim}."""
    cond, params = holding_filter(exclude)
    rows = frappe.db.sql(
        f"""select c.source, c.attendance, c.source_name, p.name
            from `tabComp Off Claim Day` c
            join `tabExtra hour Claim` p on p.name = c.parent
            where c.`select` = 1 and p.name != %s and {cond}""",
        (exclude or "",) + params)

    reserved = {}
    for source, attendance, source_name, claim in rows:
        key = ("O", source_name) if source == "Out of Office" else ("A", attendance)
        reserved[key] = claim
    return reserved


# ---------- Outstation Duty source ----------

def outstation_ready():
    return bool(OUTSTATION["doctype"]) and bool(frappe.db.exists("DocType", OUTSTATION["doctype"]))


def outstation_minutes(row):
    o = OUTSTATION
    if o["minutes"]:
        return cint(row.get(o["minutes"]))
    if o["hours"]:
        return int(round(flt(row.get(o["hours"])) * 60))
    if o["from_time"] and o["to_time"] and row.get(o["from_time"]) and row.get(o["to_time"]):
        diff = (to_timedelta(row.get(o["to_time"])) - to_timedelta(row.get(o["from_time"]))).total_seconds() / 60
        if diff < 0:
            diff += 1440
        return int(diff)
    return 0


def get_outstation_entries(employee, start, end):
    """Approved outstation duties for the employee between start and end."""
    if not outstation_ready():
        return []
    o = OUTSTATION
    fields = ["name", o["date"]] + [o[k] for k in ("minutes", "hours", "from_time", "to_time", "reason", "status") if o[k]]
    filters = {o["employee"]: employee, o["date"]: ["between", [start, end]]}
    if o["status"]:
        approved = o["approved"]
        filters[o["status"]] = ["in", list(approved)] if isinstance(approved, (list, tuple)) else approved
        filters["docstatus"] = ["<", 2]
    else:
        filters["docstatus"] = 1
    rows = frappe.get_all(o["doctype"], filters=filters,
                          fields=list(dict.fromkeys(fields)), order_by=o["date"])
    return [{
        "name": r.name,
        "date": r.get(o["date"]),
        "minutes": outstation_minutes(r),
        "reason": (r.get(o["reason"]) if o["reason"] else "") or "",
    } for r in rows]


# ---------- API used by the form ----------

@frappe.whitelist()
def get_claim_status(employee, month, year, exclude=""):
    """Leftover hours (same month) and comp offs already earned, shown before any fetch."""
    frappe.has_permission("Employee", "read", employee, throw=True)
    return {
        "opening_minutes": get_opening_balance(employee, month, year, exclude),
        "already_granted": get_granted(employee, month, year, exclude),
    }


@frappe.whitelist()
def get_eligible_overtime_days(employee, month, year, exclude=""):
    frappe.has_permission("Employee", "read", employee, throw=True)
    start, end = claim_window(month, year)
    reserved = get_reserved(exclude)
    rows = []

    # 1. attendance days (check-in based)
    attendance = frappe.get_all(
        "Attendance",
        filters={
            "employee": employee,
            "docstatus": 1,
            "attendance_date": ["between", [start, end]],
            "custom_comp_off_claim": ["is", "not set"],
        },
        fields=["name as attendance", "attendance_date as date",
                "custom__total_extra_working_minutes as counted_minutes",
                "custom__total_extra_working_hours as extra_hours"])
    for a in attendance:
        if ("A", a.attendance) in reserved:          # already in another claim
            continue
        minutes = cint(a.counted_minutes)            # may be stored as text
        if minutes > MIN_DAY_MINUTES:
            rows.append({"source": "Attendance", "source_name": "", "attendance": a.attendance,
                         "date": a.date, "counted_minutes": minutes,
                         "extra_hours": a.extra_hours, "reason": ""})

    # 2. approved outstation duties (no check-ins needed)
    for e in get_outstation_entries(employee, start, end):
        if ("O", e["name"]) in reserved or e["minutes"] <= MIN_DAY_MINUTES:
            continue
        rows.append({"source": "Out of Office", "source_name": e["name"], "attendance": "",
                     "date": e["date"], "counted_minutes": e["minutes"],
                     "extra_hours": hhmm(e["minutes"]), "reason": e["reason"]})

    if EXCLUDE_HOLIDAYS:
        holidays = {cstr(h.holiday_date) for h in
                    get_holidays_for_employee(employee, start, end, raise_exception=False)}
        rows = [r for r in rows if cstr(getdate(r["date"])) not in holidays]

    rows.sort(key=lambda r: getdate(r["date"]))
    return {
        "days": rows,
        "opening_minutes": get_opening_balance(employee, month, year, exclude),
        "already_granted": get_granted(employee, month, year, exclude),
    }


class ExtrahourClaim(Document):
    def before_validate(self):
        # claim_month looks like "December 2026"; split it into month and year
        if self.claim_month:
            month, year = self.claim_month.rsplit(" ", 1)
            if month not in MONTHS[1:] or not year.isdigit():
                frappe.throw(_("Invalid Claim Month."))
            self.month, self.year = month, int(year)

    def validate(self):
        # employee and claim month are fixed once the claim is applied
        if not self.is_new():
            before = self.get_doc_before_save()
            if before and (before.employee != self.employee or before.claim_month != self.claim_month):
                frappe.throw(_("Employee and Claim Month cannot be changed once the claim is applied. "
                               "Please cancel this claim and create a new one."))

        start, end = claim_window(self.month, self.year)
        selected = [d for d in self.days if d.select]
        entries = {e["name"]: e for e in get_outstation_entries(self.employee, start, end)}
        reserved = get_reserved(self.name)

        seen = set()
        for d in selected:
            is_out = d.source == "Out of Office"
            key = ("O", d.source_name) if is_out else ("A", d.attendance)
            if key in seen:
                frappe.throw(_("Row {0}: duplicate entry.").format(d.idx))
            seen.add(key)

            if key in reserved:
                frappe.throw(_("Row {0}: this day is already included in claim {1}, which is approved "
                               "or waiting for approval. Please untick it.")
                             .format(d.idx, reserved[key]))

            if not (d.reason or "").strip():
                frappe.throw(_("Row {0}: please give a reason for the extra time.").format(d.idx))

            if is_out:
                e = entries.get(d.source_name)
                if not e:
                    frappe.throw(_("Row {0}: outstation duty {1} is not approved, "
                                   "not yours, or not in {2} {3}.")
                                 .format(d.idx, d.source_name, self.month, self.year))
                minutes, work_date = e["minutes"], e["date"]
            else:
                att = frappe.db.get_value(
                    "Attendance", d.attendance,
                    ["employee", "attendance_date", "docstatus",
                     "custom__total_extra_working_minutes", "custom_comp_off_claim"],
                    as_dict=True)
                if not att or att.employee != self.employee or att.docstatus != 1:
                    frappe.throw(_("Row {0}: invalid attendance.").format(d.idx))
                if not (start <= getdate(att.attendance_date) <= end):
                    frappe.throw(_("Row {0}: this day is not in {1} {2}. Only the days of the "
                                   "selected month can be claimed.")
                                 .format(d.idx, self.month, self.year))
                if att.custom_comp_off_claim and att.custom_comp_off_claim != self.name:
                    frappe.throw(_("Row {0}: already claimed in {1}.")
                                 .format(d.idx, att.custom_comp_off_claim))
                minutes, work_date = cint(att.custom__total_extra_working_minutes), att.attendance_date

            if minutes <= MIN_DAY_MINUTES:
                frappe.throw(_("Row {0}: extra time must be more than 1 hour.").format(d.idx))

            d.date = work_date                      # never trust client values
            d.counted_minutes = minutes

        self.total_minutes = sum(cint(d.counted_minutes) for d in selected)
        self.total_hours = fmt_minutes(self.total_minutes)

        # block days that are not needed: this claim can give only as many comp offs as the
        # eligible hours allow (8h = 1, 16h = 2), within the monthly limit
        if self.docstatus == 0 and selected:
            granted = get_granted(self.employee, self.month, self.year, self.name)
            opening = get_opening_balance(self.employee, self.month, self.year, self.name)
            eligible = opening + sum(cint(d.counted_minutes) for d in self.days)
            credits = min(max(0, MAX_PER_MONTH - granted), eligible // MINUTES_PER_COMP_OFF)
            cap = cint(credits * MINUTES_PER_COMP_OFF)
            smallest = min(selected, key=lambda d: d.counted_minutes)
            if cap and opening + self.total_minutes - smallest.counted_minutes >= cap:
                frappe.throw(_("Row {0}: this day is not needed, the other days already cover {1}. "
                               "Please untick it.").format(smallest.idx, fmt_minutes(cap)))

        # total of everything fetched; it is kept as it was once the unticked rows are gone
        if self.is_new() or any(not d.select for d in self.days):
            self.eligible_hours = fmt_minutes(sum(cint(d.counted_minutes) for d in self.days))

        # keep only the ticked days: an applied claim shows just what was claimed
        self.set("days", [d for d in self.days if d.select])
        for i, d in enumerate(self.days, 1):
            d.idx = i

        self.opening_minutes = get_opening_balance(self.employee, self.month, self.year, self.name)
        self.available_minutes = self.opening_minutes + self.total_minutes
        self.comp_offs_earned = self.available_minutes // MINUTES_PER_COMP_OFF
        self.already_granted = get_granted(self.employee, self.month, self.year, self.name)
        self.comp_offs_to_allocate = max(
            0, min(self.comp_offs_earned, MAX_PER_MONTH - self.already_granted))

        if self.comp_offs_to_allocate < 1:
            if self.already_granted >= MAX_PER_MONTH:
                frappe.throw(_("The monthly limit of {0} comp offs for {1} {2} is already reached. "
                               "Please choose another month.")
                             .format(MAX_PER_MONTH, self.month, self.year))
            frappe.throw(_("You have {0} available for {1} {2}, but 8h 0m is needed for a comp off. "
                           "Remaining hours are not carried to the next month.")
                         .format(fmt_minutes(self.available_minutes), self.month, self.year))

        self.used_minutes = int(self.comp_offs_to_allocate * MINUTES_PER_COMP_OFF)
        self.carry_forward_minutes = self.available_minutes - self.used_minutes

    def before_submit(self):
        # claims of the same month are approved in the order they were applied
        earlier = frappe.db.sql_list(
            """select name from `tabExtra hour Claim`
               where employee = %s and month = %s and year = %s
                 and docstatus = 0 and name != %s
                 and ifnull(workflow_state, '') not in %s
                 and creation < (select creation from `tabExtra hour Claim` where name = %s)""",
            (self.employee, self.month, self.year, self.name, free_states(), self.name))
        if earlier:
            frappe.throw(_("Please approve or reject the earlier claim(s) for {0} {1} first: {2}")
                         .format(self.month, self.year, ", ".join(earlier)))

        for d in self.days:
            if d.select and d.source != "Out of Office" and d.attendance \
                    and frappe.db.get_value("Attendance", d.attendance, "custom_comp_off_claim"):
                frappe.throw(_("Row {0}: attendance was claimed elsewhere meanwhile.").format(d.idx))

    def on_submit(self):
        # the comp off is valid from the day the claim was created
        valid_from = getdate(self.creation)
        company = frappe.db.get_value("Employee", self.employee, "company")
        leave_period = get_leave_period(valid_from, valid_from, company)
        if not leave_period:
            frappe.throw(_("No active Leave Period found for {0}. Create one first.").format(valid_from))

        days = flt(self.comp_offs_to_allocate)
        existing = frappe.db.get_all(
            "Leave Allocation",
            filters={"employee": self.employee, "leave_type": self.leave_type,
                     "from_date": ["<=", valid_from], "to_date": [">=", valid_from], "docstatus": 1},
            limit=1)
        if existing:
            alloc = frappe.get_doc("Leave Allocation", existing[0].name)
            alloc.new_leaves_allocated += days
            alloc.validate()
            alloc.db_set("new_leaves_allocated", alloc.total_leaves_allocated)
            alloc.db_set("total_leaves_allocated", alloc.total_leaves_allocated)
            create_additional_leave_ledger_entry(alloc, days, valid_from)
        else:
            alloc = frappe.get_doc(dict(
                doctype="Leave Allocation", employee=self.employee,
                employee_name=self.employee_name, leave_type=self.leave_type,
                from_date=valid_from, to_date=leave_period[0].to_date,
                carry_forward=cint(frappe.db.get_value("Leave Type", self.leave_type, "is_carry_forward")),
                new_leaves_allocated=days, total_leaves_allocated=days,
                description=f"Extra hour Claim {self.name}"))
            alloc.insert(ignore_permissions=True)
            alloc.submit()

        self.db_set("leave_allocation", alloc.name)
        for d in self.days:
            if d.select and d.source != "Out of Office" and d.attendance:
                frappe.db.set_value("Attendance", d.attendance, "custom_comp_off_claim",
                                    self.name, update_modified=False)

    def before_cancel(self):
        # a later claim of the same month may include this claim's leftover hours
        later = frappe.db.sql_list(
            """select name from `tabExtra hour Claim`
               where employee = %s and month = %s and year = %s
                 and docstatus = 1 and name != %s
                 and creation > (select creation from `tabExtra hour Claim` where name = %s)""",
            (self.employee, self.month, self.year, self.name, self.name))
        if later:
            frappe.throw(_("Please cancel the later claim(s) of {0} {1} first: {2}")
                         .format(self.month, self.year, ", ".join(later)))

        self.ignore_linked_doctypes = ("Attendance",)
        self.free_attendance()

    def on_cancel(self):
        # take the comp offs back out of the leave balance
        if self.leave_allocation:
            days = flt(self.comp_offs_to_allocate)
            valid_from = getdate(self.creation)
            alloc = frappe.get_doc("Leave Allocation", self.leave_allocation)
            alloc.new_leaves_allocated = max(0, alloc.new_leaves_allocated - days)
            alloc.validate()
            alloc.db_set("new_leaves_allocated", alloc.total_leaves_allocated)
            alloc.db_set("total_leaves_allocated", alloc.total_leaves_allocated)
            create_additional_leave_ledger_entry(alloc, days * -1, valid_from)

    def on_trash(self):
        # lets a draft or cancelled claim be deleted
        self.free_attendance()

    def free_attendance(self):
        # clears every attendance day pointing at this claim, whatever the table rows say
        frappe.db.sql("update `tabAttendance` set custom_comp_off_claim = NULL "
                      "where custom_comp_off_claim = %s", self.name)