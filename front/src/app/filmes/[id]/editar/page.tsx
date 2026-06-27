import { notFound } from "next/navigation";
import FilmeForm from "@/componentes/FilmeForm/FilmeForm";
import { getFilme } from "@/services/filme.services";
import { editarFilme } from "@/services/filme.actions";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditarFilmePage({ params }: Props) {
  const { id } = await params;
  const filme = await getFilme(id);

  if (!filme) {
    notFound();
  }

  return (
    <FilmeForm
      titulo="Editar filme"
      filmeInicial={filme}
      onSubmit={editarFilme.bind(null, filme.id)}
    />
  );
}
