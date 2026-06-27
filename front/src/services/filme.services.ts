import { Filme } from "@/tipos/filme";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getFilmes(): Promise<Filme[]> {
  const res = await fetch(`${API_URL}/filmes`);

  if (!res.ok) {
    throw new Error("Falha ao buscar filmes");
  }

  return res.json();
}

export async function getFilme(id: string): Promise<Filme | null> {
  const res = await fetch(`${API_URL}/filmes/${id}`);

  if (!res.ok) {
    throw new Error("Falha ao buscar filme");
  }

  // Backend responds 200 with a null body when the id does not exist.
  return res.json();
}
