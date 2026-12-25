"use client";

import { useEffect, useState } from "react";
import { CONTACT } from "@/content/site";
import { ArrowRightIcon, PhoneIcon } from "./Icons";

export function MobileStickyBar({
  callLabel,
  quoteLabel,
}: {
  callLabel: string;
  quoteLabel: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`mobile-sticky-bar ${visible ? "visible" : ""}`}
      aria-label="Quick actions"
      aria-hidden={!visible}
    >
      <a
        href={CONTACT.phoneHref}
        className="btn btn-ghost-dark btn-sm"
        tabIndex={visible ? 0 : -1}
      >
        <PhoneIcon size={15} />
        {callLabel}
      </a>
      <a
        href="#quote"
        className="btn btn-light btn-sm"
        tabIndex={visible ? 0 : -1}
      >
        {quoteLabel}
        <ArrowRightIcon size={15} />
      </a>
    </div>
  );
}
