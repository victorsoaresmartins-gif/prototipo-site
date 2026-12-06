import { describe, expect, it } from "vitest";
import { formatarTelefoneBrasil } from "@/lib/formatar-telefone-brasil";

describe("formatarTelefoneBrasil", () => {
  it("retorna vazio quando não há dígitos", () => {
    expect(formatarTelefoneBrasil("")).toBe("");
    expect(formatarTelefoneBrasil("abc")).toBe("");
  });

  it("formata apenas o DDD enquanto o número está incompleto", () => {
    expect(formatarTelefoneBrasil("41")).toBe("41");
    expect(formatarTelefoneBrasil("419")).toBe("(41) 9");
    expect(formatarTelefoneBrasil("419999")).toBe("(41) 9999");
  });

  it("formata telefone fixo de 10 dígitos", () => {
    expect(formatarTelefoneBrasil("4133334444")).toBe("(41) 3333 4444");
  });

  it("formata celular de 11 dígitos", () => {
    expect(formatarTelefoneBrasil("41999998888")).toBe("(41) 99999 8888");
  });

  it("remove caracteres não numéricos e limita a 11 dígitos", () => {
    expect(formatarTelefoneBrasil("(41) 99999-8888")).toBe(
      "(41) 99999 8888"
    );
    expect(formatarTelefoneBrasil("41999998888777")).toBe("(41) 99999 8888");
  });
});
