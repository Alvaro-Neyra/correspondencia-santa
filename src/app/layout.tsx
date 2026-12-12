import type { Metadata } from "next";
import { Caveat, Delius_Swash_Caps, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fuenteDoodle = Delius_Swash_Caps({
  variable: "--font-doodle",
  subsets: ["latin"],
  weight: "400",
});

const fuenteMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fuenteManuscrita = Caveat({
  variable: "--font-manuscrita",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const SCRIPT_INICIAL_TEMA = `
(function() {
  try {
    var clave = "tema-correspondencia-santa";
    var guardado = window.localStorage.getItem(clave);
    var prefiereOscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var tema = (guardado === "claro" || guardado === "oscuro")
      ? guardado
      : (prefiereOscuro ? "oscuro" : "claro");
    document.documentElement.dataset.tema = tema;
  } catch (e) {}
})();
`;

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Polo Norte",
  description:
    "Escribe tu carta navideña para Santa Claus y recibe una postal festiva directamente desde el Polo Norte.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${fuenteDoodle.variable} ${fuenteMono.variable} ${fuenteManuscrita.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_INICIAL_TEMA }} />
      </head>
      <body className="min-h-full flex flex-col bg-pergamino text-tinta selection:bg-primary/20 selection:text-primary">
        {children}
      </body>
    </html>
  );
}
