import React from "react";

interface Produccion {
  id: number;
  tipo: string;
  titulo: string;
  artista: string;
  anio: string;
  portada: string;
  url: string;
  plataforma: "youtube" | "spotify" | "soundcloud";
}

const PRODUCCIONES: Produccion[] = [
   {
    id: 2,
    tipo: "MIX - ENGANCHADO",
    titulo: "MEGA KACHAKA! py",
    artista: "Producción • Alvarenga",
    anio: "2026",
    portada: "/@lapostizaok MEGA KACHAKA! py.png",
    url: "https://youtu.be/pbVTA_kPIyQ",
    plataforma: "youtube",
  },
  {
    id: 3,
    tipo: "MIX - ENGANCHADO",
    titulo: "ULTRA FUNKY! br",
    artista: "Producción • Alvarenga",
    anio: "2026",
    portada: "/ULTRA FUNKY! br.png",
    url: "https://youtu.be/LYTSkTG8huE",
    plataforma: "youtube",
  },
  
];

export default function Producciones() {
  return (
    <main className="relative z-10 max-w-5xl w-full mx-auto">
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
        {PRODUCCIONES.map((p) => (
          <article
            key={p.id}
            className="w-full max-w-sm bg-[#1b1b1b] border border-[#F2EFE9]/15 rounded-xl overflow-hidden flex flex-col justify-between shadow-xl"
          >
            <div className="relative aspect-square bg-[#121212] border-b border-[#F2EFE9]/10">
              <img
                src={p.portada}
                alt={p.titulo}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#141414]/90 text-[#F2EFE9] border border-[#F2EFE9]/25">
                {p.anio}
              </span>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-[#F2EFE9]/45">
                  {p.tipo}
                </span>
                <h2 className="text-sm sm:text-base font-black text-[#F2EFE9] mt-1">
                  {p.titulo}
                </h2>
                <p className="text-xs text-[#F2EFE9]/60 mt-1">{p.artista}</p>
              </div>

              <div className="pt-3 mt-4 border-t border-[#F2EFE9]/10">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-black uppercase bg-[#F2EFE9] hover:bg-white text-[#141414] transition cursor-pointer"
                >
                  {p.plataforma === "spotify" ? (
                    <>
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4c-.2.3-.5.4-.8.2-2.3-1.4-5.2-1.7-8.6-.9-.3.1-.7-.1-.7-.5-.1-.3.1-.7.5-.7 3.7-.8 6.9-.5 9.5 1.1.3.2.4.5.1.8zm1.2-2.7c-.2.3-.7.4-1 .2-2.6-1.6-6.6-2.1-9.7-1.1-.4.1-.8-.1-.9-.5-.1-.4.1-.8.5-.9 3.6-1.1 8-.6 11 1.3.3.2.4.7.1 1zm.1-2.8C14.7 9 9.5 8.8 6.5 9.7c-.5.1-1-.1-1.1-.6-.1-.5.1-1 .6-1.1 3.5-1.1 9.2-.8 12.9 1.4.4.3.6.8.3 1.3-.3.4-.8.5-1.3.2z" />
                      </svg>
                      Escuchar en Spotify
                    </>
                  ) : p.plataforma === "soundcloud" ? (
                    <>
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M11.56 8.87V17h8.76c1.48 0 2.68-1.2 2.68-2.68 0-1.35-.99-2.46-2.29-2.65-.24-2.16-2.06-3.84-4.28-3.84-1.57 0-2.94.84-3.7 2.1-.25-.1-.52-.16-.81-.16-.13 0-.25.02-.36.04zM9.88 10.22v6.78h.85v-6.95c-.28.03-.57.09-.85.17zm-1.69.92v5.86h.84v-6.3c-.3.12-.58.27-.84.44zm-1.69 1.66v4.2h.85v-4.96c-.32.22-.6.48-.85.76zm-1.69-.31v4.51h.84v-4.63c-.28-.01-.57.03-.84.12zm-1.69.96v3.55h.85v-3.7c-.3-.01-.59.04-.85.15zm-1.69 1.54v2.01h.84v-2.24c-.31.03-.6.11-.84.23z" />
                      </svg>
                      Escuchar en SoundCloud
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M23 7s-.2-1.6-.9-2.3c-.9-.9-1.9-.9-2.4-1C16.4 3.5 12 3.5 12 3.5s-4.4 0-7.7.2c-.5.1-1.5.1-2.4 1C1.2 5.4 1 7 1 7S.8 8.9.8 10.8v1.8C.8 14.5 1 16.4 1 16.4s.2 1.6.9 2.3c.9.9 2.1.9 2.6 1 1.9.2 7.5.2 7.5.2s4.4 0 7.7-.2c.5-.1 1.5-.1 2.4-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.8C23.2 8.9 23 7 23 7zM9.7 14.8V8.6l6 3.1-6 3.1z" />
                      </svg>
                      Escuchar en YouTube
                    </>
                  )}
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}