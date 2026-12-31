import React, { useState, useEffect } from "react";
import Producciones from "./Producciones";
import Tienda from "./Tienda";

const CASTER_PUBLIC_TOKEN = "c4074cb0-6986-4aaa-8f0f-56f9782b2009";
const CASTER_CHANNEL_ID = "a34273cd-3fd3-447c-adb1-ecdedee5b45f";

export default function App() {
  const [vista, setVista] = useState<"radio" | "prods" | "tienda">("radio");

  useEffect(() => {
    if (vista !== "radio") return;
    const old = document.getElementById("caster-fm-script");
    if (old) old.remove();
    const s = document.createElement("script");
    s.id = "caster-fm-script";
    s.src = "https://cdn.cloud.caster.fm/widgets/embed.js";
    s.async = true;
    document.body.appendChild(s);
  }, [vista]);

  return (
    <div className="min-h-screen bg-[#141414] text-[#F2EFE9] font-sans flex flex-col py-4 sm:py-6 px-3 sm:px-4 relative overflow-x-hidden">
      <header className="w-full max-w-4xl mx-auto flex justify-center pb-3 sm:pb-4">
        <button
          type="button"
          onClick={() => setVista("radio")}
          className="cursor-pointer bg-transparent border-none p-0"
        >
          <img
            src="/@lapostizaok logo"
            alt="La Postiza"
            className="w-56 sm:w-80 md:w-96 max-h-40 sm:max-h-48 object-contain mix-blend-lighten"
          />
        </button>
      </header>

      <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 pb-5 sm:pb-6">
        <button
          type="button"
          onClick={() => setVista("radio")}
          className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer ${
            vista === "radio"
              ? "bg-[#F2EFE9] text-[#141414] border-[#F2EFE9]"
              : "bg-transparent text-[#F2EFE9]/80 border-[#F2EFE9]/20"
          }`}
        >
          EN VIVO
        </button>
        <button
          type="button"
          onClick={() => setVista("prods")}
          className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer ${
            vista === "prods"
              ? "bg-[#F2EFE9] text-[#141414] border-[#F2EFE9]"
              : "bg-transparent text-[#F2EFE9]/80 border-[#F2EFE9]/20"
          }`}
        >
          PRODUCCIONES
        </button>
        <button
          type="button"
          onClick={() => setVista("tienda")}
          className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer ${
            vista === "tienda"
              ? "bg-[#F2EFE9] text-[#141414] border-[#F2EFE9]"
              : "bg-transparent text-[#F2EFE9]/80 border-[#F2EFE9]/20"
          }`}
        >
          TIENDA
        </button>
      </div>

      <main className="w-full max-w-5xl mx-auto flex-1 flex flex-col gap-4 sm:gap-6">
        {vista === "radio" && (
          <section className="max-w-3xl w-full mx-auto rounded-2xl border border-[#F2EFE9]/15 bg-[#1c1c1c]/80 p-3 sm:p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse shrink-0" />
                <h2 className="text-[11px] sm:text-xs font-bold uppercase tracking-widest">
                  Transmisión en vivo
                </h2>
              </div>
              <span className="text-[11px] sm:text-xs opacity-50">
                @lapostizaok
              </span>
            </div>
            <div className="w-full min-h-[120px] flex items-center justify-center overflow-x-auto">
              <div
                data-type="newStreamPlayer"
                data-publicToken={CASTER_PUBLIC_TOKEN}
                data-theme="dark"
                data-color="f2efe9"
                data-channelId={CASTER_CHANNEL_ID}
                data-rendered="false"
                className="cstrEmbed w-full"
              >
                <a href="https://www.caster.fm">Shoutcast Hosting</a>{" "}
                <a href="https://www.caster.fm">Stream Hosting</a>{" "}
                <a href="https://www.caster.fm">Radio Server Hosting</a>
              </div>
            </div>
          </section>
        )}

        {vista === "prods" && <Producciones />}
        {vista === "tienda" && <Tienda />}
      </main>

      <footer className="w-full max-w-3xl mx-auto pt-6 sm:pt-8 pb-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-5 text-xs text-[#F2EFE9]/50">
        <a
          href="https://instagram.com/lapostizaok"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[#E1306C]/70 active:text-[#E1306C]/70"
        >
          <svg
            className="w-4 h-4 shrink-0"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
          <span>@lapostizaok</span>
        </a>
      </footer>
    </div>
  );
}