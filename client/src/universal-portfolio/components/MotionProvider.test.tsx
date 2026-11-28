import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MotionProvider } from "./MotionProvider";
import { ThemeProvider } from "./ThemeProvider";
import ThemeSwitcher from "./ThemeSwitcher";
describe("motion preference", () => {
    afterEach(() => localStorage.clear());
    it("can turn effects off and remembers the preference", () => {
        const view = render(<MotionProvider><ThemeProvider><ThemeSwitcher /></ThemeProvider></MotionProvider>);
        fireEvent.click(screen.getByRole("button", { name: "Turn motion effects off" }));
        expect(localStorage.getItem("tarik-motion")).toBe("off");
        expect(screen.getByRole("button", { name: "Turn motion effects on" }).getAttribute("aria-pressed")).toBe("false");
        view.unmount();
        render(<MotionProvider><ThemeProvider><ThemeSwitcher /></ThemeProvider></MotionProvider>);
        expect(screen.getByRole("button", { name: "Turn motion effects on" })).toBeTruthy();
    });
});
