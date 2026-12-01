---
name: Samuel — Portfolio
description: Personal portfolio for Samuel, a full-stack developer working in Brazil.
colors:
  canvas: "#09090b"
  surface-1: "#111114"
  surface-2: "#18181c"
  text-1: "#f4f4f5"
  text-2: "#b4b4bd"
  text-3: "#777781"
  line: "rgba(255, 255, 255, 0.075)"
  line-strong: "rgba(255, 255, 255, 0.15)"
  signal-red: "#b74b4b"
  red-hover: "#c65d5d"
  red-active: "#963b3b"
  red-wash: "rgba(183, 75, 75, 0.12)"
  success: "#83c995"
typography:
  display:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(3.35rem, 8vw, 6.4rem)"
    fontWeight: 600
    lineHeight: 0.99
    letterSpacing: "-0.075em"
  headline:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 5vw, 3.4rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.055em"
  title:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.2vw, 1.8rem)"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "DM Mono, ui-monospace, monospace"
    fontSize: "0.625rem"
    fontWeight: 500
    letterSpacing: "0.08em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  full: "999px"
---

# Design System: Samuel — Portfolio

## Direction

A modern, dark developer portfolio with a clear typographic hierarchy and a restrained red accent. The interface should feel technical and confident without relying on excessive animation, decorative gradients, or oversized effects. The content and shipped work remain the focus.

## Visual principles

- Near-black canvas with layered charcoal surfaces.
- Poppins is the primary typeface; DM Mono is reserved for metadata and technology labels.
- Signal red marks primary actions, active states, links, and small emphasis details.
- Cards use subtle borders, rounded corners, and restrained hover movement.
- The hero uses a clear statement, two direct actions, social links, and the existing portrait.
- Every section shares the same spacing, heading hierarchy, card language, and responsive behavior.
- Motion is short and functional; all interaction honors reduced-motion preferences.

## Components

### Primary action
Red fill, light text, 12px radius, minimum 48px height. On hover, lift by 1px and slightly brighten.

### Secondary action
Transparent charcoal surface, visible hairline border, 12px radius. Hover introduces a restrained red wash.

### Cards
Layered charcoal background, subtle border, 16px radius. Use spacing and typography for hierarchy rather than heavy shadows.

### Labels
DM Mono uppercase, small and tracked. Use for section eyebrows, dates, status, and technology metadata only.

### Accessibility
Maintain visible keyboard focus, 44px minimum touch targets, semantic headings and landmarks, descriptive image alternatives, and reduced-motion support.