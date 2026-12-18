import { render, screen } from "@testing-library/react";
import userEvent from '@testing-library/user-event'
import Videojuego from "./Videojuego";

test("Renderizar Contenido", () => {
  const nombre = "Wario Land";
  const rango = "D";

  const mockHandler = vi.fn()

  render(<Videojuego nombre={nombre} rango={rango} />);

  const element = screen.getByText("Wario Land");
  expect(element).toBeDefined();

  screen.debug(element)
});
