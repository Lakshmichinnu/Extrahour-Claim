import frappe
from frappe.utils import getdate, get_first_day, get_last_day, cint

MAX_PER_MONTH = 2
MIN_MINUTES = 60            # a day counts only if MORE than this
MINUTES_PER_COMPOFF = 480   # 8 hours


def get_used_attendance(employee, current=None):
    """Attendance days already used in another active request."""
    return frappe.db.sql(
        """select d.attendance
           from `tabOvertime Day` d
           join `tabOvertime Compensatory Request` p on p.name = d.parent
           where p.employee = %s and p.status != 'Rejected' and p.name != %s""",
        (employee, current or ""),
        pluck="attendance",
    )


def get_used_quota(employee, from_date, current=None):
    d = getdate(from_date)
    res = frappe.db.sql(
        """select coalesce(sum(compoff_days), 0)
           from `tabOvertime Compensatory Request`
           where employee = %s and from_date between %s and %s
             and status in ('Applied', 'Approved') and name != %s""",
        (employee, get_first_day(d), get_last_day(d), current or ""),
    )
    return cint(res[0][0])


def get_balance_minutes(employee, current=None):
    """Minutes carried forward from all earlier active requests."""
    res = frappe.db.sql(
        """select coalesce(sum(total_minutes), 0), coalesce(sum(compoff_days), 0)
           from `tabOvertime Compensatory Request`
           where employee = %s and status in ('Applied', 'Approved') and name != %s""",
        (employee, current or ""),
    )
    selected, earned = res[0]
    return max(cint(selected) - cint(earned) * MINUTES_PER_COMPOFF, 0)


@frappe.whitelist()
def get_quota(employee, from_date, current=None):
    return {
        "used": get_used_quota(employee, from_date, current),
        "max": MAX_PER_MONTH,
        "balance": get_balance_minutes(employee, current),
    }

@frappe.whitelist()
def get_overtime_days(employee, from_date, to_date, current=None):
    rows = frappe.get_all(
        "Attendance",
        filters={
            "employee": employee,
            "attendance_date": ["between", [from_date, to_date]],
            "docstatus": 1,
        },
        fields=[
            "name as attendance",
            "attendance_date",
            "custom__total_extra_working_minutes as extra_minutes",
        ],
        order_by="attendance_date",
    )

    used = set(get_used_attendance(employee, current))
    result = []
    for r in rows:
        mins = cint(r.extra_minutes)       # text '146' becomes 146
        if mins > MIN_MINUTES and r.attendance not in used:
            r.extra_minutes = mins
            result.append(r)
    return result