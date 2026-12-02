const API_URL = "https://script.google.com/macros/s/AKfycbyg2v4hJ2g8-iCe_nHjwy8N-vUDNy3t7zYIkouqehSMCfLVrXb-0VSG5psxPfvfdY6PYw/exec";

const username = document.getElementById("username");
const message = document.getElementById("message");
const messages = document.getElementById("messages");
const sendButton = document.getElementById("sendButton");
const status = document.getElementById("status");
let isLoading = false;
// メッセージを取得する
async function getMessages() {
if (isLoading) {
return;
}
isLoading = true;
try {
const response = await fetch(API_URL, {
cache: "no-store"
});
if (!response.ok) {
throw new Error("HTTPエラー: " + response.status);
}
const data = await response.json();
displayMessages(data);
status.textContent = "メッセージを取得しました。";
} catch (error) {
status.textContent = "メッセージの取得に失敗しました。";
console.error(error);
} finally {
isLoading = false;
}
}
// メッセージを画面に表示する
function displayMessages(data) {
messages.replaceChildren();
for (const item of data) {
const div = document.createElement("div");
div.className = "message-item";
const info = document.createElement("div");
info.className = "message-info";
const datetime = new Date(item.datetime);
info.textContent =
item.username + " " + datetime.toLocaleTimeString();
const body = document.createElement("div");
body.textContent = item.message;
div.appendChild(info);
div.appendChild(body);
messages.appendChild(div);
}
// 最新のメッセージが表示される位置までスクロールする
messages.scrollTop = messages.scrollHeight;
}
// 起動時にメッセージを取得する
getMessages();

async function sendMessage() {
const name = username.value.trim();
const text = message.value.trim();
if (name === "" || text === "") {
status.textContent =
"ユーザー名とメッセージを入力してください。";
return;
}
const data = {
username: name,
message: text
};
sendButton.disabled = true;
try {
const response = await fetch(API_URL, {
method: "POST",
body: JSON.stringify(data)
});
if (!response.ok) {
throw new Error("HTTPエラー: " + response.status);
}
const result = await response.json();
if (!result.success) {
throw new Error(result.error);
}
message.value = "";
await getMessages();
} catch (error) {
status.textContent = "メッセージの送信に失敗しました。";
console.error(error);
} finally {
sendButton.disabled = false;
}
}
// 送信ボタンのクリックイベント
sendButton.addEventListener("click", sendMessage);

setInterval(getMessages, 10000)