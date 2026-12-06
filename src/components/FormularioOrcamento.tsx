"use client";

import { useState, type SubmitEvent } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react";
import { montarLinkWhatsApp } from "@/content/site";
import { CONTEUDO_CONTATO } from "@/content/contato";
import { registrarEvento } from "@/lib/rastreamento";

interface ValoresFormulario {
  servico: string;
  cidadeEstado: string;
  nome: string;
  whatsapp: string;
  mensagem: string;
}

interface ErrosFormulario {
  servico?: string;
  cidadeEstado?: string;
  nome?: string;
  whatsapp?: string;
}

function formatarTelefoneBrasil(valorBruto: string): string {
  const digitos = valorBruto.replace(/\D/g, "").slice(0, 11);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 6) return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
  if (digitos.length <= 10) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)} ${digitos.slice(6)}`;
  }
  return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)} ${digitos.slice(7)}`;
}

const CLASSE_CAMPO =
  "w-full min-h-12 mt-2 px-3.5 py-2.5 body-3 text-[#0B0D14] placeholder:text-[#4D5263] bg-white border border-[#0B0D14]/35 rounded-none transition-colors duration-150 hover:border-[#0B0D14] focus:border-[#1D277A] focus:outline-none";

export function FormularioOrcamento() {
  const [etapa, setEtapa] = useState<1 | 2>(1);
  const [valores, setValores] = useState<ValoresFormulario>({
    servico: CONTEUDO_CONTATO.opcoesServicoFormulario[0],
    cidadeEstado: "",
    nome: "",
    whatsapp: "",
    mensagem: "",
  });
  const [erros, setErros] = useState<ErrosFormulario>({});
  const [situacao, setSituacao] = useState<"inicial" | "enviando" | "sucesso">(
    "inicial"
  );

  const validarEtapa1 = (): boolean => {
    const novosErros: ErrosFormulario = {};
    if (!valores.servico.trim()) {
      novosErros.servico = "Selecione o tipo de serviço desejado.";
    }
    if (valores.cidadeEstado.trim().length < 3) {
      novosErros.cidadeEstado =
        "Informe a cidade e o estado do projeto (ex.: São José dos Pinhais, PR).";
    }
    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const validarEtapa2 = (): boolean => {
    const novosErros: ErrosFormulario = {};
    if (valores.nome.trim().length < 2) {
      novosErros.nome = "Informe seu nome para contato.";
    }
    const digitosTelefone = valores.whatsapp.replace(/\D/g, "");
    if (digitosTelefone.length < 10) {
      novosErros.whatsapp = "Informe um número de WhatsApp válido com DDD.";
    }
    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const avancarParaEtapa2 = () => {
    if (validarEtapa1()) {
      setEtapa(2);
    }
  };

  const aoEnviarFormulario = (evento: SubmitEvent<HTMLFormElement>) => {
    evento.preventDefault();
    if (situacao === "enviando") return;
    if (!validarEtapa2()) return;

    setSituacao("enviando");
    setErros({});

    // Modo demonstração: não envia nem armazena os dados digitados
    window.setTimeout(() => {
      registrarEvento("quote_form_submit", {
        service: valores.servico,
        has_message: valores.mensagem.trim().length > 0,
      });
      setSituacao("sucesso");
    }, 350);
  };

  const reiniciarFormulario = () => {
    setValores({
      servico: CONTEUDO_CONTATO.opcoesServicoFormulario[0],
      cidadeEstado: "",
      nome: "",
      whatsapp: "",
      mensagem: "",
    });
    setErros({});
    setEtapa(1);
    setSituacao("inicial");
  };

  const mensagemResumo = `Olá, equipe da Quadrat. Meu nome é ${valores.nome || "cliente"}. Gostaria de solicitar um orçamento de ${valores.servico} em ${valores.cidadeEstado || "minha região"}${valores.mensagem.trim() ? `. Observação: ${valores.mensagem.trim()}` : ""}.`;

  return (
    <div className="p-6 bg-white border-2 border-[#0B0D14] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-4 border-b border-[#0B0D14]/20">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`px-2.5 py-1 caption-mono-medium ${
              etapa === 1 && situacao !== "sucesso"
                ? "text-white bg-[#1D277A]"
                : "text-[#252833] bg-[#F4F4F1]"
            }`}
          >
            Etapa 1 · Serviço e local
          </span>
          <span
            className={`px-2.5 py-1 caption-mono-medium ${
              etapa === 2 && situacao !== "sucesso"
                ? "text-white bg-[#1D277A]"
                : "text-[#252833] bg-[#F4F4F1]"
            }`}
          >
            Etapa 2 · Seus dados
          </span>
        </div>
        <span className="caption-mono-medium text-[#0B0D14]">
          {situacao === "sucesso" ? "2 / 2" : `${etapa} / 2`}
        </span>
      </div>

      {situacao === "sucesso" ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col gap-5"
        >
          <div className="inline-flex items-center gap-2 w-fit px-3 py-1.5 text-[#1F6B43] bg-[#E6F4EC] border border-[#BBDCC9] rounded-sm">
            <CheckIcon size={16} weight="bold" aria-hidden="true" />
            <span className="caption-mono-medium text-[#1F6B43]">
              Solicitação validada (modo demonstração)
            </span>
          </div>

          <div>
            <h3 className="heading-4 text-[#151B2B]">
              Resumo preparado para {valores.nome}.
            </h3>
            <p className="mt-2 body-3 text-[#2C3344]">
              Este formulário opera em demonstração e não envia nem armazena os
              dados informados. Se preferir, abra o resumo diretamente no
              WhatsApp.
            </p>
          </div>

          <dl className="border-t-2 border-[#151B2B] divide-y divide-[#151B2B]/15">
            <div className="flex justify-between gap-4 py-3">
              <dt className="body-6 font-medium text-[#2C3344]">Serviço</dt>
              <dd className="title-4 text-[#151B2B]">{valores.servico}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="body-6 font-medium text-[#2C3344]">
                Cidade e estado
              </dt>
              <dd className="title-4 text-[#151B2B]">{valores.cidadeEstado}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="body-6 font-medium text-[#2C3344]">WhatsApp</dt>
              <dd className="title-4 text-[#151B2B]">{valores.whatsapp}</dd>
            </div>
            {valores.mensagem.trim() && (
              <div className="flex justify-between gap-4 py-3">
                <dt className="body-6 font-medium text-[#2C3344]">Mensagem</dt>
                <dd className="text-right body-6 text-[#151B2B]">
                  {valores.mensagem}
                </dd>
              </div>
            )}
          </dl>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={montarLinkWhatsApp(undefined, mensagemResumo)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                registrarEvento("whatsapp_click", {
                  location: "contact_form_success",
                  service: valores.servico,
                })
              }
              className="inline-flex items-center gap-2 min-h-12 px-5 py-3 button-md text-white bg-[#1D277A] border border-[#0B0D14] transition-colors duration-150 hover:bg-[#0B0D14]"
            >
              <WhatsappLogoIcon size={20} weight="fill" aria-hidden="true" />
              <span>Abrir resumo no WhatsApp</span>
              <ArrowUpRightIcon size={18} weight="bold" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={reiniciarFormulario}
              className="inline-flex items-center min-h-12 px-4 button-sm text-[#151B2B] bg-white border border-[#151B2B] transition-colors duration-150 hover:bg-[#151B2B] hover:text-white"
            >
              Preencher novamente
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={aoEnviarFormulario}
          noValidate
          className="flex flex-col gap-5"
        >
          {etapa === 1 ? (
            <>
              <div>
                <label
                  htmlFor="campo-servico"
                  className="block title-4 text-[#151B2B]"
                >
                  Tipo de serviço
                </label>
                <select
                  id="campo-servico"
                  name="servico"
                  value={valores.servico}
                  onChange={(evento) =>
                    setValores((anterior) => ({
                      ...anterior,
                      servico: evento.target.value,
                    }))
                  }
                  aria-invalid={Boolean(erros.servico)}
                  aria-describedby={
                    erros.servico ? "erro-campo-servico" : undefined
                  }
                  className={CLASSE_CAMPO}
                >
                  {CONTEUDO_CONTATO.opcoesServicoFormulario.map((opcao) => (
                    <option key={opcao} value={opcao}>
                      {opcao}
                    </option>
                  ))}
                </select>
                {erros.servico && (
                  <p
                    id="erro-campo-servico"
                    role="alert"
                    className="mt-1.5 body-6 font-medium text-[#9B1C1C]"
                  >
                    {erros.servico}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="campo-cidade"
                  className="block title-4 text-[#151B2B]"
                >
                  Cidade e estado do projeto
                </label>
                <input
                  id="campo-cidade"
                  name="cidadeEstado"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="Ex.: São José dos Pinhais, PR"
                  value={valores.cidadeEstado}
                  onChange={(evento) => {
                    setValores((anterior) => ({
                      ...anterior,
                      cidadeEstado: evento.target.value,
                    }));
                    if (erros.cidadeEstado) {
                      setErros((anterior) => ({
                        ...anterior,
                        cidadeEstado: undefined,
                      }));
                    }
                  }}
                  aria-invalid={Boolean(erros.cidadeEstado)}
                  aria-describedby={
                    erros.cidadeEstado ? "erro-campo-cidade" : undefined
                  }
                  className={CLASSE_CAMPO}
                />
                {erros.cidadeEstado && (
                  <p
                    id="erro-campo-cidade"
                    role="alert"
                    className="mt-1.5 body-6 font-medium text-[#9B1C1C]"
                  >
                    {erros.cidadeEstado}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={avancarParaEtapa2}
                  className="inline-flex items-center gap-2 min-h-12 px-6 py-3 button-md text-white bg-[#1D277A] border border-[#0B0D14] transition-colors duration-150 hover:bg-[#0B0D14]"
                >
                  <span>Continuar</span>
                  <ArrowRightIcon
                    size={18}
                    weight="regular"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </>
          ) : (
            <>
              <div>
                <label
                  htmlFor="campo-nome"
                  className="block title-4 text-[#151B2B]"
                >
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
                    setValores((anterior) => ({
                      ...anterior,
                      nome: evento.target.value,
                    }));
                    if (erros.nome) {
                      setErros((anterior) => ({ ...anterior, nome: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(erros.nome)}
                  aria-describedby={erros.nome ? "erro-campo-nome" : undefined}
                  className={CLASSE_CAMPO}
                />
                {erros.nome && (
                  <p
                    id="erro-campo-nome"
                    role="alert"
                    className="mt-1.5 body-6 font-medium text-[#9B1C1C]"
                  >
                    {erros.nome}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="campo-whatsapp"
                  className="block title-4 text-[#151B2B]"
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
                    setValores((anterior) => ({
                      ...anterior,
                      whatsapp: formatarTelefoneBrasil(evento.target.value),
                    }));
                    if (erros.whatsapp) {
                      setErros((anterior) => ({
                        ...anterior,
                        whatsapp: undefined,
                      }));
                    }
                  }}
                  aria-invalid={Boolean(erros.whatsapp)}
                  aria-describedby={
                    erros.whatsapp ? "erro-campo-whatsapp" : undefined
                  }
                  className={CLASSE_CAMPO}
                />
                {erros.whatsapp && (
                  <p
                    id="erro-campo-whatsapp"
                    role="alert"
                    className="mt-1.5 body-6 font-medium text-[#9B1C1C]"
                  >
                    {erros.whatsapp}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="campo-mensagem"
                  className="block title-4 text-[#151B2B]"
                >
                  Mensagem{" "}
                  <span className="body-6 font-normal text-[#475066]">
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
                  onChange={(evento) =>
                    setValores((anterior) => ({
                      ...anterior,
                      mensagem: evento.target.value,
                    }))
                  }
                  className="w-full mt-2 px-3.5 py-2.5 body-3 text-[#151B2B] placeholder:text-[#475066] bg-white border border-[#151B2B]/35 rounded-none transition-colors duration-150 hover:border-[#151B2B] focus:border-[#151B2B] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  disabled={situacao === "enviando"}
                  onClick={() => {
                    setErros({});
                    setEtapa(1);
                  }}
                  className="inline-flex items-center gap-2 min-h-12 px-4 py-2.5 button-sm text-[#151B2B] bg-white border border-[#151B2B] transition-colors duration-150 hover:bg-[#151B2B] hover:text-white disabled:opacity-50"
                >
                  <ArrowLeftIcon size={16} weight="bold" aria-hidden="true" />
                  <span>Voltar</span>
                </button>

                <button
                  type="submit"
                  disabled={situacao === "enviando"}
                  aria-busy={situacao === "enviando"}
                  className="inline-flex items-center gap-2 min-h-12 px-6 py-3 button-md text-white bg-[#1D277A] border border-[#0B0D14] transition-colors duration-150 hover:bg-[#0B0D14] disabled:opacity-75"
                >
                  {situacao === "enviando" ? (
                    <span>Validando...</span>
                  ) : (
                    <>
                      <span>Enviar solicitação</span>
                      <ArrowRightIcon
                        size={18}
                        weight="regular"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              </div>

              <p className="body-6 text-[#475066]">
                Demonstração: os dados preenchidos não são enviados nem
                armazenados.
              </p>
            </>
          )}
        </form>
      )}
    </div>
  );
}
