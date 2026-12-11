import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import DevLogsPage from "../pages/DevLogsPage";

const GO_POST_TITLE = "Exercício em Go: calculando médias de uma turma";
const GO_POST_SLUG = "exercicio-em-go-calculando-medias-de-uma-turma";

afterEach(() => {
  cleanup();
});

describe("DevLogsPage — blog próprio", () => {
  it("lista os posts locais mais recentes", () => {
    render(<DevLogsPage />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Dev Logs" })
    ).toBeInTheDocument();
    expect(screen.getByText(GO_POST_TITLE)).toBeInTheDocument();
  });

  it("mostra 4 posts na prévia e linka o arquivo completo em /devlogs", () => {
    render(<DevLogsPage />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);

    const archive = screen.getByRole("link", { name: /ver todos/i });
    expect(archive).toHaveAttribute("href", "/devlogs");
  });

  it("linka cada post para sua própria página em /log/<slug>", () => {
    render(<DevLogsPage />);
    const link = screen.getByRole("link", { name: new RegExp(GO_POST_TITLE, "i") });
    expect(link).toHaveAttribute("href", `/log/${GO_POST_SLUG}`);
  });
});
