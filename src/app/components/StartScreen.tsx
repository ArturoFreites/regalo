import { motion } from "motion/react";

interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(https://i.ibb.co/pvYCqSYY/fondo-1.webp)`,
        }}
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/60" />
      
      {/* Animated Christmas emojis */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl opacity-40 z-10"
          initial={{ 
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 15, -15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.3
          }}
        >
          {['🎄', '⭐', '🎁', '❄️', '🔔', '🎅', '🧦', '🕯️', '🤶', '🦌', '⛄', '✨'][i]}
        </motion.div>
      ))}

      {/* Snowflakes falling */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`snow-${i}`}
          className="absolute text-3xl opacity-60 z-10"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: -50,
          }}
          animate={{ 
            y: window.innerHeight + 50,
            rotate: 360,
          }}
          transition={{ 
            duration: Math.random() * 5 + 6,
            repeat: Infinity,
            delay: Math.random() * 3
          }}
        >
          ❄️
        </motion.div>
      ))}

      <div className="max-w-sm w-full text-center space-y-5 relative z-10">
        <div className="space-y-4">
          <motion.div 
            className="inline-block"
            initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ 
              duration: 0.8, 
              type: "spring", 
              bounce: 0.5 
            }}
          >
            <motion.div
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="bg-gradient-to-br from-white via-red-50 to-green-50 rounded-3xl p-8 shadow-2xl border-8 border-white relative overflow-hidden">
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-50" />
                
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-full h-full">
                  <span className="absolute -top-6 -left-6 text-5xl drop-shadow-lg">🎄</span>
                  <span className="absolute -top-6 -right-6 text-5xl drop-shadow-lg">🎅</span>
                  <span className="absolute -bottom-6 -left-6 text-5xl drop-shadow-lg">🎁</span>
                  <span className="absolute -bottom-6 -right-6 text-5xl drop-shadow-lg">⭐</span>
                </div>
                
                <div className="relative">
                  <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-green-600 to-red-600 uppercase tracking-wide text-4xl font-black leading-tight drop-shadow-sm">
                    Preguntas<br/>Navideñas
                  </h1>
                  
                  {/* Decorative underline */}
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <span className="text-2xl">❄️</span>
                    <div className="h-1 w-24 bg-gradient-to-r from-red-500 via-green-500 to-red-500 rounded-full"></div>
                    <span className="text-2xl">❄️</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.p 
            className="text-slate-900 text-lg font-bold leading-relaxed bg-white/90 rounded-xl p-3 shadow-lg"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Ahora que te jubilaste<br/>ahora te toca contestar a vos 📚
          </motion.p>
        </div>

        <motion.button
          onClick={onStart}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6, type: "spring", bounce: 0.4 }}
          whileHover={{ 
            scale: 1.05, 
            rotate: -1,
          }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-black uppercase py-6 px-6 text-xl shadow-2xl rounded-full border-4 border-white relative overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.6 }}
          />
          <span className="relative z-10">
            ¡EMPEZAR! 🎅
          </span>
        </motion.button>
      </div>
    </div>
  );
}