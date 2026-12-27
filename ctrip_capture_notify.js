//   1. Add the [Script] line below to the Surge profile, reload.
//   2. Open WeChat -> Ctrip mini-program -> My -> Sign page -> Login.
//   3. When the notification appears, long-press to copy the ticket,
//      paste it into ctrip_xxx.txt,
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
  $notification.post("携程小程序 ticket 已截到", "长按复制，然后写到 ctrip_xxx.txt 文件里，马上关掉本脚本", String(body.ticket));
} else {
  // Not a login response with both fields: do nothing, no notification.
  // This avoids spamming notifications for other m.ctrip.com responses.
  console.log("ctrip capture: no ticket+uid in this response, skipped");
}

$done({});
