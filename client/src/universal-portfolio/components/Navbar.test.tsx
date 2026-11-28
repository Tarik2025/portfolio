import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Navbar from "./Navbar";
import { MotionProvider } from "./MotionProvider";
import { ThemeProvider } from "./ThemeProvider";
import { navigation } from "../data/portfolio";
function renderNavbar() {
    return render(<MemoryRouter><MotionProvider><ThemeProvider><Navbar /></ThemeProvider></MotionProvider></MemoryRouter>);
}
describe("sidebar navigation", () => {
    it("opens all navigation links and theme controls, then closes after selection", async () => {
        renderNavbar();
        expect(screen.queryByRole("navigation", { name: "Main navigation" })).toBeNull();
        fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
        const dialog = screen.getByRole("dialog", { name: "Portfolio navigation" });
        expect(dialog).toBeTruthy();
        for (const item of navigation) {
            expect(within(dialog).getByRole("link", { name: item.label }).getAttribute("href")).toBe(item.to);
        }
        expect(within(dialog).getByRole("button", { name: "Switch theme to Afternoon" })).toBeTruthy();
        fireEvent.click(within(dialog).getByRole("link", { name: "About" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    });
    it("provides direct page links in the desktop header", () => {
        renderNavbar();
        const header = screen.getByRole("navigation", { name: "Header navigation" });
        for (const item of navigation) {
            expect(within(header).getByRole("link", { name: item.label }).getAttribute("href")).toBe(item.to);
        }
    });
    it("allows changing the theme directly from the header without opening the sidebar", () => {
        renderNavbar();
        const header = screen.getByRole("banner");
        const themeButton = () => within(header).getByRole("button", { name: /Switch theme to/ });
        expect(themeButton().getAttribute("aria-label")).toBe("Switch theme to Afternoon");
        fireEvent.click(within(header).getByRole("button", { name: "Turn motion effects off" }));
        fireEvent.click(within(header).getByRole("button", { name: "Switch theme to Afternoon" }));
        expect(localStorage.getItem("tarik-portfolio-theme")).toBe("afternoon");
        expect(screen.queryByRole("dialog")).toBeNull();
        expect(within(header).getByRole("button", { name: "Switch theme to Night" })).toBeTruthy();
        fireEvent.click(within(header).getByRole("button", { name: "Switch theme to Night" }));
        expect(localStorage.getItem("tarik-portfolio-theme")).toBe("night");
        expect(themeButton().getAttribute("aria-label")).toBe("Switch theme to Morning");
        localStorage.removeItem("tarik-portfolio-theme");
    });
    it("closes with Escape and returns focus to the menu button", async () => {
        renderNavbar();
        const trigger = screen.getByRole("button", { name: "Open navigation" });
        trigger.focus();
        fireEvent.click(trigger);
        fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
        await waitFor(() => expect(document.activeElement).toBe(trigger));
    });
});
