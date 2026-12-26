# The day

How long each agent worked today, how long it waited for you, and how often. A mod for the [Weavr](https://weavr.dev) app.

![The Weavr window with the day on the right: all agents together, then a card for each of them](pictures/overview.png)

The pictures show a made-up shop. “Demo Agent” stands for the coding agent you use.

## What you get

A panel on the right side of the window with the sums of today. There is a card for each agent, the one with the most time first. With more than one agent, all of them together stand at the top.

![The panel from close: cards of agents, each with a bar for the time it worked and one for the time it waited](pictures/panel.png)

A card says how long the agent worked and how often it finished, and how long it waited for you and how often. The bars make the cards comparable: the longest time of the day fills one.

It counts by itself while the app is open, and it keeps seven days. It sends nothing to an agent and tells nobody what it counted. It speaks English and Turkish, as the app does.

The panel takes the colours of the app, dark or light, or those of a theme:

![The same panel in the light colours of the app](pictures/overview-light.png)

## How to use it

1. **Look at it.** There is nothing to start or to stop.
2. **Look at the days before** with the arrows at the top, up to seven days in all.

   ![An earlier day, with an arrow to the day before and one to the day after](pictures/day-before.png)

The cross at the top closes the panel, and the counting goes on. **Show The day** in the command list (`F1`) brings it back.

## Settings

Press the sign with the two sliders at the top of the panel. Weavr has this one for every mod with a panel:

| Setting | At first | What it does |
| --- | --- | --- |
| Where it stands | Right | Left, right, top, bottom, or in a window over the terminals |

## What it may do

| Permission | Why |
| --- | --- |
| `terminals` | The names of your terminals and workspaces and what the agents are doing: from that the time is counted |

It cannot see what is written in a terminal, and it talks to nobody. The seven days are kept on this computer only.

## Good to know

- It counts only while the app is open and the mod is on. The last line of the panel says since when.
- Time in which the computer slept is not counted.
- A terminal is known by its name and its workspace. Opened again under the same name, it goes on in the same card.
- It counts what Weavr sees an agent do, not how much came of it.
- Removing the mod removes the days.

## Install

1. In the Weavr app open **Settings → Mods and themes → Browse** and choose **The day**.
2. Press **Install**. It is copied to your computer, and nothing changes yet.
3. A window names what it may do. Read it and press **Turn on**.

Without the list it works too: enter `weavr-dev/mod-day` at the end of **Installed**.

To take it away, choose **Details** beside it under **Installed**, then **Remove**.

## Change it

Fork this repository and enter the address of your fork in the app. Or change the copy on your computer: **Open the folder** on the same page leads there, and the panel follows what you save. Installing this mod again replaces your changes; the app asks before it does. What a mod can do is in the [guide for authors](https://github.com/weavr-dev/weavr-app/blob/main/docs/mods.md).

What works without the app has tests: `node --test`, with Node 22.24 or later and no packages.

## Licence

[Apache-2.0](LICENSE). Copyright 2026 The Weavr authors.
