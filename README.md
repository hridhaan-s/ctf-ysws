# Hack Club CTF

![Hack Club CTF](logo.png)

Hack Club CTF used to be a one-weekend thing. Now it's the Hack Club CTF Library: free hacking challenges built by Hack Clubbers, open to practise on any time.

The library is stocked through a YSWS (You Ship, We Ship): you build a CTF challenge, we ship you a prize, and your challenge joins the library with your name on it.

## Building a challenge

1. **Build a challenge.** A leaky web app, a busted cipher, a binary with a bug, a pcap with secrets in it. Whatever you want people to break.
2. **Track your time.** Hackatime logs your hours while you build.
3. **Ship it.** Push your repo with the flag, a writeup of the intended solve, and a Dockerfile if it needs a server.
4. **Get your prize.** Hit the hour goal and a reviewer plays your challenge. If it works, you get the prize and your challenge goes into the library.

## Categories

`web` `crypto` `pwn` `rev` `forensics` `misc`

## Rules

- Only hack the lab. Real sites, school networks and other people's stuff are off limits.
- Don't share flags. Hints are fine.
- Your challenge has to be solvable from your writeup.
- Break the challenges, not the infrastructure.

## Running the site locally

It's plain HTML, CSS and JS with no build step.

```sh
git clone https://github.com/hridhaan-s/ctf-ysws
cd ctf-ysws
python3 -m http.server
```

Then open http://localhost:8000.

There are 5 flags hidden around the site. Good luck.

## Adding a challenge to the library

Every challenge is one entry in `challenges.js`. Add an object to `CTF_CHALLENGES` with a `name`, a `cat` (one of the keys in `CTF_CATEGORIES`), a `diff` (`easy`, `medium` or `hard`), an `author`, a `clue` and the `howto` steps. The library page picks it up on its own: search, filters, the challenge count and the "empty shelves" line all update.

The dino drawings come from [rawr.hackclub.com](https://rawr.hackclub.com/), drawn by Hack Clubbers.

## Come hang out

Stuck on a challenge or want to show off a solve? Come to [#ctf](https://app.slack.com/client/T0266FRGM/C76JMB0DC/) on the Hack Club Slack.
