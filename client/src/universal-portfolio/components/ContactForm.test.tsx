import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { AxiosHeaders, type AxiosResponse } from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";
import api from "../../api";
import ContactForm from "./ContactForm";
afterEach(() => {
    vi.restoreAllMocks();
});
describe("ContactForm", () => {
    it("sends the existing contact API payload and resets after success", async () => {
        const postMock = vi.spyOn(api, "post").mockResolvedValue({
            data: { success: true, msg: "Message sent successfully!" },
            status: 201,
            statusText: "Created",
            headers: new AxiosHeaders(),
            config: { headers: new AxiosHeaders() },
        } satisfies AxiosResponse<{ success: boolean; msg: string }>);
        render(<ContactForm />);
        fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "A. Recruiter" } });
        fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "recruiter@example.com" } });
        fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Let's talk." } });
        const form = screen.getByLabelText("Your name").closest("form");
        if (!form)
            throw new Error("Contact form was not rendered");
        fireEvent.submit(form);
        await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Message sent successfully!"));
        expect(postMock).toHaveBeenCalledWith("/api/messages", {
                name: "A. Recruiter",
                email: "recruiter@example.com",
                message: "Let's talk.",
        });
        expect(screen.getByLabelText("Your name").value).toBe("");
    });
    it("preserves form values and reports an unavailable contact service", async () => {
        vi.spyOn(api, "post").mockRejectedValue(new Error("network details are not user-facing"));
        render(<ContactForm />);
        fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "A. Recruiter" } });
        fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "recruiter@example.com" } });
        fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Let's talk." } });
        const form = screen.getByLabelText("Your name").closest("form");
        if (!form)
            throw new Error("Contact form was not rendered");
        fireEvent.submit(form);
        await waitFor(() => expect(screen.getByRole("status").textContent).toContain("email me directly"));
        expect(screen.getByLabelText("Your name").value).toBe("A. Recruiter");
    });
});
