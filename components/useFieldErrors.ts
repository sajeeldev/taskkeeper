"use client";

import { useState } from "react";

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** Our own messages under each field instead of the browser's validation bubbles (the form is noValidate).
 *  messages: field name → friendly text, given the field's ValidityState; the browser's text is the fallback. */
export function useFieldErrors(messages: Record<string, (v: ValidityState) => string>) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  /** Marks every invalid field, focuses the first one and returns true when the form is valid. */
  const check = (form: HTMLFormElement) => {
    const next: Record<string, string> = {};
    let first: Field | null = null;
    for (const el of Array.from(form.elements) as Field[]) {
      if (!el.name || !el.willValidate) continue;
      mark(el, !el.validity.valid);
      if (el.validity.valid || next[el.name]) continue;
      // A custom validity (set by the form's own checks) already has the right words.
      next[el.name] =
        (!el.validity.customError && messages[el.name]?.(el.validity)) || el.validationMessage;
      first ??= el;
    }
    setErrors(next);
    first?.focus();
    return !first;
  };

  /** Form onChange/onInput: clears a field's message as soon as it becomes valid. */
  const onFix = (e: React.FormEvent<HTMLFormElement>) => {
    const el = e.target as Field;
    if (!el.name || !errors[el.name] || !el.validity.valid) return;
    mark(el, false);
    setErrors((prev) => {
      const next = { ...prev };
      delete next[el.name];
      return next;
    });
  };

  return { errors, check, onFix, reset: () => setErrors({}) };
}

/** aria-invalid plus a link to the message (id "<name>-err"), keeping any hint already linked. */
function mark(el: Field, bad: boolean) {
  const id = `${el.name}-err`;
  const ids = (el.getAttribute("aria-describedby") ?? "").split(" ").filter((x) => x && x !== id);
  if (bad) ids.push(id);
  if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
  else el.removeAttribute("aria-describedby");
  if (bad) el.setAttribute("aria-invalid", "true");
  else el.removeAttribute("aria-invalid");
}
