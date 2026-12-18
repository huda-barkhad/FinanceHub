import { useState } from "react";
export default function Editor({ fields, label, onSave, busy, draft = {} }) {
  const [revision, setRevision] = useState(0);
  return (
    <form
      className="panel"
      key={revision}
      onSubmit={async (e) => {
        e.preventDefault();
        const ok = await onSave(
          Object.fromEntries(new FormData(e.currentTarget)),
        );
        if (ok) setRevision((n) => n + 1);
      }}
    >
      <h2>{label}</h2>
      {Object.entries(fields).map(([k, v]) => (
        <label key={k}>
          {k === "followUp"
            ? "Next follow-up"
            : k === "amount"
              ? "Amount (USD)"
              : k}
          {Array.isArray(v) ? (
            <select name={k} defaultValue={draft[k] || v[0]}>
              {v.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          ) : ["notes", "content"].includes(k) ? (
            <textarea required name={k} placeholder={v} />
          ) : (
            <input
              name={k}
              required
              type={
                ["due", "followUp"].includes(k)
                  ? "date"
                  : k === "email"
                    ? "email"
                    : "text"
              }
              defaultValue={draft[k] || ""}
              placeholder={v}
            />
          )}
        </label>
      ))}
      <button disabled={busy}>{label}</button>
    </form>
  );
}
