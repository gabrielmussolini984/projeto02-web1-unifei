"use client";

import { useState } from "react";
import { Filme, CreateFilmeDTO } from "@/tipos/filme";
import "@/componentes/FilmeForm/FilmeForm.css";

interface FilmeFormProps {
  titulo: string;
  filmeInicial?: Filme;
  onSubmit: (dados: CreateFilmeDTO) => Promise<void>;
}

export default function FilmeForm({ titulo, filmeInicial, onSubmit }: FilmeFormProps) {
  const [nomeFilme, setNomeFilme] = useState(filmeInicial?.titulo ?? "");
  const [imagem, setImagem] = useState(filmeInicial?.imagem ?? "");
  const [nota, setNota] = useState(filmeInicial?.nota ?? 0);
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEnviando(true);

    // On success the action redirects, so this promise resolves only after navigation.
    await onSubmit({ titulo: nomeFilme, imagem, nota });
  }

  return (
    <form className="filme-form" onSubmit={handleSubmit}>
      <h2>{titulo}</h2>

      <div className="form-input">
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          type="text"
          value={nomeFilme}
          onChange={(e) => setNomeFilme(e.target.value)}
          required
        />
      </div>

      <div className="form-input">
        <label htmlFor="imagem">Imagem (URL)</label>
        <input
          id="imagem"
          type="url"
          value={imagem}
          onChange={(e) => setImagem(e.target.value)}
          required
        />
      </div>

      <div className="form-input">
        <label htmlFor="nota">Nota (0 a 10)</label>
        <input
          id="nota"
          type="number"
          min={0}
          max={10}
          step={1}
          value={nota}
          onChange={(e) => setNota(Number(e.target.value))}
          required
        />
      </div>

      <button type="submit" disabled={enviando}>
        {enviando ? "Salvando..." : "Salvar"}
      </button>
    </form>
  );
}
