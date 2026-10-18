import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container" style={{ paddingBlock: "var(--section-y)", display: "grid", gap: "var(--space-5)" }}>
      <p className="mono">404 / Not in the spec</p>
      <h1 className="display" style={{ fontSize: "var(--fs-h2)" }}>
        This page was never scoped.
      </h1>
      <div>
        <Button href="/" variant="solid">
          Back to the start
        </Button>
      </div>
    </section>
  );
}
