import Button from "@/components/ui/Button";
import { ui } from "@/content/site";

export default function NotFound() {
  return (
    <section className="container" style={{ paddingBlock: "var(--section-y)", display: "grid", gap: "var(--space-5)" }}>
      <p className="mono">{ui.notFound.code}</p>
      <h1 className="display" style={{ fontSize: "var(--fs-h2)" }}>
        {ui.notFound.title}
      </h1>
      <div>
        <Button href="/" variant="solid">
          {ui.notFound.back}
        </Button>
      </div>
    </section>
  );
}
