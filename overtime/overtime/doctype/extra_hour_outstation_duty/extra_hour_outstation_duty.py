# Copyright (c) 2026, lakshmi and contributors
# For license information, please see license.txt

# import frappe
# from frappe.model.document import Document


# class ExtraHourOutstationDuty(Document):
# 	pass

# import datetime

# import frappe
# from frappe import _
# from frappe.model.document import Document
# from frappe.utils import to_timedelta

# # normal office hours: time outside this window counts as extra
# OFFICE_START = datetime.timedelta(hours=9, minutes=30)
# OFFICE_END = datetime.timedelta(hours=17, minutes=30)
# MIN_EXTRA_MINUTES = 60


# def minutes_outside_office(start, end):
#     """Minutes between start and end that fall before office start or after office end."""
#     zero = datetime.timedelta(0)
#     before = max(zero, min(end, OFFICE_START) - start)
#     after = max(zero, end - max(start, OFFICE_END))
#     return int((before + after).total_seconds() // 60)


# class ExtraHourOutstationDuty(Document):
#     def validate(self):
#         start, end = to_timedelta(self.from_time), to_timedelta(self.to_time)
#         total = int((end - start).total_seconds() // 60)
#         if total <= 0:
#             frappe.throw(_("End Time must be after Start Time. For duty that crosses midnight, "
#                            "make one request for each day."))

#         extra = minutes_outside_office(start, end)
#         self.total_minutes = total
#         self.total_hours = f"{total // 60}h {total % 60}m"
#         self.extra_minutes = extra
#         self.extra_hours = f"{extra // 60}h {extra % 60}m"

#         if extra <= MIN_EXTRA_MINUTES:
#             frappe.msgprint(
#                 _("Extra time outside office hours is {0}. Only more than 1 hour counts toward "
#                   "a comp off, so this request will not appear in an Extra hour Claim.")
#                 .format(self.extra_hours),
#                 indicator="orange", alert=True)

#         clash = frappe.db.sql(
#             """select name from `tabOutstation Duty`
#                where employee=%s and date=%s and name!=%s and docstatus<2
#                  and ifnull(workflow_state, '') != 'Rejected'
#                  and from_time < %s and to_time > %s limit 1""",
#             (self.employee, self.date, self.name or "", self.to_time, self.from_time))
#         if clash:
#             frappe.throw(_("This overlaps with {0} for the same employee and date.").format(clash[0][0]))


import datetime

import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import to_timedelta

# Normal office hours: time outside this window counts as extra
OFFICE_START = datetime.timedelta(hours=9, minutes=30)
OFFICE_END = datetime.timedelta(hours=17, minutes=30)
MIN_EXTRA_MINUTES = 60


def minutes_outside_office(start, end):
    """Minutes between start and end that fall before office start or after office end."""
    zero = datetime.timedelta(0)
    before = max(zero, min(end, OFFICE_START) - start)
    after = max(zero, end - max(start, OFFICE_END))
    return int((before + after).total_seconds() // 60)


class ExtraHourOutstationDuty(Document):

    def validate(self):
        start = to_timedelta(self.from_time)
        end = to_timedelta(self.to_time)

        total = int((end - start).total_seconds() // 60)

        if total <= 0:
            frappe.throw(
                _("End Time must be after Start Time. For duty that crosses midnight, "
                  "make one request for each day.")
            )

        extra = minutes_outside_office(start, end)

        self.total_minutes = total
        self.total_hours = f"{total // 60}h {total % 60}m"

        self.extra_minutes = extra
        self.extra_hours = f"{extra // 60}h {extra % 60}m"

        if extra <= MIN_EXTRA_MINUTES:
            frappe.msgprint(
                _("Extra time outside office hours is {0}. Only more than 1 hour counts toward "
                  "a comp off, so this request will not appear in an Extra hour Claim.")
                .format(self.extra_hours),
                indicator="orange",
                alert=True
            )

        # Check overlapping duties for the same employee and date
        clash = frappe.db.sql(
            """
            SELECT name
            FROM `tabExtra Hour Outstation Duty`
            WHERE employee = %s
                AND `date` = %s
                AND name != %s
                AND docstatus < 2
                AND IFNULL(workflow_state, '') != 'Rejected'
                AND from_time < %s
                AND to_time > %s
            LIMIT 1
            """,
            (
                self.employee,
                self.date,
                self.name or "",
                self.to_time,
                self.from_time
            )
        )

        if clash:
            frappe.throw(
                _("This overlaps with {0} for the same employee and date.")
                .format(clash[0][0])
            )
