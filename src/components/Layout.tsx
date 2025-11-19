import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { motion } from "framer-motion";

export default function Layout() {
  return (
    <div className="flex h-screen overflow-hidden relative">
      {/* FONDO COLORIDO SIEMPRE - Gradiente vibrante */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-200 via-pink-200 to-orange-200">
        {/* Patrón de puntos decorativo */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>

        {/* Burbujas decorativas animadas - MÁS GRANDES Y VISIBLES */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 60, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-10 left-10 w-[500px] h-[500px] bg-gradient-to-br from-purple-400/40 to-pink-400/40 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            x: [0, -70, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 right-20 w-[450px] h-[450px] bg-gradient-to-br from-blue-400/40 to-cyan-400/40 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            x: [0, 50, 0],
            y: [0, -60, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-10 left-1/4 w-[400px] h-[400px] bg-gradient-to-br from-orange-400/40 to-yellow-400/40 rounded-full blur-3xl"
        />

        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 17,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-gradient-to-br from-green-400/40 to-emerald-400/40 rounded-full blur-3xl"
        />

        {/* Estrellitas decorativas */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-40 text-4xl"
        >
          ⭐
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-32 left-1/3 text-3xl"
        >
          ✨
        </motion.div>
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 right-20 text-4xl"
        >
          🎨
        </motion.div>
      </div>

      {/* Sidebar */}
      <div className="relative z-20">
        <Sidebar />
      </div>

      {/* Contenedor principal */}
      <div className="flex flex-col flex-1 relative z-10">
        {/* Navbar arriba */}
        <Navbar />

        {/* Contenido dinámico (cada vista) */}
        <main className="flex-1 overflow-y-auto p-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto"
          >
            <Outlet />
          </motion.div>
        </main>

        {/* Footer decorativo */}
        <footer className="relative px-6 py-3 bg-white/80 backdrop-blur-md border-t border-white/60 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-700">
            <p className="flex items-center gap-2 font-semibold">
              💜 Hecho con amor por Carlos, Juan y Felipe
            </p>
            <p className="hidden sm:block font-semibold">
              Mentes Creativas © 2025
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}