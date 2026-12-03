import { describe, expect, it } from "vitest";
import { etiquetaFuente } from "../src/fuentes";

describe("etiquetas humanas de las fuentes", () => {
  it("PachaBook, tesis, libros, artículos y blogs", () => {
    expect(etiquetaFuente({ fuente: "pachabook", tipo: "consejo", ref: "PachaBook, consejo 47" })).toBe("el consejo 47 del PachaBook de Pacha");
    expect(etiquetaFuente({ fuente: "tesis", tipo: "tesis", ref: "pacha-tesis (2025), 4.3.1" })).toBe("la tesis de Pacha, sección 4.3.1");
    expect(etiquetaFuente({ fuente: "halim2020a", tipo: "libro-ficha", ref: "Halim, Halim & Effendy (2020). Competitive Programming 4, Libro 1, 3 Problem Solving Paradigms, pp. 100-120" }))
      .toBe("el libro Competitive Programming 4 de Steven Halim y otros (libro 1), 3 Problem Solving Paradigms, pp. 100-120");
    expect(etiquetaFuente({ fuente: "liu2008", tipo: "articulo", ref: "Liu (2008), Training ICPC Teams" })).toContain("Rujia Liu");
    expect(etiquetaFuente({ fuente: "cf91114", tipo: "comunidad", ref: "blog de Radewoosh en Codeforces, «Y» (2021, 1899 votos)" })).toBe("un blog muy votado de Codeforces escrito por Radewoosh (experiencia de la comunidad, no de Pacha)");
  });
});
