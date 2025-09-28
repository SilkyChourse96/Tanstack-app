import { fetchCharacterById } from "@/api/rickAndMorty";
import type { Character } from "@/types/rickAndMorty.types";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams, useSearch } from "@tanstack/react-router";
import styles from "./CharacterDetailPage.module.css";

export default function CharacterDetailPage() {
  const { id } = useParams({ from: "/character/$id" });
  const navigate = useNavigate();

  // Get page number from search params
  const search = useSearch({ from: "/character/$id" });
  const fromPage = search.fromPage ? Number(search.fromPage) : 1;

  const { data, isLoading, isError, error } = useQuery<Character>({
    queryKey: ["character", id],
    queryFn: () => fetchCharacterById(id ?? ""),
    enabled: !!id,
  });

  const handleBackToList = () => {
    // Navigate back to the characters list with the correct page
    if (fromPage > 1) {
      navigate({ to: "/", search: { page: fromPage } });
    } else {
      navigate({ to: "/" });
    }
  };

  return (
    <div>
      <div className={styles.backLink}>
        <button onClick={handleBackToList} className={styles.backButton}>
          ← Back to page {fromPage}
        </button>
      </div>

      {isLoading ? (
        <div>Loading character…</div>
      ) : isError ? (
        <div>Error: {String((error as Error)?.message)}</div>
      ) : !data ? (
        <div>No character found</div>
      ) : (
        <div className={styles.characterDetails}>
          <img
            src={data.image}
            alt={data.name}
            width={240}
            height={240}
            className={styles.characterImage}
          />
          <div className={styles.characterInfo}>
            <h2>{data.name}</h2>
            <p>
              <strong>Status:</strong> {data.status}
            </p>
            <p>
              <strong>Species:</strong> {data.species}
            </p>
            <p>
              <strong>Gender:</strong> {data.gender}
            </p>
            <p>
              <strong>Origin:</strong> {data.origin?.name}
            </p>
            <p>
              <strong>Location:</strong> {data.location?.name}
            </p>
            <p>
              <strong>Episodes:</strong> {data.episode.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
