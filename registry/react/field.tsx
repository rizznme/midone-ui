import type { LabelHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

// @midone-classes field (written by npm run sync from spec/field.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-2 data-invalid:[&_[data-part=label]]:text-danger",
  label: "font-medium",
  description: "text-sm leading-normal text-muted-foreground",
  error: "text-sm text-danger",
} as const;
// @end

export type FieldProps = {
  label?: string;
  /** The control's id, so the label points at it. */
  htmlFor?: string;
  description?: ReactNode;
  /** Shown instead of the description, in the danger color. */
  error?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** <Field label="Email" htmlFor="email" description="Receipts go here." error={errors.email}><Input id="email" aria-invalid={!!errors.email} /></Field> */
export function Field({ label, htmlFor, description, error, children, className }: FieldProps) {
  return (
    <div data-midone="field" data-invalid={error ? "" : undefined} className={cn(classes.root, className)}>
      {label && <label data-part="label" htmlFor={htmlFor} className={classes.label}>{label}</label>}
      {children}
      {error ? <p data-part="error" className={classes.error}>{error}</p> : description && <p data-part="description" className={classes.description}>{description}</p>}
    </div>
  );
}

/** <Label htmlFor="email">Email</Label> */
export function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label data-midone="label" className={cn(classes.label, className)} {...props} />;
}
