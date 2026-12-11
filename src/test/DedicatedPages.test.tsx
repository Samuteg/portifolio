import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import CertificatesPage from "../pages/CertificatesPage";
import DevLogsArchivePage from "../pages/DevLogsArchivePage";
import ProjectDetailPage from "../pages/ProjectDetailPage";
import ProjectsPage from "../pages/ProjectsPage";
import { certificates } from "../content/certificates";
import { formatLogDate } from "../content/logs";

afterEach(() => {
  cleanup();
  document.title = "Samuel | Desenvolvedor Full-Stack";
});

describe("CertificatesPage — /certificados", () => {
  it("lista todos os certificados com um único h1", () => {
    render(<CertificatesPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Certificados" })
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(
      certificates.length,
    );
    expect(screen.getByText(/7 certificados/)).toBeInTheDocument();
  });

  it("cada certificado com PDF linka para o seu próprio arquivo", () => {
    render(<CertificatesPage />);
    const links = screen.getAllByRole("link", {
      name: /ver certificado \(pdf\)/i,
    });
    for (const certificate of certificates.filter((item) => item.pdf)) {
      const fileName = certificate.pdf!.split("/").pop() ?? "";
      expect(
        links.some((candidate) =>
          candidate.getAttribute("href")?.includes(fileName),
        ),
      ).toBe(true);
    }
    // Image-only certificates show a note instead of a wrong PDF link.
    expect(screen.getAllByText(/somente prévia da imagem/i)).toHaveLength(
      certificates.filter((item) => !item.pdf).length,
    );
  });

  it("não aponta o Java Intermediário para o PDF de Fundamentos", () => {
    render(<CertificatesPage />);
    const fundamentos = certificates.find(
      (certificate) => certificate.id === "java-fundamentos",
    );
    const intermediario = certificates.find(
      (certificate) => certificate.id === "java-intermediario",
    );
    expect(intermediario?.pdf).toBeUndefined();
    expect(fundamentos?.pdf).toBeTruthy();
    const pdfLinks = screen
      .getAllByRole("link", { name: /ver certificado \(pdf\)/i })
      .map((link) => link.getAttribute("href"));
    expect(pdfLinks).toHaveLength(certificates.filter((c) => c.pdf).length);
  });

  it("filtra por área, busca por termo e mostra estado vazio com limpar", () => {
    render(<CertificatesPage />);

    fireEvent.click(screen.getByRole("button", { name: "Java" }));
    expect(
      screen.getByRole("heading", { level: 2, name: "Fundamentos de Java" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 2, name: "Claude 101" }),
    ).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/buscar certificado/i), {
      target: { value: "termo-que-nao-existe" },
    });
    expect(
      screen.getByRole("heading", { level: 2, name: /nenhum certificado encontrado/i }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /limpar busca e filtros/i }),
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Claude 101" }),
    ).toBeInTheDocument();
  });
});

describe("DevLogsArchivePage — /devlogs", () => {
  it("lista o arquivo completo com busca, filtro por tag e estado vazio", () => {
    render(<DevLogsArchivePage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Dev Logs" })
    ).toBeInTheDocument();
    expect(screen.getByText(/22 artigos/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /exercício em go/i }),
    ).toHaveAttribute(
      "href",
      "/log/exercicio-em-go-calculando-medias-de-uma-turma",
    );

    fireEvent.click(screen.getByRole("button", { name: "go" }));
    expect(screen.getByText(/de 22 artigos em go/)).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /docker nos meus projetos/i }),
    ).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/buscar nos dev logs/i), {
      target: { value: "termo-que-nao-existe" },
    });
    expect(
      screen.getByRole("heading", { level: 2, name: /nenhum artigo encontrado/i }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /limpar busca e filtros/i }),
    );
    expect(screen.getByText(/22 artigos/)).toBeInTheDocument();
  });

  it("não lista o post marcado como rascunho", () => {
    render(<DevLogsArchivePage />);
    expect(
      screen.queryByText(/integração de notificações em tempo real/i),
    ).not.toBeInTheDocument();
  });
});

describe("ProjectsPage standalone — /projetos", () => {
  it("não pula nível de título: h1, projetos em destaque em h2 e demais em h3", () => {
    render(<ProjectsPage asPage />);
    const levels = screen
      .getAllByRole("heading")
      .map((heading) => Number(heading.tagName[1]));
    expect(levels[0]).toBe(1);
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
    }
    expect(
      screen.getByRole("heading", { level: 2, name: "SamutegDev" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Outros projetos" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "TaskNest" }),
    ).toBeInTheDocument();
  });
});

describe("formatLogDate", () => {
  it("formata a data UTC sem voltar um dia em fuso negativo", () => {
    expect(formatLogDate(new Date("2026-10-12T00:00:00Z"))).toMatch(
      /12\s*out\s*2026/i,
    );
  });
});

describe("ProjectDetailPage — /projetos/<slug>", () => {
  it("mostra problema, solução, destaques e links do projeto", () => {
    render(<ProjectDetailPage slug="tasknest" />);
    expect(
      screen.getByRole("heading", { level: 1, name: "TaskNest" })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /o problema/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /a solução/i })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /ver projeto/i }),
    ).toHaveAttribute("href", "https://task-nest-lac.vercel.app/");
    expect(
      screen.getByRole("link", { name: /código no github/i }),
    ).toHaveAttribute("href", "https://github.com/Samuteg/TaskNest");
    expect(document.title).toBe("TaskNest — Samuel");
  });

  it("mostra estado vazio para slug inexistente", () => {
    render(<ProjectDetailPage slug="projeto-que-nao-existe" />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Projeto não encontrado" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /voltar para os projetos/i }),
    ).toHaveAttribute("href", "/projetos");
  });
});
