// apps/web/src/utils/printLoginSlips.ts
// Prints one cut-out slip per student with everything they need for the
// "My school" login: school code, class, section, roll number and their
// own student code. Teachers hand these out (or send them to parents).

export type LoginSlipStudent = { name: string; grade: string; section: string; roll?: string; linkCode?: string };

const esc = (v: string | undefined | null) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

export function printLoginSlips(schoolName: string, schoolCode: string, students: LoginSlipStudent[]): string | null {
  const ready = students.filter((s) => s.linkCode && s.roll);
  if (!ready.length) return 'Add a roll number for each student first. Students without a roll number cannot use the school login.';
  const site = window.location.origin;
  const slips = ready
    .map(
      (s) => `<div class="slip">
  <div class="head"><b>Medhā</b> · ${esc(schoolName)}</div>
  <div class="name">${esc(s.name)}</div>
  <table>
    <tr><td>School code</td><td class="v">${esc(schoolCode)}</td></tr>
    <tr><td>Class</td><td class="v">${esc(s.grade)}</td></tr>
    <tr><td>Section</td><td class="v">${esc(s.section) || '—'}</td></tr>
    <tr><td>Roll number</td><td class="v">${esc(s.roll)}</td></tr>
    <tr><td>Student code</td><td class="v code">${esc(s.linkCode)}</td></tr>
  </table>
  <div class="how">Go to ${esc(site)} → Student login → <b>My school</b>. Keep your student code secret.</div>
</div>`,
    )
    .join('');
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Medhā login slips — ${esc(schoolName)}</title>
<style>
  @page { size: A4; margin: 10mm; }
  body { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; margin: 0; color: #1f2d30; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; }
  .slip { border: 1.5px dashed #8aa3a6; border-radius: 4mm; padding: 4mm 5mm; break-inside: avoid; }
  .head { font-size: 11px; color: #087f83; }
  .name { font-size: 17px; font-weight: 700; margin: 1.5mm 0 2mm; }
  table { border-collapse: collapse; width: 100%; font-size: 13px; }
  td { padding: 0.8mm 0; } td.v { font-weight: 700; text-align: right; }
  td.code { font-family: ui-monospace, Consolas, monospace; font-size: 16px; letter-spacing: 1.5px; }
  .how { font-size: 10px; color: #54686b; margin-top: 2mm; }
</style></head><body><div class="grid">${slips}</div>
<script>window.onload = function () { window.print(); };</script></body></html>`;
  const w = window.open('', '_blank');
  if (!w) return 'Please allow pop-ups for this site to print the login slips.';
  w.document.open();
  w.document.write(html);
  w.document.close();
  const skipped = students.length - ready.length;
  return skipped ? `${skipped} student${skipped === 1 ? ' has' : 's have'} no roll number, so no slip was printed for them.` : null;
}
