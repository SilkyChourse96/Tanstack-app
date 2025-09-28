import type { Character } from "@/types/rickAndMorty.types";
import type { ColumnDef } from "@tanstack/react-table";

export type TanStackTableProps = {
  data: Character[];
  columns: ColumnDef<Character>[];
};
