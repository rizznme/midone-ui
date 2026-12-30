<script module lang="ts">
  export type Step = { title: string; description?: string };
</script>

<script lang="ts">
  import * as zag from "@zag-js/steps";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes steps (written by npm run sync from spec/steps.js: change them there)
  const classes = {
    root: "w-full",
    list: "flex items-center gap-3",
    item: "group/step flex flex-1 items-center gap-3 last:flex-none",
    trigger: "flex shrink-0 cursor-pointer items-center gap-2.5 rounded-item text-start outline-none focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-default",
    indicator: "grid size-6 shrink-0 place-items-center rounded-full border border-input bg-card text-xs font-medium tabular-nums text-muted-foreground transition-[background-color,border-color,color] duration-200 ease-out data-current:border-primary data-current:text-primary data-complete:border-primary data-complete:bg-primary data-complete:text-primary-foreground [&_svg]:size-3",
    title: "text-sm font-medium text-muted-foreground transition-colors duration-200 group-data-current/step:text-foreground group-data-complete/step:text-foreground",
    description: "block text-xs font-normal text-muted-foreground",
    separator: "h-px min-w-4 flex-1 bg-border transition-colors duration-300 data-complete:bg-primary",
  } as const;
  // @end

  type Props = {
    steps: Step[];
    step?: number;
    defaultStep?: number;
    linear?: boolean;
    onStepChange?: (step: number) => void;
    class?: string;
  };
  let { steps, step = $bindable(), defaultStep, linear = true, onStepChange, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    count: steps.length,
    step,
    defaultStep,
    linear,
    onStepChange: (d: { step: number }) => {
      step = d.step;
      onStepChange?.(d.step);
    },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
  // A progress list, not tabs: each step's content is the page's own, so zag's tablist roles would
  // point (aria-controls) at panels that don't exist. Steps are buttons in a list; the current one
  // carries aria-current="step".
  const listProps = $derived.by(() => {
    const { role: _r, "aria-owns": _o, "aria-orientation": _a, ...p } = api.getListProps() as Record<string, unknown>;
    return p;
  });
  const triggerProps = (index: number) => {
    const { role: _t, "aria-controls": _c, "aria-selected": _s, ...p } = api.getTriggerProps({ index }) as Record<string, unknown>;
    return p;
  };
</script>

<!-- <Steps bind:step steps={[{ title: "Your business" }, { title: "Payments" }, { title: "Go live" }]} /> -->
<div {...api.getRootProps()} data-midone="steps" class={cn(classes.root, className)}>
  <ol {...listProps} class={classes.list}>
    {#each steps as s, index (index)}
      {@const state = api.getItemState({ index })}
      <li {...api.getItemProps({ index })} class={classes.item}>
        <button {...triggerProps(index)} disabled={linear && !state.completed} class={classes.trigger}>
          <span {...api.getIndicatorProps({ index })} class={classes.indicator}>
            {#if state.completed}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
            {:else}{index + 1}{/if}
          </span>
          <span class={classes.title}>{s.title}{#if s.description}<span class={classes.description}>{s.description}</span>{/if}</span>
        </button>
        {#if index < steps.length - 1}<span {...api.getSeparatorProps({ index })} class={classes.separator}></span>{/if}
      </li>
    {/each}
  </ol>
</div>
