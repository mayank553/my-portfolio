import s from "./Mock.module.scss";

const DEVICES = [
  { name: "Television", status: "Active", tone: s.ok, note: "" },
  { name: "Laptop", status: "7 days left", tone: s.warn, note: "Reminder sent on WhatsApp" },
  { name: "Washing machine", status: "Expired", tone: s.bad, note: "AMC renewal available" },
];

export default function SuretyMock() {
  return (
    <ul role="list" style={{ display: "grid", gap: "var(--space-2)", padding: 0 }}>
      {DEVICES.map((d) => (
        <li key={d.name} className={s.device}>
          <span>{d.name}</span>
          <span className={`${s.chip} ${d.tone}`}>{d.status}</span>
          {d.note && <span className={s.small}>{d.note}</span>}
        </li>
      ))}
    </ul>
  );
}
