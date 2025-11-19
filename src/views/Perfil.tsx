import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaUserCircle, FaEnvelope, FaGraduationCap, FaChalkboardTeacher, FaCog, FaSignOutAlt } from "react-icons/fa";

const Perfil: React.FC = () => {
  const navigate = useNavigate();

  let user = null;
  try {
    const raw = localStorage.getItem("mc_currentUser");
    user = raw ? JSON.parse(raw) : null;
  } catch {
    user = null;
  }

  const handleLogout = () => {
    localStorage.removeItem("mc_currentUser");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center bg-white p-8 rounded-3xl shadow-xl"
        >
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-display font-bold mb-4 text-slate-800">
            No has iniciado sesión
          </h1>
          <button
            onClick={() => navigate("/login")}
            className="px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            Ir a iniciar sesión
          </button>
        </motion.div>
      </div>
    );
  }

  const isDocente = user.rol === "docente";

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            animate={{
              rotate: [0, -5, 5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-8xl mb-4"
          >
            {isDocente ? "👨‍🏫" : "👦"}
          </motion.div>
          <h1 className="text-4xl font-display font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
            Mi Perfil
          </h1>
        </div>

        {/* Card Principal */}
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white rounded-3xl p-8 shadow-xl mb-6 border-2 border-slate-200"
        >
          {/* Avatar y Nombre */}
          <div className="flex items-center gap-6 mb-8 pb-6 border-b border-slate-200">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
              className={`w-24 h-24 rounded-full flex items-center justify-center text-4xl shadow-lg ${
                isDocente
                  ? "bg-gradient-to-br from-purple-400 to-indigo-600"
                  : "bg-gradient-to-br from-blue-400 to-cyan-600"
              }`}
            >
              {isDocente ? "👨‍🏫" : "👦"}
            </motion.div>
            <div>
              <h2 className="text-3xl font-display font-bold text-slate-800">
                {user.nombre}
              </h2>
              <p className={`text-sm font-semibold mt-1 ${
                isDocente ? "text-purple-600" : "text-blue-600"
              }`}>
                {isDocente ? "🎓 Docente" : "📚 Estudiante"}
              </p>
            </div>
          </div>

          {/* Información */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Correo */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center text-white text-xl">
                <FaEnvelope />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Correo Electrónico
                </p>
                <p className="font-semibold text-slate-800">
                  {user.correo}
                </p>
              </div>
            </motion.div>

            {/* Rol */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl ${
                isDocente
                  ? "bg-gradient-to-br from-purple-400 to-indigo-600"
                  : "bg-gradient-to-br from-blue-400 to-cyan-600"
              }`}>
                {isDocente ? <FaChalkboardTeacher /> : <FaGraduationCap />}
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Tipo de Usuario
                </p>
                <p className="font-semibold text-slate-800">
                  {isDocente ? "Docente" : "Estudiante"}
                </p>
              </div>
            </motion.div>

            {/* Grado (solo estudiantes) */}
            {!isDocente && user.grado && (
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 p-4 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl text-white md:col-span-2"
              >
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-2xl font-bold">
                  {user.grado}°
                </div>
                <div>
                  <p className="text-xs font-semibold text-white/80">
                    Grado Escolar
                  </p>
                  <p className="font-bold text-xl">
                    {user.grado}° Grado
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Botones de Acción */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Botón Panel Docente */}
          {isDocente && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/app/docente")}
              className="flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white rounded-2xl font-semibold shadow-lg"
            >
              <FaChalkboardTeacher className="text-xl" />
              Ir al Panel Docente
            </motion.button>
          )}

          {/* Botón Configuración */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-3 px-6 py-4 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-2xl font-semibold"
          >
            <FaCog className="text-xl" />
            Configuración
          </motion.button>

          {/* Botón Cerrar Sesión */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-400 hover:to-pink-500 text-white rounded-2xl font-semibold shadow-lg md:col-span-2"
          >
            <FaSignOutAlt className="text-xl" />
            Cerrar Sesión
          </motion.button>
        </div>

        {/* Consejo del día */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-gradient-to-r from-primary-500 to-accent-500 rounded-3xl p-6 text-white text-center shadow-xl"
        >
          <p className="text-sm font-semibold mb-2">
            ⭐ Consejo del día
          </p>
          <p className="text-lg font-display">
            {isDocente
              ? "¡Sigue inspirando a tus estudiantes con actividades interactivas!"
              : "¡Sigue aprendiendo y divirtiéndote con cada módulo!"}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Perfil;