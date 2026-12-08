import "@testing-library/jest-dom";
import { it, expect, describe } from "vitest";
import { render, screen } from "@testing-library/react";
import AboutDevelopers from "../Pages/AboutDevelopers";
import React from "react";

describe("AboutDevelopers", () => {
  it("should render the About Developers heading", () => {
    render(<AboutDevelopers />);
    const heading = screen.getByText("About Developers");
    expect(heading).toBeInTheDocument();
  });

  it("should render the team heading", () => {
    render(<AboutDevelopers />);
    const heading = screen.getByText("Our Development Team");
    expect(heading).toBeInTheDocument();
  });

  it("should render the developers names", () => {
    render(<AboutDevelopers />);
    expect(screen.getByText("Mahad")).toBeInTheDocument();
    expect(screen.getByText("Ayah")).toBeInTheDocument();
    expect(screen.getByText("Thuraya")).toBeInTheDocument();
  });

  it("should render the references section", () => {
    render(<AboutDevelopers />);
    const heading = screen.getByText("References & Resources");
    expect(heading).toBeInTheDocument();
  });

  it("should render the developers roles", () => {
    render(<AboutDevelopers />);
    expect(screen.getByText("Frontend Developer")).toBeInTheDocument();
    expect(screen.getByText("Backend Developer")).toBeInTheDocument();
    expect(screen.getByText("Database Designer")).toBeInTheDocument();
  });
});
