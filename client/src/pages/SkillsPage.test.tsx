import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { MotionProvider } from "../components/MotionProvider";
import SkillsPage from "./SkillsPage";

describe("skill galaxy", () => {
  it("filters planets and opens their related work", () => {
    render(<MemoryRouter><MotionProvider><SkillsPage /></MotionProvider></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "Frontend" }));
    expect(screen.queryByRole("button", { name: "Python" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "React" }));
    expect(screen.getByRole("dialog", { name: "React" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Clinical Systems/ }).getAttribute("href")).toBe("/projects/clinical-systems");
  });
});
