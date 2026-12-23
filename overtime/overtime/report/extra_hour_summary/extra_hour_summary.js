// Copyright (c) 2026, lakshmi and contributors
// For license information, please see license.txt

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];

// these columns hold hours as decimals; the screen shows them as "Xh Ym"
const HOUR_COLUMNS = ['extra_hours', 'applied_hours', 'used_hours', 'balance_hours'];

frappe.query_reports['Extra Hour Summary'] = {
  filters: [
    {
      fieldname: 'month', label: __('Month'), fieldtype: 'Select',
      options: MONTH_NAMES.join('\n'), default: moment().format('MMMM'), reqd: 1
    },
    {
      fieldname: 'year', label: __('Year'), fieldtype: 'Select',
      options: String(moment().year()), default: String(moment().year()), reqd: 1
    },
    // { fieldname: 'company', label: __('Company'), fieldtype: 'Link', options: 'Company' },
    // { fieldname: 'department', label: __('Department'), fieldtype: 'Link', options: 'Department' },
    {
      fieldname: 'employee', label: __('Employee'), fieldtype: 'Link', options: 'Employee',
      // fill the name from the selected employee ID, then reload the report
      on_change(report) {
        const employee = report.get_filter_value('employee');
        const set_name = name => report.get_filter('employee_name').set_input(name || '');

        if (!employee) {
          set_name('');
          report.refresh();
          return;
        }
        frappe.db.get_value('Employee', employee, 'employee_name').then(r => {
          set_name(r.message && r.message.employee_name);
          report.refresh();
        });
      }
    },
    { fieldname: 'employee_name', label: __('Employee Name'), fieldtype: 'Data', read_only: 1 }
  ],

  // add every year that has a claim (including a next year) to the Year list
  onload(report) {
    frappe.db.get_list('Extra hour Claim', { fields: ['year'], limit: 100000 }).then(rows => {
      const years = new Set(rows.map(r => cint(r.year)).filter(Boolean));
      years.add(moment().year());

      const filter = report.get_filter('year');
      const selected = filter.get_value();
      filter.df.options = [...years].sort((a, b) => b - a).join('\n');
      filter.refresh();
      filter.set_input(selected);
    });
  },

  formatter(value, row, column, data, default_formatter) {
    if (data && HOUR_COLUMNS.includes(column.fieldname) && value !== null && value !== undefined && value !== '') {
      const mins = Math.round(flt(data[column.fieldname]) * 60);
      const text = `${Math.floor(mins / 60)}h ${mins % 60}m`;
      return column.fieldname === 'balance_hours' && mins > 0 ? `<b>${text}</b>` : text;
    }
    return default_formatter(value, row, column, data);
  }
};