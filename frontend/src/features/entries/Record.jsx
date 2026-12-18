import { dollars } from "../../lib/display.mjs";
export default function Record({ row: r, update, busy, canEdit }) {
  return (
    <article className="row">
      <small>
        #{r.id} · {r.status}
      </small>
      <h3>{r.title}</h3>
      <p>
        {r.kind} · {r.category} · <strong>{dollars(r.cents)}</strong>
      </p>
      {canEdit && (
        <select
          aria-label={"Status for " + r.title}
          value={r.status}
          disabled={busy}
          onChange={(e) => update({ id: r.id, status: e.target.value })}
        >
          {["Posted", "Voided"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      )}
    </article>
  );
}
