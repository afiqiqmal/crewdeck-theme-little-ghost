# Little Ghost

A Crew theme for [Crewdeck](https://github.com/syahmi-the-dev/Crewdeck): little ghosts in place of the robots.

- **Main agents** are a small ghost; its bow has the colour of the status.
- **Subagents** are small flames in the colour of the kind of subagent.
- 50 animations, 3 to 7 for each status. It comes through a closed door, makes everything on the desk float while it works,
  vanishes except for its face, jumps out at you when it needs you, offers you sweets when it is your turn, and is afraid of a
  mouse.
- Its own short sounds, for people who turn sounds on.

![The ghost and its flame in six statuses](preview.png)

## Install

In Crewdeck: the robot button in the top bar → Add another one, paste the address of this repository, Install. Then choose Little Ghost for
main agents, subagents, or both.

## Change it

```
npm install
npm run build
```

`source/character.mjs` has the two bodies, `source/own.mjs` the moves only this theme has and which status each move goes with,
`source/moves.mjs` the everyday moves, and `source/kit.mjs` the rig and the things they hold. `source/build.mjs` writes `captain.glb`,
`helper.glb`, `theme.json` and the sounds. Commit those: Crewdeck reads nothing else.

Check it from a copy of Crewdeck: `node scripts/crew-theme.mjs <this folder>`.

## Licence

MIT, see [LICENSE](LICENSE).
