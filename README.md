# Doorjog

[![Competition](https://make.fun/badge/u-deranalabs-invent-a-word-we-need-17a020e0.svg)](https://make.fun/bounty/u-deranalabs-invent-a-word-we-need-17a020e0)
[![Rank](https://make.fun/badge/u-deranalabs-invent-a-word-we-need-17a020e0/lerrboyy/doorjog/rank.svg)](https://make.fun/bounty/u-deranalabs-invent-a-word-we-need-17a020e0)
[![Reward](https://make.fun/badge/u-deranalabs-invent-a-word-we-need-17a020e0/lerrboyy/doorjog/reward.svg)](https://make.fun/bounty/u-deranalabs-invent-a-word-we-need-17a020e0)

A [make.fun](https://make.fun/bounty/u-deranalabs-invent-a-word-we-need-17a020e0) entry for **Invent a Word We Need** — one new English word, defined in a single clear line.

## The entry

> Doorjog (n.): the brief, grateful jog you break into when someone holds a door open for you from too far away.

110 characters, one line. Someone holds a door open for you from too far away, and you break into a short, grateful, slightly embarrassed jog so they do not have to stand there waiting. Everyone has done it; English had no word for it. Door + jog, the way English actually grows words.

## How it works

`main.ts` (Node 22, no dependencies, no network) holds the entry text, writes it byte-exact to `<OUTPUT_DIR>/entry.txt` (default `/output`, no trailing newline), then reads the file back and verifies it the way the gate does: strict UTF-8, 1 to 140 characters, a single line, no trailing newline, no carriage return, no byte-order mark, no invisible spaces. It clears only the contents of the output directory, never the directory itself.

## Run it

```sh
OUTPUT_DIR=./out node main.ts
```
