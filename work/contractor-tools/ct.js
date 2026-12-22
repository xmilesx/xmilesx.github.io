/* Shared helpers for the contractor tools. Plain script, no build. */
window.CT = (() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Numbers read from inputs never go below zero unless the caller allows it (credits)
  const n = (id, neg) => { const v = parseFloat(($(id) || {}).value); return isFinite(v) ? (neg ? v : Math.max(0, v)) : 0; };
  const money = (v, cents) => (v < 0 ? "-$" : "$") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
  const k = v => "$" + (Math.round(v / 1000)).toLocaleString("en-US") + "K";
  const fmt = (v, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const val = e => /checkbox|radio/.test(e.type) ? e.checked : e.value;
  const put = (e, v) => { if (/checkbox|radio/.test(e.type)) e.checked = !!v; else e.value = v; };
  const fields = () => [...document.querySelectorAll("input[id],select[id],textarea[id]")];

  // Local date helpers (date-only strings parse as UTC, so build them by hand)
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const parseD = s => { const [y, m, d] = String(s).split("-").map(Number); return y ? new Date(y, m - 1, d) : null; };
  const addDays = (d, x) => { const r = new Date(d); r.setDate(r.getDate() + Math.round(x)); return r; };
  const showD = d => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  // Remember inputs in this browser; "Reset to sample" puts the shipped sample back.
  function persist(key, render) {
    const defaults = {};
    fields().forEach(e => defaults[e.id] = val(e));
    try { const s = JSON.parse(localStorage.getItem(key) || "null"); if (s) fields().forEach(e => { if (e.id in s) put(e, s[e.id]); }); } catch (e) { }
    const save = () => { try { const o = {}; fields().forEach(e => o[e.id] = val(e)); localStorage.setItem(key, JSON.stringify(o)); } catch (e) { } };
    document.addEventListener("input", () => { render(); save(); });
    document.addEventListener("change", () => { render(); save(); });
    const r = $("reset");
    if (r) r.addEventListener("click", () => { fields().forEach(e => put(e, defaults[e.id])); try { localStorage.removeItem(key); } catch (e) { } render(); });
    return { apply(o) { fields().forEach(e => { if (e.id in o) put(e, o[e.id]); else if (e.type === "checkbox") e.checked = false; }); render(); save(); } };
  }

  function copy(btn, getText) {
    btn.addEventListener("click", async () => {
      const t = btn.nextElementSibling;
      try { await navigator.clipboard.writeText(getText()); if (t) t.textContent = "Copied"; }
      catch (e) { if (t) t.textContent = "Copy was blocked. Select the text and copy it by hand."; }
      setTimeout(() => { if (t) t.textContent = ""; }, 2500);
    });
  }

  // From the ballpark-generator skill: DC market 2025, total project cost
  const BASE = {
    kb: ["Kitchen + bath only", 85e3, 120e3, 175e3, "Defined scope, predictable MEP"],
    floor: ["Full floor gut (1 floor)", 120e3, 165e3, 220e3, "MEP + finishes"],
    gut2: ["Gut renovation, 2-story single family", 280e3, 380e3, 500e3, "Full MEP replacement"],
    gut3: ["Gut renovation, 3-story rowhouse", 380e3, 480e3, 650e3, "Full MEP, 3 floors"],
    gut4: ["Gut renovation, 4-story rowhouse", 480e3, 600e3, 800e3, "Full MEP, permit complexity"],
    bsmt: ["Basement finish only", 65e3, 90e3, 130e3, "No underpinning"],
    under: ["Basement underpinning + finish", 180e3, 250e3, 350e3, "Structural, staged inspections"],
    add: ["Addition (rear or up)", 220e3, 320e3, 450e3, "Zoning, structural integration"],
    hist: ["Historic restoration", 420e3, 550e3, 750e3, "HPRB compliance, material sourcing"],
    db: ["Design-build full (2-story)", 350e3, 480e3, 650e3, "Includes preconstruction coordination"]
  };

  return { $, esc, n, money, k, fmt, persist, copy, BASE, today, parseD, addDays, showD };
})();
