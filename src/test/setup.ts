import "@testing-library/jest-dom";
import { cleanup } from "@testing-library/react";
import "jest-axe/extend-expect";
import { afterEach } from "vitest";

// Runs a cleanup after each test case to remove any rendered components from the DOM
afterEach(() => {
  cleanup();
});
