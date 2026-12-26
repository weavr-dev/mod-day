# The day

How long each agent worked today, how long it waited for you, and how often. A mod for the [Weavr](https://weavr.dev) app.

- All agents together, then each of them, the busiest first.
- The arrows lead to the days before, up to seven days in all.

It speaks English and Turkish, as the app does.

## What it may do

| Permission | Why |
| --- | --- |
| `terminals` | The names of your terminals and workspaces and what the agents are doing: from that the time is counted |

It cannot see what is written in a terminal, and it talks to nobody. Seven days are kept, on this computer only; removing the mod removes them.

## Limits

- It counts only while the app is open and the mod is on. The panel says since when.
- Time in which the computer slept is not counted.
- A terminal is known by its name and its workspace. Opened again under the same name, it goes on in the same line.
- It counts what Weavr sees an agent do, not how much came of it.

## Install

In the Weavr app, open the page for mods and themes (up to version 1.0.7: **Settings → Mods and designs**). Find **The day** in the list, or enter its address:

```text
weavr-dev/mod-day
```

It is copied to your computer and stays off until you turn it on. Before that, a window names the permissions above.

## Change it

Fork this repository and enter the address of your fork in the app. Or change the copy on your computer: **Open the folder** on the page for mods leads there, and the panel follows what you save. Installing this mod again replaces your changes. What a mod can do is in the [guide for authors](https://github.com/weavr-dev/weavr-app/blob/main/docs/mods.md).

What works without the app has tests: `node --test`, with Node 22.24 or later and no packages.

## Licence

[Apache-2.0](LICENSE). Copyright 2026 The Weavr authors.
