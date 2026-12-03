// הקראה — תוסף דפדפן. פותח את חלונית הצד ושולח אליה את הטקסט שסומן (או את כל הדף).
const MENU_SEL = "hakraa-sel", MENU_PAGE = "hakraa-page";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({id: MENU_SEL, title: "הקרא בקול", contexts: ["selection"]});
    chrome.contextMenus.create({id: MENU_PAGE, title: "הקרא את כל הדף", contexts: ["page"]});
  });
});

function selText(){ return String(getSelection()); }
function pageText(){
  const el = document.querySelector("article") || document.querySelector("main") || document.body;
  return el.innerText;
}

// הטקסט נלקח מהדף עצמו (שומר על ירידות שורה); בדפים שאי אפשר לגעת בהם — מה שהדפדפן מסר
async function grab(tab, frameId, whole){
  try {
    const [r] = await chrome.scripting.executeScript({
      target: {tabId: tab.id, frameIds: [frameId || 0]}, func: whole ? pageText : selText});
    return (r && r.result) || "";
  } catch (e) { return ""; }
}
// טקסט ממתין נשמר לפי לשונית, כדי שרק החלונית של אותה לשונית תקריא אותו.
// "pending" בלי מספר = טקסט שאין לו לשונית (לחיצה ימנית בתוך החלונית עצמה).
const pendingKey = tabId => tabId == null ? "pending" : "pending:" + tabId;
async function send(text, tabId, auto){
  if (text && text.trim()) await chrome.storage.session.set({[pendingKey(tabId)]: {text, t: Date.now(), auto: !!auto}});
}
chrome.tabs.onRemoved.addListener(tabId => chrome.storage.session.remove(pendingKey(tabId)));

// החלונית שייכת רק ללשונית שבה הפעילו אותה: אין ב-manifest חלונית כללית, ולכל לשונית נרשמת חלונית משלה.
// בלי await: sidePanel.open חייב להיקרא מיד בתוך הלחיצה.
function openPanel(tab){
  chrome.sidePanel.setOptions({tabId: tab.id, path: "reader.html?tab=" + tab.id, enabled: true}).catch(e => console.error(e));
  chrome.sidePanel.open({tabId: tab.id}).catch(e => console.error(e));
}

// ---------- הקראה אוטומטית של תשובות Claude (claude.ai) ----------
// המתג בחלונית שומר autoClaude ומבקש גישה לאתר; כאן רושמים/מסירים את הסקריפט שעוקב אחרי התשובות.
const AUTO_ID = "hakraa-claude", AUTO_ORIGIN = "https://claude.ai/*", AUTO_FILE = "claude_auto.js";
async function syncAuto(){
  try {
    const {autoClaude} = await chrome.storage.local.get("autoClaude");
    const want = !!autoClaude && await chrome.permissions.contains({origins: [AUTO_ORIGIN]});
    const have = (await chrome.scripting.getRegisteredContentScripts({ids: [AUTO_ID]})).length > 0;
    if (want && !have) {
      await chrome.scripting.registerContentScripts([{id: AUTO_ID, matches: [AUTO_ORIGIN], js: [AUTO_FILE], runAt: "document_idle"}]);
    } else if (!want && have) {
      await chrome.scripting.unregisterContentScripts({ids: [AUTO_ID]});
    }
    if (want) {
      // לשוניות של Claude שכבר פתוחות — בלי לחכות לרענון
      for (const tab of await chrome.tabs.query({url: AUTO_ORIGIN})) {
        try { await chrome.scripting.executeScript({target: {tabId: tab.id}, files: [AUTO_FILE]}); } catch (e) {}
      }
    }
  } catch (e) { console.error("syncAuto", e); }
}
chrome.runtime.onInstalled.addListener(syncAuto);  // סקריפטים רשומים נמחקים בעדכון התוסף
chrome.runtime.onStartup.addListener(syncAuto);
chrome.storage.onChanged.addListener((c, area) => { if (area === "local" && c.autoClaude) syncAuto(); });
chrome.permissions.onAdded.addListener(syncAuto);
chrome.permissions.onRemoved.addListener(syncAuto);
chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg && typeof msg.hakraaAuto === "string" && sender.tab) send(msg.hakraaAuto, sender.tab.id, true);
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  // לחיצה בתוך החלונית עצמה (או בדף בלי לשונית) — אין לשונית; מקריאים את מה שהדפדפן מסר
  if (!tab || tab.id == null || tab.id < 0) { send(info.selectionText || "", null); return; }
  openPanel(tab);
  grab(tab, info.frameId, info.menuItemId === MENU_PAGE).then(t => send(t || info.selectionText || "", tab.id));
});
chrome.action.onClicked.addListener(tab => {
  openPanel(tab);
  grab(tab, 0, false).then(t => send(t, tab.id));
});
