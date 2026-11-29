/* =====================================================================
   KYDO · הגדרות הזמנה ותשלום
   ---------------------------------------------------------------------
   זה הקובץ היחיד שצריך לערוך כדי לחבר סליקה.

   1. קישורי תשלום (paymentLinks)
      כשתקבלו אישור מחברת הסליקה (grow / PayPlus וכו'), הדביקו כאן את
      קישור התשלום (Payment Link) של כל דגם, בין המירכאות.
      דוגמה:  'white-lotus': 'https://pay.grow.link/xxxxxxxx',

      • קישור ריק  →  הלקוח רואה אישור הזמנה עם סיכום, ונציג שולח לו
                      קישור לתשלום (מצב ההפעלה הנוכחי).
      • קישור מלא  →  פרטי ההזמנה נשלחים אליכם, והלקוח מועבר מיד לדף
                      התשלום המאובטח של הדגם שבחר.

   2. קבלת פרטי ההזמנה בדוא"ל (web3formsKey)
      ההזמנות נשלחות דרך Web3Forms (web3forms.com) לתיבה שמחוברת למפתח
      הגישה. המפתח הזה ציבורי מטבעו (מיועד לשימוש בדפדפן) ואינו סוד.
      אם המפתח ריק, המערכת חוזרת ל-FormSubmit לכתובת orderEmail.
   ===================================================================== */

window.KYDO_CONFIG = {
  price: 329,

  // דף תשלום אחד של grow לכל הדגמים (המחיר זהה). אחרי תשלום מוצלח grow צריך
  // להפנות ל-https://kydo.co.il/thank-you.html
  paymentLinks: {
    'white-lotus': 'https://pay.grow.link/MTA5MDIw~3e7ac7a25a58ee1644b79cc4486bc81e-NDM3NDQ0OA',   // לוטוס לבן
    'great-wave':  'https://pay.grow.link/MTA5MDIw~3e7ac7a25a58ee1644b79cc4486bc81e-NDM3NDQ0OA',   // הגל הגדול
    'pink-lotus':  'https://pay.grow.link/MTA5MDIw~3e7ac7a25a58ee1644b79cc4486bc81e-NDM3NDQ0OA',   // לוטוס ורוד
  },

  orderEmail: 'buyflowboard@gmail.com',
  web3formsKey: '37f3b8b8-5262-41a1-be9c-5c0f6c9d9da1',

  whatsappNumber: '972525933432',
};
