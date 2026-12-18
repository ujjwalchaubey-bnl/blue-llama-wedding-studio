import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AccordionGroup } from "@/components/faq/accordion-group";
import { QUESTIONS } from "@/components/faq/content";

describe("FAQ single-open groups", () => {
  it("opens the first item in each group and keeps groups independent", () => {
    render(<><AccordionGroup start={0} /><AccordionGroup start={5} /></>);
    const left = within(screen.getByTestId("faq-group-0"));
    const right = within(screen.getByTestId("faq-group-5"));
    expect(left.getAllByRole("button")).toHaveLength(5);
    expect(right.getAllByRole("button")).toHaveLength(4);
    expect(QUESTIONS.some((q) => /one event/i.test(q.paragraphs.join(" ")))).toBe(false);
    const first = left.getByRole("button", { name: QUESTIONS[0].question });
    const second = left.getByRole("button", { name: QUESTIONS[1].question });
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(right.getByRole("button", { name: QUESTIONS[5].question })).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(second);
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(right.getByRole("button", { name: QUESTIONS[5].question })).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "false");
  });
});
