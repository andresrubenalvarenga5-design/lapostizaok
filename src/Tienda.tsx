import React from "react";

interface Producto {
  id: number;
  categoria: string;
  titulo: string;
  descripcion: string;
  precio: string;
  estado: "Disponible" | "Vendido";
  portada: string;
  previewUrl?: string;
}

const ARTICULOS: Producto[] = [
  {
    id: 1,
    categoria: "Camiseta",
    titulo: "",
    descripcion: "",
    precio: "$0",
    estado: "Disponible",
    portada: "/",
  },
  {
    id: 2,
    categoria: "Camiseta",
    titulo: "",
    descripcion: "",
    precio: "$0",
    estado: "Disponible",
    portada: "",
    },
  ];

const INSTAGRAM_URL = "https://instagram.com/lapostizaok";

export default function Tienda() {
  const manejarCompra = () => {
    window.open(INSTAGRAM_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="relative z-10 max-w-5xl w-full mx-auto">
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
        {ARTICULOS.map((item) => {
          const vendido = item.estado === "Vendido";
          return (
            <article
              key={item.id}
              className={`w-full max-w-sm bg-[#1b1b1b] border border-[#F2EFE9]/15 rounded-xl overflow-hidden flex flex-col justify-between shadow-xl ${
                vendido ? "opacity-60" : ""
              }`}
            >
              <div className="relative aspect-square bg-[#121212] border-b border-[#F2EFE9]/10">
                <img
                  src={item.portada}
                  alt={item.titulo}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#141414]/90 text-[#F2EFE9] border border-[#F2EFE9]/25">
                  {item.categoria}
                </span>
                <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#141414]/90 text-[#F2EFE9] border border-[#F2EFE9]/25">
                  {item.estado}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-sm sm:text-base font-black text-[#F2EFE9]">
                      {item.titulo}
                    </h2>
                    <span className="text-sm font-black text-[#F2EFE9] whitespace-nowrap">
                      {item.precio}
                    </span>
                  </div>
                  <p className="text-xs text-[#F2EFE9]/60 mt-2 leading-relaxed">
                    {item.descripcion}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-[#F2EFE9]/10 flex gap-2">
                  {item.previewUrl && (
                    <a
                      href={item.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center px-3 py-2 rounded-lg text-xs font-black uppercase border border-[#F2EFE9]/25 text-[#F2EFE9] hover:bg-[#F2EFE9]/10 transition cursor-pointer"
                    >
                      Escuchar
                    </a>
                  )}
                  <button
                    disabled={vendido}
                    onClick={manejarCompra}
                    className={`flex-[2] inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs font-black uppercase transition ${
                      vendido
                        ? "bg-[#2a2a2a] text-[#F2EFE9]/40 cursor-not-allowed"
                        : "bg-[#F2EFE9] hover:bg-white text-[#141414] cursor-pointer"
                    }`}
                  >
                    {vendido ? "Vendido" : "Consultar"}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}