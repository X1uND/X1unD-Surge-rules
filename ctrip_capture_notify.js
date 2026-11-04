// Ctrip mini-program ticket capture, notification only, no BoxJs, no storage.
// Readable own code. Purpose: capture ONE login response, show its ticket
// in a local notification so the user can copy it on the phone itself,
// then disable this script immediately. It never sends anything anywhere,
// never stores anything, and never modifies the response.
//
// How Surge runs it (official manual, [Script] section):
//   type=http-response, pattern matches a Login response,
//   requires-body=true so $response.body is available,
//   script must finish with $done({}) to deliver the response untouched.
//
// Usage, in order:
//   1. Add the [Script] line below to the iPhone Surge profile, reload.
//   2. Open WeChat -> Ctrip mini-program -> My -> Sign page -> Login.
//   3. When the notification appears, long-press to copy the ticket,
//      paste it into /root/qd/CTRIP/ctrip_auth.txt on the Pi (one line only),
//      chmod 600, then disable this script immediately.
//   4. Never send the ticket to chat, never screenshot the notification.

let body = {};
try {
  body = JSON.parse($response.body || "{}");
} catch (e) {
  body = {};
}

if (body.ticket && body.uid) {
  // Show ticket locally only. The user copies it on the phone itself.
  // Do not log the ticket value, do not store it, do not send it.
  $notification.post("携程小程序 ticket 已截到", "长按复制，然后写到 Pi 文件里，马上关掉本脚本", String(body.ticket));
} else {
  // Not a login response with both fields: do nothing, no notification.
  // This avoids spamming notifications for other m.ctrip.com responses.
  console.log("ctrip capture: no ticket+uid in this response, skipped");
}

$done({});
