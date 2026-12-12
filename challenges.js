window.CTF_CATEGORIES = {
  web: "Break websites: logins, cookies, hidden pages, leaky APIs.",
  crypto: "Crack codes: homemade encryption, weak keys, bad randomness.",
  pwn: "Smash programs: buffer overflows and code that trusts its input.",
  rev: "Take programs apart to find what they're hiding.",
  forensics: "Dig through files: images, disk dumps, network captures.",
  misc: "Everything else that's weird and fun."
};

window.CTF_CHALLENGES = [
  {
    flag: 1,
    name: "dev tools",
    cat: "web",
    diff: "easy",
    author: "Hack Club CTF",
    pack: "Operation Orpheus",
    clue: "dino.exe left a note where only developers look. Press F12 and poke around.",
    howto: "<li>Press <kbd>F12</kbd> (or right-click and pick <b>Inspect</b>).</li><li>Click the <b>Console</b> tab.</li><li>Copy the yellow <code>flag{...}</code> line and turn it in.</li>"
  },
  {
    flag: 0,
    name: "view source",
    cat: "web",
    diff: "easy",
    author: "Hack Club CTF",
    pack: "Operation Orpheus",
    clue: "The Shadow stashed one inside this very page. Read the source. It won't look like a flag at first.",
    howto: "<li>Press <kbd>Ctrl</kbd>+<kbd>U</kbd> (Mac: <kbd>Cmd</kbd>+<kbd>Option</kbd>+<kbd>U</kbd>) to see the page's code.</li><li>Press <kbd>Ctrl</kbd>+<kbd>F</kbd> and search for <code>data-x</code>.</li><li>Copy the jumbled text inside the quotes. It's the flag in disguise, written in a code called base64.</li><li>Open the Console (<kbd>F12</kbd>), type <code>atob(\"paste it here\")</code> and press Enter. Out comes the flag.</li>"
  },
  {
    flag: 2,
    name: "beep boop",
    cat: "web",
    diff: "easy",
    author: "Hack Club CTF",
    pack: "Operation Orpheus",
    clue: "Sticky Fingers snuck past robots.txt. Robots are awful at keeping secrets.",
    howto: "<li>Click the address bar at the top of your browser.</li><li>Add <code>/robots.txt</code> to the end of the site address and press Enter.</li><li>It lists a page robots aren't allowed to visit. Go to that page instead.</li><li>The flag is waiting there.</li>"
  },
  {
    flag: 3,
    name: "who goes there",
    cat: "web",
    diff: "medium",
    author: "Hack Club CTF",
    pack: "Operation Orpheus",
    clue: "This site thinks you're just a guest, because a cookie told it so. Change its mind.",
    howto: "<li>Press <kbd>F12</kbd> and open the <b>Application</b> tab (in Firefox it's called <b>Storage</b>).</li><li>On the left, open <b>Cookies</b> and click this site.</li><li>Find <code>role</code>. Double-click its value <code>guest</code> and change it to <code>admin</code>.</li><li>Refresh. The <b>Sign in</b> button turns into <b>admin panel</b>. Click it.</li>"
  },
  {
    flag: 4,
    name: "old school",
    cat: "misc",
    diff: "easy",
    author: "Hack Club CTF",
    pack: "Operation Orpheus",
    clue: "The Shadow knows a cheat code from 1986. Ten buttons. It works right here.",
    howto: "<li>Click an empty spot on the page so it's listening.</li><li>Press these keys in order: <kbd>&uarr;</kbd> <kbd>&uarr;</kbd> <kbd>&darr;</kbd> <kbd>&darr;</kbd> <kbd>&larr;</kbd> <kbd>&rarr;</kbd> <kbd>&larr;</kbd> <kbd>&rarr;</kbd> <kbd>B</kbd> <kbd>A</kbd></li><li>Read the popup.</li>"
  }
];
