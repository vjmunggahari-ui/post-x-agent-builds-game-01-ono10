# FOX FLIP v2 — one prompt, one button, one fox

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/vjmunggahari-ui/post-x-agent-builds-game-01-ono10/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/vjmunggahari-ui/post-x-agent-builds-game-01-ono10/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

A tiny browser game built by an AI agent from **one prompt** — for the
[$100 post-x bounty on make.fun](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800).
This is the v2 rebuild: the same entry re-made in a fresh session (new game
code, new video captured in-session).

## The prompt

> Build a tiny browser game: a one-button gravity-flip runner where a fox jumps
> between ceiling and floor to dodge spikes and collect stars. Tap or press Space
> to flip gravity. Stars score points, spikes end the run.

## The game

**FOX FLIP** — a one-button gravity-flip runner. The fox runs on its own;
you flip gravity.

- **Space / tap / click** — flip gravity (floor ↔ ceiling)
- **Stars** — +10 points each
- **Spikes** — one touch ends the run; press Space to run it back instantly
- Speed rises as you survive; best score is saved locally

## Run it

Open `game/index.html` in any browser — no build step, no assets, no network.
Add `?autoplay=1&seed=7` to watch the built-in demo bot play, or `?dieat=14`
to see it die on schedule and restart.

## The video

`foxflip-video.mp4` (55 s, 1280×720) shows the whole story: the prompt typed
out, the real build (terminal + code + boot), real gameplay (score climbing,
a spike death at score 205, instant restart), and the make.fun referral end
card with code `j9vvzrcw`. Every gameplay frame is the real game captured in
the build session. The video lives on the X post (see `POST.json`); a copy is
kept in the workdir.

**Play code:** `makefun-dormouse-owl-portrait`

## Files

- `game/index.html` — the whole game, one self-contained file (vanilla JS + canvas)
- `main.ts` — validates `POST.json` and copies it to `$MAKEFUN_OUTPUT_DIR/POST.json`
- `POST.json` — the X post carrying the video (placeholder until posted)
- `foxflip-video.mp4` — the finished video for the post (workdir copy)

## License

MIT — see `LICENSE`.

<sub>Entered on [make.fun](https://make.fun/?ref=j9vvzrcw&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
