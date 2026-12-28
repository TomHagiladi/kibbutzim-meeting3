window.API = 'https://script.google.com/macros/s/AKfycby1R2sb6yYju9YieUKfYVgBriw5B9ZIwu3MdFiCCKrA_8VyYgqAO39lSnJFOkk48I97/exec';
window.WORDS = ['סקרנות','אתגר','רלוונטיות','חופש בחירה','תחושת הצלחה','הכרה במאמץ','שייכות','יצירה','משוב משמעותי','התקדמות','הנאה','תחושת בעלות','פריצת דרך','התמדה','גילוי','פליאה','השראה','מסוגלות','שותפות','יוזמה','פיצוח'];
window.post = function (body) {
  return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), credentials: 'omit', redirect: 'follow' })
    .then(r => r.json());
};
window.getJSON = function (q) {
  return fetch(API + '?' + q, { credentials: 'omit', redirect: 'follow', cache: 'no-store' }).then(r => r.json());
};
