const hashes = [
  "47589f5199daa4ea71c850fd3955d5bcebecca2cb117291a5418e66cefedcdc3",
  "f294e586d4cb1d63f1b5ab1eac0c630c45e6e387a989b2e74b67214c3361e7a5",
  "fad86722407ccba1570912895759d8e283b5e26bef10448e8d9f0d79b4c36fa5",
  "192190e4cb913a1572d816d3b0e00b3e159b5802621f7c206b060393ab8daeff",
  "f27bef5546ea08dd992c1d781f2341fcc87f3f372b193b76215328184fcf91bf"
];

const cats = ["web", "crypto", "pwn", "rev", "forensics", "misc"];
const rows = [100, 200, 300, 400, 500];

const tiles = {
  "web-100": { flag: 2, title: "beep boop", desc: "Sticky Fingers stashed a flag where search engines are told not to look. Robots are terrible at keeping secrets." },
  "web-200": { flag: 3, title: "who goes there", desc: "This site thinks you're a guest. It decides that from something your browser stores and sends back. Can you change its mind?" },
  "misc-100": { flag: 0, title: "the shadow", desc: "The Shadow hid a flag inside this very page. Real hackers read the source. It might not look like a flag at first." },
  "misc-200": { flag: 1, title: "dino.exe", desc: "dino.exe left a message somewhere only developers look. Open your browser's dev tools." },
  "misc-300": { flag: 4, title: "old school", desc: "Some codes never die. This one is from 1986, it has ten buttons, and it works on this page." }
};

const reveal = s => atob([...s].reverse().join(""));
const $ = id => document.getElementById(id);

let found = JSON.parse(localStorage.getItem("hcctf-found") || "[]");
let current = null;

function pointsFor(i) {
  const key = Object.keys(tiles).find(k => tiles[k].flag === i);
  return +key.split("-")[1];
}

function render() {
  const score = found.reduce((s, i) => s + pointsFor(i), 0);
  document.querySelectorAll(".found").forEach(el => el.textContent = found.length);
  document.querySelectorAll(".score").forEach(el => el.textContent = score);
  document.querySelectorAll(".tile[data-key]").forEach(t => {
    const tile = tiles[t.dataset.key];
    t.classList.toggle("done", !!tile && found.includes(tile.flag));
  });
}

function buildBoard() {
  const grid = $("boardgrid");
  cats.forEach(c => {
    const h = document.createElement("div");
    h.className = "board-head cat-" + c;
    h.textContent = c;
    grid.appendChild(h);
  });
  rows.forEach(p => cats.forEach(c => {
    const key = `${c}-${p}`;
    const b = document.createElement("button");
    b.className = "tile cat-" + c + (tiles[key] ? " open" : " lock");
    b.dataset.key = key;
    b.innerHTML = tiles[key] ? `<span>${p}</span>` : `<span>${p}</span><small>unclaimed</small>`;
    b.addEventListener("click", () => openTile(key));
    grid.appendChild(b);
  }));
}

function openTile(key) {
  const [c, p] = key.split("-");
  const tile = tiles[key];
  current = tile;
  $("mcat").className = "cat cat-" + c;
  $("mcat").textContent = c;
  $("mpts").textContent = p + " pts";
  $("flagmsg").textContent = "";
  $("flag").value = "";
  if (tile) {
    $("mtitle").textContent = tile.title;
    $("mdesc").textContent = tile.desc;
    $("flagform").hidden = false;
    if (found.includes(tile.flag)) {
      $("flagmsg").className = "small ok";
      $("flagmsg").textContent = "Already captured. Nice.";
    }
  } else {
    $("mtitle").textContent = "unclaimed tile";
    $("mdesc").innerHTML = `Nobody has built a ${p}-point ${c} trap yet. Build one, ship it, and this tile gets your name on it. <a href="#build" id="gobuild">Build a trap &raquo;</a>`;
    $("flagform").hidden = true;
  }
  $("modal").hidden = false;
  if (tile) $("flag").focus();
}

function closeModal() { $("modal").hidden = true; current = null; }

$("modalx").addEventListener("click", closeModal);
$("modal").addEventListener("click", e => {
  if (e.target.id === "modal" || e.target.id === "gobuild") closeModal();
});
addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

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
  if (!guess || !current) return;
  const i = hashes.indexOf(await sha256(guess));
  if (i !== current.flag) {
    msg.className = "small no";
    msg.textContent = i !== -1 ? "That's a real flag, just not for this tile." : guess.startsWith("flag{") ? "Nope. Keep digging." : "Flags look like flag{...}";
    return;
  }
  if (!found.includes(i)) {
    found.push(i);
    localStorage.setItem("hcctf-found", JSON.stringify(found));
  }
  render();
  closeModal();
  pop("FLAG CAPTURED", found.length === 5 ? "All 5 back. The Raptor Gang is finished. Now go build a trap." : `+${pointsFor(i)} pts. ${5 - found.length} to go.`);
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

buildBoard();
render();
