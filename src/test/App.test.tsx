import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import App from "../App";

describe("App", () => {
  it("renders the navbar", () => {
    render(<App />);
    expect(screen.getByText("Samuel")).toBeInTheDocument();
  });

  it("renders the footer", () => {
    render(<App />);
    expect(screen.getByText(/Todos os direitos reservados/)).toBeInTheDocument();
  });

  it("renders all sections on a single page", async () => {
    render(<App />);
    await waitFor(() => {
      for (const id of ["home", "services", "skills", "projects", "devlogs", "experiences", "contact"]) {
        expect(document.getElementById(id)).toBeInTheDocument();
      }
    });
    expect(await screen.findAllByText("Serviços")).not.toHaveLength(0);
    expect(await screen.findAllByText("Skills")).not.toHaveLength(0);
    expect(await screen.findAllByText("Projetos")).not.toHaveLength(0);
    expect(await screen.findAllByText("Dev Logs")).not.toHaveLength(0);
    expect(await screen.findAllByText("Experiência")).not.toHaveLength(0);
    expect(await screen.findAllByText("Contato")).not.toHaveLength(0);
  });

  it("scrolls to the fragment target after lazy sections mount (cross-route anchor)", async () => {
    window.history.pushState({}, "", "/#contact");
    try {
      render(<App />);
      await waitFor(
        () => {
          expect(document.getElementById("contact")).toHaveFocus();
        },
        { timeout: 5000 },
      );
    } finally {
      window.history.pushState({}, "", "/");
    }
  });

  it("offers a skip link that targets the main content", () => {
    render(<App />);
    const skip = screen.getByRole("link", { name: /pular para o conteúdo/i });
    expect(skip).toHaveAttribute("href", "#main-content");
    expect(document.getElementById("main-content")).toBeInTheDocument();
  });
});
