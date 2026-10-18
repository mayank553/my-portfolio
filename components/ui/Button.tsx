import Link from "next/link";
import type { ComponentProps } from "react";
import styles from "./Button.module.scss";

type Variant = "solid" | "outline" | "signal";

type Props = ComponentProps<typeof Link> & { variant?: Variant; external?: boolean };

export default function Button({ variant = "outline", external, className, children, ...rest }: Props) {
  const cls = [styles.btn, styles[variant], className].filter(Boolean).join(" ");
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Link className={cls} {...ext} {...rest}>
      {children}
    </Link>
  );
}

export { styles as buttonStyles };
