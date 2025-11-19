import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaFlask, FaShapes, FaGlobeAmericas, FaPlus, FaCheckCircle, FaClock, FaHourglassHalf } from "react-icons/fa";

interface Actividad {
  id: number;
  titulo: string;
  materia: "Matemáticas" | "Ciencias" | "Sociales";
  grado: "4°" | "5°";
  estado: "Pendiente" | "En curso" | "Completada";
}

const PanelDocente: React.FC = () => {
  const [actividades, setActividades] = useState<Actividad[]>([
    {
      id: 1,
      titulo: "Figuras 3D básicas",
      materia: "Matemáticas",
      grado: "4°",
      estado: "Completada",
    },
    {
      id: 2,
      titulo: "Ciclo del Agua - Observación",
      materia: "Ciencias",
      grado: "5°",
      estado: "En curso",
    },
    {
      id: 3,
      titulo: "Ubicación de continentes",
      materia: "Sociales",
      grado: "4°",
      estado: "Pendiente",
    },
  ]);

  const [titulo, setTitulo] = useState("");
  const [materia, setMateria] = useState<Actividad["materia"]>("Matemáticas");
  const [grado, setGrado] = useState<Actividad["grado"]>("4°");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo) return;

    setActividades((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        titulo,
        materia,
        grado,
        estado: "Pendiente",
      },
    ]);
    setTitulo("");
  };

  const modulos = [
    {
      nombre: "Matemáticas",
      descripcion: "Explorador 3D de figuras geométricas",
      icon: <FaShapes className="text-4xl" />,
      color: "from-blue-400 to-indigo-600",
      emoji: "📐",
    },
    {
      nombre: "Ciencias",
      descripcion: "Ciclo del Agua interactivo",
      icon: <FaFlask className="text-4xl" />,
      color: "from-green-400 to-emerald-600",
      emoji: "🔬",
    },
    {
      nombre: "Sociales",
      descripcion: "Globo terráqueo interactivo",
      icon: <FaGlobeAmericas className="text-4xl" />,
      color: "from-orange-400 to-red-600",
      emoji: "🌍",
    },
  ];

  const getEstadoIcon = (estado: string) => {
    switch (estado) {
      case "Completada":
        return <FaCheckCircle className="text-green-500" />;
      case "En curso":
        return <FaClock className="text-yellow-500" />;
      default:
        return <FaHourglassHalf className="text-slate-400" />;
    }
  };

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case "Completada":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
      case "En curso":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.div
          animate={{
            rotate: [0, -10, 10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-7xl mb-4"
        >
          👨‍🏫
        </motion.div>
        <h1 className="text-4xl font-display font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Panel Docente
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Gestiona módulos y actividades para tus estudiantes de 4° y 5°
        </p>
      </motion.div>

      {/* Módulos Disponibles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {modulos.map((modulo, index) => (
          <motion.div
            key={modulo.nombre}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className={`bg-gradient-to-br ${modulo.color} rounded-2xl p-6 shadow-lg text-white`}
          >
            <div className="flex items-start justify-between mb-3">
              <motion.div
                animate={{
                  rotate: [0, -10, 10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-5xl"
              >
                {modulo.emoji}
              </motion.div>
              {modulo.icon}
            </div>
            <h2 className="font-display font-bold text-xl mb-2">
              {modulo.nombre}
            </h2>
            <p className="text-sm text-white/90">
              {modulo.descripcion}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Form Agregar Actividad */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-lg"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center text-white">
            <FaPlus />
          </div>
          <h3 className="text-xl font-display font-bold text-slate-800 dark:text-slate-100">
            Agregar Nueva Actividad
          </h3>
        </div>

        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
              📝 Título de la actividad
            </label>
            <input
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              placeholder="Ej: Quiz sobre ciclo del agua"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
              📚 Materia
            </label>
            <select
              value={materia}
              onChange={(e) => setMateria(e.target.value as Actividad["materia"])}
              className="w-full px-4 py-3 border-2 border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option>Matemáticas</option>
              <option>Ciencias</option>
              <option>Sociales</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
              🎓 Grado
            </label>
            <select
              value={grado}
              onChange={(e) => setGrado(e.target.value as Actividad["grado"])}
              className="w-full px-4 py-3 border-2 border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option>4°</option>
              <option>5°</option>
            </select>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="md:col-span-4 px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-400 hover:to-accent-400 text-white font-semibold rounded-xl shadow-lg flex items-center justify-center gap-2"
          >
            <FaPlus />
            Agregar Actividad
          </motion.button>
        </form>
      </motion.div>

      {/* Tabla de Actividades */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-display font-bold mb-4 text-slate-800 dark:text-slate-100 flex items-center gap-2">
          📋 Actividades Asignadas
          <span className="text-sm bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 px-3 py-1 rounded-full">
            {actividades.length}
          </span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-slate-200 dark:border-slate-700">
                <th className="py-3 px-4 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Título
                </th>
                <th className="py-3 px-4 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Materia
                </th>
                <th className="py-3 px-4 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Grado
                </th>
                <th className="py-3 px-4 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Estado
                </th>
              </tr>
            </thead>
            <tbody>
              {actividades.map((actividad, index) => (
                <motion.tr
                  key={actividad.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 px-4 font-medium text-slate-800 dark:text-slate-100">
                    {actividad.titulo}
                  </td>
                  <td className="py-4 px-4 text-slate-600 dark:text-slate-400">
                    {actividad.materia}
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-500 text-white font-bold rounded-lg">
                      {actividad.grado}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${getEstadoColor(actividad.estado)}`}>
                      {getEstadoIcon(actividad.estado)}
                      {actividad.estado}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default PanelDocente;