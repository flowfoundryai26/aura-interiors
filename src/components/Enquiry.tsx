"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Copy, X } from "lucide-react";
import { messageFor, whatsappURL, type RequestDetails } from "@/lib/enquiry";

function Preview({ text, close }: { text: string; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const [status, setStatus] = useState("");
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      field.current?.focus();
      field.current?.select();
      setStatus("Select Copy on your device.");
    }
  }
  return createPortal(
    <dialog
      className="preview"
      ref={dialog}
      onCancel={close}
      aria-label="WhatsApp message preview"
    >
      <button className="close" aria-label="Close preview" onClick={close}>
        <X />
      </button>
      <h3>Your message</h3>
      <p>
        Direct WhatsApp chat isn’t available yet. You can copy your enquiry
        below.
      </p>
      <textarea
        readOnly
        aria-label="Message"
        ref={field}
        value={text}
        rows={Math.min(12, text.split("\n").length + 3)}
      />
      <button className="btn" onClick={copy}>
        <Copy size={17} /> Copy Message
      </button>{" "}
      <span role="status">{status}</span>
    </dialog>,
    document.body,
  );
}

export function useEnquiry() {
  const [text, setText] = useState("");
  function open(request: RequestDetails) {
    const message = messageFor(request),
      href = whatsappURL(message);
    if (href) window.open(href, "_blank", "noopener,noreferrer");
    else setText(message);
  }
  return {
    open,
    preview: text ? <Preview text={text} close={() => setText("")} /> : null,
  };
}

export function Chat({
  request = { kind: "general" },
  children,
  className,
  label,
}: {
  request?: RequestDetails;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const { open, preview } = useEnquiry();
  const href = whatsappURL(messageFor(request));
  return href ? (
    <a
      className={className}
      aria-label={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ) : (
    <>
      <button
        type="button"
        aria-label={label}
        className={className}
        onClick={() => open(request)}
      >
        {children}
      </button>
      {preview}
    </>
  );
}
