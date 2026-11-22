import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import PageHero from "./PageHero";
import { heroImages } from "../data/heroImages";

describe("page hero imagery", () => {
  it("uses a credited computing photograph instead of the decorative placeholder", () => {
    render(<MemoryRouter><PageHero eyebrow="Projects" title="Selected" accent="work" description="Explore the projects." /></MemoryRouter>);
    expect(screen.getByRole("img", { name: /Discover supercomputer/ }).getAttribute("src")).toBe(heroImages.computing.src);
    expect(screen.getByRole("link", { name: "NASA / Pat Izzo" }).getAttribute("href")).toBe(heroImages.computing.credit.href);
    expect(screen.queryByText("Life in motion")).toBeNull();
  });

  it("shows a supplied portrait with its own caption instead of the default image", () => {
    render(<MemoryRouter><PageHero eyebrow="About" title="The person" accent="behind the code" description="About Tarik." image={heroImages.portrait} /></MemoryRouter>);
    expect(screen.getByRole("img", { name: heroImages.portrait.alt }).getAttribute("src")).toBe(heroImages.portrait.src);
    expect(screen.queryByRole("link", { name: "NASA / Pat Izzo" })).toBeNull();
  });
});
