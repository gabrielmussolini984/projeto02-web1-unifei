import Link from "next/link";
import styles from "@/app/page.module.css";
import { getFilmes } from "@/services/filme.services";
import FilmesGrid from "@/componentes/FilmesGrid/FilmesGrid";

export default async function Home() {
  const filmes = await getFilmes();

  return (
    <main className={styles.home}>
      <header className={styles.homeHeader}>
        <div>
          <h1>Catálogo de Filmes</h1>
          <p>Seus filmes favoritos em um só lugar</p>
        </div>
        <Link className={styles.btnAdd} href="/filmes/criar">
          Adicionar filme
        </Link>
      </header>

      {filmes.length === 0 ? (
        <p>Nenhum filme cadastrado ainda. Adicione o primeiro!</p>
      ) : (
        <FilmesGrid filmes={filmes} />
      )}
    </main>
  );
}
