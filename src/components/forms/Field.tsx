import styles from "./forms.module.css";

type Common = {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  defaultValue?: string;
};

function Wrap({ name, label, error, hint, optional, children }: Common & { children: React.ReactNode }) {
  return (
    <div className={styles.field} data-invalid={!!error}>
      <label htmlFor={name} className={styles.label}>
        {label}
        {optional && <span className={styles.optional}> (optional)</span>}
      </label>
      {hint && (
        <p id={`${name}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${name}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (name: string, error?: string, hint?: string) =>
  [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined;

export function TextField({ type = "text", autoComplete, ...p }: Common & { type?: string; autoComplete?: string }) {
  return (
    <Wrap {...p}>
      <input
        id={p.name}
        name={p.name}
        type={type}
        autoComplete={autoComplete}
        required={!p.optional}
        defaultValue={p.defaultValue}
        aria-invalid={!!p.error}
        aria-describedby={describedBy(p.name, p.error, p.hint)}
        className={styles.input}
      />
    </Wrap>
  );
}

export function TextArea({ rows = 5, ...p }: Common & { rows?: number }) {
  return (
    <Wrap {...p}>
      <textarea
        id={p.name}
        name={p.name}
        rows={rows}
        required={!p.optional}
        defaultValue={p.defaultValue}
        aria-invalid={!!p.error}
        aria-describedby={describedBy(p.name, p.error, p.hint)}
        className={styles.input}
      />
    </Wrap>
  );
}

export function Select({ options, placeholder = "Choose one", ...p }: Common & { options: readonly { value: string; label: string }[]; placeholder?: string }) {
  return (
    <Wrap {...p}>
      <div className={styles.selectWrap}>
        <select
          id={p.name}
          name={p.name}
          required={!p.optional}
          defaultValue={p.defaultValue ?? ""}
          aria-invalid={!!p.error}
          aria-describedby={describedBy(p.name, p.error, p.hint)}
          className={styles.input}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </Wrap>
  );
}

/** Honeypot + timing fields used by the server-side spam check. */
export function SpamGuard() {
  return (
    <div aria-hidden="true" className={styles.trap}>
      <label htmlFor="company_url_confirm">Leave this field empty</label>
      <input id="company_url_confirm" name="company_url_confirm" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
