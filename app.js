const hashes = [
  "47589f5199daa4ea71c850fd3955d5bcebecca2cb117291a5418e66cefedcdc3",
  "f294e586d4cb1d63f1b5ab1eac0c630c45e6e387a989b2e74b67214c3361e7a5",
  "fad86722407ccba1570912895759d8e283b5e26bef10448e8d9f0d79b4c36fa5",
  "192190e4cb913a1572d816d3b0e00b3e159b5802621f7c206b060393ab8daeff",
  "f27bef5546ea08dd992c1d781f2341fcc87f3f372b193b76215328184fcf91bf"
];

const points = [100, 200, 100, 200, 300];

const reveal = s => atob([...s].reverse().join(""));
const $ = id => document.getElementById(id);

let found = JSON.parse(localStorage.getItem("hcctf-found") || "[]");

function render() {
  const score = found.reduce((t, i) => t + points[i], 0);
  document.querySelectorAll(".found").forEach(el => el.textContent = found.length);
  document.querySelectorAll(".score").forEach(el => el.textContent = score);
  document.querySelectorAll(".clues li").forEach(li => li.classList.toggle("got", found.includes(+li.dataset.i)));
}

function pop(head, text) {
  $("pop").querySelector("b").textContent = head;
  $("poptext").textContent = text;
  $("pop").classList.add("show");
  clearTimeout(pop.t);
  pop.t = setTimeout(() => $("pop").classList.remove("show"), 5000);
}

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

$("flagform").addEventListener("submit", async e => {
  e.preventDefault();
  const guess = $("flag").value.trim();
  const msg = $("flagmsg");
  if (!guess) return;
  const i = hashes.indexOf(await sha256(guess));
  if (i === -1) {
    msg.className = "small no";
    msg.textContent = guess.startsWith("flag{") ? "Nope. Keep digging." : "Flags look like flag{...}";
    return;
  }
  $("flag").value = "";
  if (found.includes(i)) {
    msg.className = "small ok";
    msg.textContent = "You already got that one.";
    return;
  }
  found.push(i);
  localStorage.setItem("hcctf-found", JSON.stringify(found));
  const links = [...document.querySelectorAll('.bar a[href^="#"]')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(l => l.classList.toggle("on", l.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
links.forEach(l => { const t = document.querySelector(l.getAttribute("href")); if (t) spy.observe(t); });

render();
  msg.className = "small ok";
  msg.textContent = `+${points[i]} pts`;
  pop("FLAG CAPTURED", found.length === 5 ? "All 5 back. The Raptor Gang is finished. Now go build a trap." : `+${points[i]} pts. ${5 - found.length} to go.`);
});

const typed = $("typed");
const fullText = typed.dataset.text;
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typed.textContent = fullText;
} else {
  let n = 0;
  const tick = () => {
    n += 2;
    typed.textContent = fullText.slice(0, n);
    if (n < fullText.length) setTimeout(tick, 18);
    else typed.classList.add("done");
  };
  typed.addEventListener("click", () => { n = fullText.length; });
  setTimeout(tick, 400);
}

console.log("%c HACK CLUB CTF ", "background:#ec3750;color:#fff;font:bold 20px monospace;padding:4px 8px");
console.log("%cdino.exe was here. he left this behind:", "color:#33d6a6;font:14px monospace");
console.log("%c" + reveal("9VGbvNnbvN2XlhGdft2Ylh2YfNXehdHbht3ZhxmZ"), "color:#f1c40f;font:bold 14px monospace");

if (!document.cookie.includes("role=")) document.cookie = "role=guest; path=/; max-age=31536000";
if (/(^|;\s*)role=admin(;|$)/.test(document.cookie)) {
  const btn = $("signin");
  btn.textContent = "admin panel";
  btn.className = "btn btn-admin btn-sm";
  btn.addEventListener("click", e => {
    e.preventDefault();
    pop("WELCOME, ADMIN", reveal("=0Ha0VXYfR3bu9VZyF2XzVWar92bjt3ZhxmZ"));
  });
}

const code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let pos = 0;
addEventListener("keydown", e => {
  if (e.target.tagName === "INPUT") return;
  pos = e.key === code[pos] ? pos + 1 : (e.key === code[0] ? 1 : 0);
  if (pos === code.length) {
    pos = 0;
    document.body.classList.add("konami");
    pop("CHEAT CODE ACCEPTED", reveal("=0HdodWay9FdmVGbf52dvR2Xud3bk9Fc19Fc1t3ZhxmZ"));
  }
});

render();
