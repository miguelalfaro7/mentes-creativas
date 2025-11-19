import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock, FaRocket } from "react-icons/fa";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const raw = localStorage.getItem("mc_users");
    const usuarios = raw ? JSON.parse(raw) : [];

    const encontrado = usuarios.find(
      (u: any) => u.correo === correo && u.password === password
    );

    if (!encontrado) {
      setError("Correo o contraseña incorrectos.");
      return;
    }

    localStorage.setItem(
      "mc_currentUser",
      JSON.stringify({
        nombre: encontrado.nombre,
        correo: encontrado.correo,
        rol: encontrado.rol,
        grado: encontrado.grado || null,
      })
    );

    navigate("/app");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white relative overflow-hidden p-4">
      {/* Decoración de fondo */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-20 left-20 w-40 h-40 bg-white/10 rounded-full blur-2xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -180, -360] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-20 right-20 w-60 h-60 bg-yellow-400/10 rounded-full blur-3xl"
        />
      </div>

      <motion.form
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        onSubmit={handleSubmit}
        className="relative z-10 bg-white/10 backdrop-blur-xl px-10 py-8 rounded-3xl shadow-2xl w-full max-w-md space-y-6 border border-white/20"
      >
        {/* Header */}
        <div className="text-center">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block text-6xl mb-4"
          >
            🔐
          </motion.div>
          <h1 className="text-3xl font-display font-bold bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
            Iniciar Sesión
          </h1>
          <p className="text-sm text-white/80 mt-2">
            ¡Bienvenido de vuelta a Mentes Creativas!
          </p>
        </div>

        {/* Campo Correo */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-white/90">
            📧 Correo Electrónico
          </label>
          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
            <input
              type="email"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/20 backdrop-blur-md border-2 border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              placeholder="tu@email.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Campo Contraseña */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-white/90">
            🔒 Contraseña
          </label>
          <div className="relative">
            <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
            <input
              type="password"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/20 backdrop-blur-md border-2 border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Error */}
        {error && (
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-red-300 text-sm text-center bg-red-500/20 border border-red-400/50 rounded-lg py-2 px-4"
          >
            ⚠️ {error}
          </motion.p>
        )}

        {/* Botón Entrar */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 hover:from-emerald-300 hover:to-cyan-400 font-display font-bold text-lg shadow-xl flex items-center justify-center gap-2"
        >
          <FaRocket />
          Entrar
        </motion.button>

        {/* Botón Crear Cuenta */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={() => navigate("/registro")}
          className="w-full py-3 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md border-2 border-white/40 font-semibold text-sm"
        >
          ✨ Crear una nueva cuenta
        </motion.button>

        {/* Link a inicio */}
        <div className="text-center pt-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-sm text-white/70 hover:text-white underline transition-colors"
          >
            ← Volver al inicio
          </button>
        </div>
      </motion.form>
    </div>
  );
};

export default Login;