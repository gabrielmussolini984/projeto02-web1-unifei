import FilmeForm from "@/componentes/FilmeForm/FilmeForm";
import { criarFilme } from "@/services/filme.actions";

export default function CriarFilmePage() {
  return <FilmeForm titulo="Novo filme" onSubmit={criarFilme} />;
}
