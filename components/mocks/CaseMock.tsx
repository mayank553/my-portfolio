import type { CaseStudy, MockKind } from "@/content/site";
import AdalatMock from "./AdalatMock";
import MmtMock from "./MmtMock";
import SceneSenseMock from "./SceneSenseMock";
import SuretyMock from "./SuretyMock";
import OneMgMock from "./OneMgMock";
import styles from "./Mock.module.scss";

const MOCKS: Record<MockKind, { title: string; Body: () => React.ReactNode }> = {
  adalattrack: { title: "Case card · SMS", Body: AdalatMock },
  makemytrip: { title: "Refund split · bus prompt", Body: MmtMock },
  scenesense: { title: "Scene search", Body: SceneSenseMock },
  surety: { title: "Device locker", Body: SuretyMock },
  onemg: { title: "Promise vs reality", Body: OneMgMock },
};

/** Small coded UI vignette (not a screenshot), always labelled for what it is. */
export default function CaseMock({ kind, label }: { kind: MockKind; label: CaseStudy["mockLabel"] }) {
  const { title, Body } = MOCKS[kind];
  return (
    <figure className={styles.frame} aria-label={`${label} mock-up: ${title}`}>
      <figcaption className={styles.bar}>
        <span className={styles.label}>{label}</span>
        <span className={styles.title}>{title}</span>
      </figcaption>
      <div className={styles.body}>
        <Body />
      </div>
    </figure>
  );
}
