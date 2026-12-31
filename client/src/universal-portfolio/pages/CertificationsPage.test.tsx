import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import CertificationsPage from "./CertificationsPage";
describe("CertificationsPage", () => {
    it("links each certificate to its own page", () => {
        render(<MemoryRouter>
        <CertificationsPage />
      </MemoryRouter>);
        expect(screen.getByRole("link", { name: "View TypeScript Essential Training certificate" }).getAttribute("href")).toBe("/certifications/typescript-essential-training");
    });
});
