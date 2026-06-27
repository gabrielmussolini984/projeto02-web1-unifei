"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { CreateFilmeDTO, UpdateFilmeDTO } from "@/tipos/filme";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function criarFilme(dados: CreateFilmeDTO): Promise<void> {
  const res = await fetch(`${API_URL}/filmes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });

  if (!res.ok) {
    throw new Error("Falha ao criar filme");
  }

  revalidatePath("/");
  redirect("/");
}

export async function editarFilme(id: number, dados: UpdateFilmeDTO): Promise<void> {
  const res = await fetch(`${API_URL}/filmes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });

  if (!res.ok) {
    throw new Error("Falha ao editar filme");
  }

  revalidatePath("/");
  redirect("/");
}

export async function excluirFilme(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/filmes/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Falha ao excluir filme");
  }

  revalidatePath("/");
}
