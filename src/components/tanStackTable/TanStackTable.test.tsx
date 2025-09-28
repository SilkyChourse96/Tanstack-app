import TanStackTable from "@/components/tanStackTable/TanStackTable";
import { mockCharacters } from "@/test/mockData";
import { render, screen } from "@/test/test-utils";
import type { Character } from "@/types/rickAndMorty.types";
import type { ColumnDef } from "@tanstack/react-table";
import { describe, expect, it } from "vitest";

describe("TanStackTable", () => {
  const standardColumns: ColumnDef<Character>[] = [
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "status",
      header: "Status",
    },
    {
      accessorKey: "species",
      header: "Species",
    },
    {
      accessorKey: "gender",
      header: "Gender",
    },
  ];

  it("renders the table with correct headers", () => {
    render(<TanStackTable data={mockCharacters} columns={standardColumns} />);

    // Check that all column headers are rendered
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
    expect(screen.getByText("Species")).toBeInTheDocument();
    expect(screen.getByText("Gender")).toBeInTheDocument();
  });

  it("renders table rows with character data", () => {
    render(<TanStackTable data={mockCharacters} columns={standardColumns} />);

    // Check that character data is correctly rendered
    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
    expect(screen.getByText("Morty Smith")).toBeInTheDocument();
    expect(screen.getByText("Summer Smith")).toBeInTheDocument();
    expect(screen.getByText("Beth Smith")).toBeInTheDocument();
    expect(screen.getByText("Jerry Smith")).toBeInTheDocument();

    // Check that status is correctly rendered (should find 5 "Alive" statuses)
    expect(screen.getAllByText("Alive").length).toBe(5);

    // Check that species is correctly rendered (should find 5 "Human" species)
    expect(screen.getAllByText("Human").length).toBe(5);

    // Check that genders are correctly rendered (should find 3 "Male" and 2 "Female")
    expect(screen.getAllByText("Male").length).toBe(3);
    expect(screen.getAllByText("Female").length).toBe(2);
  });

  it("renders empty table when no data is provided", () => {
    render(<TanStackTable data={[]} columns={standardColumns} />);

    // Headers should still be present
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();

    // No character data should be present
    expect(screen.queryByText("Rick Sanchez")).not.toBeInTheDocument();
    expect(screen.queryByText("Morty Smith")).not.toBeInTheDocument();
  });
});
