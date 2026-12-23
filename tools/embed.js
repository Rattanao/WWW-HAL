// โหลดในทุกเครื่องมือ (ใส่ไว้ใน <head>) เพื่อเพิ่มของที่เว็บรวมต้องการโดยไม่แก้โค้ดต้นฉบับ:
//  1. แสดงในเว็บรวม: ซ่อนหัว/ท้ายของเครื่องมือ ใช้ธีมสว่าง
//  2. ปุ่ม "ลบไฟล์" ข้างปุ่มประมวลผล สำหรับเครื่องมือที่ยังไม่มี
//  3. ตรวจการเข้าสู่ระบบ (auth.js) เมื่อเว็บถูกล็อค
//  4. ปุ่ม Download / Save อยู่ซ้ายสุดของแถว เป็นปุ่มนูนสามมิติ

// โหลดแบบ synchronous ระหว่างอ่าน <head> เพื่อให้ตรวจก่อนหน้าเครื่องมือแสดง
document.write('<script src="auth.js"><\/script><script>HAL_AUTH.guard()<\/script>');

(function () {
  const root = document.documentElement;
  if (window.self !== window.top) {
    root.classList.add("embedded");
    root.setAttribute("data-theme", "light");
  }

  const style = document.createElement("style");
  style.textContent = `
    html.embedded body>header, html.embedded body>footer { display: none !important; }
    html.embedded body { background: #fff !important; }
    html.embedded main { max-width: none !important; padding: 18px 20px 28px !important; }
    html.embedded .wrap { max-width: none !important; }
    .x-btns { display: flex; gap: 10px; align-items: stretch; }
    button.x-clear { font: inherit; font-weight: 600; font-size: 15px; padding: 10px 18px; border-radius: 6px; cursor: pointer;
      background: #fff !important; color: var(--navy, #1f3f94) !important; border: 1px solid var(--navy, #1f3f94) !important; white-space: nowrap; }
    button.x-clear:hover { background: #eef2fb !important; }
    /* ปุ่ม Download / Save: ปุ่มนูนสามมิติสีเขียว กดแล้วยุบลง (ผู้ใช้ 2026-12-17) */
    html.embedded button.x-dl { background: linear-gradient(180deg, #43b85c 0%, #2a8c40 55%, #1f7333 100%) !important; color: #fff !important;
      border: 1px solid #165c27 !important; border-radius: 9px !important; font-weight: 700 !important; letter-spacing: .2px;
      text-shadow: 0 1px 1px rgba(0,0,0,.35); cursor: pointer; position: relative; top: 0; margin-bottom: 5px;
      box-shadow: 0 5px 0 #11461e, 0 8px 12px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.45), inset 0 -2px 0 rgba(0,0,0,.12) !important;
      transition: top .07s, box-shadow .07s, filter .15s; }
    html.embedded button.x-dl:hover:not(:disabled) { filter: brightness(1.08); top: -1px;
      box-shadow: 0 6px 0 #11461e, 0 10px 14px rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.5), inset 0 -2px 0 rgba(0,0,0,.12) !important; }
    html.embedded button.x-dl:active:not(:disabled) { top: 5px;
      box-shadow: 0 0 0 #11461e, 0 2px 4px rgba(0,0,0,.3), inset 0 2px 3px rgba(0,0,0,.25) !important; }
    html.embedded button.x-dl:disabled { background: linear-gradient(180deg, #d5d9d6, #b9bfbb) !important; color: #6b726d !important;
      border-color: #9aa19c !important; text-shadow: none; cursor: not-allowed; box-shadow: 0 5px 0 #8c938e, 0 6px 8px rgba(0,0,0,.15) !important; }
    html.embedded button.x-dl { margin-left: 0 !important; }   /* NSW_E-DO: #dl { margin-left: auto } would push it right */
    html.embedded .x-dl-left { justify-content: flex-start !important; gap: 14px; }

    /* NSW_E-DO: dd/mm/yyyy date box, same as DO */
    html.x-dmy .dmy { position: relative; display: inline-flex; align-items: center; gap: 4px; }
    html.x-dmy .dmy input[type=text] { font: inherit; width: 8em; padding: 6px 9px; border-radius: 6px; }
    html.x-dmy .dmy input.dmy-real { position: absolute; left: 0; bottom: 0; width: 1px; height: 1px; opacity: 0; pointer-events: none; padding: 0; border: 0 !important; }
    html.x-dmy .dmy-cal { border: 1px solid var(--line, #d5dae3); background: #fff; border-radius: 8px; cursor: pointer; font-size: 16px; padding: 6px 8px; line-height: 1; }
    html.x-dmy .dmy input.bad-date { border-color: #c62828 !important; color: #c62828; }

    /* ตัวหนังสือเล็กลง ให้ดูไม่รก (ทุกเครื่องมือในเว็บรวม) */
    [hidden] { display: none !important; }   /* e.g. Bayplan .job { display: flex } would show an empty "Job file" */
    .stepnav a.on { color: #fff !important; }   /* DO ① CHECK DEM → ② DO step bar: current step stays white on navy */
    html.compact body { font-size: 14px; }
    html.compact .card { padding: 14px 16px; }
    html.compact label.t { font-size: 14px; margin-bottom: 4px; }
    html.compact label.t small { font-size: 12.5px; }
    html.compact .drop { font-size: 14px; padding: 8px 12px; min-height: 42px; }
    html.compact input[type=text], html.compact select { font-size: 14px; padding: 6px 9px; }
    html.compact button { font-size: 14px; padding: 8px 16px; }
    html.compact button.small { font-size: 12.5px; padding: 5px 10px; }
    html.compact .inputs, html.compact .staff { gap: 10px; }
    html.compact .staff { margin-top: 10px; }
    html.compact .rules { font-size: 12.5px; line-height: 1.5; }
    html.compact .hint, html.compact .msg { font-size: 13.5px; }
    html.compact .info div { padding: 6px 12px; font-size: 13.5px; }
    html.compact table { font-size: 13.5px; }
    html.compact th { padding: 7px 8px; }
    html.compact td { padding: 5px 8px; }
    html.compact tr.bls td { font-size: 12px; }
    /* หัวข้อช่องที่ต้นฉบับเป็นสีดำ (Change Status, MMAN LCH, Revised Temp) ให้เป็นสีส้มเหมือนเครื่องมืออื่น */
    html.embedded label.lb, html.embedded label.head { color: #e2501f !important; }
    /* ขอบช่องกรอกที่จาง ให้เป็นสีเขียวเข้มหนา */
    html.embedded input:not([type=file]):not([type=checkbox]):not([type=radio]), html.embedded select, html.embedded textarea {
      border: 2px solid #1b5e20 !important; }
    html.embedded input:not([type=file]):not([type=checkbox]):not([type=radio]):focus, html.embedded select:focus, html.embedded textarea:focus {
      outline: 2px solid rgba(27, 94, 32, .3); outline-offset: 1px; }
  `;
  if (root.classList.contains("embedded")) root.classList.add("compact");
  document.head.appendChild(style);

  // ---- สีของเว็บรวม: ตัวหนังสือสีน้ำเงิน -> ส้ม, เส้นประ -> เขียวเข้ม, ตัวหนังสือใหญ่ -> เล็กลง ----
  // อ่าน CSS ของเครื่องมือแล้วแก้ค่าในกฎเดิม จึงใช้ได้กับทุกเครื่องมือโดยไม่แก้โค้ดต้นฉบับ
  const ORANGE = "#e2501f", GREEN = "#1b5e20";
  function restyle() {
    if (!root.classList.contains("embedded")) return;
    const rootStyle = getComputedStyle(root);
    const resolve = v => v.replace(/var\((--[\w-]+)\)/g, (m, n) => rootStyle.getPropertyValue(n).trim() || m);
    const probe = document.createElement("span");
    document.body.appendChild(probe);
    const rgb = v => { probe.style.color = ""; probe.style.color = resolve(v); return (getComputedStyle(probe).color.match(/\d+/g) || []).map(Number); };
    const isBlue = v => { const [r, g, b] = rgb(v); return b !== undefined && b > r + 30 && b >= g && r < 110; };
    const walk = rules => [...rules].forEach(r => {
      if (r.cssRules && !r.selectorText) return walk(r.cssRules);
      if (!r.style || !r.selectorText) return;
      const sel = r.selectorText, st = r.style;
      if (/prefers-color-scheme|data-theme="dark"/.test(sel)) return;
      // ปุ่มและหัวตารางเป็นตัวหนังสือบนพื้นสี ไม่เปลี่ยน
      if (st.color && !/button|\bth\b|\.btn|header|footer|\.over/.test(sel) && isBlue(st.color)) st.setProperty("color", ORANGE, "important");
      if (/dashed/.test(st.borderStyle || st.border) && !/\.over/.test(sel)) { st.setProperty("border-color", GREEN, "important"); st.setProperty("border-width", "2px", "important"); }
      const px = parseFloat(st.fontSize);
      if (/px$/.test(st.fontSize) && px >= 16 && !/header|footer|\.topbar/.test(sel)) st.setProperty("font-size", Math.round(px * 0.875 * 2) / 2 + "px");
    });
    for (const sheet of document.styleSheets) {
      if (sheet.ownerNode === style) continue;
      try { walk(sheet.cssRules); } catch (e) { /* stylesheet ของเว็บอื่น (Google Fonts) อ่านไม่ได้ */ }
    }
    probe.remove();
  }
  document.addEventListener("DOMContentLoaded", restyle);

  // ---- ปุ่มลบไฟล์ ----
  document.addEventListener("DOMContentLoaded", () => {
    // เครื่องมือมีปุ่มของตัวเองแล้ว (DO: #clear, Change Status: #clearAll)
    if (document.querySelector("#clear, #clearAll") || [...document.querySelectorAll("button")].some(b => ["ลบไฟล์", "Clear files", "Clear"].includes(b.textContent.trim()))) return;
    const run = document.querySelector("#run, #go");
    if (!run) return;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "x-clear";
    b.textContent = "Clear files";
    b.title = "Clear all files and results and start over";
    // โหลดหน้าใหม่ด้วย URL ใหม่ เพื่อไม่ให้เบราว์เซอร์คืนค่าที่กรอกไว้
    b.addEventListener("click", () => location.replace(location.pathname + "?clear=" + Date.now()));
    if (run.parentElement.classList.contains("row")) {
      run.after(b);
    } else {
      const wrap = document.createElement("div");
      wrap.className = "x-btns";
      run.replaceWith(wrap);
      wrap.append(run, b);
    }
  });

  // ---- ปุ่ม Download / Save: ย้ายไปซ้ายสุดของแถว (ถ้าแถวมีหัวข้อ ให้อยู่ถัดจากหัวข้อ) ----
  document.addEventListener("DOMContentLoaded", () => {
    if (!root.classList.contains("embedded")) return;
    const dl = [...document.querySelectorAll("button")].filter(b => /^\W*(download|save)\b/i.test(b.textContent.trim()));
    for (const b of dl.reverse()) {          // ย้อนหลัง เพื่อให้ปุ่มในแถวเดียวกันเรียงเหมือนเดิม
      b.classList.add("x-dl");
      const row = b.parentElement, head = row.querySelector(":scope > h1, :scope > h2, :scope > h3");
      if (head) { head.after(b); row.classList.add("x-dl-left"); } else row.prepend(b);
    }
  });

  // ---- NSW_E-DO: ช่องวันที่เป็น dd/mm/yyyy เสมอ + ปุ่มปฏิทิน เหมือนหน้า DO (โค้ดเดียวกับใน do.html) ----
  document.addEventListener("DOMContentLoaded", () => {
    if (!/nsw-e-do\.html$/.test(location.pathname) || document.querySelector(".dmy")) return;
    root.classList.add("x-dmy");
    (() => {
      const P = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
      const show = v => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(v || ""); return m ? `${m[3]}/${m[2]}/${m[1]}` : ""; };
      const parse = s => {
        const m = /^\s*(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})\s*$/.exec(s); if (!m) return null;
        const d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1]));
        return d.getUTCDate() === +m[1] && d.getUTCMonth() === +m[2] - 1 ? d.toISOString().slice(0, 10) : null;
      };
      function dmy(inp) {
        if (inp.dataset.dmy) return; inp.dataset.dmy = "1";
        const box = document.createElement("span"), txt = document.createElement("input"), btn = document.createElement("button");
        box.className = "dmy"; txt.type = "text"; txt.placeholder = "dd/mm/yyyy"; txt.inputMode = "numeric"; txt.maxLength = 10;
        txt.autocomplete = "off"; txt.title = inp.title || "dd/mm/yyyy";
        btn.type = "button"; btn.className = "dmy-cal"; btn.title = "Calendar"; btn.innerHTML = "&#128197;";
        inp.parentNode.insertBefore(box, inp); box.append(txt, btn, inp); inp.classList.add("dmy-real"); inp.tabIndex = -1;
        if (inp.id) { const l = document.querySelector(`label[for="${inp.id}"]`); if (l) l.addEventListener("click", e => { e.preventDefault(); txt.focus(); }); }
        Object.defineProperty(inp, "value", { configurable: true, get() { return P.get.call(this); },
          set(v) { P.set.call(this, v); if (document.activeElement !== txt) txt.value = show(P.get.call(this)); } });
        txt.value = show(P.get.call(inp));
        const fire = () => { inp.dispatchEvent(new Event("input", { bubbles: true })); inp.dispatchEvent(new Event("change", { bubbles: true })); };
        txt.addEventListener("input", e => {
          if (e.inputType && e.inputType.startsWith("insert") && /^[\d\/]*$/.test(txt.value) && !txt.value.includes("/")) {
            const d = txt.value.slice(0, 8);   // 19122026 -> 19/12/2026 while typing
            txt.value = d.length > 4 ? `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}` : d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
          }
          const iso = txt.value.trim() ? parse(txt.value) : "";
          txt.classList.toggle("bad-date", iso === null && txt.value.length >= 10);
          if (iso !== null && iso !== P.get.call(inp)) { P.set.call(inp, iso); fire(); }
        });
        txt.addEventListener("blur", () => { if (parse(txt.value) || !txt.value.trim()) txt.value = show(P.get.call(inp)); });
        inp.addEventListener("change", () => { if (document.activeElement !== txt) txt.value = show(P.get.call(inp)); });
        btn.addEventListener("click", () => { try { inp.showPicker(); } catch { inp.focus(); } });
      }
      const scan = n => n.querySelectorAll && n.querySelectorAll('input[type="date"]').forEach(dmy);
      scan(document);
      new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && (n.matches('input[type="date"]') ? dmy(n) : scan(n)))))
        .observe(document.body, { childList: true, subtree: true });
    })();
  });
})();
