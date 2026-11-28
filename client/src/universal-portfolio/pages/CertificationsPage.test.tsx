import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import CertificationsPage from "./CertificationsPage";
describe("CertificationsPage", () => {
    it("explains certificate topics and opens the supplied PDF in an accessible dialog", async () => {
        render(<MemoryRouter>
        <CertificationsPage />
      </MemoryRouter>);
        expect(screen.getByText("TypeScript")).toBeTruthy();
        expect(screen.getByText("Static typing")).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: "View TypeScript Essential Training certificate" }));
        expect(await screen.findByRole("dialog", { name: "TypeScript Essential Training" })).toBeTruthy();
        expect(screen.getByTitle("Certificate preview: TypeScript Essential Training").getAttribute("src")).toBe("/certificates/typescript-essential-training.pdf");
        expect(screen.getByRole("link", { name: /Open PDF/ }).getAttribute("href")).toBe("/certificates/typescript-essential-training.pdf");
        expect(screen.getByText(/course-completion certificates, not exam-based professional licenses/)).toBeTruthy();
    });
});
