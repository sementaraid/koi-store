import type { ComponentProps, ReactNode } from 'react';
import { cn } from 'cn';

import { Input } from './Input';
import { Label } from './primitives/label';
import { RenderIf } from './RenderIf';

type FormFieldIdentity =
  | { id: string; name?: string }
  | { id?: string; name: string };

export type FormFieldProps = Omit<ComponentProps<'input'>, 'id'> &
  FormFieldIdentity & {
    label: string;
    error?: string;
    hint?: ReactNode;
    className?: string;
  };

export function FormField({
  label,
  error,
  hint,
  className,
  id: idProp,
  ...input
}: FormFieldProps) {
  const id = idProp ?? `field-${input.name}`;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className={cn('grid gap-1.5', className)}>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          cn(hint && hintId, error && errorId).trim() || undefined
        }
        {...input}
      />
      <RenderIf when={hint}>
        {(node) => (
          <div id={hintId} className="text-xs text-muted-foreground">
            {node}
          </div>
        )}
      </RenderIf>
      <RenderIf when={error}>
        {(message) => (
          <p id={errorId} role="alert" className="text-xs text-destructive-ink">
            {message}
          </p>
        )}
      </RenderIf>
    </div>
  );
}
