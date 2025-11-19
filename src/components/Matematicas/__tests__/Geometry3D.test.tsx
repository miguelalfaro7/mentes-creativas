import { render, screen, fireEvent } from "@testing-library/react";
import Geometry3D from "../Geometry3D";

describe("Geometry3D", () => {
  test("renderiza el título correctamente", () => {
    render(<Geometry3D />);
    expect(
      screen.getByText(/Explorador 3D de Figuras Geométricas/i)
    ).toBeInTheDocument();
  });

  test("renderiza todos los botones de figuras", () => {
    render(<Geometry3D />);
    expect(screen.getByRole("button", { name: /Cubo/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Esfera/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Pirámide/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Cilindro/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Prisma triangular/i })).toBeInTheDocument();
  });

  test("usa las flechas para navegar", () => {
    render(<Geometry3D />);

    const next = screen.getByRole("button", { name: /→/i });
    fireEvent.click(next);

    // Después de una flecha, la figura debería ser la siguiente: Esfera
    expect(screen.getByText(/Esfera/i)).toBeInTheDocument();
  });

  test("usa la flecha izquierda para retroceder", () => {
    render(<Geometry3D />);

    const prev = screen.getByRole("button", { name: /←/i });
    fireEvent.click(prev);

    // Debería mostrar la última figura del array
    expect(screen.getByText(/Prisma triangular/i)).toBeInTheDocument();
  });

  test("muestra información de la figura seleccionada", () => {
    render(<Geometry3D />);
    
    // Por defecto muestra el Cubo
    expect(screen.getByText(/Todos sus lados son cuadrados iguales/i)).toBeInTheDocument();
    
    // Verifica que muestra caras, aristas y vértices
    expect(screen.getByText(/6/i)).toBeInTheDocument(); // Caras
    expect(screen.getByText(/12/i)).toBeInTheDocument(); // Aristas
    expect(screen.getByText(/8/i)).toBeInTheDocument(); // Vértices
  });
});