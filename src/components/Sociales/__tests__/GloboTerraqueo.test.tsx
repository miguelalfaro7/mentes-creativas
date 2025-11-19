// src/components/Sociales/__tests__/GloboTerraqueo.test.tsx
import { render, screen } from "@testing-library/react";
import GloboTerraqueo from "../GloboTerraqueo";

describe("GloboTerraqueo", () => {
  test("muestra el título del globo", () => {
    render(<GloboTerraqueo />);
    expect(screen.getByText(/Globo Terráqueo Interactivo/i)).toBeInTheDocument();
  });

  test("muestra la descripción", () => {
    render(<GloboTerraqueo />);
    expect(screen.getByText(/Explora nuestro planeta/i)).toBeInTheDocument();
  });

  test("renderiza el canvas para Three.js", () => {
    const { container } = render(<GloboTerraqueo />);
    const canvas = container.querySelector('canvas');
    expect(canvas).toBeInTheDocument();
  });
});