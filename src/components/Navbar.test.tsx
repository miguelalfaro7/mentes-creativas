import { render, screen } from "@testing-library/react";
import Navbar from "./Navbar";

describe("Navbar - Renderizado", () => {
  test("renderiza el título principal 'Mentes Creativas'", () => {
    render(<Navbar />);
    expect(
      screen.getByText(/Mentes Creativas/i)
    ).toBeInTheDocument();
  });

  test("renderiza el subtítulo 'Aprende Jugando'", () => {
    render(<Navbar />);
    expect(
      screen.getByText(/Aprende Jugando/i)
    ).toBeInTheDocument();
  });

  test("renderiza el botón de modo oscuro", () => {
    render(<Navbar />);
    expect(
      screen.getByRole("button", { name: /Modo Oscuro/i })
    ).toBeInTheDocument();
  });
});