import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaLock, FaUserGraduate, FaChalkboardTeacher } from "react-icons/fa";

const Registro: React.FC = () => {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [rol, setRol] = useState<"estudiante" | "docente">("estudiante");
  const [grado, setGrado] = useState<"4" | "5" | "">("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!nombre || !correo || !password) return;
    if (rol === "estudiante" && !grado) return;

    const nuevoUsuario = {
      nombre,
      correo,
      rol,
      grado: rol === "estudiante" ? grado : null,
      password,
    };

    const existentesRaw = localStorage.getItem("mc_users");
    const existentes = existentesRaw ? JSON.parse(existentesRaw) : [];
    existentes.push(nuevoUsuario);
    localStorage.setItem("mc_users", JSON.stringify(existentes));

    localStorage.setItem(
      "mc_currentUser",
      JSON.stringify({
        nombre,
        correo,
        rol,
        grado: rol === "estudiante" ? grado : null,
      })
    );

    navigate("/app");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white relative overflow-hidden p-4">
      {/* Decoración de fondo */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-10 right-10 w-52 h-52 bg-yellow-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], rotate: [0, -180, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute bottom-10 left-10 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl"
        />
      </div>

      <motion.form
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        onSubmit={handleSubmit}
        className="relative z-10 bg-white/10 backdrop-blur-xl px-10 py-8 rounded-3xl shadow-2xl w-full max-w-md space-y-5 border border-white/20"
      >
        {/* Header */}
        <div className="text-center">
          <motion.div
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block text-6xl mb-4"
          >
            🎓
          </motion.div>
          <h1 className="text-3xl font-display font-bold bg-gradient-to-r from-yellow-300 via-pink-300 to-orange-300 bg-clip-text text-transparent">
            ¡Únete a Nosotros!
          </h1>
          <p className="text-sm text-white/80 mt-2">
            Crea tu cuenta en Mentes Creativas
          </p>
        </div>

        {/* Nombre */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-white/90">
            👤 Nombre Completo
          </label>
          <div className="relative">
            <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
            <input
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/20 backdrop-blur-md border-2 border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              placeholder="Juan Pérez"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Correo */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-white/90">
            📧 Correo Electrónico
          </label>
          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
            <input
              type="email"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/20 backdrop-blur-md border-2 border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              placeholder="juan@email.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Contraseña */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-white/90">
            🔒 Contraseña
          </label>
          <div className="relative">
            <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" />
            <input
              type="password"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/20 backdrop-blur-md border-2 border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              placeholder="Mínimo 4 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={4}
            />
          </div>
        </div>

        {/* Rol */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-white/90">
            🎭 Eres:
          </label>
          <div className="grid grid-cols-2 gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => setRol("estudiante")}
              className={`py-3 px-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                rol === "estudiante"
                  ? "bg-gradient-to-r from-blue-400 to-cyan-500 shadow-lg"
                  : "bg-white/20 border-2 border-white/30"
              }`}
            >
              <FaUserGraduate />
              Estudiante
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => setRol("docente")}
              className={`py-3 px-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                rol === "docente"
                  ? "bg-gradient-to-r from-purple-400 to-pink-500 shadow-lg"
                  : "bg-white/20 border-2 border-white/30"
              }`}
            >
              <FaChalkboardTeacher />
              Docente
            </motion.button>
          </div>
        </div>

        {/* Grado (solo estudiantes) */}
        {rol === "estudiante" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <label className="block text-sm font-semibold mb-2 text-white/90">
              📚 Grado
            </label>
            <div className="grid grid-cols-2 gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setGrado("4")}
                className={`py-3 px-4 rounded-xl font-bold text-xl transition-all ${
                  grado === "4"
                    ? "bg-gradient-to-r from-green-400 to-emerald-500 shadow-lg"
                    : "bg-white/20 border-2 border-white/30"
                }`}
              >
                4°
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setGrado("5")}
                className={`py-3 px-4 rounded-xl font-bold text-xl transition-all ${
                  grado === "5"
                    ? "bg-gradient-to-r from-orange-400 to-red-500 shadow-lg"
                    : "bg-white/20 border-2 border-white/30"
                }`}
              >
                5°
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Botón Crear Cuenta */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 hover:from-emerald-300 hover:to-cyan-400 font-display font-bold text-lg shadow-xl"
        >
          🚀 Crear mi cuenta
        </motion.button>

        {/* Ya tengo cuenta */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={() => navigate("/login")}
          className="w-full py-3 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md border-2 border-white/40 font-semibold text-sm"
        >
          Ya tengo cuenta
        </motion.button>
      </motion.form>
    </div>
  );
};

export default Registro;