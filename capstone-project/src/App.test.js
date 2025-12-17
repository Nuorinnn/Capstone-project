import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Little Lemon heading", () => {
  render(<App />);
  
  const heading = screen.getByRole("heading", { level: 1, name: /Little Lemon/i });
  expect(heading).toBeInTheDocument();
});