import s from "./Mock.module.scss";

export default function AdalatMock() {
  return (
    <>
      <dl className={s.card}>
        <div className={s.kv}>
          <dt>Forum</dt>
          <dd>District Court</dd>
        </div>
        <div className={s.kv}>
          <dt>Status</dt>
          <dd>Pending</dd>
        </div>
        <div className={s.kv}>
          <dt>Next hearing</dt>
          <dd className={s.signal}>in 3 days</dd>
        </div>
        <div className={s.kv}>
          <dt>Last order</dt>
          <dd>Summarised</dd>
        </div>
      </dl>
      <p className={s.sms}>
        <span>SMS · AdalatTrack</span>
        Your hearing moved to Thursday. Last order, in short: the court granted time to file a reply.
      </p>
    </>
  );
}
