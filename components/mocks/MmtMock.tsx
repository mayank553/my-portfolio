import s from "./Mock.module.scss";

export default function MmtMock() {
  return (
    <>
      <p className={s.before}>Before: one total ₹2,595</p>
      <div className={s.split}>
        <div>
          <span className={s.small}>Cash, to payment method</span>
          <b>₹865</b>
        </div>
        <div>
          <span className={s.small}>Voucher</span>
          <b>₹1,730</b>
        </div>
      </div>
      <div className={s.prompt}>
        <span>Has your bus departed yet?</span>
        <div className={s.choices} aria-hidden="true">
          <span>Yes, moving</span>
          <span>Still waiting</span>
        </div>
      </div>
    </>
  );
}
