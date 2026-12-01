const admin = require('firebase-admin');

let ready = false;
if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  admin.initializeApp({
    credential: admin.credential.cert(
      JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
    )
  });
  ready = true;
}

async function sendPush(token, title, body) {
  if (!ready || !token) return;
  await admin.messaging().send({
    token,
    notification: { title, body }
  });
}

module.exports = { sendPush };