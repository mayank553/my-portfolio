"use client";

import { Command } from "cmdk";
import { MotionConfig, motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { palette, person, type CommandId } from "@/content/site";
import { PALETTE_EVENT } from "@/lib/palette";
import { scrollToTarget } from "@/lib/lenis";
import { copyEmail } from "@/lib/copyEmail";
import { isSignalOff, setSignalOff } from "@/lib/signal";
import { showToast } from "@/lib/toast";
import styles from "./CommandPalette.module.scss";

const CASE_SLUG: Partial<Record<CommandId, string>> = {
  adalattrack: "adalattrack",
  makemytrip: "makemytrip",
  scenesense: "scenesense",
  suretyplus: "surety-plus",
  "1mg": "tata-1mg",
};

function isTyping(el: EventTarget | null) {
  const t = el as HTMLElement | null;
  return !!t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
}

/** "Press /" terminal: `/` or Ctrl/⌘+K opens it; arrows, Enter, Esc. Loaded lazily by PaletteHost. */
export default function CommandPalette({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if ((k === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !isTyping(e.target) && !open)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(PALETTE_EVENT, onOpen);
    };
  }, [open]);

  const goSection = useCallback(
    (id: string) => {
      if (pathname === "/") scrollToTarget(`#${id}`);
      else router.push(`/#${id}`);
    },
    [pathname, router],
  );

  const run = useCallback(
    (id: CommandId) => {
      setOpen(false);
      setQuery("");
      const slug = CASE_SLUG[id];
      if (slug) return router.push(`/work/${slug}`);
      switch (id) {
        case "work":
        case "experience":
        case "thinking":
        case "contact":
          return goSection(id);
        case "top":
          return pathname === "/" ? scrollToTarget(0) : router.push("/");
        case "email":
          return void copyEmail(person.email);
        case "resume":
          return void window.open(person.resume, "_blank", "noopener");
        case "bw": {
          const off = !isSignalOff();
          setSignalOff(off);
          return showToast(off ? palette.bwOn : palette.bwOff);
        }
      }
    },
    [goSection, pathname, router],
  );

  return (
    <Command.Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) setQuery("");
      }}
      label="Command palette"
      loop
      value={selected}
      onValueChange={setSelected}
      overlayClassName={styles.overlay}
      contentClassName={styles.content}
      className={styles.palette}
    >
      <div className={styles.inputRow}>
        <span className={styles.prompt} aria-hidden="true">
          :/
        </span>
        <Command.Input
          value={query}
          onValueChange={setQuery}
          placeholder={palette.placeholder}
          className={styles.input}
        />
        <kbd className={styles.esc}>Esc</kbd>
      </div>
      <MotionConfig reducedMotion="user">
        <Command.List className={styles.list} data-lenis-prevent>
          <Command.Empty className={styles.empty}>{palette.empty}</Command.Empty>
          {palette.groups.map((g) => (
            <Command.Group key={g.heading} heading={g.heading} className={styles.group}>
              {g.items.map((item) => (
                <Command.Item
                  key={item.id}
                  value={item.id}
                  keywords={item.keywords}
                  onSelect={() => run(item.id)}
                  className={styles.item}
                >
                  {/* signal bar glides to the highlighted command */}
                  {selected === item.id && (
                    <motion.span
                      layoutId="palette-selection"
                      className={styles.selection}
                      transition={{ type: "spring", stiffness: 520, damping: 42 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className={styles.cmd}>{item.label}</span>
                  <span className={styles.hint}>{item.hint}</span>
                </Command.Item>
              ))}
            </Command.Group>
          ))}
        </Command.List>
      </MotionConfig>
    </Command.Dialog>
  );
}
