import * as zag from "@zag-js/avatar";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, type CSSProperties, type HTMLAttributes } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes avatar (written by npm run sync from spec/avatar.js: change them there)
const classes = {
  root: "relative flex shrink-0 items-center justify-center overflow-hidden bg-muted",
  size: {
    sm: "size-9 rounded-item text-xs",
    md: "size-14 rounded-control text-sm",
    lg: "size-20 rounded-box text-lg",
  },
  bordered: "ring-1 ring-border ring-offset-2 ring-offset-card",
  image: "absolute inset-0 size-full object-cover transition-[opacity,display] duration-300 ease-out transition-discrete starting:opacity-0",
  fallback: "font-medium",
} as const;
// @end

// Any other attribute (title, style, data-*) goes on the root, as Vue passes them on.
export type AvatarProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & { src?: string; alt?: string; fallback: string; size?: keyof typeof classes.size; bordered?: boolean };

/** <Avatar src={user.photo} alt={user.name} fallback="RP" /> */
export function Avatar({ src, alt = "", fallback, size = "md", bordered = true, className, style, ...rest }: AvatarProps) {
  const service = useMachine(zag.machine, { id: useId(), dir: useDir() });
  const api = zag.connect(service, normalizeProps);
  const rootProps = api.getRootProps();
  return (
    <div {...rest} {...rootProps} data-midone="avatar" className={cn(classes.root, classes.size[size], bordered && classes.bordered, className)} style={{ ...(rootProps.style as CSSProperties | undefined), ...style }}>
      {src && <img {...api.getImageProps()} src={src} alt={alt} className={classes.image} />}
      <span {...api.getFallbackProps()} className={classes.fallback}>{fallback}</span>
    </div>
  );
}
