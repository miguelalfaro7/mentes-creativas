import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const ContextoProyecto: React.FC = () => {
  const navigate = useNavigate();
  const [adios, setAdios] = useState(false);

  const handleNoIngresar = () => {
    setAdios(true);
    localStorage.removeItem("mc_currentUser");
  };

  if (adios) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
        {/* Decoración de fondo */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="relative z-10 bg-white/10 backdrop-blur-xl px-10 py-8 rounded-3xl shadow-2xl text-center max-w-md border border-white/20"
        >
          <div className="text-6xl mb-4 animate-bounce-soft">👋</div>
          <h1 className="text-3xl font-display font-bold mb-4 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
            ¡Hasta pronto!
          </h1>
          <p className="text-base leading-relaxed text-white/90">
            Para usar <strong className="text-primary-300">Mentes Creativas</strong> necesitas registrarte o
            iniciar sesión. Cuando estés listo, vuelve a intentarlo.
          </p>
          <div className="mt-6">
            <button
              onClick={() => setAdios(false)}
              className="px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-400 hover:to-accent-400 rounded-full font-semibold shadow-lg transform hover:scale-105 transition-all"
            >
              Regresar
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 via-accent-500 to-secondary-500 text-white relative overflow-hidden">
      {/* Decoración de fondo animada */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-10 left-10 text-8xl opacity-20"
        >
          🎨
        </motion.div>
        <motion.div
          animate={{
            y: [0, 30, 0],
            x: [0, -20, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-40 right-20 text-6xl opacity-20"
        >
          🚀
        </motion.div>
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 left-40 text-7xl opacity-20"
        >
          ⭐
        </motion.div>
        <motion.div
          animate={{
            y: [0, 25, 0],
            x: [0, 15, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-40 right-40 text-5xl opacity-20"
        >
          📚
        </motion.div>
      </div>

      {/* Contenido principal */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="relative z-10 bg-white/10 backdrop-blur-xl px-10 py-8 rounded-3xl shadow-2xl max-w-2xl text-center space-y-6 border border-white/20"
      >
        {/* Logo animado */}
        <motion.div
          animate={{
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-8xl mb-4"
        >
          🧠
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-5xl font-display font-bold bg-gradient-to-r from-yellow-300 via-orange-300 to-pink-300 bg-clip-text text-transparent"
        >
          ¡Bienvenidos a Mentes Creativas!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg text-white/90 leading-relaxed max-w-xl mx-auto"
        >
          🎮 Plataforma interactiva para estudiantes de <strong>4° y 5° grado</strong>, con
          actividades de <strong className="text-yellow-300">Matemáticas</strong>, <strong className="text-green-300">Ciencias</strong> y <strong className="text-orange-300">Sociales</strong> en formato visual y
          divertido.
        </motion.p>

        {/* Botones */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col gap-4 mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/registro")}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-500 hover:from-emerald-300 hover:to-cyan-400 font-display font-bold text-lg shadow-xl text-white"
          >
            🎉 Registrarme
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/login")}
            className="w-full py-4 rounded-2xl bg-white/20 hover:bg-white/30 backdrop-blur-md border-2 border-white/40 font-semibold text-lg"
          >
            🔑 Ya tengo cuenta
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNoIngresar}
            className="w-full py-3 rounded-2xl bg-red-500/30 hover:bg-red-500/50 backdrop-blur-md border-2 border-red-400/50 text-sm font-medium"
          >
            ❌ No quiero ingresar
          </motion.button>
        </motion.div>

        {/* Características */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/20"
        >
          <div className="text-center">
            <div className="text-3xl mb-2">🔬</div>
            <p className="text-xs font-semibold">Ciencias</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">📐</div>
            <p className="text-xs font-semibold">Matemáticas</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🌍</div>
            <p className="text-xs font-semibold">Sociales</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ContextoProyecto;