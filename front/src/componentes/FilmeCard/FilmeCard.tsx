"use client";

import Link from "next/link";
import { Filme } from "@/tipos/filme";
import { excluirFilme } from "@/services/filme.actions";
import "@/componentes/FilmeCard/FilmeCard.css";

interface FilmeCardProps {
  filme: Filme;
}

export default function FilmeCard({ filme }: FilmeCardProps) {
  return (
    <article className="card">
      <img src={filme.imagem} alt={filme.titulo} />
      <h2>{filme.titulo}</h2>
      <p>Nota: {filme.nota}</p>

      <div className="btn-acoes">
        <Link href={`/filmes/${filme.id}/editar`}>Editar</Link>
        <button onClick={() => excluirFilme(filme.id)}>Excluir</button>
      </div>
    </article>
  );
}
