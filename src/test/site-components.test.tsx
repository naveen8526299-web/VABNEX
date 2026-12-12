import { act, fireEvent, render, screen } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CareerForm, ContactForm } from "@/components/site/Forms";
import { Intro } from "@/components/site/Intro";
import { SafeImage } from "@/components/site/SafeImage";

describe("Intro", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    sessionStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("auto-dismisses after the intro duration even under React StrictMode", () => {
    render(
      <StrictMode>
        <Intro />
      </StrictMode>,
    );

    expect(screen.getByText("Building the Next Generation.")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(screen.queryByText("Building the Next Generation.")).not.toBeInTheDocument();
  });
});

describe("ContactForm", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows an error alert instead of staying stuck sending when Supabase throws", async () => {
    render(<ContactForm />);

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ada Lovelace" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
    fireEvent.change(screen.getByLabelText("Subject"), { target: { value: "Partnership" } });
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "Interested in collaborating on VABNEX AI." },
    });

    await act(async () => {
      fireEvent.submit(screen.getByRole("button", { name: "Send Message" }).closest("form")!);
    });

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Your message couldn't be sent. Please try again.",
    );
    expect(screen.getByRole("button", { name: "Send Message" })).not.toBeDisabled();
  });
});

describe("CareerForm", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows an error alert instead of staying stuck sending when Supabase throws", async () => {
    render(<CareerForm />);

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Alan Turing" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "alan@example.com" } });
    fireEvent.change(screen.getByLabelText("Area of interest"), {
      target: { value: "Artificial Intelligence" },
    });
    fireEvent.change(screen.getByLabelText("Skills"), {
      target: { value: "TypeScript, ML" },
    });

    await act(async () => {
      fireEvent.submit(screen.getByRole("button", { name: "Submit Application" }).closest("form")!);
    });

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Your application couldn't be sent. Please try again.",
    );
    expect(screen.getByRole("button", { name: "Submit Application" })).not.toBeDisabled();
  });
});

describe("SafeImage", () => {
  it("hides an image element when loading fails", () => {
    render(<SafeImage src="/missing.webp" alt="Decorative" />);
    const img = screen.getByAltText("Decorative");
    fireEvent.error(img);
    expect(screen.queryByAltText("Decorative")).not.toBeInTheDocument();
  });
});
