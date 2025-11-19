import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaFlask,
  FaShapes,
  FaGlobeAmericas,
  FaChalkboardTeacher,
  FaUserCircle,
  FaBookOpen,
} from "react-icons/fa";
import { motion } from "framer-motion";

interface CurrentUser {
  nombre: string;
  correo: string;
  rol: "estudiante" | "docente";
  grado?: string | null;
}

const getCurrentUser = (): CurrentUser | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("mc_currentUser");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const Sidebar: React.FC = () => {
  const user = getCurrentUser();
  const isDocente = user?.rol === "docente";

  const studentNav = [
    {
      label: "Ciencias",
      to: "/app/ciencias/ciclo-agua",
      icon: <FaFlask />,
      color: "from-green-400 to-emerald-600",
      emoji: "🔬",
      bgColor: "bg-green-500/10 hover:bg-green-500/20",
    },
    {
      label: "Matemáticas",
      to: "/app/matematicas/geometria-3d",
      icon: <FaShapes />,
      color: "from-blue-400 to-indigo-600",
      emoji: "📐",
      bgColor: "bg-blue-500/10 hover:bg-blue-500/20",
    },
    {
      label: "Sociales",
      to: "/app/sociales/globo",
      icon: <FaGlobeAmericas />,
      color: "from-orange-400 to-red-600",
      emoji: "🌍",
      bgColor: "bg-orange-500/10 hover:bg-orange-500/20",
    },
    {
      label: "Perfil",
      to: "/app/perfil",
      icon: <FaUserCircle />,
      color: "from-purple-400 to-pink-600",
      emoji: "👤",
      bgColor: "bg-purple-500/10 hover:bg-purple-500/20",
    },
    {
      label: "Acerca de",
      to: "/app/acerca",
      icon: <FaBookOpen />,
      color: "from-yellow-400 to-amber-600",
      emoji: "📚",
      bgColor: "bg-yellow-500/10 hover:bg-yellow-500/20",
    },
  ];

  const docenteNav = [
    {
      label: "Panel Docente",
      to: "/app/docente",
      icon: <FaChalkboardTeacher />,
      color: "from-purple-400 to-indigo-600",
      emoji: "👨‍🏫",
      bgColor: "bg-purple-500/10 hover:bg-purple-500/10",
    },
    {
      label: "Perfil",
      to: "/app/perfil",
      icon: <FaUserCircle />,
      color: "from-blue-400 to-cyan-600",
      emoji: "👤",
      bgColor: "bg-blue-500/10 hover:bg-blue-500/20",
    },
    {
      label: "Acerca de",
      to: "/app/acerca",
      icon: <FaBookOpen />,
      color: "from-yellow-400 to-amber-600",
      emoji: "📚",
      bgColor: "bg-yellow-500/10 hover:bg-yellow-500/20",
    },
  ];

  const navItems = isDocente ? docenteNav : studentNav;

  return (
    <aside className="w-72 bg-gradient-to-b from-indigo-600 via-purple-600 to-pink-600 text-white min-h-screen p-6 shadow-2xl relative overflow-hidden">
      {/* Decoración de fondo con burbujas */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 20, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -15, 0],
            y: [0, 25, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 right-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-1/2 left-1/2 w-24 h-24 bg-cyan-400/10 rounded-full blur-2xl"
        />
      </div>

      {/* Saludo al usuario */}
      {user && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-8 p-5 bg-white/20 backdrop-blur-lg rounded-3xl border-2 border-white/30 shadow-xl"
        >
          <div className="flex items-center gap-4">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="w-14 h-14 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full flex items-center justify-center text-3xl shadow-lg"
            >
              {isDocente ? "👨‍🏫" : "👦"}
            </motion.div>
            <div className="flex-1">
              <p className="text-xs text-white/80 font-semibold mb-1">
                {isDocente ? "🎓 Docente" : "📚 Estudiante"}
              </p>
              <p className="font-display font-bold text-sm truncate">
                {user.nombre}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Navegación */}
      <nav className="relative space-y-3">
        {navItems.map((item, index) => (
          <motion.div
            key={item.to}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                `group relative flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-semibold transition-all duration-300 overflow-hidden ${
                  isActive
                    ? "bg-white text-slate-800 shadow-2xl scale-105"
                    : `${item.bgColor} text-white hover:scale-105 hover:shadow-lg`
                }`
              }
            >
              <span className="relative text-3xl group-hover:scale-125 transition-transform">
                {item.emoji}
              </span>
              <div className="relative flex-1">
                <span className="block font-display font-bold">{item.label}</span>
              </div>
              <span className="relative text-xl opacity-70 group-hover:opacity-100 transition-opacity">
                {item.icon}
              </span>
            </NavLink>
          </motion.div>
        ))}
      </nav>

      {/* Decoración inferior - Cohete animado */}
      <motion.div
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="text-6xl opacity-30">🚀</div>
      </motion.div>

      {/* Estrellas decorativas */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-32 right-6 text-2xl opacity-40"
      >
        ⭐
      </motion.div>
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-32 left-6 text-xl opacity-40"
      >
        ✨
      </motion.div>
    </aside>
  );
};

export default Sidebar;