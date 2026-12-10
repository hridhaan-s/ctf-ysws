const target = "47589f5199daa4ea71c850fd3955d5bcebecca2cb117291a5418e66cefedcdc3";
const form = document.getElementById("flagform");
const input = document.getElementById("flag");
const msg = document.getElementById("flagmsg");

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const guess = input.value.trim();
  if (!guess) return;
  if (await sha256(guess) === target) {
    msg.className = "small ok";
    msg.textContent = "Correct! +10 pts. You're ready for the lab.";
    input.disabled = true;
  } else {
    msg.className = "small no";
    msg.textContent = guess.startsWith("flag{") ? "Nope. Keep digging." : "Flags look like flag{...}";
  }
});
