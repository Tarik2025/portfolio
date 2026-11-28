import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { experiences, projects, skills } from "../data/portfolio";
import SkillDialog from "./SkillDialog";
describe("SkillDialog", () => {
    it("shows relevant project and experience links for a selected skill", () => {
        const skill = skills.find((item) => item.slug === "react");
        if (!skill)
            throw new Error("React skill data is missing");
        render(<MemoryRouter>
        <SkillDialog skill={skill} projects={projects} experiences={experiences} onClose={vi.fn()}/>
      </MemoryRouter>);
        expect(screen.getByRole("dialog", { name: "React" })).toBeTruthy();
        expect(screen.getByRole("link", { name: /Clinical Systems/ }).getAttribute("href")).toBe("/projects/clinical-systems");
        expect(screen.getByRole("link", { name: /Emmes Group/ }).getAttribute("href")).toBe("/experience/emmes-group");
    });
    it("closes when its close control is activated", () => {
        const skill = skills.find((item) => item.slug === "react");
        if (!skill)
            throw new Error("React skill data is missing");
        const onClose = vi.fn();
        render(<MemoryRouter>
        <SkillDialog skill={skill} projects={projects} experiences={experiences} onClose={onClose}/>
      </MemoryRouter>);
        fireEvent.click(screen.getByRole("button", { name: "Close skill details" }));
        expect(onClose).toHaveBeenCalledOnce();
    });
});
