# Cost meter (deprecated)

> **Deprecated — archived.** Pi Roam now shows the session's cost by default: the `US$0.00` figure below the composer
> (in the transcript plugin's composer footer), next to the context gauge and cache hit rate. Its popover has the
> breakdown by kind, the last answer and per agent. This plugin is no longer needed; use the built-in figure instead.

Shows the session's running cost in a small meter at the top-left of the chat, including subagent and tool spend. It
reads the session's live spend from Pi Roam's `SessionSpend` and stacks with other chat meters (such as
`pi-roam-throughput`) in a shared top-left row.

## Install

```sh
pi-roam plugin install git:github.com/ekajaya740/pi-roam-cost-meter@v0.1.0
```

## Develop

```sh
npm install --ignore-scripts
npm run format
npm run check
npm test
```

The meter is a page hold (a web facet only): no kinds, agent tools or server facet.
