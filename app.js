const hashes = [
  "47589f5199daa4ea71c850fd3955d5bcebecca2cb117291a5418e66cefedcdc3",
  "f294e586d4cb1d63f1b5ab1eac0c630c45e6e387a989b2e74b67214c3361e7a5",
  "fad86722407ccba1570912895759d8e283b5e26bef10448e8d9f0d79b4c36fa5",
  "192190e4cb913a1572d816d3b0e00b3e159b5802621f7c206b060393ab8daeff",
  "f27bef5546ea08dd992c1d781f2341fcc87f3f372b193b76215328184fcf91bf"
];

const reveal = s => atob([...s].reverse().join(""));

const form = document.getElementById("flagform");
const input = document.getElementById("flag");
const msg = document.getElementById("flagmsg");
const toastEl = document.getElementById("toast");

let found = JSON.parse(localStorage.getItem("hcctf-found") || "[]");

function render() {
  document.querySelectorAll(".found").forEach(el => el.textContent = found.length);
  document.querySelectorAll(".hunt li").forEach(li => li.classList.toggle("got", found.includes(+li.dataset.i)));
}

function toast(text) {
  toastEl.textContent = text;
  toastEl.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => toastEl.classList.remove("show"), 4000);
}

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const guess = input.value.trim();
  if (!guess) return;
  const i = hashes.indexOf(await sha256(guess));
  if (i === -1) {
    msg.className = "small no";
    msg.textContent = guess.startsWith("flag{") ? "Nope. Keep digging." : "Flags look like flag{...}";
    return;
  }
  input.value = "";
  if (found.includes(i)) {
    msg.className = "small ok";
    msg.textContent = "You already got that one.";
    return;
  }
  found.push(i);
  localStorage.setItem("hcctf-found", JSON.stringify(found));
  render();
  msg.className = "small ok";
  msg.textContent = found.length === 5 ? "All 5 found. You're ready for the lab." : `Correct! ${found.length}/5 found.`;
  if (found.length === 5) toast("5/5 flags. Go build a challenge now.");
});

console.log("%c HACK CLUB CTF ", "background:#ec3750;color:#fff;font:bold 20px monospace;padding:4px 8px");
console.log("%cnice, you opened the console. here's something for you:", "color:#33d6a6;font:14px monospace");
console.log("%c" + reveal("9VGbvNnbvN2XlhGdft2Ylh2YfNXehdHbht3ZhxmZ"), "color:#f1c40f;font:bold 14px monospace");

if (!document.cookie.includes("role=")) document.cookie = "role=guest; path=/; max-age=31536000";
if (/(^|;\s*)role=admin(;|$)/.test(document.cookie)) {
  const btn = document.getElementById("signin");
  btn.textContent = "admin panel";
  btn.className = "btn btn-admin btn-sm";
  btn.addEventListener("click", e => {
    e.preventDefault();
    toast("welcome, admin: " + reveal("=0Ha0VXYfR3bu9VZyF2XzVWar92bjt3ZhxmZ"));
  });
}

const code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let pos = 0;
addEventListener("keydown", e => {
  pos = e.key === code[pos] ? pos + 1 : (e.key === code[0] ? 1 : 0);
  if (pos === code.length) {
    pos = 0;
    document.body.classList.add("konami");
    toast(reveal("=0HdodWay9FdmVGbf52dvR2Xud3bk9Fc19Fc1t3ZhxmZ"));
  }
});

render();
