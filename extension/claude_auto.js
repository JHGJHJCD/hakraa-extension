// הקראה אוטומטית ב-claude.ai: כשתשובה חדשה של Claude מסתיימת להיכתב — שולחים אותה לחלונית ההקראה.
// רץ רק אם המשתמש הפעיל את המתג בחלונית (ואישר גישה לאתר). תשובות ישנות שכבר היו בדף לא נקראות:
// מקריאים רק תשובה שראינו אותה נכתבת (data-is-streaming="true") ואז מסתיימת ("false").
(() => {
  if (window.__hakraaAuto) return;  // הוזרק פעמיים (רישום + הזרקה ללשונית פתוחה)
  window.__hakraaAuto = true;

  const MSG = '[data-testid="assistant-message"]';
  const writing = new Set();  // תשובות שנכתבות עכשיו
  const spoken = new Set();   // תשובות שכבר נשלחו להקראה
  const timers = new Map();
  let on = false;

  const keyOf = el => el.getAttribute("data-turn-key") || "";
  function textOf(el){
    // רק גוף התשובה — בלי שורת "חשב X שניות", בלי הכותרת הנסתרת ובלי כפתורי הפעולה
    const parts = [...el.querySelectorAll('[data-cds="Prose"]')].filter(p => !p.closest('[data-cds="TurnStatus"]'));
    return parts.map(p => p.innerText).join("\n").trim();
  }
  function finished(key){
    timers.delete(key);
    const el = [...document.querySelectorAll(MSG)].find(e => keyOf(e) === key);
    // עדיין נכתבת (או חזרה להיכתב אחרי שימוש בכלי) — מחכים לסיום הבא
    if (!el || el.getAttribute("data-is-streaming") !== "false" || spoken.has(key)) return;
    writing.delete(key);
    const text = textOf(el);
    if (!on || !text) return;
    spoken.add(key);
    try { chrome.runtime.sendMessage({hakraaAuto: text}).catch(() => {}); } catch (e) { /* התוסף עודכן — הדף ירוענן */ }
  }
  function check(el){
    const key = keyOf(el);
    if (!key || spoken.has(key)) return;
    if (el.getAttribute("data-is-streaming") === "true") {
      writing.add(key);
      clearTimeout(timers.get(key)); timers.delete(key);
    } else if (writing.has(key) && !timers.has(key)) {
      timers.set(key, setTimeout(() => finished(key), 700));  // רגע של שקט, לוודא שבאמת נגמר
    }
  }
  function scan(root){
    if (root.nodeType !== 1) return;
    if (root.matches(MSG)) check(root);
    for (const el of root.querySelectorAll(MSG)) check(el);
  }

  new MutationObserver(list => {
    for (const m of list) {
      if (m.type === "attributes") { if (m.target.matches(MSG)) check(m.target); }
      else for (const n of m.addedNodes) scan(n);
    }
  }).observe(document.documentElement, {subtree: true, childList: true, attributes: true, attributeFilter: ["data-is-streaming"]});
  scan(document.documentElement);

  chrome.storage.local.get("autoClaude").then(s => { on = !!s.autoClaude; });
  chrome.storage.onChanged.addListener((c, area) => { if (area === "local" && c.autoClaude) on = !!c.autoClaude.newValue; });
})();
