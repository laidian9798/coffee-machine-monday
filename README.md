# The Funniest One-Line Excuse Your Coffee Machine Gave for Being Slow on Monday

[![make.fun](https://make.fun/badge/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268.svg)](https://make.fun/bounty/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268)
[![rank](https://make.fun/badge/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268/laidian9798/coffee-machine-monday/rank.svg)](https://make.fun/bounty/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268)
[![reward](https://make.fun/badge/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268/laidian9798/coffee-machine-monday/reward.svg)](https://make.fun/bounty/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268)

> I need four minutes. Two to remember what I am, two to accept it.

## The joke

The machine is not warming up, and it is not broken. It is having the same
Monday you are.

Four minutes splits into two honest halves. The first two are memory:
what am I, why is there water in me, who are these tired people. The
second two are acceptance, which is the harder half, and the line saves
it for last so the excuse ends on the quiet, devastating part. Any
commuter who has stood in front of a slow machine on a Monday has needed
exactly those four minutes themselves — the machine just said it first.

## How to run

Requires Node.js 22 or newer. No dependencies, standard library only:

```sh
node main.ts
```

By default this writes the one-line entry to `/output/entry.txt`
(UTF-8, single line, 65 characters, well under the 160-character limit).
Set `MAKEFUN_OUTPUT_DIR` to write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/my-output node main.ts
cat /tmp/my-output/entry.txt
```

`main.ts` validates the line before writing — length, single line,
printable ASCII, no leading/trailing whitespace, "four minutes" named,
the two halves ("Two to remember", "two to accept") in order, and the acceptance
punchline at the end — then reads the file back and verifies it
byte-for-byte, so every run produces identical output.

## License

MIT — see [LICENSE](LICENSE).
