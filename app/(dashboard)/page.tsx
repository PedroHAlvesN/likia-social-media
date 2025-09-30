//import { createClient } from "@/lib/supabase/server";

export default async function ProtectedPage() {
  /*
  const supabase = await createClient();

  const { error } = await supabase.auth.getUser();

  if (error) {
    console.error("Erro ao buscar dados do usuário:", error);
    return <p>Ocorreu um erro ao carregar seus dados.</p>;
  }*/

  return (
    <div className="flex w-full max-w-5xl p-[24px] rounded-lg border border-gray-800">
      Seus projetos
    </div>
  );
}