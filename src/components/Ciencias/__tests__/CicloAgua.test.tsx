// src/components/Ciencias/__tests__/CicloAgua.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import CicloAgua from "../CicloAgua";

describe("CicloAgua", () => {
  test("muestra el título y la descripción inicial de evaporación", () => {
    render(<CicloAgua />);
    
    expect(screen.getByText(/Ciclo del Agua/i)).toBeInTheDocument();
    expect(screen.getByText(/El agua se calienta por el sol/i)).toBeInTheDocument();
  });

  test("cambia la descripción al seleccionar cada fase", () => {
    render(<CicloAgua />);

    // Click en Condensación
    const condensacionBtn = screen.getByRole("button", { name: /Condensación/i });
    fireEvent.click(condensacionBtn);
    expect(screen.getByText(/El vapor se enfría/i)).toBeInTheDocument();

    // Click en Precipitación
    const precipitacionBtn = screen.getByRole("button", { name: /Precipitación/i });
    fireEvent.click(precipitacionBtn);
    expect(screen.getByText(/Las gotas caen/i)).toBeInTheDocument();

    // Click en Escorrentía
    const escorrentiaBtn = screen.getByRole("button", { name: /Escorrentía/i });
    fireEvent.click(escorrentiaBtn);
    expect(screen.getByText(/El agua fluye/i)).toBeInTheDocument();
  });
});