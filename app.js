const hashes = [
  "47589f5199daa4ea71c850fd3955d5bcebecca2cb117291a5418e66cefedcdc3",
  "f294e586d4cb1d63f1b5ab1eac0c630c45e6e387a989b2e74b67214c3361e7a5",
  "fad86722407ccba1570912895759d8e283b5e26bef10448e8d9f0d79b4c36fa5",
  "192190e4cb913a1572d816d3b0e00b3e159b5802621f7c206b060393ab8daeff",
  "f27bef5546ea08dd992c1d781f2341fcc87f3f372b193b76215328184fcf91bf"
];

const reveal = s => atob([...s].reverse().join(""));
const $ = id => document.getElementById(id);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

(function splash() {
  const root = $("splash");
  if (!root || document.documentElement.classList.contains("in")) return;
  let audio = null, done = false;
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const beep = (freq, dur, vol = 0.03, type = "square") => {
    if (!audio) return;
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
    o.connect(g).connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + dur);
  };
  const finish = () => {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    try { sessionStorage.setItem("hcctf-in", "1"); } catch (e) {}
    document.documentElement.classList.remove("splashing");
    document.documentElement.classList.add("in");
    root.remove();
  };
  const out = $("term-out");
  const lines = [
    ["w", "$ ./capture --the-flag --target hackclub.com"],
    ["", "[*] resolving target......... ok"],
    ["", "[*] scanning ports.......... 22 80 443 1337"],
    ["y", "[*] bypassing firewall"],
    ["bar", ""],
    ["pw", "[*] cracking password....... "],
    ["r", "[!] intrusion detected. lol. too late."],
    ["w", "[+] got root."]
  ];
  const type = (text, cls, at, speed) => {
    const span = document.createElement("span");
    if (cls) span.className = cls;
    later(() => out.appendChild(span), at);
    [...text].forEach((ch, k) => later(() => { span.textContent += ch; if (k % 2 === 0) beep(700 + Math.random() * 500, 0.025); }, at + k * speed));
    later(() => out.appendChild(document.createTextNode("\n")), at + text.length * speed);
    return at + text.length * speed + 60;
  };
  const run = () => {
    $("gate").hidden = true;
    $("term").hidden = false;
    root.style.background = "#000";
    let t = 80;
    for (const [cls, text] of lines) {
      if (cls === "bar") {
        const span = document.createElement("span");
        span.className = "y";
        later(() => out.appendChild(span), t);
        for (let k = 0; k <= 20; k++) later(() => { span.textContent = "    [" + "#".repeat(k) + ".".repeat(20 - k) + "] " + k * 5 + "%"; beep(300 + k * 30, 0.03, 0.025); }, t + k * 28);
        t += 21 * 28;
        later(() => out.appendChild(document.createTextNode("\n")), t);
        t += 60;
      } else if (cls === "pw") {
        const pre = document.createElement("span");
        const span = document.createElement("span");
        span.className = "w";
        later(() => { pre.textContent = text; out.appendChild(pre); out.appendChild(span); }, t);
        const junk = "!@#$%&*?<>/\\|0123456789abcdef";
        for (let k = 0; k < 14; k++) later(() => { span.textContent = Array.from({ length: 8 }, () => junk[Math.floor(Math.random() * junk.length)]).join(""); beep(1200, 0.015, 0.02); }, t + k * 40);
        t += 14 * 40;
        later(() => { span.textContent = "r4wr_r4wr"; span.className = "y"; out.appendChild(document.createTextNode("\n")); beep(880, 0.12, 0.04); }, t);
        t += 160;
      } else {
        t = type(text, cls, t, cls === "w" ? 22 : 9);
      }
    }
    t += 150;
    later(() => {
      $("granted").hidden = false;
      $("term").classList.add("shake");
      [523, 659, 784, 1047].forEach((f, k) => setTimeout(() => beep(f, 0.35, 0.05, "sawtooth"), k * 70));
    }, t);
    t += 1100;
    later(() => { $("wipe").classList.add("go"); beep(140, 0.5, 0.06, "sawtooth"); }, t);
    later(() => root.classList.add("leaving"), t + 360);
    later(finish, t + 720);
  };
  $("gate-btn").addEventListener("click", () => {
    try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {}
    if (reduced) return finish();
    run();
  });
  $("splash-skip").addEventListener("click", finish);
  addEventListener("keydown", e => { if (e.key === "Escape" && !done) finish(); });
  $("gate-btn").focus();
})();

let found = JSON.parse(localStorage.getItem("hcctf-found") || "[]");

function render() {
  document.querySelectorAll(".clues li").forEach(li => li.classList.toggle("got", found.includes(+li.dataset.i)));
  document.querySelectorAll(".suspect").forEach(el => el.classList.toggle("caught", el.dataset.flags.split(",").every(f => found.includes(+f))));
}

function pop(head, text) {
  $("pop").querySelector("b").textContent = head;
  $("poptext").textContent = text;
  $("pop").classList.add("show");
  clearTimeout(pop.t);
  pop.t = setTimeout(() => $("pop").classList.remove("show"), 5000);
}

function confetti(count, originX, originY) {
  if (reduced) return;
  const canvas = document.createElement("canvas");
  canvas.className = "confetti";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const dpr = devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.scale(dpr, dpr);
  const colors = ["#ec3750", "#55ff55", "#55ffff", "#ffff55", "#ff55ff", "#ffffff"];
  const bits = Array.from({ length: count }, () => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
    const speed = 7 + Math.random() * 9;
    return {
      x: originX, y: originY,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      w: 6 + Math.random() * 6, h: 4 + Math.random() * 4,
      r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
      c: colors[Math.floor(Math.random() * colors.length)]
    };
  });
  const start = performance.now();
  (function frame(now) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    bits.forEach(b => {
      b.vy += 0.28;
      b.vx *= 0.99;
      b.x += b.vx;
      b.y += b.vy;
      b.r += b.vr;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.r);
      ctx.fillStyle = b.c;
      ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h * Math.abs(Math.cos(b.r * 2)));
      ctx.restore();
    });
    if (now - start < 3500) requestAnimationFrame(frame);
    else canvas.remove();
  })(start);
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
  render();
  const box = $("flagform").getBoundingClientRect();
  const left = 5 - found.length;
  msg.className = "small ok";
  msg.textContent = left ? `Got it! ${left} to go.` : "That's all 5!";
  if (left) {
    confetti(90, box.left + box.width / 2, box.top);
    pop("FLAG CAPTURED", `Nice. ${left} to go.`);
  } else {
    confetti(160, innerWidth * 0.25, innerHeight * 0.9);
    setTimeout(() => confetti(160, innerWidth * 0.75, innerHeight * 0.9), 250);
    setTimeout(() => confetti(160, innerWidth * 0.5, innerHeight * 0.9), 500);
    setTimeout(openFinale, 1400);
  }
});

function openFinale() {
  $("finale").hidden = false;
  $("finale-go").focus();
}
function closeFinale() { $("finale").hidden = true; }
$("finale-close").addEventListener("click", closeFinale);
$("finale-go").addEventListener("click", closeFinale);
$("finale").addEventListener("click", e => { if (e.target.id === "finale") closeFinale(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !$("finale").hidden) closeFinale(); });

const logLines = [
  "nmap -sV 10.13.37.0/24",
  "Discovered open port 80/tcp on 10.13.37.4",
  "Discovered open port 22/tcp on 10.13.37.4",
  "gobuster dir -u http://10.13.37.4 -w common.txt",
  "/robots.txt          (Status: 200)",
  "/admin               (Status: 403)",
  "/backup.zip          (Status: 200)",
  "curl -s http://10.13.37.4/robots.txt",
  "Disallow: /secret",
  "john --wordlist=rockyou.txt hash.txt",
  "Loaded 1 password hash (bcrypt)",
  "rawr123         (orpheus)",
  "ssh orpheus@10.13.37.4",
  "orpheus@raptor:~$ ls -la",
  "-rw-r----- 1 root raptor  38 flag.txt",
  "orpheus@raptor:~$ sudo -l",
  "(ALL) NOPASSWD: /usr/bin/find",
  "find . -exec /bin/sh \\; -quit",
  "# whoami",
  "root",
  "# cat flag.txt",
  "flag{nice_try_this_one_is_fake}",
  "strings dino.exe | grep -i flag",
  "binwalk -e evidence.png",
  "python3 exploit.py --target 10.13.37.9",
  "[+] overwrote return address",
  "[+] got shell",
  "nc -lvnp 4444",
  "Connection received on 10.13.37.9",
  "xxd sus.bin | head",
  "sqlmap -u 'http://10.13.37.4/item?id=1'",
  "[INFO] parameter 'id' is vulnerable"
];
if ($("log")) {
  const stamp = n => "[" + (n * 0.0137).toFixed(4).padStart(9) + "] ";
  let n = 0;
  const lines = [];
  for (; n < 40; n++) lines.push(stamp(n) + logLines[n % logLines.length]);
  $("log").textContent = lines.join("\n");
  if (!reduced) setInterval(() => {
    lines.shift();
    lines.push(stamp(n) + logLines[n % logLines.length]);
    n++;
    $("log").textContent = lines.join("\n");
  }, 450);
}

const footArt = $("footart");
if (footArt) {
  const ctx = footArt.getContext("2d");
  const noise = "..::-=+*#/\\|{}[]<>?!^~";
  const cell = 14;
  let cols = 0, rows = 0, seeds = [];
  const size = () => {
    const r = footArt.getBoundingClientRect();
    const dpr = devicePixelRatio || 1;
    footArt.width = r.width * dpr;
    footArt.height = r.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(r.width / (cell * 0.62));
    rows = Math.ceil(r.height / cell);
    seeds = Array.from({ length: cols * rows }, () => Math.random());
  };
  const draw = t => {
    const w = cols * cell * 0.62;
    ctx.clearRect(0, 0, footArt.width, footArt.height);
    ctx.font = cell + "px VT323, monospace";
    ctx.textBaseline = "top";
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = x * cell * 0.62, py = y * cell, sd = seeds[y * cols + x];
        let d = 99;
        for (let k = 0; k < 3; k++) {
          const ph = k * 2.1 + t * 0.00025 * (k % 2 ? -1 : 1);
          const amp = rows * cell * (0.2 + k * 0.06);
          const cy = cell * (4 + k * 7) + amp * (1 - Math.cos((px / w) * Math.PI * (2.4 + k * 0.7) + ph)) * 0.5;
          d = Math.min(d, Math.abs(py - cy) / cell);
        }
        let ch, col;
        if (d < 1.4) { ch = sd < 0.5 ? "\u2593" : "\u2592"; col = sd < 0.2 ? "#ff4d66" : "#b3263c"; }
        else if (d < 2.6) { ch = "o*+=-"[Math.floor(sd * 5)]; col = sd < 0.15 ? "#ec3750" : "#5a5a5a"; }
        else if (d < 3.6 && sd < 0.6) { ch = ".:-=+"[Math.floor(sd * 8) % 5]; col = "#333"; }
        else if (sd < 0.16) { ch = noise[Math.floor(sd * 1000) % noise.length]; col = "#262626"; }
        else continue;
        ctx.fillStyle = col;
        ctx.fillText(ch, px, py);
      }
    }
  };
  size();
  draw(0);
  addEventListener("resize", () => { size(); draw(performance.now()); });
  if (!reduced) {
    let last = 0, visible = false;
    new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(footArt);
    (function loop(t) {
      if (visible && t - last > 80) { last = t; draw(t); }
      requestAnimationFrame(loop);
    })(0);
  }
}

const links = [...document.querySelectorAll('.bar a[href^="#"]')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(l => l.classList.toggle("on", l.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
links.forEach(l => { const t = document.querySelector(l.getAttribute("href")); if (t) spy.observe(t); });

if (reduced) document.querySelectorAll(".held-flag animate").forEach(el => el.remove());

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
