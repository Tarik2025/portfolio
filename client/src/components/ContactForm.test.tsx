import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ContactForm from "./ContactForm";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ContactForm", () => {
  it("sends the existing contact API payload and resets after success", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, msg: "Message sent successfully!" }),
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "A. Recruiter" } });
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "recruiter@example.com" } });
    fireEvent.change(screen.getByLabelText("What's on your mind?"), { target: { value: "Let's talk." } });
    const form = screen.getByLabelText("Your name").closest("form");
    if (!form) throw new Error("Contact form was not rendered");
    fireEvent.submit(form);

    await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Message sent successfully!"));
    expect(fetchMock).toHaveBeenCalledWith("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "A. Recruiter",
        email: "recruiter@example.com",
        message: "Let's talk.",
      }),
    });
    expect((screen.getByLabelText("Your name") as HTMLInputElement).value).toBe("");
  });

  it("preserves form values and reports an unavailable contact service", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network details are not user-facing")));
    render(<ContactForm />);
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "A. Recruiter" } });
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "recruiter@example.com" } });
    fireEvent.change(screen.getByLabelText("What's on your mind?"), { target: { value: "Let's talk." } });
    const form = screen.getByLabelText("Your name").closest("form");
    if (!form) throw new Error("Contact form was not rendered");
    fireEvent.submit(form);

    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("email me directly"));
    expect((screen.getByLabelText("Your name") as HTMLInputElement).value).toBe("A. Recruiter");
  });
});
