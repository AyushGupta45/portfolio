"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Copy, Mail } from "lucide-react";
import { ActionLink, Button, Icon, Status, Surface } from "@/components/dex2/primitives";

export function ContactEmail({ email }: { email: string }) {
  const [feedback, setFeedback] = useState<"copied" | "failed" | null>(null);
  const copying = useRef(false);
  const domainStart = email.lastIndexOf("@");

  useEffect(() => {
    if (feedback !== "copied") return;
    const timer = window.setTimeout(() => setFeedback(null), 2500);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function copyEmail() {
    if (copying.current) return;
    copying.current = true;
    setFeedback(null);

    try {
      if (!navigator.clipboard?.writeText) {
        setFeedback("failed");
        return;
      }

      await navigator.clipboard.writeText(email);
      setFeedback("copied");
    } catch {
      setFeedback("failed");
    } finally {
      copying.current = false;
    }
  }

  return (
    <Surface tone="secondary" className="contact-email">
      <div className="contact-address">
        <span className="panel-emblem"><Icon><Mail /></Icon></span>
        <div>
          <p className="dex2-metadata">DIRECT EMAIL</p>
          <h2 className="contact-email-address">
            {domainStart < 0 ? email : <>{email.slice(0, domainStart)}<wbr />{email.slice(domainStart)}</>}
          </h2>
        </div>
      </div>
      <div className="contact-email-actions">
        <div className="contact-email-buttons">
          <ActionLink href={`mailto:${email}`} variant="primary" trailingIcon={<ArrowUpRight />}>Send email</ActionLink>
          <Button variant="secondary" leadingIcon={<Copy />} onClick={copyEmail}>Copy email</Button>
        </div>
        <div className="contact-copy-feedback" role="status" aria-atomic="true">
          {feedback === "copied" && <Status state="ready">Email copied</Status>}
          {feedback === "failed" && <Status state="error">Couldn’t copy. Select and copy the address above.</Status>}
        </div>
      </div>
    </Surface>
  );
}
