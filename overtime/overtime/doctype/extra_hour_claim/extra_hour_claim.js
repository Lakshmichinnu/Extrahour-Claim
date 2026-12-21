// // // ---------- styles (added once) ----------
// // if (!document.getElementById('ehc-style')) {
// //   $('<style id="ehc-style">' + `
// //     /* hide Frappe's built-in row checkbox in the Days table (it only deletes rows) */
// //     .hide-row-check .grid-row-check, .hide-row-check .row-check { display: none !important; }

// //     /* Select column: the same square checkbox look in every state */
// //     .ehc-grid .grid-static-col[data-fieldname="select"] { text-align: center; cursor: pointer; }
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input[type="checkbox"] {
// //       -webkit-appearance: none; appearance: none;
// //       width: 20px !important; height: 20px !important; min-width: 20px; min-height: 20px;
// //       aspect-ratio: 1 / 1; margin: 0 !important; padding: 0 !important; box-sizing: border-box;
// //       display: inline-block; vertical-align: middle; position: relative;
// //       border: 2px solid #9aa5b1 !important; border-radius: 6px !important;
// //       background: var(--control-bg, #fff) !important; background-image: none !important;
// //       box-shadow: none !important; opacity: 1 !important; cursor: pointer; transition: all .15s;
// //     }
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-selected,
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input[type="checkbox"]:checked {
// //       background: #2490ef !important; border-color: #2490ef !important;
// //     }
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-selected::after,
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input[type="checkbox"]:checked::after {
// //       content: ''; position: absolute; left: 5px; top: 1px; width: 5px; height: 10px;
// //       border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg);
// //     }
// //     /* the static picture passes the click to the cell */
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-selected,
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-deselected {
// //       pointer-events: none;
// //     }
// //     .ehc-grid:not(.ehc-locked) .grid-static-col[data-fieldname="select"]:hover input.disabled-deselected {
// //       border-color: #2490ef !important;
// //     }
// //     .ehc-grid.ehc-locked .grid-static-col[data-fieldname="select"] { cursor: default; }
// //     .ehc-grid.ehc-locked .grid-static-col[data-fieldname="select"] input { opacity: .55 !important; }

// //     /* a ticked day without a reason: the reason cell turns red */
// //     .ehc-grid .grid-row.ehc-need-reason .grid-static-col[data-fieldname="reason"] {
// //       background: rgba(220,38,38,.08) !important;
// //       box-shadow: inset 0 0 0 1.5px rgba(220,38,38,.5);
// //     }

// //     /* limit reached: unticked days are greyed out */
// //     .ehc-grid .grid-row.ehc-full .grid-static-col[data-fieldname="select"] { cursor: not-allowed; }
// //     .ehc-grid .grid-row.ehc-full .grid-static-col[data-fieldname="select"] input[type="checkbox"] {
// //       opacity: .35 !important; background: var(--border-color) !important;
// //     }

// //     /* progress card */
// //     .ehc-card { background: var(--card-bg); border: 1px solid var(--border-color);
// //       border-radius: 12px; padding: 16px 18px; }
// //     .ehc-top { display: flex; justify-content: space-between; align-items: center;
// //       flex-wrap: wrap; gap: 8px; }
// //     .ehc-title { font-size: 12px; font-weight: 600; letter-spacing: .04em;
// //       text-transform: uppercase; color: var(--text-muted); }
// //     .ehc-badge { padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; }
// //     .ehc-badge.ok    { background: rgba(22,163,74,.14);  color: #16a34a; }
// //     .ehc-badge.info  { background: rgba(36,144,239,.14); color: #2490ef; }
// //     .ehc-badge.warn  { background: rgba(245,158,11,.16); color: #d97706; }
// //     .ehc-badge.stop  { background: rgba(220,38,38,.14);  color: #dc2626; }
// //     .ehc-badge.muted { background: var(--border-color);  color: var(--text-muted); }
// //     .ehc-main { display: flex; align-items: baseline; gap: 10px; margin: 10px 0 12px; }
// //     .ehc-count { font-size: 34px; font-weight: 700; line-height: 1; }
// //     .ehc-count small { font-size: 18px; color: var(--text-muted); font-weight: 600; }
// //     .ehc-unit { color: var(--text-muted); font-size: 13px; }
// //     .ehc-bar { position: relative; display: flex; height: 14px; border-radius: 999px;
// //       background: var(--border-color); overflow: hidden; }
// //     .ehc-seg { height: 100%; transition: width .4s ease; }
// //     .ehc-seg.earlier     { background: linear-gradient(90deg, #1b5e20, #2e7d32); }
// //     .ehc-seg.credit-ok   { background: linear-gradient(90deg, #16a34a, #4ade80); }
// //     .ehc-seg.credit-wait { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
// //     .ehc-seg.part        { background: linear-gradient(90deg, #2490ef, #60a5fa); }
// //     .ehc-mid { position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; background: var(--card-bg); }
// //     .ehc-ticks { display: flex; margin-top: 6px; font-size: 12px; color: var(--text-muted); }
// //     .ehc-ticks span { flex: 1; }
// //     .ehc-ticks span.done { color: var(--text-color); font-weight: 600; }
// //     .ehc-legend { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 8px;
// //       font-size: 11px; color: var(--text-muted); }
// //     .ehc-dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 5px; }
// //     .ehc-dot.earlier { background: #2e7d32; }
// //     .ehc-dot.credit-ok { background: #16a34a; }
// //     .ehc-dot.credit-wait { background: #f59e0b; }
// //     .ehc-dot.part { background: #2490ef; }
// //     .ehc-msg { font-size: 14px; margin: 12px 0 12px; }

// //     /* hours calculation: total - used = left over */
// //     .ehc-flow { display: flex; align-items: stretch; flex-wrap: wrap; gap: 8px;
// //       border-top: 1px dashed var(--border-color); padding-top: 12px; }
// //     .ehc-box { flex: 1; min-width: 130px; background: var(--control-bg);
// //       border-radius: 10px; padding: 8px 12px; text-align: center; }
// //     .ehc-box b { display: block; font-size: 17px; }
// //     .ehc-box span { display: block; font-size: 11px; color: var(--text-muted); }
// //     .ehc-op { align-self: center; font-size: 20px; font-weight: 600; color: var(--text-muted); }
// //   ` + '</style>').appendTo(document.head);
// // }

// // // path to the Python file of this doctype (keep the one that works on your site)
// // const API = 'overtime.overtime.doctype.extra_hour_claim.extra_hour_claim.';
// // const CHILD = 'Comp Off Claim Day';

// // const MAX_PER_MONTH = 2;
// // const fmt = m => `${Math.floor(m / 60)}h ${m % 60}m`;
// // const num = v => parseInt(v, 10) || 0;

// // // the Fetch button and the day ticks work only on a new, unsaved claim
// // const fetchLocked = frm => !frm.is_new() || frm.doc.docstatus !== 0;

// // // minutes still claimable this month: 16h, 8h or 0
// // const capMinutes = frm =>
// //   Math.max(0, MAX_PER_MONTH - (parseFloat(frm.doc.already_granted) || 0)) * 480;

// // // leftover hours + ticked days (optionally ignoring one row)
// // const pickedMinutes = (frm, skip) => num(frm.doc.opening_minutes) +
// //   (frm.doc.days || []).filter(r => cint(r.select) && r.name !== skip)
// //     .reduce((s, r) => s + num(r.counted_minutes), 0);

// // // a ticked day that is not needed because the others already reach the limit
// // function unneededRow(frm) {
// //   const total = pickedMinutes(frm), cap = capMinutes(frm);
// //   return (frm.doc.days || []).filter(r => cint(r.select))
// //     .sort((a, b) => num(a.counted_minutes) - num(b.counted_minutes))
// //     .find(r => total - num(r.counted_minutes) >= cap);
// // }

// // // where the claim stands: new, applied (waiting), approved, rejected or cancelled
// // function claimStatus(frm) {
// //   if (frm.is_new()) return { key: 'new', label: 'Not applied yet', cls: 'info' };
// //   if (frm.doc.docstatus === 1) return { key: 'approved', label: 'Approved · credited', cls: 'ok' };
// //   if (frm.doc.docstatus === 2) return { key: 'cancelled', label: 'Cancelled', cls: 'muted' };
// //   const st = (frm.doc.workflow_state || '').trim();
// //   if (/reject/i.test(st)) return { key: 'rejected', label: st || 'Rejected', cls: 'stop' };
// //   return { key: 'applied', label: `${st || 'Applied'} · waiting for approval`, cls: 'warn' };
// // }

// // // shows or clears the coloured message at the top of the form
// // function showBanner(frm, html, color) {
// //   frm.layout.show_message();                       // clears the previous message
// //   if (html) frm.layout.show_message(html, color, true);
// // }

// // // red banner as soon as the selected month already has the maximum comp offs
// // function checkLimit(frm) {
// //   const granted = parseFloat(frm.doc.already_granted) || 0;
// //   if (frm.doc.docstatus === 0 && frm.doc.claim_month && granted >= MAX_PER_MONTH) {
// //     showBanner(frm,
// //       `<b>Limit reached:</b> you have already claimed ${MAX_PER_MONTH} comp offs for ` +
// //       `${frm.doc.claim_month}, which is the maximum per month. Please choose another month.`, 'red');
// //   } else {
// //     showBanner(frm, '');
// //   }
// // }

// // // red Reason cell for ticked days without a reason; grey checkboxes once the limit is reached
// // function markRows(frm) {
// //   const grid = frm.get_field('days').grid;
// //   const full = !fetchLocked(frm) && pickedMinutes(frm) >= capMinutes(frm);
// //   (grid.grid_rows || []).forEach(gr => {
// //     if (!gr || !gr.doc || !gr.row) return;
// //     const on = cint(gr.doc.select);
// //     gr.row.toggleClass('ehc-need-reason', !!on && !(gr.doc.reason || '').trim());
// //     gr.row.toggleClass('ehc-full', full && !on);
// //   });
// // }

// // // draws the progress card from numbers passed in, so it never shows stale values
// // function renderProgress(frm, s) {
// //   const status = claimStatus(frm);
// //   const month = frm.doc.claim_month || 'this month';
// //   const counts = !['rejected', 'cancelled'].includes(status.key);   // does this claim count?

// //   const e = Math.min(MAX_PER_MONTH, s.granted);                      // earned earlier this month
// //   const c = counts ? Math.min(s.allocate, MAX_PER_MONTH - e) : 0;    // credited by this claim
// //   const p = (counts && e + c < MAX_PER_MONTH)                        // hours toward the next one
// //     ? Math.min(1, Math.max(0, (s.avail - c * 480) / 480)) : 0;

// //   const unit = 100 / MAX_PER_MONTH;
// //   const creditCls = status.key === 'applied' ? 'credit-wait' : 'credit-ok';

// //   let badge = status;
// //   if (status.key === 'new' && e >= MAX_PER_MONTH) badge = { label: 'Monthly limit reached', cls: 'stop' };

// //   // labels under each half of the bar
// //   let ticks = '';// ---------- styles (added once) ----------
// // if (!document.getElementById('ehc-style')) {
// //   $('<style id="ehc-style">' + `
// //     /* hide Frappe's built-in row checkbox in the Days table (it only deletes rows) */
// //     .hide-row-check .grid-row-check, .hide-row-check .row-check { display: none !important; }

// //     /* Select column: the same square checkbox look in every state */
// //     .ehc-grid .grid-static-col[data-fieldname="select"] { text-align: center; cursor: pointer; }
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input[type="checkbox"] {
// //       -webkit-appearance: none; appearance: none;
// //       width: 20px !important; height: 20px !important; min-width: 20px; min-height: 20px;
// //       aspect-ratio: 1 / 1; margin: 0 !important; padding: 0 !important; box-sizing: border-box;
// //       display: inline-block; vertical-align: middle; position: relative;
// //       border: 2px solid #9aa5b1 !important; border-radius: 6px !important;
// //       background: var(--control-bg, #fff) !important; background-image: none !important;
// //       box-shadow: none !important; opacity: 1 !important; cursor: pointer; transition: all .15s;
// //     }
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-selected,
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input[type="checkbox"]:checked {
// //       background: #2490ef !important; border-color: #2490ef !important;
// //     }
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-selected::after,
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input[type="checkbox"]:checked::after {
// //       content: ''; position: absolute; left: 5px; top: 1px; width: 5px; height: 10px;
// //       border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg);
// //     }
// //     /* the static picture passes the click to the cell */
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-selected,
// //     .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-deselected {
// //       pointer-events: none;
// //     }
// //     .ehc-grid:not(.ehc-locked) .grid-static-col[data-fieldname="select"]:hover input.disabled-deselected {
// //       border-color: #2490ef !important;
// //     }
// //     .ehc-grid.ehc-locked .grid-static-col[data-fieldname="select"] { cursor: default; }
// //     .ehc-grid.ehc-locked .grid-static-col[data-fieldname="select"] input { opacity: .55 !important; }

// //     /* a ticked day without a reason: the reason cell turns red */
// //     .ehc-grid .grid-row.ehc-need-reason .grid-static-col[data-fieldname="reason"] {
// //       background: rgba(220,38,38,.08) !important;
// //       box-shadow: inset 0 0 0 1.5px rgba(220,38,38,.5);
// //     }

// //     /* progress card */
// //     .ehc-card { background: var(--card-bg); border: 1px solid var(--border-color);
// //       border-radius: 12px; padding: 16px 18px; }
// //     .ehc-top { display: flex; justify-content: space-between; align-items: center;
// //       flex-wrap: wrap; gap: 8px; }
// //     .ehc-title { font-size: 12px; font-weight: 600; letter-spacing: .04em;
// //       text-transform: uppercase; color: var(--text-muted); }
// //     .ehc-badge { padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; }
// //     .ehc-badge.ok    { background: rgba(22,163,74,.14);  color: #16a34a; }
// //     .ehc-badge.info  { background: rgba(36,144,239,.14); color: #2490ef; }
// //     .ehc-badge.warn  { background: rgba(245,158,11,.16); color: #d97706; }
// //     .ehc-badge.stop  { background: rgba(220,38,38,.14);  color: #dc2626; }
// //     .ehc-badge.muted { background: var(--border-color);  color: var(--text-muted); }
// //     .ehc-main { display: flex; align-items: baseline; gap: 10px; margin: 10px 0 12px; }
// //     .ehc-count { font-size: 34px; font-weight: 700; line-height: 1; }
// //     .ehc-count small { font-size: 18px; color: var(--text-muted); font-weight: 600; }
// //     .ehc-unit { color: var(--text-muted); font-size: 13px; }
// //     .ehc-bar { position: relative; display: flex; height: 14px; border-radius: 999px;
// //       background: var(--border-color); overflow: hidden; }
// //     .ehc-seg { height: 100%; transition: width .4s ease; }
// //     .ehc-seg.earlier     { background: linear-gradient(90deg, #1b5e20, #2e7d32); }
// //     .ehc-seg.credit-ok   { background: linear-gradient(90deg, #16a34a, #4ade80); }
// //     .ehc-seg.credit-wait { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
// //     .ehc-seg.part        { background: linear-gradient(90deg, #2490ef, #60a5fa); }
// //     .ehc-mid { position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; background: var(--card-bg); }
// //     .ehc-ticks { display: flex; margin-top: 6px; font-size: 12px; color: var(--text-muted); }
// //     .ehc-ticks span { flex: 1; }
// //     .ehc-ticks span.done { color: var(--text-color); font-weight: 600; }
// //     .ehc-legend { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 8px;
// //       font-size: 11px; color: var(--text-muted); }
// //     .ehc-dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 5px; }
// //     .ehc-dot.earlier { background: #2e7d32; }
// //     .ehc-dot.credit-ok { background: #16a34a; }
// //     .ehc-dot.credit-wait { background: #f59e0b; }
// //     .ehc-dot.part { background: #2490ef; }
// //     .ehc-msg { font-size: 14px; margin: 12px 0 12px; }

// //     /* hours calculation: total - used = left over */
// //     .ehc-flow { display: flex; align-items: stretch; flex-wrap: wrap; gap: 8px;
// //       border-top: 1px dashed var(--border-color); padding-top: 12px; }
// //     .ehc-box { flex: 1; min-width: 130px; background: var(--control-bg);
// //       border-radius: 10px; padding: 8px 12px; text-align: center; }
// //     .ehc-box b { display: block; font-size: 17px; }
// //     .ehc-box span { display: block; font-size: 11px; color: var(--text-muted); }
// //     .ehc-op { align-self: center; font-size: 20px; font-weight: 600; color: var(--text-muted); }
// //   ` + '</style>').appendTo(document.head);
// // }

// // // path to the Python file of this doctype (keep the one that works on your site)
// // const API = 'overtime.overtime.doctype.extra_hour_claim.extra_hour_claim.';
// // const CHILD = 'Comp Off Claim Day';

// // const MAX_PER_MONTH = 2;
// // const fmt = m => `${Math.floor(m / 60)}h ${m % 60}m`;
// // const num = v => parseInt(v, 10) || 0;

// // // the Fetch button and the day ticks work only on a new, unsaved claim
// // const fetchLocked = frm => !frm.is_new() || frm.doc.docstatus !== 0;

// // // where the claim stands: new, applied (waiting), approved, rejected or cancelled
// // function claimStatus(frm) {
// //   if (frm.is_new()) return { key: 'new', label: 'Not applied yet', cls: 'info' };
// //   if (frm.doc.docstatus === 1) return { key: 'approved', label: 'Approved · credited', cls: 'ok' };
// //   if (frm.doc.docstatus === 2) return { key: 'cancelled', label: 'Cancelled', cls: 'muted' };
// //   const st = (frm.doc.workflow_state || '').trim();
// //   if (/reject/i.test(st)) return { key: 'rejected', label: st || 'Rejected', cls: 'stop' };
// //   return { key: 'applied', label: `${st || 'Applied'} · waiting for approval`, cls: 'warn' };
// // }

// // // shows or clears the coloured message at the top of the form
// // function showBanner(frm, html, color) {
// //   frm.layout.show_message();                       // clears the previous message
// //   if (html) frm.layout.show_message(html, color, true);
// // }

// // // red banner as soon as the selected month already has the maximum comp offs
// // function checkLimit(frm) {
// //   const granted = parseFloat(frm.doc.already_granted) || 0;
// //   if (frm.doc.docstatus === 0 && frm.doc.claim_month && granted >= MAX_PER_MONTH) {
// //     showBanner(frm,
// //       `<b>Limit reached:</b> you have already claimed ${MAX_PER_MONTH} comp offs for ` +
// //       `${frm.doc.claim_month}, which is the maximum per month. Please choose another month.`, 'red');
// //   } else {
// //     showBanner(frm, '');
// //   }
// // }

// // // marks every ticked day that still has no reason (its reason cell turns red)
// // function markRows(frm) {
// //   const grid = frm.get_field('days').grid;
// //   (grid.grid_rows || []).forEach(gr => {
// //     if (!gr || !gr.doc || !gr.row) return;
// //     const need = cint(gr.doc.select) && !(gr.doc.reason || '').trim();
// //     gr.row.toggleClass('ehc-need-reason', !!need);
// //   });
// // }

// // // draws the progress card from numbers passed in, so it never shows stale values
// // function renderProgress(frm, s) {
// //   const status = claimStatus(frm);
// //   const month = frm.doc.claim_month || 'this month';
// //   const counts = !['rejected', 'cancelled'].includes(status.key);   // does this claim count?

// //   const e = Math.min(MAX_PER_MONTH, s.granted);                      // earned earlier this month
// //   const c = counts ? Math.min(s.allocate, MAX_PER_MONTH - e) : 0;    // credited by this claim
// //   const p = (counts && e + c < MAX_PER_MONTH)                        // hours toward the next one
// //     ? Math.min(1, Math.max(0, (s.avail - c * 480) / 480)) : 0;

// //   const unit = 100 / MAX_PER_MONTH;
// //   const creditCls = status.key === 'applied' ? 'credit-wait' : 'credit-ok';

// //   let badge = status;
// //   if (status.key === 'new' && e >= MAX_PER_MONTH) badge = { label: 'Monthly limit reached', cls: 'stop' };

// //   // labels under each half of the bar
// //   let ticks = '';
// //   for (let i = 0; i < MAX_PER_MONTH; i++) {
// //     const done = i < e + c;
// //     const part = !done && i === e + c && p > 0;
// //     ticks += `<span class="${done ? 'done' : ''}">${done ? '&#10003; ' : ''}Comp off ${i + 1}` +
// //       `${part ? ` &middot; ${Math.round(p * 100)}%` : ''}</span>`;
// //   }

// //   // small legend, only for the colours that are on the bar
// //   const legend = [
// //     e > 0 ? ['earlier', 'Earned earlier'] : null,
// //     c > 0 ? [creditCls, 'This claim'] : null,
// //     p > 0 ? ['part', 'In progress'] : null
// //   ].filter(Boolean).map(([k, t]) => `<span><i class="ehc-dot ${k}"></i>${t}</span>`).join('');

// //   const plural = n => `${n} comp off${n === 1 ? '' : 's'}`;
// //   let msg;
// //   if (status.key === 'approved') {
// //     msg = `<b>${plural(c)}</b> credited to the leave balance.`;
// //   } else if (status.key === 'applied') {
// //     msg = `<b>${plural(c)}</b> will be credited once this claim is approved.`;
// //   } else if (status.key === 'rejected') {
// //     msg = 'This claim was rejected, so no comp off is credited. Its days can be claimed again in a new claim.';
// //   } else if (status.key === 'cancelled') {
// //     msg = 'This claim was cancelled, so no comp off is credited.';
// //   } else if (e >= MAX_PER_MONTH) {
// //     msg = 'No more comp offs can be added for this month.';
// //   } else if (c > 0) {
// //     msg = `This claim will credit <b>${plural(c)}</b>.`;
// //   } else {
// //     msg = `${fmt(Math.max(0, 480 - s.avail))} more needed for the next comp off. Tick the days below to add hours.`;
// //   }
// //   if (counts && s.earned > s.allocate) {
// //     msg += ` (The limit is ${MAX_PER_MONTH} per month, so the extra hours are not credited.)`;
// //   }

// //   // how the hours are used: total - used for comp offs = left over (not carried to next month)
// //   const detail = s.opening
// //     ? `${fmt(s.selected)} selected + ${fmt(s.opening)} left from your earlier claim this month`
// //     : 'from the selected days';
// //   let calc = '';
// //   if (counts && c > 0) {
// //     calc = `
// //       <div class="ehc-flow">
// //         <div class="ehc-box"><b>${fmt(s.avail)}</b><span>Total hours</span><span>${detail}</span></div>
// //         <div class="ehc-op">&minus;</div>
// //         <div class="ehc-box"><b>${fmt(c * 480)}</b><span>Used for ${plural(c)}</span></div>
// //         <div class="ehc-op">=</div>
// //         <div class="ehc-box"><b>${fmt(s.carry)}</b><span>${s.carry > 0 ? 'Left over &middot; not carried to next month' : 'Nothing left over'}</span></div>
// //       </div>`;
// //   } else if (counts && s.avail > 0) {
// //     calc = `
// //       <div class="ehc-flow">
// //         <div class="ehc-box"><b>${fmt(s.avail)}</b><span>Hours collected so far</span><span>${detail}</span></div>
// //       </div>`;
// //   }

// //   frm.fields_dict.progress_html.$wrapper.html(`
// //     <div class="ehc-card">
// //       <div class="ehc-top">
// //         <span class="ehc-title">Comp offs &middot; ${month}</span>
// //         <span class="ehc-badge ${badge.cls}">${badge.label}</span>
// //       </div>
// //       <div class="ehc-main">
// //         <span class="ehc-count">${e + c}<small> / ${MAX_PER_MONTH}</small></span>
// //         <span class="ehc-unit">comp offs this month</span>
// //       </div>
// //       <div class="ehc-bar">
// //         <div class="ehc-seg earlier" style="width:${e * unit}%"></div>
// //         <div class="ehc-seg ${creditCls}" style="width:${c * unit}%"></div>
// //         <div class="ehc-seg part" style="width:${p * unit}%"></div>
// //         <div class="ehc-mid"></div>
// //       </div>
// //       <div class="ehc-ticks">${ticks}</div>
// //       ${legend ? `<div class="ehc-legend">${legend}</div>` : ''}
// //       <div class="ehc-msg">${msg}</div>
// //       ${calc}
// //     </div>`);
// // }

// // // loads the hours left from an earlier claim of this month and the comp offs already earned
// // function loadStatus(frm) {
// //   const parts = (frm.doc.claim_month || '').split(' ');
// //   if (frm.doc.docstatus !== 0 || !frm.doc.employee || parts.length < 2) return;
// //   frappe.call({
// //     method: API + 'get_claim_status',
// //     args: { employee: frm.doc.employee, month: parts[0], year: parts[1], exclude: frm.doc.name },
// //     callback(r) {
// //       frm.doc.opening_minutes = num(r.message.opening_minutes);
// //       frm.doc.already_granted = parseFloat(r.message.already_granted) || 0;
// //       frm.trigger('recalculate');
// //     }
// //   });
// // }

// // // one click on the Select picture ticks or unticks the day
// // function bindTickClick(frm) {
// //   const wrapper = frm.get_field('days').grid.wrapper[0];
// //   if (!wrapper || wrapper.dataset.ehcBound) return;
// //   wrapper.dataset.ehcBound = '1';
// //   wrapper.addEventListener('click', e => {
// //     const t = e.target;

// //     // the real checkbox of an opened row works by itself, so leave it alone
// //     if (t.tagName === 'INPUT' && t.type === 'checkbox' && !t.disabled) return;

// //     const cell = t.closest && t.closest('.grid-static-col[data-fieldname="select"]');
// //     const rowEl = cell && cell.closest('.grid-row');
// //     const name = rowEl && rowEl.getAttribute('data-name');
// //     if (!cell || !name) return;                                        // ignore the header row

// //     e.preventDefault();
// //     e.stopPropagation();                                               // do not open the row
// //     if (fetchLocked(frm)) return;

// //     const row = locals[CHILD] && locals[CHILD][name];
// //     if (row) frappe.model.set_value(CHILD, name, 'select', cint(row.select) ? 0 : 1);
// //   }, true);                                                            // capture: runs before Frappe's own click
// // }

// // frappe.ui.form.on('Extra hour Claim', {
// //   onload(frm) {
// //     // last 12 months, current month first (change 12 to allow more)
// //     const opts = [];
// //     for (let i = 0; i < 12; i++) opts.push(moment().subtract(i, 'months').format('MMMM YYYY'));
// //     if (frm.doc.claim_month && !opts.includes(frm.doc.claim_month)) opts.push(frm.doc.claim_month);
// //     frm.set_df_property('claim_month', 'options', opts.join('\n'));
// //     if (frm.is_new() && !frm.doc.claim_month) frm.set_value('claim_month', opts[0]);
// //   },

// //   refresh(frm) {
// //     // stops Frappe from trying to cancel the Attendance records when this claim is cancelled
// //     frm.ignore_doctypes_on_cancel_all = ['Attendance'];

// //     // short instruction under the table (set once)
// //     const hint = 'Tick a day to claim it, then click its Reason cell and type the reason. ' +
// //       'A ticked day without a reason shows a red Reason cell.';
// //     if (!fetchLocked(frm) && frm.fields_dict.days.df.description !== hint) {
// //       frm.set_df_property('days', 'description', hint);
// //     }

// //     // rows come only from "Fetch Eligible Days": no manual add/delete, no extra checkbox
// //     const grid = frm.get_field('days').grid;
// //     grid.cannot_add_rows = true;
// //     grid.cannot_delete_rows = true;
// //     grid.wrapper.addClass('hide-row-check ehc-grid').toggleClass('ehc-locked', fetchLocked(frm));
// //     grid.wrapper.find('.grid-add-row, .grid-remove-rows').hide();
// //     frm.refresh_field('days');
// //     bindTickClick(frm);
// //     markRows(frm);

// //     // the Fetch button sits below Leave Type and is disabled once the claim is applied (saved)
// //     const fetchField = frm.get_field('fetch_days');
// //     if (fetchField && fetchField.$input) {
// //       fetchField.$input.removeClass('btn-default').addClass('btn-primary btn-sm')
// //         .prop('disabled', fetchLocked(frm));
// //     }

// //     // employee and claim month cannot be changed once the claim is applied (saved)
// //     frm.toggle_enable(['employee', 'claim_month'], !fetchLocked(frm));

// //     // draw the progress card from the saved values when the form opens
// //     renderProgress(frm, {
// //       avail: num(frm.doc.available_minutes),
// //       opening: num(frm.doc.opening_minutes),
// //       selected: num(frm.doc.total_minutes),
// //       granted: parseFloat(frm.doc.already_granted) || 0,
// //       allocate: parseFloat(frm.doc.comp_offs_to_allocate) || 0,
// //       earned: num(frm.doc.comp_offs_earned),
// //       carry: num(frm.doc.carry_forward_minutes)
// //     });
// //     checkLimit(frm);
// //     if (frm.is_new()) loadStatus(frm);
// //   },

// //   // click on the "Fetch Eligible Days" button (field name: fetch_days)
// //   fetch_days(frm) {
// //     if (fetchLocked(frm)) return;
// //     if (!frm.doc.employee || !frm.doc.claim_month)
// //       return frappe.msgprint(__('Select employee and claim month first.'));
// //     if ((parseFloat(frm.doc.already_granted) || 0) >= MAX_PER_MONTH)
// //       return frappe.msgprint(__('You have already claimed {0} comp offs for {1}. Please choose another month.',
// //         [MAX_PER_MONTH, frm.doc.claim_month]));

// //     frappe.call({
// //       method: API + 'get_eligible_overtime_days',
// //       args: { employee: frm.doc.employee, month: frm.doc.month, year: frm.doc.year, exclude: frm.doc.name },
// //       callback(r) {
// //         const res = r.message;
// //         frm.clear_table('days');
// //         res.days.forEach(d => frm.add_child('days', Object.assign({ select: 0 }, d)));
// //         frm.refresh_field('days');
// //         markRows(frm);

// //         // total of all fetched days (ticked or not)
// //         const eligible = res.days.reduce((s, d) => s + num(d.counted_minutes), 0);
// //         frm.set_value('eligible_hours', fmt(eligible));

// //         frm.doc.opening_minutes = num(res.opening_minutes);
// //         frm.doc.already_granted = parseFloat(res.already_granted) || 0;
// //         frm.trigger('recalculate');

// //         // only when nothing was found
// //         if (!res.days.length) {
// //           frappe.show_alert({
// //             message: __('No unclaimed overtime days (more than 1 hour) found in {0}.', [frm.doc.claim_month]),
// //             indicator: 'orange'
// //           }, 7);
// //         }
// //       }
// //     });
// //   },

// //   employee(frm) { frm.trigger('reset_days'); },

// //   validate(frm) {
// //     // a reason is mandatory, but only for ticked rows
// //     const missing = (frm.doc.days || []).filter(r => r.select && !(r.reason || '').trim());
// //     if (missing.length) {
// //       markRows(frm);
// //       frappe.msgprint({
// //         title: __('Reason needed'),
// //         indicator: 'red',
// //         message: __('Please give a reason for each ticked day. Missing in row(s): {0}',
// //           [missing.map(r => r.idx).join(', ')])
// //       });
// //       frappe.validated = false;
// //     }
// //   },

// //   claim_month(frm) {
// //     const parts = (frm.doc.claim_month || '').split(' ');
// //     frm.set_value({ month: parts[0], year: parseInt(parts[1], 10) || 0 });
// //     frm.trigger('reset_days');
// //   },

// //   reset_days(frm) {
// //     frm.clear_table('days');
// //     frm.set_value('eligible_hours', '');
// //     frm.refresh_field('days');
// //     frm.doc.opening_minutes = 0;
// //     frm.doc.already_granted = 0;
// //     frm.trigger('recalculate');
// //     loadStatus(frm);
// //   },

// //   recalculate(frm) {
// //     // num() makes sure minutes are added as numbers, never joined as text
// //     const sel = (frm.doc.days || []).filter(r => r.select)
// //       .reduce((s, r) => s + num(r.counted_minutes), 0);
// //     const opening = num(frm.doc.opening_minutes);
// //     const granted = parseFloat(frm.doc.already_granted) || 0;
// //     const avail = sel + opening;
// //     const earned = Math.floor(avail / 480);
// //     const allocate = Math.max(0, Math.min(earned, MAX_PER_MONTH - granted));
// //     const carry = avail - allocate * 480;

// //     frm.set_value({
// //       total_minutes: sel, total_hours: fmt(sel),
// //       opening_minutes: opening, available_minutes: avail,
// //       already_granted: granted,
// //       comp_offs_earned: earned, comp_offs_to_allocate: allocate,
// //       used_minutes: allocate * 480, carry_forward_minutes: carry
// //     });

// //     // draw the progress card straight from the numbers just calculated
// //     renderProgress(frm, { avail, opening, selected: sel, granted, allocate, earned, carry });
// //     checkLimit(frm);
// //   }
// // });

// // // child doctype name as it exists on your site
// // frappe.ui.form.on(CHILD, {
// //   select(frm) {
// //     markRows(frm);
// //     frm.trigger('recalculate');
// //   },
// //   reason(frm) {
// //     markRows(frm);
// //   }
// // });
// //   for (let i = 0; i < MAX_PER_MONTH; i++) {
// //     const done = i < e + c;
// //     const part = !done && i === e + c && p > 0;
// //     ticks += `<span class="${done ? 'done' : ''}">${done ? '&#10003; ' : ''}Comp off ${i + 1}` +
// //       `${part ? ` &middot; ${Math.round(p * 100)}%` : ''}</span>`;
// //   }

// //   // small legend, only for the colours that are on the bar
// //   const legend = [
// //     e > 0 ? ['earlier', 'Earned earlier'] : null,
// //     c > 0 ? [creditCls, 'This claim'] : null,
// //     p > 0 ? ['part', 'In progress'] : null
// //   ].filter(Boolean).map(([k, t]) => `<span><i class="ehc-dot ${k}"></i>${t}</span>`).join('');

// //   const plural = n => `${n} comp off${n === 1 ? '' : 's'}`;
// //   let msg;
// //   if (status.key === 'approved') {
// //     msg = `<b>${plural(c)}</b> credited to the leave balance.`;
// //   } else if (status.key === 'applied') {
// //     msg = `<b>${plural(c)}</b> will be credited once this claim is approved.`;
// //   } else if (status.key === 'rejected') {
// //     msg = 'This claim was rejected, so no comp off is credited. Its days can be claimed again in a new claim.';
// //   } else if (status.key === 'cancelled') {
// //     msg = 'This claim was cancelled, so no comp off is credited.';
// //   } else if (e >= MAX_PER_MONTH) {
// //     msg = 'No more comp offs can be added for this month.';
// //   } else if (c > 0) {
// //     msg = `This claim will credit <b>${plural(c)}</b>.`;
// //     if (e + c >= MAX_PER_MONTH) msg += ' Monthly limit reached, no need to select more days.';
// //   } else {
// //     msg = `${fmt(Math.max(0, 480 - s.avail))} more needed for the next comp off. Tick the days below to add hours.`;
// //   }
// //   if (counts && s.earned > s.allocate) {
// //     msg += ` (The limit is ${MAX_PER_MONTH} per month, so the extra hours are not credited.)`;
// //   }

// //   // how the hours are used: total - used for comp offs = left over (not carried to next month)
// //   const detail = s.opening
// //     ? `${fmt(s.selected)} selected + ${fmt(s.opening)} left from your earlier claim this month`
// //     : 'from the selected days';
// //   let calc = '';
// //   if (counts && c > 0) {
// //     calc = `
// //       <div class="ehc-flow">
// //         <div class="ehc-box"><b>${fmt(s.avail)}</b><span>Total hours</span><span>${detail}</span></div>
// //         <div class="ehc-op">&minus;</div>
// //         <div class="ehc-box"><b>${fmt(c * 480)}</b><span>Used for ${plural(c)}</span></div>
// //         <div class="ehc-op">=</div>
// //         <div class="ehc-box"><b>${fmt(s.carry)}</b><span>${s.carry > 0 ? 'Left over &middot; not carried to next month' : 'Nothing left over'}</span></div>
// //       </div>`;
// //   } else if (counts && s.avail > 0) {
// //     calc = `
// //       <div class="ehc-flow">
// //         <div class="ehc-box"><b>${fmt(s.avail)}</b><span>Hours collected so far</span><span>${detail}</span></div>
// //       </div>`;
// //   }

// //   frm.fields_dict.progress_html.$wrapper.html(`
// //     <div class="ehc-card">
// //       <div class="ehc-top">
// //         <span class="ehc-title">Comp offs &middot; ${month}</span>
// //         <span class="ehc-badge ${badge.cls}">${badge.label}</span>
// //       </div>
// //       <div class="ehc-main">
// //         <span class="ehc-count">${e + c}<small> / ${MAX_PER_MONTH}</small></span>
// //         <span class="ehc-unit">comp offs this month</span>
// //       </div>
// //       <div class="ehc-bar">
// //         <div class="ehc-seg earlier" style="width:${e * unit}%"></div>
// //         <div class="ehc-seg ${creditCls}" style="width:${c * unit}%"></div>
// //         <div class="ehc-seg part" style="width:${p * unit}%"></div>
// //         <div class="ehc-mid"></div>
// //       </div>
// //       <div class="ehc-ticks">${ticks}</div>
// //       ${legend ? `<div class="ehc-legend">${legend}</div>` : ''}
// //       <div class="ehc-msg">${msg}</div>
// //       ${calc}
// //     </div>`);
// // }

// // // loads the hours left from an earlier claim of this month and the comp offs already earned
// // function loadStatus(frm) {
// //   const parts = (frm.doc.claim_month || '').split(' ');
// //   if (frm.doc.docstatus !== 0 || !frm.doc.employee || parts.length < 2) return;
// //   frappe.call({
// //     method: API + 'get_claim_status',
// //     args: { employee: frm.doc.employee, month: parts[0], year: parts[1], exclude: frm.doc.name },
// //     callback(r) {
// //       frm.doc.opening_minutes = num(r.message.opening_minutes);
// //       frm.doc.already_granted = parseFloat(r.message.already_granted) || 0;
// //       frm.trigger('recalculate');
// //     }
// //   });
// // }

// // // one click on the Select picture ticks or unticks the day
// // function bindTickClick(frm) {
// //   const wrapper = frm.get_field('days').grid.wrapper[0];
// //   if (!wrapper || wrapper.dataset.ehcBound) return;
// //   wrapper.dataset.ehcBound = '1';
// //   wrapper.addEventListener('click', e => {
// //     const t = e.target;

// //     // the real checkbox of an opened row works by itself, so leave it alone
// //     if (t.tagName === 'INPUT' && t.type === 'checkbox' && !t.disabled) return;

// //     const cell = t.closest && t.closest('.grid-static-col[data-fieldname="select"]');
// //     const rowEl = cell && cell.closest('.grid-row');
// //     const name = rowEl && rowEl.getAttribute('data-name');
// //     if (!cell || !name) return;                                        // ignore the header row

// //     e.preventDefault();
// //     e.stopPropagation();                                               // do not open the row
// //     if (fetchLocked(frm)) return;

// //     const row = locals[CHILD] && locals[CHILD][name];
// //     if (row) frappe.model.set_value(CHILD, name, 'select', cint(row.select) ? 0 : 1);
// //   }, true);                                                            // capture: runs before Frappe's own click
// // }

// // frappe.ui.form.on('Extra hour Claim', {
// //   onload(frm) {
// //     // last 12 months, current month first (change 12 to allow more)
// //     const opts = [];
// //     for (let i = 0; i < 12; i++) opts.push(moment().subtract(i, 'months').format('MMMM YYYY'));
// //     if (frm.doc.claim_month && !opts.includes(frm.doc.claim_month)) opts.push(frm.doc.claim_month);
// //     frm.set_df_property('claim_month', 'options', opts.join('\n'));
// //     if (frm.is_new() && !frm.doc.claim_month) frm.set_value('claim_month', opts[0]);
// //   },

// //   refresh(frm) {
// //     // stops Frappe from trying to cancel the Attendance records when this claim is cancelled
// //     frm.ignore_doctypes_on_cancel_all = ['Attendance'];

// //     // short instruction under the table (set once)
// //     const hint = 'Tick a day to claim it, then click its Reason cell and type the reason. ' +
// //       'A ticked day without a reason shows a red Reason cell.';
// //     if (!fetchLocked(frm) && frm.fields_dict.days.df.description !== hint) {
// //       frm.set_df_property('days', 'description', hint);
// //     }

// //     // rows come only from "Fetch Eligible Days": no manual add/delete, no extra checkbox
// //     const grid = frm.get_field('days').grid;
// //     grid.cannot_add_rows = true;
// //     grid.cannot_delete_rows = true;
// //     grid.wrapper.addClass('hide-row-check ehc-grid').toggleClass('ehc-locked', fetchLocked(frm));
// //     grid.wrapper.find('.grid-add-row, .grid-remove-rows').hide();
// //     frm.refresh_field('days');
// //     bindTickClick(frm);
// //     markRows(frm);

// //     // the Fetch button sits below Leave Type and is disabled once the claim is applied (saved)
// //     const fetchField = frm.get_field('fetch_days');
// //     if (fetchField && fetchField.$input) {
// //       fetchField.$input.removeClass('btn-default').addClass('btn-primary btn-sm')
// //         .prop('disabled', fetchLocked(frm));
// //     }

// //     // employee and claim month cannot be changed once the claim is applied (saved)
// //     frm.toggle_enable(['employee', 'claim_month'], !fetchLocked(frm));

// //     // draw the progress card from the saved values when the form opens
// //     renderProgress(frm, {
// //       avail: num(frm.doc.available_minutes),
// //       opening: num(frm.doc.opening_minutes),
// //       selected: num(frm.doc.total_minutes),
// //       granted: parseFloat(frm.doc.already_granted) || 0,
// //       allocate: parseFloat(frm.doc.comp_offs_to_allocate) || 0,
// //       earned: num(frm.doc.comp_offs_earned),
// //       carry: num(frm.doc.carry_forward_minutes)
// //     });
// //     checkLimit(frm);
// //     if (frm.is_new()) loadStatus(frm);
// //   },

// //   // click on the "Fetch Eligible Days" button (field name: fetch_days)
// //   fetch_days(frm) {
// //     if (fetchLocked(frm)) return;
// //     if (!frm.doc.employee || !frm.doc.claim_month)
// //       return frappe.msgprint(__('Select employee and claim month first.'));
// //     if ((parseFloat(frm.doc.already_granted) || 0) >= MAX_PER_MONTH)
// //       return frappe.msgprint(__('You have already claimed {0} comp offs for {1}. Please choose another month.',
// //         [MAX_PER_MONTH, frm.doc.claim_month]));

// //     frappe.call({
// //       method: API + 'get_eligible_overtime_days',
// //       args: { employee: frm.doc.employee, month: frm.doc.month, year: frm.doc.year, exclude: frm.doc.name },
// //       callback(r) {
// //         const res = r.message;
// //         frm.clear_table('days');
// //         res.days.forEach(d => frm.add_child('days', Object.assign({ select: 0 }, d)));
// //         frm.refresh_field('days');

// //         // total of all fetched days (ticked or not)
// //         const eligible = res.days.reduce((s, d) => s + num(d.counted_minutes), 0);
// //         frm.set_value('eligible_hours', fmt(eligible));

// //         frm.doc.opening_minutes = num(res.opening_minutes);
// //         frm.doc.already_granted = parseFloat(res.already_granted) || 0;
// //         frm.trigger('recalculate');

// //         // only when nothing was found
// //         if (!res.days.length) {
// //           frappe.show_alert({
// //             message: __('No unclaimed overtime days (more than 1 hour) found in {0}.', [frm.doc.claim_month]),
// //             indicator: 'orange'
// //           }, 7);
// //         }
// //       }
// //     });
// //   },

// //   employee(frm) { frm.trigger('reset_days'); },

// //   validate(frm) {
// //     // a reason is mandatory, but only for ticked rows
// //     const missing = (frm.doc.days || []).filter(r => r.select && !(r.reason || '').trim());
// //     if (missing.length) {
// //       markRows(frm);
// //       frappe.msgprint({
// //         title: __('Reason needed'),
// //         indicator: 'red',
// //         message: __('Please give a reason for each ticked day. Missing in row(s): {0}',
// //           [missing.map(r => r.idx).join(', ')])
// //       });
// //       frappe.validated = false;
// //     }
// //   },

// //   claim_month(frm) {
// //     const parts = (frm.doc.claim_month || '').split(' ');
// //     frm.set_value({ month: parts[0], year: parseInt(parts[1], 10) || 0 });
// //     frm.trigger('reset_days');
// //   },

// //   reset_days(frm) {
// //     frm.clear_table('days');
// //     frm.set_value('eligible_hours', '');
// //     frm.refresh_field('days');
// //     frm.doc.opening_minutes = 0;
// //     frm.doc.already_granted = 0;
// //     frm.trigger('recalculate');
// //     loadStatus(frm);
// //   },

// //   recalculate(frm) {
// //     // num() makes sure minutes are added as numbers, never joined as text
// //     const sel = (frm.doc.days || []).filter(r => r.select)
// //       .reduce((s, r) => s + num(r.counted_minutes), 0);
// //     const opening = num(frm.doc.opening_minutes);
// //     const granted = parseFloat(frm.doc.already_granted) || 0;
// //     const avail = sel + opening;
// //     const earned = Math.floor(avail / 480);
// //     const allocate = Math.max(0, Math.min(earned, MAX_PER_MONTH - granted));
// //     const carry = avail - allocate * 480;

// //     frm.set_value({
// //       total_minutes: sel, total_hours: fmt(sel),
// //       opening_minutes: opening, available_minutes: avail,
// //       already_granted: granted,
// //       comp_offs_earned: earned, comp_offs_to_allocate: allocate,
// //       used_minutes: allocate * 480, carry_forward_minutes: carry
// //     });

// //     // draw the progress card straight from the numbers just calculated
// //     renderProgress(frm, { avail, opening, selected: sel, granted, allocate, earned, carry });
// //     checkLimit(frm);

// //     // tell the user how much can be claimed, under "Total Eligible Hours"
// //     frm.set_df_property('eligible_hours', 'description', fetchLocked(frm) ? '' :
// //       `You can claim up to ${fmt(capMinutes(frm))} for ${frm.doc.claim_month}.`);
// //     markRows(frm);
// //   }
// // });

// // // child doctype name as it exists on your site
// // frappe.ui.form.on(CHILD, {
// //   select(frm, cdt, cdn) {
// //     const row = locals[cdt][cdn];
// //     const cap = capMinutes(frm);
// //     const before = pickedMinutes(frm, cdn);

// //     // the other days already reach the limit: undo this tick
// //     if (cint(row.select) && before >= cap) {
// //       frappe.model.set_value(cdt, cdn, 'select', 0);
// //       frappe.msgprint({
// //         title: __('Limit reached'),
// //         indicator: 'orange',
// //         message: cap
// //           ? __('You already have {0} selected, which covers the {1} limit. No need to select more days.',
// //               [fmt(before), fmt(cap)])
// //           : __('The monthly comp off limit is already reached.')
// //       });
// //       return;
// //     }

// //     markRows(frm);
// //     frm.trigger('recalculate');

// //     // a bigger day was added later, so a smaller one may not be needed any more
// //     const extra = cint(row.select) && unneededRow(frm);
// //     if (extra) {
// //       frappe.show_alert({
// //         message: __('Row {0} is no longer needed. Please untick it.', [extra.idx]),
// //         indicator: 'orange'
// //       }, 7);
// //     }
// //   },
// //   reason(frm) {
// //     markRows(frm);
// //   }
// // });





// // ---------- styles (added once) ----------
// if (!document.getElementById('ehc-style')) {
//   $('<style id="ehc-style">' + `
//     /* hide Frappe's built-in row checkbox in the Days table (it only deletes rows) */
//     .hide-row-check .grid-row-check, .hide-row-check .row-check { display: none !important; }

//     /* Select column: the same square checkbox look in every state */
//     .ehc-grid .grid-static-col[data-fieldname="select"] { text-align: center; cursor: pointer; }
//     .ehc-grid .grid-static-col[data-fieldname="select"] input[type="checkbox"] {
//       -webkit-appearance: none; appearance: none;
//       width: 20px !important; height: 20px !important; min-width: 20px; min-height: 20px;
//       aspect-ratio: 1 / 1; margin: 0 !important; padding: 0 !important; box-sizing: border-box;
//       display: inline-block; vertical-align: middle; position: relative;
//       border: 2px solid #9aa5b1 !important; border-radius: 6px !important;
//       background: var(--control-bg, #fff) !important; background-image: none !important;
//       box-shadow: none !important; opacity: 1 !important; cursor: pointer; transition: all .15s;
//     }
//     .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-selected,
//     .ehc-grid .grid-static-col[data-fieldname="select"] input[type="checkbox"]:checked {
//       background: #2490ef !important; border-color: #2490ef !important;
//     }
//     .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-selected::after,
//     .ehc-grid .grid-static-col[data-fieldname="select"] input[type="checkbox"]:checked::after {
//       content: ''; position: absolute; left: 5px; top: 1px; width: 5px; height: 10px;
//       border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg);
//     }
//     /* the static picture passes the click to the cell */
//     .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-selected,
//     .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-deselected {
//       pointer-events: none;
//     }
//     .ehc-grid:not(.ehc-locked) .grid-static-col[data-fieldname="select"]:hover input.disabled-deselected {
//       border-color: #2490ef !important;
//     }
//     .ehc-grid.ehc-locked .grid-static-col[data-fieldname="select"] { cursor: default; }
//     .ehc-grid.ehc-locked .grid-static-col[data-fieldname="select"] input { opacity: .55 !important; }

//     /* a ticked day without a reason: the reason cell turns red */
//     .ehc-grid .grid-row.ehc-need-reason .grid-static-col[data-fieldname="reason"] {
//       background: rgba(220,38,38,.08) !important;
//       box-shadow: inset 0 0 0 1.5px rgba(220,38,38,.5);
//     }

//     /* enough days selected: the other days are greyed out */
//     .ehc-grid .grid-row.ehc-full .grid-static-col[data-fieldname="select"] { cursor: not-allowed; }
//     .ehc-grid .grid-row.ehc-full .grid-static-col[data-fieldname="select"] input[type="checkbox"] {
//       opacity: .35 !important; background: var(--border-color) !important;
//     }

//     /* progress card */
//     .ehc-card { background: var(--card-bg); border: 1px solid var(--border-color);
//       border-radius: 12px; padding: 16px 18px; }
//     .ehc-top { display: flex; justify-content: space-between; align-items: center;
//       flex-wrap: wrap; gap: 8px; }
//     .ehc-title { font-size: 12px; font-weight: 600; letter-spacing: .04em;
//       text-transform: uppercase; color: var(--text-muted); }
//     .ehc-badge { padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; }
//     .ehc-badge.ok    { background: rgba(22,163,74,.14);  color: #16a34a; }
//     .ehc-badge.info  { background: rgba(36,144,239,.14); color: #2490ef; }
//     .ehc-badge.warn  { background: rgba(245,158,11,.16); color: #d97706; }
//     .ehc-badge.stop  { background: rgba(220,38,38,.14);  color: #dc2626; }
//     .ehc-badge.muted { background: var(--border-color);  color: var(--text-muted); }
//     .ehc-main { display: flex; align-items: baseline; gap: 10px; margin: 10px 0 12px; }
//     .ehc-count { font-size: 34px; font-weight: 700; line-height: 1; }
//     .ehc-count small { font-size: 18px; color: var(--text-muted); font-weight: 600; }
//     .ehc-unit { color: var(--text-muted); font-size: 13px; }
//     .ehc-bar { position: relative; display: flex; height: 14px; border-radius: 999px;
//       background: var(--border-color); overflow: hidden; }
//     .ehc-seg { height: 100%; transition: width .4s ease; }
//     .ehc-seg.earlier     { background: linear-gradient(90deg, #1b5e20, #2e7d32); }
//     .ehc-seg.credit-ok   { background: linear-gradient(90deg, #16a34a, #4ade80); }
//     .ehc-seg.credit-wait { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
//     .ehc-seg.part        { background: linear-gradient(90deg, #2490ef, #60a5fa); }
//     .ehc-mid { position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; background: var(--card-bg); }
//     .ehc-ticks { display: flex; margin-top: 6px; font-size: 12px; color: var(--text-muted); }
//     .ehc-ticks span { flex: 1; }
//     .ehc-ticks span.done { color: var(--text-color); font-weight: 600; }
//     .ehc-legend { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 8px;
//       font-size: 11px; color: var(--text-muted); }
//     .ehc-dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 5px; }
//     .ehc-dot.earlier { background: #2e7d32; }
//     .ehc-dot.credit-ok { background: #16a34a; }
//     .ehc-dot.credit-wait { background: #f59e0b; }
//     .ehc-dot.part { background: #2490ef; }
//     .ehc-msg { font-size: 14px; margin: 12px 0 12px; }

//     /* hours calculation: total - used = left over */
//     .ehc-flow { display: flex; align-items: stretch; flex-wrap: wrap; gap: 8px;
//       border-top: 1px dashed var(--border-color); padding-top: 12px; }
//     .ehc-box { flex: 1; min-width: 130px; background: var(--control-bg);
//       border-radius: 10px; padding: 8px 12px; text-align: center; }
//     .ehc-box b { display: block; font-size: 17px; }
//     .ehc-box span { display: block; font-size: 11px; color: var(--text-muted); }
//     .ehc-op { align-self: center; font-size: 20px; font-weight: 600; color: var(--text-muted); }
//   ` + '</style>').appendTo(document.head);
// }

// // path to the Python file of this doctype (keep the one that works on your site)
// const API = 'overtime.overtime.doctype.extra_hour_claim.extra_hour_claim.';
// const CHILD = 'Comp Off Claim Day';

// const MAX_PER_MONTH = 2;
// const fmt = m => `${Math.floor(m / 60)}h ${m % 60}m`;
// const num = v => parseInt(v, 10) || 0;
// const comps = n => `${n} comp off${n === 1 ? '' : 's'}`;

// // the Fetch button and the day ticks work only on a new, unsaved claim
// const fetchLocked = frm => !frm.is_new() || frm.doc.docstatus !== 0;

// const grantedOf = frm => parseFloat(frm.doc.already_granted) || 0;

// // comp offs still possible this month (2 minus those already earned)
// const leftCredits = frm => Math.max(0, MAX_PER_MONTH - grantedOf(frm));

// // all fetched days plus hours left from an earlier claim of this month
// const eligibleMinutes = frm => num(frm.doc.opening_minutes) +
//   (frm.doc.days || []).reduce((s, r) => s + num(r.counted_minutes), 0);

// // comp offs this claim can really give: limited by the monthly limit AND by the eligible hours
// const possibleCredits = frm => Math.min(leftCredits(frm), Math.floor(eligibleMinutes(frm) / 480));

// // hours worth selecting: 16h, 8h or 0 (0 = no row limit applies)
// const capMinutes = frm => possibleCredits(frm) * 480;

// // leftover hours + ticked days (optionally ignoring one row)
// const pickedMinutes = (frm, skip) => num(frm.doc.opening_minutes) +
//   (frm.doc.days || []).filter(r => cint(r.select) && r.name !== skip)
//     .reduce((s, r) => s + num(r.counted_minutes), 0);

// // a ticked day that is not needed because the others already reach the limit
// function unneededRow(frm) {
//   const cap = capMinutes(frm);
//   if (!cap) return null;
//   const total = pickedMinutes(frm);
//   return (frm.doc.days || []).filter(r => cint(r.select))
//     .sort((a, b) => num(a.counted_minutes) - num(b.counted_minutes))
//     .find(r => total - num(r.counted_minutes) >= cap) || null;
// }

// // the line under "Total Eligible Hours": what can be claimed and how much to select
// function claimHint(frm) {
//   if (fetchLocked(frm)) return '';
//   const month = frm.doc.claim_month || 'this month';
//   const left = leftCredits(frm), poss = possibleCredits(frm), el = eligibleMinutes(frm);
//   const opening = num(frm.doc.opening_minutes);
//   const incl = opening ? ` (includes ${fmt(opening)} left from your earlier claim)` : '';

//   if (left === 0) return `The monthly limit is already reached for ${month}.`;
//   if (!(frm.doc.days || []).length && !opening)
//     return `You can claim up to ${comps(left)} (${fmt(left * 480)}) for ${month}.`;
//   if (poss === 0)
//     return `Eligible hours ${fmt(el)}${incl} are below 8h 0m, so no comp off can be claimed from ${month}.`;
//   if (poss < left)
//     return `Eligible hours ${fmt(el)}${incl} allow ${comps(poss)}. Select days up to ${fmt(poss * 480)}.`;
//   return `You can claim up to ${comps(left)}. Select days up to ${fmt(left * 480)}.`;
// }

// // where the claim stands: new, applied (waiting), approved, rejected or cancelled
// function claimStatus(frm) {
//   if (frm.is_new()) return { key: 'new', label: 'Not applied yet', cls: 'info' };
//   if (frm.doc.docstatus === 1) return { key: 'approved', label: 'Approved · credited', cls: 'ok' };
//   if (frm.doc.docstatus === 2) return { key: 'cancelled', label: 'Cancelled', cls: 'muted' };
//   const st = (frm.doc.workflow_state || '').trim();
//   if (/reject/i.test(st)) return { key: 'rejected', label: st || 'Rejected', cls: 'stop' };
//   return { key: 'applied', label: `${st || 'Applied'} · waiting for approval`, cls: 'warn' };
// }

// // shows or clears the coloured message at the top of the form
// function showBanner(frm, html, color) {
//   frm.layout.show_message();                       // clears the previous message
//   if (html) frm.layout.show_message(html, color, true);
// }

// // red banner as soon as the selected month already has the maximum comp offs
// function checkLimit(frm) {
//   if (frm.doc.docstatus === 0 && frm.doc.claim_month && grantedOf(frm) >= MAX_PER_MONTH) {
//     showBanner(frm,
//       `<b>Limit reached:</b> you have already claimed ${MAX_PER_MONTH} comp offs for ` +
//       `${frm.doc.claim_month}, which is the maximum per month. Please choose another month.`, 'red');
//   } else {
//     showBanner(frm, '');
//   }
// }

// // red Reason cell for ticked days without a reason; grey checkboxes once enough days are selected
// function markRows(frm) {
//   const grid = frm.get_field('days').grid;
//   const cap = capMinutes(frm);
//   const full = !fetchLocked(frm) &&
//     (leftCredits(frm) === 0 || (cap > 0 && pickedMinutes(frm) >= cap));
//   (grid.grid_rows || []).forEach(gr => {
//     if (!gr || !gr.doc || !gr.row) return;
//     const on = cint(gr.doc.select);
//     gr.row.toggleClass('ehc-need-reason', !!on && !(gr.doc.reason || '').trim());
//     gr.row.toggleClass('ehc-full', full && !on);
//   });
// }

// // sets a field description only when it really changes (avoids needless redraws)
// function setHint(frm, fieldname, text) {
//   const f = frm.fields_dict[fieldname];
//   if (f && (f.df.description || '') !== text) frm.set_df_property(fieldname, 'description', text);
// }

// // draws the progress card from numbers passed in, so it never shows stale values
// function renderProgress(frm, s) {
//   const status = claimStatus(frm);
//   const month = frm.doc.claim_month || 'this month';
//   const counts = !['rejected', 'cancelled'].includes(status.key);   // does this claim count?

//   const e = Math.min(MAX_PER_MONTH, s.granted);                      // earned earlier this month
//   const c = counts ? Math.min(s.allocate, MAX_PER_MONTH - e) : 0;    // credited by this claim
//   const p = (counts && e + c < MAX_PER_MONTH)                        // hours toward the next one
//     ? Math.min(1, Math.max(0, (s.avail - c * 480) / 480)) : 0;

//   const unit = 100 / MAX_PER_MONTH;
//   const creditCls = status.key === 'applied' ? 'credit-wait' : 'credit-ok';

//   let badge = status;
//   if (status.key === 'new' && e >= MAX_PER_MONTH) badge = { label: 'Monthly limit reached', cls: 'stop' };

//   // labels under each half of the bar
//   let ticks = '';
//   for (let i = 0; i < MAX_PER_MONTH; i++) {
//     const done = i < e + c;
//     const part = !done && i === e + c && p > 0;
//     ticks += `<span class="${done ? 'done' : ''}">${done ? '&#10003; ' : ''}Comp off ${i + 1}` +
//       `${part ? ` &middot; ${Math.round(p * 100)}%` : ''}</span>`;
//   }

//   // small legend, only for the colours that are on the bar
//   const legend = [
//     e > 0 ? ['earlier', 'Earned earlier'] : null,
//     c > 0 ? [creditCls, 'This claim'] : null,
//     p > 0 ? ['part', 'In progress'] : null
//   ].filter(Boolean).map(([k, t]) => `<span><i class="ehc-dot ${k}"></i>${t}</span>`).join('');

//   const need = fmt(Math.max(0, 480 - s.avail));
//   let msg;
//   if (status.key === 'approved') {
//     msg = `<b>${comps(c)}</b> credited to the leave balance.`;
//   } else if (status.key === 'applied') {
//     msg = `<b>${comps(c)}</b> will be credited once this claim is approved.`;
//   } else if (status.key === 'rejected') {
//     msg = 'This claim was rejected, so no comp off is credited. Its days can be claimed again in a new claim.';
//   } else if (status.key === 'cancelled') {
//     msg = 'This claim was cancelled, so no comp off is credited.';
//   } else if (e >= MAX_PER_MONTH) {
//     msg = 'No more comp offs can be added for this month.';
//   } else if (c > 0) {
//     msg = `This claim will credit <b>${comps(c)}</b>.`;
//     if (e + c >= MAX_PER_MONTH) {
//       msg += ' Monthly limit reached, no need to select more days.';
//     } else if (s.allTicked) {
//       msg += ` All your eligible days are selected. The remaining ${fmt(s.carry)} is not enough for another comp off.`;
//     } else if (possibleCredits(frm) <= c) {
//       msg += ` Your eligible hours allow only ${comps(possibleCredits(frm))}, so no need to select more days.`;
//     }
//   } else if (s.allTicked) {
//     msg = `All your eligible days are selected, but ${need} is still missing for the next comp off, ` +
//       'so nothing can be claimed from this month.';
//   } else {
//     msg = `${need} more needed for the next comp off. Tick the days below to add hours.`;
//   }
//   if (counts && s.earned > s.allocate) {
//     msg += ` (The limit is ${MAX_PER_MONTH} per month, so the extra hours are not credited.)`;
//   }

//   // how the hours are used: total - used for comp offs = left over (not carried to next month)
//   const detail = s.opening
//     ? `${fmt(s.selected)} selected + ${fmt(s.opening)} left from your earlier claim this month`
//     : 'from the selected days';
//   let calc = '';
//   if (counts && c > 0) {
//     calc = `
//       <div class="ehc-flow">
//         <div class="ehc-box"><b>${fmt(s.avail)}</b><span>Total hours</span><span>${detail}</span></div>
//         <div class="ehc-op">&minus;</div>
//         <div class="ehc-box"><b>${fmt(c * 480)}</b><span>Used for ${comps(c)}</span></div>
//         <div class="ehc-op">=</div>
//         <div class="ehc-box"><b>${fmt(s.carry)}</b><span>${s.carry > 0 ? 'Left over &middot; not carried to next month' : 'Nothing left over'}</span></div>
//       </div>`;
//   } else if (counts && s.avail > 0) {
//     calc = `
//       <div class="ehc-flow">
//         <div class="ehc-box"><b>${fmt(s.avail)}</b><span>Hours collected so far</span><span>${detail}</span></div>
//       </div>`;
//   }

//   frm.fields_dict.progress_html.$wrapper.html(`
//     <div class="ehc-card">
//       <div class="ehc-top">
//         <span class="ehc-title">Comp offs &middot; ${month}</span>
//         <span class="ehc-badge ${badge.cls}">${badge.label}</span>
//       </div>
//       <div class="ehc-main">
//         <span class="ehc-count">${e + c}<small> / ${MAX_PER_MONTH}</small></span>
//         <span class="ehc-unit">comp offs this month</span>
//       </div>
//       <div class="ehc-bar">
//         <div class="ehc-seg earlier" style="width:${e * unit}%"></div>
//         <div class="ehc-seg ${creditCls}" style="width:${c * unit}%"></div>
//         <div class="ehc-seg part" style="width:${p * unit}%"></div>
//         <div class="ehc-mid"></div>
//       </div>
//       <div class="ehc-ticks">${ticks}</div>
//       ${legend ? `<div class="ehc-legend">${legend}</div>` : ''}
//       <div class="ehc-msg">${msg}</div>
//       ${calc}
//     </div>`);
// }

// // loads the hours left from an earlier claim of this month and the comp offs already earned
// function loadStatus(frm) {
//   const parts = (frm.doc.claim_month || '').split(' ');
//   if (frm.doc.docstatus !== 0 || !frm.doc.employee || parts.length < 2) return;
//   frappe.call({
//     method: API + 'get_claim_status',
//     args: { employee: frm.doc.employee, month: parts[0], year: parts[1], exclude: frm.doc.name },
//     callback(r) {
//       frm.doc.opening_minutes = num(r.message.opening_minutes);
//       frm.doc.already_granted = parseFloat(r.message.already_granted) || 0;
//       frm.trigger('recalculate');
//     }
//   });
// }

// // one click on the Select picture ticks or unticks the day
// function bindTickClick(frm) {
//   const wrapper = frm.get_field('days').grid.wrapper[0];
//   if (!wrapper || wrapper.dataset.ehcBound) return;
//   wrapper.dataset.ehcBound = '1';
//   wrapper.addEventListener('click', e => {
//     const t = e.target;

//     // the real checkbox of an opened row works by itself, so leave it alone
//     if (t.tagName === 'INPUT' && t.type === 'checkbox' && !t.disabled) return;

//     const cell = t.closest && t.closest('.grid-static-col[data-fieldname="select"]');
//     const rowEl = cell && cell.closest('.grid-row');
//     const name = rowEl && rowEl.getAttribute('data-name');
//     if (!cell || !name) return;                                        // ignore the header row

//     e.preventDefault();
//     e.stopPropagation();                                               // do not open the row
//     if (fetchLocked(frm)) return;

//     const row = locals[CHILD] && locals[CHILD][name];
//     if (row) frappe.model.set_value(CHILD, name, 'select', cint(row.select) ? 0 : 1);
//   }, true);                                                            // capture: runs before Frappe's own click
// }

// frappe.ui.form.on('Extra hour Claim', {
//   onload(frm) {
//     // last 12 months, current month first (change 12 to allow more)
//     const opts = [];
//     for (let i = 0; i < 12; i++) opts.push(moment().subtract(i, 'months').format('MMMM YYYY'));
//     if (frm.doc.claim_month && !opts.includes(frm.doc.claim_month)) opts.push(frm.doc.claim_month);
//     frm.set_df_property('claim_month', 'options', opts.join('\n'));
//     if (frm.is_new() && !frm.doc.claim_month) frm.set_value('claim_month', opts[0]);
//   },

//   refresh(frm) {
//     // stops Frappe from trying to cancel the Attendance records when this claim is cancelled
//     frm.ignore_doctypes_on_cancel_all = ['Attendance'];

//     // short instruction under the table
//     if (!fetchLocked(frm)) {
//       setHint(frm, 'days', 'Tick a day to claim it, then click its Reason cell and type the reason. ' +
//         'A ticked day without a reason shows a red Reason cell.');
//     }

//     // rows come only from "Fetch Eligible Days": no manual add/delete, no extra checkbox
//     const grid = frm.get_field('days').grid;
//     grid.cannot_add_rows = true;
//     grid.cannot_delete_rows = true;
//     grid.wrapper.addClass('hide-row-check ehc-grid').toggleClass('ehc-locked', fetchLocked(frm));
//     grid.wrapper.find('.grid-add-row, .grid-remove-rows').hide();
//     frm.refresh_field('days');
//     bindTickClick(frm);
//     markRows(frm);

//     // the Fetch button sits below Leave Type and is disabled once the claim is applied (saved)
//     const fetchField = frm.get_field('fetch_days');
//     if (fetchField && fetchField.$input) {
//       fetchField.$input.removeClass('btn-default').addClass('btn-primary btn-sm')
//         .prop('disabled', fetchLocked(frm));
//     }

//     // employee and claim month cannot be changed once the claim is applied (saved)
//     frm.toggle_enable(['employee', 'claim_month'], !fetchLocked(frm));

//     // draw the progress card from the saved values when the form opens
//     renderProgress(frm, {
//       avail: num(frm.doc.available_minutes),
//       opening: num(frm.doc.opening_minutes),
//       selected: num(frm.doc.total_minutes),
//       granted: parseFloat(frm.doc.already_granted) || 0,
//       allocate: parseFloat(frm.doc.comp_offs_to_allocate) || 0,
//       earned: num(frm.doc.comp_offs_earned),
//       carry: num(frm.doc.carry_forward_minutes),
//       allTicked: false
//     });
//     checkLimit(frm);
//     setHint(frm, 'eligible_hours', claimHint(frm));
//     if (frm.is_new()) loadStatus(frm);
//   },

//   // click on the "Fetch Eligible Days" button (field name: fetch_days)
//   fetch_days(frm) {
//     if (fetchLocked(frm)) return;
//     if (!frm.doc.employee || !frm.doc.claim_month)
//       return frappe.msgprint(__('Select employee and claim month first.'));
//     if (leftCredits(frm) === 0)
//       return frappe.msgprint(__('You have already claimed {0} comp offs for {1}. Please choose another month.',
//         [MAX_PER_MONTH, frm.doc.claim_month]));

//     frappe.call({
//       method: API + 'get_eligible_overtime_days',
//       args: { employee: frm.doc.employee, month: frm.doc.month, year: frm.doc.year, exclude: frm.doc.name },
//       callback(r) {
//         const res = r.message;
//         frm.clear_table('days');
//         res.days.forEach(d => frm.add_child('days', Object.assign({ select: 0 }, d)));
//         frm.refresh_field('days');

//         // total of all fetched days (ticked or not)
//         const eligible = res.days.reduce((s, d) => s + num(d.counted_minutes), 0);
//         frm.set_value('eligible_hours', fmt(eligible));

//         frm.doc.opening_minutes = num(res.opening_minutes);
//         frm.doc.already_granted = parseFloat(res.already_granted) || 0;
//         frm.trigger('recalculate');

//         if (!res.days.length) {
//           // nothing was found
//           frappe.show_alert({
//             message: __('No unclaimed overtime days (more than 1 hour) found in {0}.', [frm.doc.claim_month]),
//             indicator: 'orange'
//           }, 7);
//         } else if (leftCredits(frm) > 0 && possibleCredits(frm) === 0) {
//           // days found, but not enough hours for even one comp off
//           frappe.show_alert({
//             message: __('Your eligible hours ({0}) are below 8h 0m, so no comp off can be claimed for {1}.',
//               [fmt(eligibleMinutes(frm)), frm.doc.claim_month]),
//             indicator: 'orange'
//           }, 9);
//         }
//       }
//     });
//   },

//   employee(frm) { frm.trigger('reset_days'); },

//   validate(frm) {
//     // a reason is mandatory, but only for ticked rows
//     const missing = (frm.doc.days || []).filter(r => r.select && !(r.reason || '').trim());
//     if (missing.length) {
//       markRows(frm);
//       frappe.msgprint({
//         title: __('Reason needed'),
//         indicator: 'red',
//         message: __('Please give a reason for each ticked day. Missing in row(s): {0}',
//           [missing.map(r => r.idx).join(', ')])
//       });
//       frappe.validated = false;
//     }
//   },

//   claim_month(frm) {
//     const parts = (frm.doc.claim_month || '').split(' ');
//     frm.set_value({ month: parts[0], year: parseInt(parts[1], 10) || 0 });
//     frm.trigger('reset_days');
//   },

//   reset_days(frm) {
//     frm.clear_table('days');
//     frm.set_value('eligible_hours', '');
//     frm.refresh_field('days');
//     frm.doc.opening_minutes = 0;
//     frm.doc.already_granted = 0;
//     frm.trigger('recalculate');
//     loadStatus(frm);
//   },

//   recalculate(frm) {
//     // num() makes sure minutes are added as numbers, never joined as text
//     const days = frm.doc.days || [];
//     const sel = days.filter(r => r.select).reduce((s, r) => s + num(r.counted_minutes), 0);
//     const opening = num(frm.doc.opening_minutes);
//     const granted = parseFloat(frm.doc.already_granted) || 0;
//     const avail = sel + opening;
//     const earned = Math.floor(avail / 480);
//     const allocate = Math.max(0, Math.min(earned, MAX_PER_MONTH - granted));
//     const carry = avail - allocate * 480;
//     const allTicked = days.length > 0 && days.every(r => cint(r.select));

//     frm.set_value({
//       total_minutes: sel, total_hours: fmt(sel),
//       opening_minutes: opening, available_minutes: avail,
//       already_granted: granted,
//       comp_offs_earned: earned, comp_offs_to_allocate: allocate,
//       used_minutes: allocate * 480, carry_forward_minutes: carry
//     });

//     // draw the progress card straight from the numbers just calculated
//     renderProgress(frm, { avail, opening, selected: sel, granted, allocate, earned, carry, allTicked });
//     checkLimit(frm);

//     // tell the user what can be claimed and how much to select, under "Total Eligible Hours"
//     setHint(frm, 'eligible_hours', claimHint(frm));
//     markRows(frm);
//   }
// });

// // child doctype name as it exists on your site
// frappe.ui.form.on(CHILD, {
//   select(frm, cdt, cdn) {
//     const row = locals[cdt][cdn];

//     if (cint(row.select)) {
//       // the month already has the maximum comp offs: undo this tick
//       if (leftCredits(frm) === 0) {
//         frappe.model.set_value(cdt, cdn, 'select', 0);
//         frappe.msgprint({
//           title: __('Limit reached'),
//           indicator: 'orange',
//           message: __('The monthly comp off limit is already reached.')
//         });
//         return;
//       }

//       // the other days already cover what the eligible hours allow (8h or 16h): undo this tick
//       const cap = capMinutes(frm), before = pickedMinutes(frm, cdn);
//       if (cap > 0 && before >= cap) {
//         const credits = possibleCredits(frm);
//         const why = credits < leftCredits(frm)
//           ? __('Your total eligible hours are {0}, so only {1} can be claimed.',
//               [fmt(eligibleMinutes(frm)), comps(credits)])
//           : __('That is the monthly limit.');
//         frappe.model.set_value(cdt, cdn, 'select', 0);
//         frappe.msgprint({
//           title: __('No need to select more'),
//           indicator: 'orange',
//           message: __('You already have {0} selected, which covers {1} ({2}). {3} No need to select more days.',
//             [fmt(before), comps(credits), fmt(cap), why])
//         });
//         return;
//       }
//     }

//     markRows(frm);
//     frm.trigger('recalculate');

//     // a bigger day was added later, so a smaller one may not be needed any more
//     const extra = cint(row.select) && unneededRow(frm);
//     if (extra) {
//       frappe.show_alert({
//         message: __('Row {0} is no longer needed. Please untick it.', [extra.idx]),
//         indicator: 'orange'
//       }, 7);
//     }
//   },
//   reason(frm) {
//     markRows(frm);
//   }
// });





// ---------- styles (added once) ----------
if (!document.getElementById('ehc-style')) {
  $('<style id="ehc-style">' + `
    /* hide Frappe's built-in row checkbox in the Days table (it only deletes rows) */
    .hide-row-check .grid-row-check, .hide-row-check .row-check { display: none !important; }

    /* Select column: the same square checkbox look in every state */
    .ehc-grid .grid-static-col[data-fieldname="select"] { text-align: center; cursor: pointer; }
    .ehc-grid .grid-static-col[data-fieldname="select"] input[type="checkbox"] {
      -webkit-appearance: none; appearance: none;
      width: 20px !important; height: 20px !important; min-width: 20px; min-height: 20px;
      aspect-ratio: 1 / 1; margin: 0 !important; padding: 0 !important; box-sizing: border-box;
      display: inline-block; vertical-align: middle; position: relative;
      border: 2px solid #9aa5b1 !important; border-radius: 6px !important;
      background: var(--control-bg, #fff) !important; background-image: none !important;
      box-shadow: none !important; opacity: 1 !important; cursor: pointer; transition: all .15s;
    }
    .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-selected,
    .ehc-grid .grid-static-col[data-fieldname="select"] input[type="checkbox"]:checked {
      background: #2490ef !important; border-color: #2490ef !important;
    }
    .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-selected::after,
    .ehc-grid .grid-static-col[data-fieldname="select"] input[type="checkbox"]:checked::after {
      content: ''; position: absolute; left: 5px; top: 1px; width: 5px; height: 10px;
      border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg);
    }
    /* the static picture passes the click to the cell */
    .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-selected,
    .ehc-grid .grid-static-col[data-fieldname="select"] input.disabled-deselected {
      pointer-events: none;
    }
    .ehc-grid:not(.ehc-locked) .grid-static-col[data-fieldname="select"]:hover input.disabled-deselected {
      border-color: #2490ef !important;
    }
    .ehc-grid.ehc-locked .grid-static-col[data-fieldname="select"] { cursor: default; }
    .ehc-grid.ehc-locked .grid-static-col[data-fieldname="select"] input { opacity: .55 !important; }

    /* text inside the empty Reason cell of a ticked day */
    .ehc-grid .grid-row.ehc-need-reason .grid-static-col[data-fieldname="reason"] .static-area::after {
      content: '* Reason required'; color: #dc2626; font-size: 12px;
    }
    /* red star on the Reason column heading */
    .ehc-grid:not(.ehc-locked) .grid-heading-row .grid-static-col[data-fieldname="reason"] .static-area::after {
      content: ' *'; color: #dc2626;
    }

    /* a ticked day without a reason: the reason cell turns red */
    .ehc-grid .grid-row.ehc-need-reason .grid-static-col[data-fieldname="reason"] {
      background: rgba(220,38,38,.08) !important;
      box-shadow: inset 0 0 0 1.5px rgba(220,38,38,.5);
    }

    /* enough days selected: the other days are greyed out */
    .ehc-grid .grid-row.ehc-full .grid-static-col[data-fieldname="select"] { cursor: not-allowed; }
    .ehc-grid .grid-row.ehc-full .grid-static-col[data-fieldname="select"] input[type="checkbox"] {
      opacity: .35 !important; background: var(--border-color) !important;
    }

    /* progress card */
    .ehc-card { background: var(--card-bg); border: 1px solid var(--border-color);
      border-radius: 12px; padding: 16px 18px; }
    .ehc-top { display: flex; justify-content: space-between; align-items: center;
      flex-wrap: wrap; gap: 8px; }
    .ehc-title { font-size: 12px; font-weight: 600; letter-spacing: .04em;
      text-transform: uppercase; color: var(--text-muted); }
    .ehc-badge { padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; }
    .ehc-badge.ok    { background: rgba(22,163,74,.14);  color: #16a34a; }
    .ehc-badge.info  { background: rgba(36,144,239,.14); color: #2490ef; }
    .ehc-badge.warn  { background: rgba(245,158,11,.16); color: #d97706; }
    .ehc-badge.stop  { background: rgba(220,38,38,.14);  color: #dc2626; }
    .ehc-badge.muted { background: var(--border-color);  color: var(--text-muted); }
    .ehc-main { display: flex; align-items: baseline; gap: 10px; margin: 10px 0 12px; }
    .ehc-count { font-size: 34px; font-weight: 700; line-height: 1; }
    .ehc-count small { font-size: 18px; color: var(--text-muted); font-weight: 600; }
    .ehc-unit { color: var(--text-muted); font-size: 13px; }
    .ehc-bar { position: relative; display: flex; height: 14px; border-radius: 999px;
      background: var(--border-color); overflow: hidden; }
    .ehc-seg { height: 100%; transition: width .4s ease; }
    .ehc-seg.earlier     { background: linear-gradient(90deg, #1b5e20, #2e7d32); }
    .ehc-seg.credit-ok   { background: linear-gradient(90deg, #16a34a, #4ade80); }
    .ehc-seg.credit-wait { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
    .ehc-seg.part        { background: linear-gradient(90deg, #2490ef, #60a5fa); }
    .ehc-mid { position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; background: var(--card-bg); }
    .ehc-ticks { display: flex; margin-top: 6px; font-size: 12px; color: var(--text-muted); }
    .ehc-ticks span { flex: 1; }
    .ehc-ticks span.done { color: var(--text-color); font-weight: 600; }
    .ehc-legend { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 8px;
      font-size: 11px; color: var(--text-muted); }
    .ehc-dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 5px; }
    .ehc-dot.earlier { background: #2e7d32; }
    .ehc-dot.credit-ok { background: #16a34a; }
    .ehc-dot.credit-wait { background: #f59e0b; }
    .ehc-dot.part { background: #2490ef; }
    .ehc-msg { font-size: 14px; margin: 12px 0 12px; }

    /* hours calculation: total - used = left over */
    .ehc-flow { display: flex; align-items: stretch; flex-wrap: wrap; gap: 8px;
      border-top: 1px dashed var(--border-color); padding-top: 12px; }
    .ehc-box { flex: 1; min-width: 130px; background: var(--control-bg);
      border-radius: 10px; padding: 8px 12px; text-align: center; }
    .ehc-box b { display: block; font-size: 17px; }
    .ehc-box span { display: block; font-size: 11px; color: var(--text-muted); }
    .ehc-op { align-self: center; font-size: 20px; font-weight: 600; color: var(--text-muted); }
  ` + '</style>').appendTo(document.head);
}

// path to the Python file of this doctype (keep the one that works on your site)
const API = 'overtime.overtime.doctype.extra_hour_claim.extra_hour_claim.';
const CHILD = 'Comp Off Claim Day';

const MAX_PER_MONTH = 2;
const fmt = m => `${Math.floor(m / 60)}h ${m % 60}m`;
const num = v => parseInt(v, 10) || 0;
const comps = n => `${n} comp off${n === 1 ? '' : 's'}`;

// the Fetch button and the day ticks work only on a new, unsaved claim
const fetchLocked = frm => !frm.is_new() || frm.doc.docstatus !== 0;

const grantedOf = frm => parseFloat(frm.doc.already_granted) || 0;

// comp offs still possible this month (2 minus those already earned)
const leftCredits = frm => Math.max(0, MAX_PER_MONTH - grantedOf(frm));

// all fetched days plus hours left from an earlier claim of this month
const eligibleMinutes = frm => num(frm.doc.opening_minutes) +
  (frm.doc.days || []).reduce((s, r) => s + num(r.counted_minutes), 0);

// comp offs this claim can really give: limited by the monthly limit AND by the eligible hours
const possibleCredits = frm => Math.min(leftCredits(frm), Math.floor(eligibleMinutes(frm) / 480));

// hours worth selecting: 16h, 8h or 0 (0 = no row limit applies)
const capMinutes = frm => possibleCredits(frm) * 480;

// leftover hours + ticked days (optionally ignoring one row)
const pickedMinutes = (frm, skip) => num(frm.doc.opening_minutes) +
  (frm.doc.days || []).filter(r => cint(r.select) && r.name !== skip)
    .reduce((s, r) => s + num(r.counted_minutes), 0);

// a ticked day that is not needed because the others already reach the limit
function unneededRow(frm) {
  const cap = capMinutes(frm);
  if (!cap) return null;
  const total = pickedMinutes(frm);
  return (frm.doc.days || []).filter(r => cint(r.select))
    .sort((a, b) => num(a.counted_minutes) - num(b.counted_minutes))
    .find(r => total - num(r.counted_minutes) >= cap) || null;
}

// the line under "Total Eligible Hours": what can be claimed and how much to select
function claimHint(frm) {
  if (fetchLocked(frm)) return '';
  const month = frm.doc.claim_month || 'this month';
  const left = leftCredits(frm), poss = possibleCredits(frm), el = eligibleMinutes(frm);
  const opening = num(frm.doc.opening_minutes);
  const incl = opening ? ` (includes ${fmt(opening)} left from your earlier claim)` : '';

  if (left === 0) return `The monthly limit is already reached for ${month}.`;
  if (!(frm.doc.days || []).length && !opening)
    return `You can claim up to ${comps(left)} (${fmt(left * 480)}) for ${month}.`;
  if (poss === 0)
    return `Eligible hours ${fmt(el)}${incl} are below 8h 0m, so no comp off can be claimed from ${month}.`;
  if (poss < left)
    return `Eligible hours ${fmt(el)}${incl} allow ${comps(poss)}. Select days up to ${fmt(poss * 480)}.`;
  return `You can claim up to ${comps(left)}. Select days up to ${fmt(left * 480)}.`;
}

// where the claim stands: new, applied (waiting), approved, rejected or cancelled
function claimStatus(frm) {
  if (frm.is_new()) return { key: 'new', label: 'Not applied yet', cls: 'info' };
  if (frm.doc.docstatus === 1) return { key: 'approved', label: 'Approved · credited', cls: 'ok' };
  if (frm.doc.docstatus === 2) return { key: 'cancelled', label: 'Cancelled', cls: 'muted' };
  const st = (frm.doc.workflow_state || '').trim();
  if (/reject/i.test(st)) return { key: 'rejected', label: st || 'Rejected', cls: 'stop' };
  return { key: 'applied', label: `${st || 'Applied'} · waiting for approval`, cls: 'warn' };
}

// shows or clears the coloured message at the top of the form
function showBanner(frm, html, color) {
  frm.layout.show_message();                       // clears the previous message
  if (html) frm.layout.show_message(html, color, true);
}

// red banner as soon as the selected month already has the maximum comp offs
function checkLimit(frm) {
  if (frm.doc.docstatus === 0 && frm.doc.claim_month && grantedOf(frm) >= MAX_PER_MONTH) {
    showBanner(frm,
      `<b>Limit reached:</b> you have already claimed ${MAX_PER_MONTH} comp offs for ` +
      `${frm.doc.claim_month}, which is the maximum per month. Please choose another month.`, 'red');
  } else {
    showBanner(frm, '');
  }
}

// red Reason cell for ticked days without a reason; grey checkboxes once enough days are selected
function markRows(frm) {
  const grid = frm.get_field('days').grid;
  const cap = capMinutes(frm);
  const full = !fetchLocked(frm) &&
    (leftCredits(frm) === 0 || (cap > 0 && pickedMinutes(frm) >= cap));
  (grid.grid_rows || []).forEach(gr => {
    if (!gr || !gr.doc || !gr.row) return;
    const on = cint(gr.doc.select);
    gr.row.toggleClass('ehc-need-reason', !!on && !(gr.doc.reason || '').trim());
    gr.row.toggleClass('ehc-full', full && !on);
  });
}

// sets a field description only when it really changes (avoids needless redraws)
function setHint(frm, fieldname, text) {
  const f = frm.fields_dict[fieldname];
  if (f && (f.df.description || '') !== text) frm.set_df_property(fieldname, 'description', text);
}

// draws the progress card from numbers passed in, so it never shows stale values
function renderProgress(frm, s) {
  const status = claimStatus(frm);
  const month = frm.doc.claim_month || 'this month';
  const counts = !['rejected', 'cancelled'].includes(status.key);   // does this claim count?

  const e = Math.min(MAX_PER_MONTH, s.granted);                      // earned earlier this month
  const c = counts ? Math.min(s.allocate, MAX_PER_MONTH - e) : 0;    // credited by this claim
  const p = (counts && e + c < MAX_PER_MONTH)                        // hours toward the next one
    ? Math.min(1, Math.max(0, (s.avail - c * 480) / 480)) : 0;

  const unit = 100 / MAX_PER_MONTH;
  const creditCls = status.key === 'applied' ? 'credit-wait' : 'credit-ok';

  let badge = status;
  if (status.key === 'new' && e >= MAX_PER_MONTH) badge = { label: 'Monthly limit reached', cls: 'stop' };

  // labels under each half of the bar
  let ticks = '';
  for (let i = 0; i < MAX_PER_MONTH; i++) {
    const done = i < e + c;
    const part = !done && i === e + c && p > 0;
    ticks += `<span class="${done ? 'done' : ''}">${done ? '&#10003; ' : ''}Comp off ${i + 1}` +
      `${part ? ` &middot; ${Math.round(p * 100)}%` : ''}</span>`;
  }

  // small legend, only for the colours that are on the bar
  const legend = [
    e > 0 ? ['earlier', 'Earned earlier'] : null,
    c > 0 ? [creditCls, 'This claim'] : null,
    p > 0 ? ['part', 'In progress'] : null
  ].filter(Boolean).map(([k, t]) => `<span><i class="ehc-dot ${k}"></i>${t}</span>`).join('');

  const need = fmt(Math.max(0, 480 - s.avail));
  let msg;
  if (status.key === 'approved') {
    msg = `<b>${comps(c)}</b> credited to the leave balance.`;
  } else if (status.key === 'applied') {
    msg = `<b>${comps(c)}</b> will be credited once this claim is approved.`;
  } else if (status.key === 'rejected') {
    msg = 'This claim was rejected, so no comp off is credited. Its days can be claimed again in a new claim.';
  } else if (status.key === 'cancelled') {
    msg = 'This claim was cancelled, so no comp off is credited.';
  } else if (e >= MAX_PER_MONTH) {
    msg = 'No more comp offs can be added for this month.';
  } else if (c > 0) {
    msg = `This claim will credit <b>${comps(c)}</b>.`;
    if (e + c >= MAX_PER_MONTH) {
      msg += ' Monthly limit reached, no need to select more days.';
    } else if (s.allTicked) {
      msg += ` All your eligible days are selected. The remaining ${fmt(s.carry)} is not enough for another comp off.`;
    } else if (possibleCredits(frm) <= c) {
      msg += ` Your eligible hours allow only ${comps(possibleCredits(frm))}, so no need to select more days.`;
    }
  } else if (s.allTicked) {
    msg = `All your eligible days are selected, but ${need} is still missing for the next comp off, ` +
      'so nothing can be claimed from this month.';
  } else {
    msg = `${need} more needed for the next comp off. Tick the days below to add hours.`;
  }
  if (counts && s.earned > s.allocate) {
    msg += ` (The limit is ${MAX_PER_MONTH} per month, so the extra hours are not credited.)`;
  }

  // how the hours are used: total - used for comp offs = left over (not carried to next month)
  const detail = s.opening
    ? `${fmt(s.selected)} selected + ${fmt(s.opening)} left from your earlier claim this month`
    : 'from the selected days';
  let calc = '';
  if (counts && c > 0) {
    calc = `
      <div class="ehc-flow">
        <div class="ehc-box"><b>${fmt(s.avail)}</b><span>Total hours</span><span>${detail}</span></div>
        <div class="ehc-op">&minus;</div>
        <div class="ehc-box"><b>${fmt(c * 480)}</b><span>Used for ${comps(c)}</span></div>
        <div class="ehc-op">=</div>
        <div class="ehc-box"><b>${fmt(s.carry)}</b><span>${s.carry > 0 ? 'Left over &middot; not carried to next month' : 'Nothing left over'}</span></div>
      </div>`;
  } else if (counts && s.avail > 0) {
    calc = `
      <div class="ehc-flow">
        <div class="ehc-box"><b>${fmt(s.avail)}</b><span>Hours collected so far</span><span>${detail}</span></div>
      </div>`;
  }

  frm.fields_dict.progress_html.$wrapper.html(`
    <div class="ehc-card">
      <div class="ehc-top">
        <span class="ehc-title">Comp offs &middot; ${month}</span>
        <span class="ehc-badge ${badge.cls}">${badge.label}</span>
      </div>
      <div class="ehc-main">
        <span class="ehc-count">${e + c}<small> / ${MAX_PER_MONTH}</small></span>
        <span class="ehc-unit">comp offs this month</span>
      </div>
      <div class="ehc-bar">
        <div class="ehc-seg earlier" style="width:${e * unit}%"></div>
        <div class="ehc-seg ${creditCls}" style="width:${c * unit}%"></div>
        <div class="ehc-seg part" style="width:${p * unit}%"></div>
        <div class="ehc-mid"></div>
      </div>
      <div class="ehc-ticks">${ticks}</div>
      ${legend ? `<div class="ehc-legend">${legend}</div>` : ''}
      <div class="ehc-msg">${msg}</div>
      ${calc}
    </div>`);
}

// loads the hours left from an earlier claim of this month and the comp offs already earned
function loadStatus(frm) {
  const parts = (frm.doc.claim_month || '').split(' ');
  if (frm.doc.docstatus !== 0 || !frm.doc.employee || parts.length < 2) return;
  frappe.call({
    method: API + 'get_claim_status',
    args: { employee: frm.doc.employee, month: parts[0], year: parts[1], exclude: frm.doc.name },
    callback(r) {
      frm.doc.opening_minutes = num(r.message.opening_minutes);
      frm.doc.already_granted = parseFloat(r.message.already_granted) || 0;
      frm.trigger('recalculate');
    }
  });
}

// one click on the Select picture ticks or unticks the day
function bindTickClick(frm) {
  const wrapper = frm.get_field('days').grid.wrapper[0];
  if (!wrapper || wrapper.dataset.ehcBound) return;
  wrapper.dataset.ehcBound = '1';
  wrapper.addEventListener('click', e => {
    const t = e.target;

    // the real checkbox of an opened row works by itself, so leave it alone
    if (t.tagName === 'INPUT' && t.type === 'checkbox' && !t.disabled) return;

    const cell = t.closest && t.closest('.grid-static-col[data-fieldname="select"]');
    const rowEl = cell && cell.closest('.grid-row');
    const name = rowEl && rowEl.getAttribute('data-name');
    if (!cell || !name) return;                                        // ignore the header row

    e.preventDefault();
    e.stopPropagation();                                               // do not open the row
    if (fetchLocked(frm)) return;

    const row = locals[CHILD] && locals[CHILD][name];
    if (row) frappe.model.set_value(CHILD, name, 'select', cint(row.select) ? 0 : 1);
  }, true);                                                            // capture: runs before Frappe's own click
}

frappe.ui.form.on('Extra hour Claim', {
  onload(frm) {
    // last 12 months, current month first (change 12 to allow more)
    const opts = [];
    for (let i = 0; i < 12; i++) opts.push(moment().subtract(i, 'months').format('MMMM YYYY'));
    if (frm.doc.claim_month && !opts.includes(frm.doc.claim_month)) opts.push(frm.doc.claim_month);
    frm.set_df_property('claim_month', 'options', opts.join('\n'));
    if (frm.is_new() && !frm.doc.claim_month) frm.set_value('claim_month', opts[0]);
  },

  refresh(frm) {
    // stops Frappe from trying to cancel the Attendance records when this claim is cancelled
    frm.ignore_doctypes_on_cancel_all = ['Attendance'];

    // short instruction under the table
    if (!fetchLocked(frm)) {
      setHint(frm, 'days', 'Tick a day to claim it, then click its Reason cell and type the reason. ' +
        'A ticked day without a reason shows a red Reason cell.');
    }

    // rows come only from "Fetch Eligible Days": no manual add/delete, no extra checkbox
    const grid = frm.get_field('days').grid;
    grid.cannot_add_rows = true;
    grid.cannot_delete_rows = true;
    grid.wrapper.addClass('hide-row-check ehc-grid').toggleClass('ehc-locked', fetchLocked(frm));
    grid.wrapper.find('.grid-add-row, .grid-remove-rows').hide();
    frm.refresh_field('days');
    bindTickClick(frm);
    markRows(frm);

    // the Fetch button sits below Leave Type and is disabled once the claim is applied (saved)
    const fetchField = frm.get_field('fetch_days');
    if (fetchField && fetchField.$input) {
      fetchField.$input.removeClass('btn-default').addClass('btn-primary btn-sm')
        .prop('disabled', fetchLocked(frm));
    }

    // employee and claim month cannot be changed once the claim is applied (saved)
    frm.toggle_enable(['employee', 'claim_month'], !fetchLocked(frm));

    // draw the progress card from the saved values when the form opens
    renderProgress(frm, {
      avail: num(frm.doc.available_minutes),
      opening: num(frm.doc.opening_minutes),
      selected: num(frm.doc.total_minutes),
      granted: parseFloat(frm.doc.already_granted) || 0,
      allocate: parseFloat(frm.doc.comp_offs_to_allocate) || 0,
      earned: num(frm.doc.comp_offs_earned),
      carry: num(frm.doc.carry_forward_minutes),
      allTicked: false
    });
    checkLimit(frm);
    setHint(frm, 'eligible_hours', claimHint(frm));
    if (frm.is_new()) loadStatus(frm);
  },

  // click on the "Fetch Eligible Days" button (field name: fetch_days)
  fetch_days(frm) {
    if (fetchLocked(frm)) return;
    if (!frm.doc.employee || !frm.doc.claim_month)
      return frappe.msgprint(__('Select employee and claim month first.'));
    if (leftCredits(frm) === 0)
      return frappe.msgprint(__('You have already claimed {0} comp offs for {1}. Please choose another month.',
        [MAX_PER_MONTH, frm.doc.claim_month]));

    frappe.call({
      method: API + 'get_eligible_overtime_days',
      args: { employee: frm.doc.employee, month: frm.doc.month, year: frm.doc.year, exclude: frm.doc.name },
      callback(r) {
        const res = r.message;
        frm.clear_table('days');
        res.days.forEach(d => frm.add_child('days', Object.assign({ select: 0 }, d)));
        frm.refresh_field('days');

        // total of all fetched days (ticked or not)
        const eligible = res.days.reduce((s, d) => s + num(d.counted_minutes), 0);
        frm.set_value('eligible_hours', fmt(eligible));

        frm.doc.opening_minutes = num(res.opening_minutes);
        frm.doc.already_granted = parseFloat(res.already_granted) || 0;
        frm.trigger('recalculate');

        if (!res.days.length) {
          // nothing was found
          frappe.show_alert({
            message: __('No unclaimed overtime days (more than 1 hour) found in {0}.', [frm.doc.claim_month]),
            indicator: 'orange'
          }, 7);
        } else if (leftCredits(frm) > 0 && possibleCredits(frm) === 0) {
          // days found, but not enough hours for even one comp off
          frappe.show_alert({
            message: __('Your eligible hours ({0}) are below 8h 0m, so no comp off can be claimed for {1}.',
              [fmt(eligibleMinutes(frm)), frm.doc.claim_month]),
            indicator: 'orange'
          }, 9);
        }
      }
    });
  },

  employee(frm) { frm.trigger('reset_days'); },

  validate(frm) {
    // a reason is mandatory, but only for ticked rows
    const missing = (frm.doc.days || []).filter(r => r.select && !(r.reason || '').trim());
    if (missing.length) {
      markRows(frm);
      frappe.msgprint({
        title: __('Reason needed'),
        indicator: 'red',
        message: __('Please give a reason for each ticked day. Missing in row(s): {0}',
          [missing.map(r => r.idx).join(', ')])
      });
      frappe.validated = false;
    }
  },

  claim_month(frm) {
    const parts = (frm.doc.claim_month || '').split(' ');
    frm.set_value({ month: parts[0], year: parseInt(parts[1], 10) || 0 });
    frm.trigger('reset_days');
  },

  reset_days(frm) {
    frm.clear_table('days');
    frm.set_value('eligible_hours', '');
    frm.refresh_field('days');
    frm.doc.opening_minutes = 0;
    frm.doc.already_granted = 0;
    frm.trigger('recalculate');
    loadStatus(frm);
  },

  recalculate(frm) {
    // num() makes sure minutes are added as numbers, never joined as text
    const days = frm.doc.days || [];
    const sel = days.filter(r => r.select).reduce((s, r) => s + num(r.counted_minutes), 0);
    const opening = num(frm.doc.opening_minutes);
    const granted = parseFloat(frm.doc.already_granted) || 0;
    const avail = sel + opening;
    const earned = Math.floor(avail / 480);
    const allocate = Math.max(0, Math.min(earned, MAX_PER_MONTH - granted));
    const carry = avail - allocate * 480;
    const allTicked = days.length > 0 && days.every(r => cint(r.select));

    frm.set_value({
      total_minutes: sel, total_hours: fmt(sel),
      opening_minutes: opening, available_minutes: avail,
      already_granted: granted,
      comp_offs_earned: earned, comp_offs_to_allocate: allocate,
      used_minutes: allocate * 480, carry_forward_minutes: carry
    });

    // draw the progress card straight from the numbers just calculated
    renderProgress(frm, { avail, opening, selected: sel, granted, allocate, earned, carry, allTicked });
    checkLimit(frm);

    // tell the user what can be claimed and how much to select, under "Total Eligible Hours"
    setHint(frm, 'eligible_hours', claimHint(frm));
    markRows(frm);
  }
});

// child doctype name as it exists on your site
frappe.ui.form.on(CHILD, {
  select(frm, cdt, cdn) {
    const row = locals[cdt][cdn];

    if (cint(row.select)) {
      // the month already has the maximum comp offs: undo this tick
      if (leftCredits(frm) === 0) {
        frappe.model.set_value(cdt, cdn, 'select', 0);
        frappe.msgprint({
          title: __('Limit reached'),
          indicator: 'orange',
          message: __('The monthly comp off limit is already reached.')
        });
        return;
      }

      // the other days already cover what the eligible hours allow (8h or 16h): undo this tick
      const cap = capMinutes(frm), before = pickedMinutes(frm, cdn);
      if (cap > 0 && before >= cap) {
        const credits = possibleCredits(frm);
        const why = credits < leftCredits(frm)
          ? __('Your total eligible hours are {0}, so only {1} can be claimed.',
              [fmt(eligibleMinutes(frm)), comps(credits)])
          : __('That is the monthly limit.');
        frappe.model.set_value(cdt, cdn, 'select', 0);
        frappe.msgprint({
          title: __('No need to select more'),
          indicator: 'orange',
          message: __('You already have {0} selected, which covers {1} ({2}). {3} No need to select more days.',
            [fmt(before), comps(credits), fmt(cap), why])
        });
        return;
      }
    }

    markRows(frm);
    frm.trigger('recalculate');

    // a bigger day was added later, so a smaller one may not be needed any more
    const extra = cint(row.select) && unneededRow(frm);
    if (extra) {
      frappe.show_alert({
        message: __('Row {0} is no longer needed. Please untick it.', [extra.idx]),
        indicator: 'orange'
      }, 7);
    }
  },
  reason(frm) {
    markRows(frm);
  }
});