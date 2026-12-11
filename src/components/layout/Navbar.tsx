"use client";

import { useState } from "react";
import Link from "next/link";
import { navLinks, site } from "@/content/site";
import { CloseIcon, Container, MenuIcon } from "@/components/ui";
import styles from "./Navbar.module.css";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={styles.header}>
      <Container className={styles.bar}>
        <Link href="/" className={styles.logo} onClick={close}>
          {site.name}
        </Link>

        <nav aria-label="Main">
          <ul id="nav-menu" className={styles.links} data-open={open}>
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className={styles.link} onClick={close}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </Container>
    </header>
  );
}
