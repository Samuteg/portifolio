import CertificadoJavaFundamentosPdf from "../assets/Certificado_Fundamentos_de_Java.pdf";
import CertificadoJavaFundamentosFoto from "../assets/CertificadoFundamentosFoto.webp";
import CertificadoJavaIntermediarioFoto from "../assets/CertificadoJavaIntermediario.webp";
import CertificadoSpringFundamentosPdf from "../assets/Certificado_Fundamentos_do_Spring_Boot.pdf";
import CertificadoSpringFundamentosFoto from "../assets/fundamentoSpringFoto.webp";
import CertificadoSpringPdf from "../assets/Certificado_Minicurso_de_JavaSpring.pdf";
import CertificadoSpringFoto from "../assets/cursoSpringFoto.webp";
import CertificadoClaudePdf from "../assets/claude101.pdf";
import CertificadoClaudeFoto from "../assets/claude101ft.webp";
import CertificadoMicrosoftPdf from "../assets/certificadoFundIAMicrosoft.pdf";
import CertificadoMicrosoftFoto from "../assets/CertificadoBradescoIAft.webp";
import CertificadoNodeFoto from "../assets/NodeJsFt.webp";

export type CertificateArea = "Java" | "Spring Boot" | "IA" | "Node.js";

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  area: CertificateArea;
  /** Year shown on the certificate image/PDF; omitted when not stated on it. */
  year?: number;
  image: string;
  imageAlt: string;
  /** Optional: some certificates only have the preview image in the repo so far. */
  pdf?: string;
};

/**
 * Metadata transcribed from the certificate images/PDFs in src/assets.
 * Java Intermediario (Sololearn) and Node.js (Instituto Federal) have no PDF
 * in the repo yet, so their cards intentionally have no PDF link instead of
 * pointing at another certificate's file.
 */
export const certificates: Certificate[] = [
  {
    id: "java-fundamentos",
    title: "Fundamentos de Java",
    issuer: "Rocketseat",
    area: "Java",
    year: 2026,
    image: CertificadoJavaFundamentosFoto,
    imageAlt: "Micro-certificado Fundamentos de Java da Rocketseat",
    pdf: CertificadoJavaFundamentosPdf,
  },
  {
    id: "java-intermediario",
    title: "Java Intermediário",
    issuer: "Sololearn",
    area: "Java",
    year: 2026,
    image: CertificadoJavaIntermediarioFoto,
    imageAlt: "Certificado Java Intermediário da Sololearn",
  },
  {
    id: "spring-boot-fundamentos",
    title: "Fundamentos do Spring Boot",
    issuer: "Rocketseat",
    area: "Spring Boot",
    year: 2026,
    image: CertificadoSpringFundamentosFoto,
    imageAlt: "Micro-certificado Fundamentos do Spring Boot da Rocketseat",
    pdf: CertificadoSpringFundamentosPdf,
  },
  {
    id: "minicurso-de-java",
    title: "Minicurso de Java (Spring Boot)",
    issuer: "Rocketseat",
    area: "Spring Boot",
    year: 2026,
    image: CertificadoSpringFoto,
    imageAlt: "Certificado Minicurso de Java da Rocketseat",
    pdf: CertificadoSpringPdf,
  },
  {
    id: "node-apis-modernas",
    title: "Node.js: Introdução ao Desenvolvimento de APIs Modernas",
    issuer: "Instituto Federal",
    area: "Node.js",
    year: 2026,
    image: CertificadoNodeFoto,
    imageAlt: "Certificado Node.js do Instituto Federal, plataforma Aprenda Mais",
  },
  {
    id: "ai-900-azure",
    title: "AI-900: Fundamentos de IA no Azure",
    issuer: "Fundação Bradesco / Microsoft",
    area: "IA",
    year: 2026,
    image: CertificadoMicrosoftFoto,
    imageAlt: "Certificado AI-900 Fundamentos de IA no Azure, Fundação Bradesco e Microsoft",
    pdf: CertificadoMicrosoftPdf,
  },
  {
    id: "claude-101",
    title: "Claude 101",
    issuer: "Anthropic",
    area: "IA",
    image: CertificadoClaudeFoto,
    imageAlt: "Certificado Claude 101 da Anthropic",
    pdf: CertificadoClaudePdf,
  },
];

export const certificateAreas: CertificateArea[] = [
  "Java",
  "Spring Boot",
  "Node.js",
  "IA",
];
