/**
 * Form controls with inline validation.
 *
 * They keep native constraint validation (`required`, `type="email"`), so form
 * submission logic is unchanged, but replace the browser's bubble with an
 * inline message under the field. The first invalid field gets focus.
 */
import { forwardRef, useId, useState } from 'react';
import { AlertCircle } from './icons';
import { Select } from './Select';
import { cx } from './ui';

const CONTROL =
  'w-full rounded-lg border border-line-input bg-surface text-[16px] text-ink shadow-[0_1px_2px_rgb(17_17_16/0.04)] sm:text-[14px] ' +
  'placeholder:text-ink-3 transition-[border-color,box-shadow] duration-150 ' +
  'hover:border-[#B9B7B1] focus:border-accent focus:outline-none focus:ring-[3px] focus:ring-accent/15 ' +
  'aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger/15 ' +
  'disabled:cursor-not-allowed disabled:bg-subtle disabled:text-ink-3';

export const controlClass = CONTROL;

let focusedInvalid = false;

function messageFor(el, label, messages = {}) {
  const v = el.validity;
  if (v.valueMissing) {
    if (messages.valueMissing) return messages.valueMissing;
    return el.type === 'checkbox' ? 'Check this box to continue.' : `${label} can’t be empty.`;
  }
  if (v.typeMismatch && el.type === 'email') return messages.typeMismatch || 'Enter a valid email, like name@example.com.';
  return el.validationMessage;
}

/** Shared validation wiring for any native control. */
function useValidation(label, messages, { onBlur, onInput } = {}) {
  const [error, setError] = useState('');
  const check = (el) => setError(el.validity.valid ? '' : messageFor(el, label, messages));

  return {
    error,
    handlers: {
      onInvalid: (e) => {
        e.preventDefault(); // suppress the browser bubble; we render inline
        check(e.currentTarget);
        if (!focusedInvalid) {
          focusedInvalid = true;
          e.currentTarget.focus();
          setTimeout(() => {
            focusedInvalid = false;
          }, 0);
        }
      },
      onBlur: (e) => {
        // Only validate on blur once the person has typed something; don't nag empty fields.
        if (e.currentTarget.value) check(e.currentTarget);
        onBlur?.(e);
      },
      onInput: (e) => {
        if (error) check(e.currentTarget);
        onInput?.(e);
      },
    },
  };
}

function FieldShell({ id, label, hint, error, optional, children, className = '' }) {
  return (
    <div className={cx('min-w-0', className)}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between gap-2 text-[13px] font-medium text-ink">
        <span>{label}</span>
        {optional && <span className="text-[12px] font-normal text-ink-2">Optional</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex animate-fade-in items-start gap-1.5 text-[12.5px] text-danger">
          <AlertCircle className="mt-px size-3.5" strokeWidth={2} />
          <span>{error}</span>
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-[12.5px] text-ink-2">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

const describedBy = (id, error, hint) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined);

export const TextField = forwardRef(function TextField(
  { label, hint, messages, optional, className, inputClassName = '', onBlur, onInput, ...props },
  ref,
) {
  const id = useId();
  const { error, handlers } = useValidation(label, messages, { onBlur, onInput });
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <input
        ref={ref}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cx(CONTROL, 'h-10 px-3', inputClassName)}
        {...props}
        {...handlers}
      />
    </FieldShell>
  );
});

export function TextAreaField({ label, hint, messages, optional, className, rows = 3, onBlur, onInput, ...props }) {
  const id = useId();
  const { error, handlers } = useValidation(label, messages, { onBlur, onInput });
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cx(CONTROL, 'resize-y px-3 py-2.5 leading-relaxed')}
        {...props}
        {...handlers}
      />
    </FieldShell>
  );
}

/** Custom dropdown (see Select.jsx); re-exported so forms import from one place. */
export { Select };

export function SelectField({ label, hint, className, children, ...props }) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} className={className}>
      <Select id={id} aria-describedby={hint ? `${id}-hint` : undefined} {...props}>
        {children}
      </Select>
    </FieldShell>
  );
}

export function CheckboxField({ label, messages, children, className = '', ...props }) {
  const id = useId();
  const { error, handlers } = useValidation(label, messages);
  return (
    <div className={className}>
      <label htmlFor={id} className="group flex cursor-pointer items-start gap-3 text-[13.5px] leading-relaxed text-ink-2">
        <input
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-[3px] size-4 shrink-0 cursor-pointer rounded accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          {...props}
          {...handlers}
          onBlur={undefined}
          onChange={(e) => {
            props.onChange?.(e);
            if (error) handlers.onInput(e);
          }}
        />
        <span className="group-hover:text-ink">{children}</span>
      </label>
      {error && (
        <p id={`${id}-error`} className="ml-7 mt-1 flex animate-fade-in items-start gap-1.5 text-[12.5px] text-danger">
          <AlertCircle className="mt-px size-3.5" strokeWidth={2} />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
