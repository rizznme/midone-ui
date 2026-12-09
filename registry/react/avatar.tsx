import * as zag from "@zag-js/avatar";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

// @midone-classes avatar (written by npm run sync from spec/avatar.js: change them there)
const classes = {
  root: "relative flex shrink-0 items-center justify-center overflow-hidden bg-foreground/5",
  size: {
    sm: "size-9 rounded-lg text-xs",
    md: "size-14 rounded-xl text-sm",
    lg: "size-20 rounded-2xl text-lg",
  },
  bordered: "border-3 border-transparent ring-1 ring-foreground/20",
  image: "absolute inset-0 size-full object-cover",
  fallback: "font-medium",
} as const;
// @end

export type AvatarProps = { src?: string; alt?: string; fallback: string; size?: keyof typeof classes.size; bordered?: boolean; className?: string };

/** <Avatar src={user.photo} alt={user.name} fallback="RP" /> */
export function Avatar({ src, alt = "", fallback, size = "md", bordered = true, className }: AvatarProps) {
  const service = useMachine(zag.machine, { id: useId() });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} data-midone="avatar" className={cn(classes.root, classes.size[size], bordered && classes.bordered, className)}>
      {src && <img {...api.getImageProps()} src={src} alt={alt} className={classes.image} />}
      <span {...api.getFallbackProps()} className={classes.fallback}>{fallback}</span>
    </div>
  );
}
