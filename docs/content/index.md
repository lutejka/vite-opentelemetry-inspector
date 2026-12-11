---
seo:
  title: vite-opentelemetry-inspector Documentation
  description: Inspect OpenTelemetry traces, logs & metrics during development with this standalone Vite DevTools plugin built on devframe.
---

::u-page-hero
#title
vite-opentelemetry-inspector

#description
Inspect OpenTelemetry traces, logs & metrics while you develop. A standalone [Vite](https://vite.dev) DevTools plugin built on [devframe](https://devfra.me).

#links
  :::u-button
  ---
  color: neutral
  size: xl
  to: /getting-started/introduction
  trailing-icon: i-lucide-arrow-right
  ---
  Get Started
  :::

  :::u-button
  ---
  color: neutral
  icon: i-simple-icons-github
  size: xl
  to: https://github.com/lutejka/vite-opentelemetry-inspector
  target: _blank
  variant: outline
  ---
  View on GitHub
  :::
::

::u-page-section
#title
What you can do

#features
  :::u-page-feature
  ---
  icon: i-lucide-list-tree
  to: /guide/panel
  ---
  #title
  Explore traces

  #description
  Open a waterfall timeline with span details, attributes, events and links.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-scroll-text
  to: /guide/panel
  ---
  #title
  Read logs

  #description
  Scan expandable log entries with severity badges, correlated to their traces.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-chart-line
  to: /guide/panel
  ---
  #title
  Analyze metrics

  #description
  Group data points by metric name with sparklines, bucket bars, pinning and full charts.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-upload
  to: /guide/ingest
  ---
  #title
  Ingest OTLP JSON

  #description
  Point any OpenTelemetry SDK or collector at the dev server's ingest endpoint.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-puzzle
  to: /guide/devframe
  ---
  #title
  Mount it anywhere

  #description
  The panel is a devframe — mount it in any devframe host, not just Vite DevTools.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-bot
  to: /guide/mcp
  ---
  #title
  Expose AI agent tools

  #description
  Serve trace, span, log and metric queries to AI agents over the MCP adapter.
  :::
::

::u-page-section
  :::u-page-grid
    ::::u-page-card
    ---
    spotlight: true
    class: col-span-2 lg:col-span-1
    ---
      :::::u-color-mode-image
      ---
      alt: Trace waterfall timeline with span details
      class: w-full rounded-lg
      dark: /images/trace-dark.png
      light: /images/trace-light.png
      ---
      :::::

    #title
    Trace explorer

    #description
    A waterfall timeline with span details, so you can see where time goes in a single request.
    ::::

    ::::u-page-card
    ---
    spotlight: true
    class: col-span-2 lg:col-span-1
    ---
      :::::u-color-mode-image
      ---
      alt: Logs view with expandable entries and severity badges
      class: w-full rounded-lg
      dark: /images/logs-dark.png
      light: /images/logs-light.png
      ---
      :::::

    #title
    Log viewer

    #description
    Expandable entries with severity badges, linked to the traces and spans they belong to.
    ::::

    ::::u-page-card
    ---
    spotlight: true
    class: col-span-2 md:col-span-1
    ---
      :::::div{.bg-elevated.rounded-lg.p-3.overflow-x-auto}
      ```ts [vite.config.ts]
      import { defineConfig } from 'vite'
      import { viteOpentelemetryInspector } from 'vite-opentelemetry-inspector'

      export default defineConfig({
        plugins: [viteOpentelemetryInspector()],
      })
      ```
      :::::

    #title
    One plugin, zero setup

    #description
    Add the plugin and the OpenTelemetry panel appears in the Vite DevTools dock during `vite dev`.
    ::::
  :::
::