import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ExperiencePage from "./ExperiencePage";
import ExperienceDetailPage from "./ExperienceDetailPage";
describe("professional experience", () => {
    it("links each organization to its role details", () => {
        render(<MemoryRouter><ExperiencePage /></MemoryRouter>);
        for (const [company, slug] of [["Emmes Group", "emmes-group"], ["IIT Dharwad", "iit-dharwad"], ["Trainity", "trainity"]]) {
            expect(screen.getByRole("link", { name: new RegExp(company) }).getAttribute("href")).toBe(`/experience/${slug}`);
        }
    });
    it("labels the Emmes data journey as conceptual and credits the research image", () => {
        render(<MemoryRouter initialEntries={["/experience/emmes-group"]}><Routes><Route path="/experience/:slug" element={<ExperienceDetailPage />}/></Routes></MemoryRouter>);
        expect(screen.getByRole("heading", { name: "A conceptual clinical data journey" })).toBeTruthy();
        expect(screen.getByText(/not a representation of Emmes' production architecture/)).toBeTruthy();
        expect(screen.getByRole("link", { name: /National Institutes of Health/ }).getAttribute("href")).toContain("commons.wikimedia.org");
    });
});
