import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import PageHero from "./PageHero";
import { heroImages } from "../data/heroImages";
describe("page hero imagery", () => {
    it("renders the route-specific image supplied by the page", () => {
        render(<MemoryRouter><PageHero eyebrow="Skills" title="Useful" accent="skills" description="Explore the skills." image={heroImages.skills}/></MemoryRouter>);
        expect(screen.getByRole("img", { name: heroImages.skills.alt }).getAttribute("src")).toBe(heroImages.skills.src);
    });
    it("shows a supplied portrait with its own caption instead of the default image", () => {
        render(<MemoryRouter><PageHero eyebrow="About" title="The person" accent="behind the code" description="About Tarik." image={heroImages.portrait}/></MemoryRouter>);
        expect(screen.getByRole("img", { name: heroImages.portrait.alt }).getAttribute("src")).toBe(heroImages.portrait.src);
        expect(screen.queryByRole("link", { name: "NASA / Pat Izzo" })).toBeNull();
    });
    it("omits the image when the route has no relevant hero image", () => {
        render(<MemoryRouter><PageHero eyebrow="404" title="Not found" accent="here" description="Go home."/></MemoryRouter>);
        expect(screen.queryByRole("img")).toBeNull();
    });
});
