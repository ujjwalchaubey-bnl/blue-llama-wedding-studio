import { useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { QUESTIONS } from "./content";

/** Both groups use exactly the same accessible, single-open item system. */
export function AccordionGroup({ start }: { start: 0 | 5 }) {
  const entries = QUESTIONS.slice(start, start + 5);
  const [value, setValue] = useState(String(start + 1));
  return <Accordion.Root type="single" collapsible value={value} onValueChange={setValue} className="faq-accordion" data-testid={`faq-group-${start}`}>
    {entries.map((entry) => <Accordion.Item key={entry.id} value={String(entry.id)} className="border-b border-ink/25 first:border-t">
      <Accordion.Header>
        <Accordion.Trigger className="faq-trigger flex w-full items-center justify-between gap-6 py-5 text-left font-display text-[24px] leading-[1.15] text-ink">
          <span>{entry.question}</span><span aria-hidden="true" className="acc-icon shrink-0 text-gold">+</span>
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content className="faq-answer">
        <div className="type-body space-y-4 pb-6 pr-8">{entry.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
      </Accordion.Content>
    </Accordion.Item>)}
  </Accordion.Root>;
}
