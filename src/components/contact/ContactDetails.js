"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import Button from "@/components/ui/Button";

const icons = { email: Mail, phone: Phone, location: MapPin };

/**
 * Contact details as a definition list. Items with `copy` get a Copy button;
 * a toast confirms it (role="status", so screen readers announce it too) and
 * the button shows a tick for a few seconds.
 *
 * @param {{
 *   items: { kind: "email" | "phone" | "location", label: string, value: string, href?: string, copy?: boolean }[],
 * }} props
 */
export default function ContactDetails({ items }) {
  const [toast, setToast] = useState("");
  const [copied, setCopied] = useState(null); // kind of the item just copied
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const notify = (message, kind = null) => {
    clearTimeout(timer.current);
    setToast(message);
    setCopied(kind);
    timer.current = setTimeout(() => {
      setToast("");
      setCopied(null);
    }, 3000);
  };

  const copy = async ({ kind, label, value }) => {
    try {
      await navigator.clipboard.writeText(value);
      notify(`${label} copied to the clipboard`, kind);
    } catch {
      notify(`Couldn’t copy. Select the ${label.toLowerCase()} and copy it yourself.`);
    }
  };

  return (
    <>
      <dl className="space-y-5">
        {items.map((item) => {
          const ItemIcon = icons[item.kind] ?? MapPin;
          const done = copied === item.kind;
          return (
            <div key={item.kind}>
              <dt className="flex items-center gap-2 font-mono text-label font-bold text-subtext1 uppercase">
                <ItemIcon aria-hidden="true" size={14} />
                {item.label}
              </dt>
              <dd className="mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                {item.href ? (
                  <a href={item.href} className="min-w-0 break-all text-link underline decoration-1 hover:decoration-2">
                    {item.value}
                  </a>
                ) : (
                  <span>{item.value}</span>
                )}
                {item.copy && (
                  <Button variant="outline" size="sm" onClick={() => copy(item)}>
                    {done ? <Check aria-hidden="true" size={14} /> : <Copy aria-hidden="true" size={14} />}
                    {done ? "Copied" : "Copy"}
                    <span className="sr-only"> {item.label.toLowerCase()}</span>
                  </Button>
                )}
              </dd>
            </div>
          );
        })}
      </dl>

      {/* Toast: always in the page (live regions must exist before they change), visible only with a message */}
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {toast && (
          <p className="rounded-xs border border-ink bg-text px-4 py-2.5 font-mono text-label font-bold text-base uppercase shadow-press-sm motion-safe:animate-rise">
            {toast}
          </p>
        )}
      </div>
    </>
  );
}
