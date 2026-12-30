# Cost meter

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
