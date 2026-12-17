import { describe, it, expect } from "vitest";
import { formatMoney } from "./formatMoney";

describe("formatMoney", () => {
  it("converts cents to euros", () => {
    expect(formatMoney(12900)).toContain("129");
  });
});

//render(<StatusBadge status="shipped" />);
//expect(screen.getByText('Shipped')).toBeInTheDocument();
