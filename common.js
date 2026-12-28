window.API = 'https://script.google.com/macros/s/AKfycby1R2sb6yYju9YieUKfYVgBriw5B9ZIwu3MdFiCCKrA_8VyYgqAO39lSnJFOkk48I97/exec';
window.WORDS = ['סקרנות','אתגר','רלוונטיות','חופש בחירה','תחושת הצלחה','הכרה במאמץ','שייכות','יצירה','משוב משמעותי','התקדמות','הנאה','תחושת בעלות','פריצת דרך','התמדה','גילוי','פליאה','השראה','מסוגלות','שותפות','יוזמה','פיצוח'];
window.post = function (body, tries) {
  tries = tries === undefined ? 2 : tries;
  return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), credentials: 'omit', redirect: 'follow' })
    .then(r => r.json())
    .catch(e => { if (tries > 0) return new Promise(ok => setTimeout(ok, 1200)).then(() => post(body, tries - 1)); throw e; });
};
window.getJSON = function (q) {
  return fetch(API + '?' + q, { credentials: 'omit', redirect: 'follow', cache: 'no-store' }).then(r => r.json());
};
