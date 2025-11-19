import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaFlask, FaShapes, FaGlobeAmericas, FaRocket } from "react-icons/fa";

export default function HomePage() {
  const navigate = useNavigate();

  const modules = [
    {
      id: "ciencias",
      title: "Ciencias Naturales",
      description: "Explora el ciclo del agua en 3D y descubre cómo funciona la naturaleza",
      icon: <FaFlask className="text-5xl" />,
      gradient: "from-green-400 to-emerald-600",
      emoji: "🔬",
      path: "/app/ciencias/ciclo-agua",
    },
    {
      id: "matematicas",
      title: "Matemáticas",
      description: "Aprende geometría 3D con figuras interactivas y divertidas",
      icon: <FaShapes className="text-5xl" />,
      gradient: "from-blue-400 to-indigo-600",
      emoji: "📐",
      path: "/app/matematicas/geometria-3d",
    },
    {
      id: "sociales",
      title: "Ciencias Sociales",
      description: "Viaja por el mundo con nuestro globo terráqueo interactivo",
      icon: <FaGlobeAmericas className="text-5xl" />,
      gradient: "from-orange-400 to-red-600",
      emoji: "🌍",
      path: "/app/sociales/globo",
    },
  ];

  return (
    <div className="min-h-full">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 relative"
      >
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-8xl mb-6"
        >
          🚀
        </motion.div>

        <h1 className="text-5xl md:text-6xl font-display font-bold mb-4 bg-gradient-to-r from-primary-600 via-accent-500 to-secondary-500 bg-clip-text text-transparent">
          ¡Bienvenido a tu Aventura de Aprendizaje!
        </h1>

        <p className="text-lg md:text-xl text-slate-700 max-w-3xl mx-auto leading-relaxed">
          Explora las secciones de{" "}
          <span className="font-bold text-green-600">Ciencias</span>,{" "}
          <span className="font-bold text-blue-600">Matemáticas</span> y{" "}
          <span className="font-bold text-orange-600">Sociales</span> con
          actividades interactivas que te ayudarán a{" "}
          <span className="font-bold text-primary-600">aprender jugando</span> 🎮
        </p>
      </motion.div>

      {/* Módulos Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {modules.map((module, index) => (
          <motion.div
            key={module.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group cursor-pointer"
            onClick={() => navigate(module.path)}
          >
            <div className={`relative h-full bg-gradient-to-br ${module.gradient} rounded-3xl p-8 shadow-xl overflow-hidden`}>
              {/* Decoración de fondo */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl transform translate-x-16 -translate-y-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-2xl transform -translate-x-12 translate-y-12"></div>

              {/* Contenido */}
              <div className="relative z-10">
                {/* Emoji grande */}
                <motion.div
                  animate={{
                    rotate: [0, -10, 10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="text-7xl mb-4 inline-block"
                >
                  {module.emoji}
                </motion.div>

                {/* Título */}
                <h2 className="text-2xl font-display font-bold text-white mb-3">
                  {module.title}
                </h2>

                {/* Descripción */}
                <p className="text-white/90 mb-6 leading-relaxed">
                  {module.description}
                </p>

                {/* Botón */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 rounded-full font-semibold shadow-lg group-hover:shadow-2xl transition-all"
                >
                  <span>Explorar</span>
                  <FaRocket className="group-hover:translate-x-1 transition-transform" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Sección de Características */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="bg-white rounded-3xl p-8 shadow-xl"
      >
        <h3 className="text-2xl font-display font-bold text-center mb-8 text-slate-800">
          ¿Por qué aprender con nosotros? ⭐
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl"
          >
            <div className="text-5xl mb-3">🎮</div>
            <h4 className="font-display font-bold text-lg mb-2 text-slate-800">
              Aprendizaje Interactivo
            </h4>
            <p className="text-sm text-slate-600">
              Aprende jugando con visualizaciones 3D y actividades dinámicas
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl"
          >
            <div className="text-5xl mb-3">🎯</div>
            <h4 className="font-display font-bold text-lg mb-2 text-slate-800">
              Diseñado para Niños
            </h4>
            <p className="text-sm text-slate-600">
              Interfaz colorida y amigable especialmente para 4° y 5° grado
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl"
          >
            <div className="text-5xl mb-3">🏆</div>
            <h4 className="font-display font-bold text-lg mb-2 text-slate-800">
              Aprende a tu Ritmo
            </h4>
            <p className="text-sm text-slate-600">
              Explora cada módulo cuando quieras y repite las veces que necesites
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center mt-12"
      >
        <p className="text-slate-700 mb-4 font-semibold">
          ¿Listo para empezar tu aventura? 🌟
        </p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/app/ciencias/ciclo-agua")}
          className="px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-400 hover:to-accent-400 text-white font-display font-bold text-lg rounded-2xl shadow-xl"
        >
          🚀 ¡Comenzar Ahora!
        </motion.button>
      </motion.div>
    </div>
  );
}