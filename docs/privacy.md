<div dir="rtl">

# מדיניות פרטיות – התוסף "הקראה"

עדכון אחרון: 3 בדצמבר 2026

"הקראה" הוא תוסף דפדפן שמקריא בקול טקסט שהמשתמש בוחר. למפתח התוסף אין שרת, אין מאגר נתונים ואין שום דרך לראות מה הוקרא.

## איזה מידע התוסף מטפל בו

- **הטקסט שביקשת להקריא** – טקסט שסימנת, דף שביקשת להקריא במלואו, או טקסט שהדבקת בחלונית. התוסף קורא טקסט מדף רק ברגע שלחצת על אחד מכפתורי ההקראה, ורק מהדף שבו לחצת. הוא לא עוקב אחרי הגלישה ולא קורא דפים ברקע.
- **תשובות של Claude – רק אם הפעלת זאת** – בחלונית יש מתג "הקרא לבד כל תשובה חדשה של Claude". הוא כבוי כברירת מחדל. כשמדליקים אותו הדפדפן מבקש את אישורך לגישה לאתר claude.ai בלבד, ומאותו רגע כל תשובה חדשה שמסתיימת להיכתב שם מוקראת כמו כל טקסט אחר. התוסף לא קורא שם שום דבר אחר (לא את ההודעות שלך ולא שיחות ישנות), וכיבוי המתג מפסיק זאת מיד.
- **מפתח Google (Gemini API) שהזנת** – נשמר בדפדפן שלך בלבד.
- **העדפות** – הקול והמהירות שבחרת, וההוראה להקראה אם שינית אותה ("הוראות הקראה"), נשמרות בדפדפן שלך בלבד.

## לאן המידע נשלח

- כשבוחרים באחד מ"קולות גוגל", הטקסט שביקשת להקריא, יחד עם ההוראה להקראה (ברירת המחדל או זו שכתבת), נשלח אל Google (שירות Gemini API, בכתובת generativelanguage.googleapis.com) יחד עם המפתח שלך, כדי להפוך אותו לקול. על השימוש של Google במידע חלים [תנאי Gemini API](https://ai.google.dev/gemini-api/terms) ו[מדיניות הפרטיות של Google](https://policies.google.com/privacy).
- כשבוחרים ב"קול המחשב", ההקראה נעשית בידי הדפדפן. יש דפדפנים (למשל Microsoft Edge עם הקולות המקוונים) ששולחים את הטקסט לשירות הקול של יצרן הדפדפן.
- המידע **לא** נשלח למפתח התוסף ולא לשום גורם אחר. אין פרסומות, אין סטטיסטיקות שימוש ואין מעקב.

## שמירה ומחיקה

הטקסט אינו נשמר: הוא מוחזק בזיכרון הדפדפן עד שסוגרים את החלונית או את הדפדפן. המפתח וההעדפות נשמרים בדפדפן עד שמסירים את התוסף; הסרת התוסף מוחקת אותם. אפשר להחליף את המפתח בכל רגע דרך "מפתח גוגל" בחלונית.

## מכירה ושיתוף

המידע אינו נמכר, אינו מועבר לצד שלישי (מלבד השליחה ל-Google לצורך ההקראה עצמה) ואינו משמש לשום מטרה אחרת.

## שינויים

אם משהו ישתנה באופן הטיפול במידע, הדף הזה יעודכן יחד עם הגרסה החדשה של התוסף.

## יצירת קשר

שאלות ובקשות: [פתיחת פנייה ב-GitHub](https://github.com/JHGJHJCD/hakraa-extension/issues).

</div>

---

# Privacy Policy – "Hakraa" extension

Last updated: December 3, 2026

Hakraa is a browser extension that reads aloud text the user chooses. The developer runs no server and no database, and has no way to see what was read.

## What data the extension handles

- **The text you ask it to read** – text you selected, a page you asked to have read in full, or text you pasted into the panel. The extension reads text from a page only at the moment you click one of the read-aloud controls, and only from the page you clicked on. It does not track browsing and does not read pages in the background.
- **Claude's replies – only if you turn this on** – the panel has a switch, "read every new Claude reply automatically". It is off by default. Turning it on makes the browser ask for your approval to access claude.ai only; from then on, each new reply that finishes being written there is read aloud like any other text. The extension reads nothing else there (not your own messages, not older conversations), and turning the switch off stops it immediately.
- **The Google (Gemini API) key you entered** – stored only in your browser.
- **Preferences** – the voice and speed you chose, and the reading instruction if you changed it ("הוראות הקראה"), stored only in your browser.

## Where data is sent

- When a "Google voice" is selected, the text you asked to have read, together with the reading instruction (the default one or the one you wrote), is sent to Google (the Gemini API, at generativelanguage.googleapis.com) together with your key, in order to turn it into speech. Google's handling of it is governed by the [Gemini API terms](https://ai.google.dev/gemini-api/terms) and the [Google Privacy Policy](https://policies.google.com/privacy).
- When the "computer voice" is selected, the browser does the reading. Some browsers (for example Microsoft Edge with its online voices) send the text to the browser vendor's speech service.
- Data is **not** sent to the extension's developer or to anyone else. There are no ads, no usage analytics and no tracking.

## Retention and deletion

The text is not saved: it is held in browser memory until the panel or the browser is closed. The key and preferences stay in the browser until the extension is removed; removing the extension deletes them. The key can be replaced at any time through "מפתח גוגל" in the panel.

## Selling and sharing

Data is not sold, is not passed to third parties (other than being sent to Google for the reading itself) and is not used for any other purpose.

## Changes

If anything about data handling changes, this page will be updated together with the new version of the extension.

## Contact

Questions and requests: [open an issue on GitHub](https://github.com/JHGJHJCD/hakraa-extension/issues).
