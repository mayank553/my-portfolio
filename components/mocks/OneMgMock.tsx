import { cases } from "@/content/site";
import s from "./Mock.module.scss";

const northStar = cases.find((c) => c.slug === "tata-1mg")?.northStar;

export default function OneMgMock() {
  return (
    <>
      <div className={s.vs}>
        <div>
          <span className={s.small}>App shows</span>
          <b>30 min</b>
        </div>
        <div>
          <span className={s.small}>Arrives</span>
          <b className={s.bad}>1–3 days</b>
        </div>
      </div>
      {northStar && (
        <p className={s.north}>
          <span>North star</span>
          {northStar}
        </p>
      )}
    </>
  );
}
