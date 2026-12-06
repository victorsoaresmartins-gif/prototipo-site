import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import { formatarTelefoneBrasil } from "@/lib/formatar-telefone-brasil";
import type {
  ErrosFormulario,
  SituacaoFormulario,
  ValoresFormulario,
} from "@/lib/validacao-formulario-orcamento";
import { CLASSE_CAMPO } from "./campo-formulario";

interface PropriedadesEtapaDadosPessoais {
  valores: ValoresFormulario;
  erros: ErrosFormulario;
  situacao: SituacaoFormulario;
  aoAlterar: (alteracao: Partial<ValoresFormulario>) => void;
  aoLimparErro: (campo: keyof ErrosFormulario) => void;
  aoVoltar: () => void;
}

export function EtapaDadosPessoais({
  valores,
  erros,
  situacao,
  aoAlterar,
  aoLimparErro,
  aoVoltar,
}: PropriedadesEtapaDadosPessoais) {
  return (
    <>
      <div>
        <label htmlFor="campo-nome" className="block subtitulo4 text-grafite">
          Nome
        </label>
        <input
          id="campo-nome"
          name="nome"
          type="text"
          autoComplete="name"
          disabled={situacao === "enviando"}
          placeholder="Seu nome completo"
          value={valores.nome}
          onChange={(evento) => {
            aoAlterar({ nome: evento.target.value });
            if (erros.nome) aoLimparErro("nome");
          }}
          aria-invalid={Boolean(erros.nome)}
          aria-describedby={erros.nome ? "erro-campo-nome" : undefined}
          className={CLASSE_CAMPO}
        />
        {erros.nome && (
          <p
            id="erro-campo-nome"
            role="alert"
            className="mt-1.5 corpo6 font-medium text-erro"
          >
            {erros.nome}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="campo-whatsapp"
          className="block subtitulo4 text-grafite"
        >
          WhatsApp
        </label>
        <input
          id="campo-whatsapp"
          name="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          disabled={situacao === "enviando"}
          placeholder="(41) 99999 9999"
          value={valores.whatsapp}
          onChange={(evento) => {
            aoAlterar({
              whatsapp: formatarTelefoneBrasil(evento.target.value),
            });
            if (erros.whatsapp) aoLimparErro("whatsapp");
          }}
          aria-invalid={Boolean(erros.whatsapp)}
          aria-describedby={erros.whatsapp ? "erro-campo-whatsapp" : undefined}
          className={CLASSE_CAMPO}
        />
        {erros.whatsapp && (
          <p
            id="erro-campo-whatsapp"
            role="alert"
            className="mt-1.5 corpo6 font-medium text-erro"
          >
            {erros.whatsapp}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="campo-mensagem"
          className="block subtitulo4 text-grafite"
        >
          Mensagem{" "}
          <span className="corpo6 font-normal text-ardosiaMedia">
            (opcional)
          </span>
        </label>
        <textarea
          id="campo-mensagem"
          name="mensagem"
          rows={3}
          disabled={situacao === "enviando"}
          placeholder="Detalhes adicionais sobre área, prazo ou tipo de terreno"
          value={valores.mensagem}
          onChange={(evento) => aoAlterar({ mensagem: evento.target.value })}
          className="w-full mt-2 px-3.5 py-2.5 corpo3 text-grafite placeholder:text-ardosiaMedia bg-white border border-grafite/35 rounded-none transition-colors duration-150 hover:border-grafite focus:border-grafite focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="button"
          disabled={situacao === "enviando"}
          onClick={aoVoltar}
          className="inline-flex items-center gap-2 min-h-12 px-4 py-2.5 botaoPequeno text-grafite bg-white border border-grafite transition-colors duration-150 hover:bg-grafite hover:text-white disabled:opacity-50"
        >
          <ArrowLeftIcon size={16} weight="bold" aria-hidden="true" />
          <span>Voltar</span>
        </button>

        <button
          type="submit"
          disabled={situacao === "enviando"}
          aria-busy={situacao === "enviando"}
          className="inline-flex items-center gap-2 min-h-12 px-6 py-3 botaoMedio text-white bg-cobalto border border-tinta transition-colors duration-150 hover:bg-tinta disabled:opacity-75"
        >
          {situacao === "enviando" ? (
            <span>Validando...</span>
          ) : (
            <>
              <span>Enviar solicitação</span>
              <ArrowRightIcon size={18} weight="regular" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <p className="corpo6 text-ardosiaMedia">
        Demonstração: os dados preenchidos não são enviados nem armazenados.
      </p>
    </>
  );
}
