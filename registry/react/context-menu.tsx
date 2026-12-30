import * as zag from "@zag-js/menu";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useEffect, useId, type MouseEvent, type ReactNode } from "react";
import { cn } from "./cn";
import { MenuPopup, type MenuListProps } from "./menu";

import { useDir } from "./dir";
// @midone-classes context-menu (written by npm run sync from spec/context-menu.js: change them there)
const classes = {
  trigger: "[-webkit-touch-callout:none]",
} as const;
// @end

export type ContextMenuProps = MenuListProps & {
  /** The area a right click (or a long press) opens it on: trigger={(props) => <div {...props}>...</div>} */
  trigger: (props: Record<string, unknown>) => ReactNode;
  /** Where it opens from the pointer: "bottom-start" (under and to the right), or "top" above it (a dock's menu). */
  placement?: "bottom-start" | "top" | "top-start" | "right-start";
  /** Off: the browser's own menu shows instead. */
  disabled?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Classes for the area. */
  triggerClassName?: string;
};

/** <ContextMenu items={[{ value: "rename", label: "Rename" }]} onSelect={run} trigger={(props) => <div {...props}>{files}</div>} /> */
export function ContextMenu({ trigger, placement = "bottom-start", disabled, open, onOpenChange, triggerClassName, ...list }: ContextMenuProps) {
  const service = useMachine(zag.machine, { id: useId(), dir: useDir(), open, onOpenChange: (d) => onOpenChange?.(d.open), positioning: { strategy: "fixed", placement, gutter: 4 }, onSelect: (d) => list.onSelect?.(d.value) });
  const api = zag.connect(service, normalizeProps);
  useEffect(() => {
    if (disabled) zag.connect(service, normalizeProps).setOpen(false);
  }, [disabled, service]);
  const props = api.getContextTriggerProps() as Record<string, unknown> & { onContextMenu?: (event: MouseEvent) => void };
  return (
    <>
      {trigger({
        ...(disabled ? {} : props),
        // A menu inside the area (a row's, an icon's) answered this click already.
        onContextMenu: disabled ? undefined : (event: MouseEvent) => !event.defaultPrevented && props.onContextMenu?.(event),
        "data-midone": "context-menu",
        className: cn(classes.trigger, triggerClassName),
      })}
      <MenuPopup api={api} service={service} {...list} />
    </>
  );
}
