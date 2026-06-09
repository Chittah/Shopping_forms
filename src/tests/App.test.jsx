import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect } from "vitest";
import App from "../App";

describe("Shopping Forms App", () => {
  test("renders search input", () => {
    render(<App />);

    const searchInput = screen.getByPlaceholderText(/search/i);

    expect(searchInput).toBeInTheDocument();
  });

  test("renders add item button", () => {
    render(<App />);

    const button = screen.getByRole("button", {
      name: /add item/i,
    });

    expect(button).toBeInTheDocument();
  });

  test("allows typing in search field", async () => {
    const user = userEvent.setup();

    render(<App />);

    const searchInput = screen.getByPlaceholderText(/search/i);

    await user.type(searchInput, "milk");

    expect(searchInput).toHaveValue("milk");
  });

  test("adds a new item", async () => {
    const user = userEvent.setup();

    render(<App />);

    const itemInput =
      screen.getByPlaceholderText(/item name/i);

    await user.type(itemInput, "Bananas");

    const button = screen.getByRole("button", {
      name: /add item/i,
    });

    await user.click(button);

    expect(
      screen.getByText("Bananas")
    ).toBeInTheDocument();
  });
});