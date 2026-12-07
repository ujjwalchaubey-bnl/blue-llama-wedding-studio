import { describe, expect, it } from "vitest";
import { LINK_ROWS, PENDING, PHILOSOPHY, PROOF, SPECIAL } from "@/components/team/content";

describe("Our Team page content", () => {
  it("keeps Jean's link row wording, order and destinations", () => {
    expect(LINK_ROWS.map((row) => row.map((l) => [l.text, l.href]))).toEqual([
      [
        ["Indianapolis Wedding Planners", "/weddingplannerindianapolis"],
        ["Indianapolis Event Planners", "/corporate-events-private-parties"],
      ],
      [
        ["Chicago Wedding Planners", "/weddingplannerindianapolis"],
        ["Chicago Event Planners", "/corporate-events-private-parties"],
      ],
    ]);
  });

  it("keeps the inline links in the philosophy and proof text", () => {
    const links = [...PHILOSOPHY.flat(), ...PROOF].filter((r) => r.href).map((r) => [r.text, r.href]);
    expect(links).toEqual([
      ["event planning", "/corporate-events-private-parties"],
      ["wedding planning", "/wedding-planner-indianapolis-and-chicago"],
      ["Indy A-List", "https://www.facebook.com/IndyAList/"],
    ]);
  });

  it("uses Jean's own homepage words for the planners section and names nobody she has not named", () => {
    const text = SPECIAL.paragraphs.map((runs) => runs.map((r) => r.text).join("")).join(" ");
    expect(text).toContain("Blue Llama is recognized as a top luxury wedding planner in the Midwest.");
    expect(text).toContain("We love to bring families together to celebrate each other.");
    expect(SPECIAL.cultures).toEqual(["Indian", "Pakistani", "Jewish", "Persian", "Egyptian and more."]);
    expect(PENDING.members).toEqual([]);
    for (const line of [SPECIAL.leadIn, SPECIAL.headline, SPECIAL.culturesLabel, text]) expect(line).not.toMatch(/[\[\]]/);
  });
});
