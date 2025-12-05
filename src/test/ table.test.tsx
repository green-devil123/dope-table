import { render, fireEvent, screen } from "@testing-library/react";
import { Home } from "../pages/Home";

test("filters rows by search input", async () => {
  render(<Home />);

  const input = await screen.findByPlaceholderText(/search/i);

  fireEvent.change(input, {
    target: { value: "Konoha" },
  });

  expect(await screen.findAllByText(/konoha/i)).toBeTruthy();
});
