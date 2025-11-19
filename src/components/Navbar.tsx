import React from "react";
import { FaMoon, FaSun, FaRocket } from "react-icons/fa";
import { motion } from "framer-motion";

const Navbar: React.FC = () => {
  const [dark, setDark] = React.useState(false);

  const toggleTheme = () => {
    setDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
      className="relative flex items-center justify-between px-6 py-4 bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-500 shadow-lg"
    >
      {/* Decoración de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -left-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent-500/10 rounded-full blur-2xl"></div>
      </div>

      {/* Logo y título */}
      <motion.div
        className="relative flex items-center gap-3 z-10"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <div className="w-12 h-12 flex items-center justify-center bg-white text-primary-600 font-bold rounded-2xl shadow-lg transform hover:rotate-12 transition-transform">
          <FaRocket className="text-2xl" />
        </div>
        <div className="hidden sm:block">
          <h1 className="font-display text-xl font-bold text-white leading-tight">
            Mentes Creativas
          </h1>
          <p className="text-xs text-primary-100 font-medium">
            Aprende Jugando 🎮
          </p>
        </div>
      </motion.div>

      {/* Botón de tema */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleTheme}
        className="relative z-10 flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md border-2 border-white/30 rounded-full text-white font-semibold text-sm shadow-lg transition-all"
      >
        {dark ? (
          <>
            <FaSun className="text-lg text-yellow-300" />
            <span className="hidden sm:inline">Modo Claro</span>
          </>
        ) : (
          <>
            <FaMoon className="text-lg text-blue-200" />
            <span className="hidden sm:inline">Modo Oscuro</span>
          </>
        )}
      </motion.button>

      {/* Estrellas decorativas */}
      <div className="absolute top-2 right-20 text-yellow-300 text-xs animate-pulse">⭐</div>
      <div className="absolute bottom-2 left-32 text-pink-300 text-xs animate-bounce-soft">✨</div>
    </motion.header>
  );
};

export default Navbar;