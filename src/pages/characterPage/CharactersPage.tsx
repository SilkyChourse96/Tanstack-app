import { fetchCharacters } from "@/api/rickAndMorty";
import TanStackTable from "@/components/tanStackTable/TanStackTable";
import type { Character } from "@/types/rickAndMorty.types";
import { appConfig } from "@/utilities/appConfig/appConfig";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useSearch } from "@tanstack/react-router";
import type { ColumnDef } from "@tanstack/react-table";
import React from "react";
import styles from "./CharactersPage.module.css";

export default function CharactersPage() {
  const search = useSearch({ from: "/" });
  const page = Number(search.page ?? 1);
  const queryClient = useQueryClient();

  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["characters", page],
    queryFn: () => fetchCharacters(page),
    placeholderData: (keepPreviousData) => keepPreviousData,
    staleTime: appConfig.staleTime,
  });

  const totalPages = data?.info?.pages ?? 1;

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ["characters", page] });
  };

  const columns = React.useMemo<ColumnDef<Character>[]>(
    () => [
      {
        id: "image",
        header: "Avatar",
        cell: (info) => (
          <img
            src={info.row.original.image}
            alt={info.row.original.name}
            width={48}
            height={48}
            className={styles.avatarImage}
          />
        ),
      },
      {
        accessorKey: "name",
        header: "Name",
        cell: (info) => {
          const id = String(info.row.original.id);
          return (
            <Link
              to={`/character/${id}`}
              search={{ fromPage: page }}
              className={styles.characterLink}
            >
              {info.getValue() as string}
            </Link>
          );
        },
      },
      { accessorKey: "status", header: "Status" },
      { accessorKey: "species", header: "Species" },
      { accessorKey: "gender", header: "Gender" },
    ],
    [page]
  );

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Characters — Page {page}</h1>
        <button
          onClick={handleRefresh}
          disabled={isFetching}
          className={styles.refreshButton}
        >
          Refresh {isFetching ? "..." : ""}
        </button>
      </div>

      {isLoading ? (
        <div>Loading characters…</div>
      ) : isError ? (
        <div>Error: {String((error as Error)?.message)}</div>
      ) : (
        <>
          <TanStackTable columns={columns} data={data!.results} />
          <div className={styles.pagination}>
            <Link to={page <= 1 ? "/" : `/?page=${page - 1}`}>
              <button disabled={page <= 1}>Previous</button>
            </Link>

            <span className={styles.paginationInfo}>
              Page {page} of {totalPages}
            </span>

            <Link to={page >= totalPages ? "/" : `/?page=${page + 1}`}>
              <button disabled={page >= totalPages}>Next</button>
            </Link>

            {isFetching && (
              <span className={styles.loadingIndicator}>(loading...)</span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
