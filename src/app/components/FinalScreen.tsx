import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface FinalScreenProps {
  giftClue: string;
}

export function FinalScreen({ giftClue }: FinalScreenProps) {
  const [showClue, setShowClue] = useState(false);
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; color: string; delay: number; emoji: string }>>([]);

  useEffect(() => {
    const emojis = ['🎉', '🎊', '⭐', '✨', '🌟', '🎁', '🎄', '❄️', '🔔'];
    const newConfetti = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: ['#ef4444', '#ffffff', '#22c55e', '#eab308', '#3b82f6', '#a855f7'][Math.floor(Math.random() * 6)],
      delay: Math.random() * 0.5,
      emoji: emojis[Math.floor(Math.random() * emojis.length)]
    }));
    setConfetti(newConfetti);

    setTimeout(() => setShowClue(true), 2500);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Confetti animation */}
      {confetti.map((item) => (
        <motion.div
          key={item.id}
          className="absolute text-3xl"
          style={{ 
            left: `${item.x}%`,
          }}
          initial={{ y: -50, rotate: 0, opacity: 1 }}
          animate={{ 
            y: window.innerHeight + 50,
            rotate: 720,
            opacity: [1, 1, 0]
          }}
          transition={{ 
            duration: 4,
            delay: item.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      {/* Giant decorative elements - smaller */}
      <motion.div
        className="absolute top-10 left-10 text-7xl"
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.15, 1]
        }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        🏆
      </motion.div>
      <motion.div
        className="absolute top-10 right-10 text-7xl"
        animate={{ 
          rotate: [0, -360],
          scale: [1, 1.15, 1]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        🎊
      </motion.div>

      <div className="max-w-sm w-full text-center space-y-6 relative z-10">
        {/* Title */}
        <motion.div
          initial={{ scale: 0.2, opacity: 0, rotate: -30 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ 
            duration: 1.2,
            type: "spring",
            bounce: 0.6
          }}
          className="space-y-5"
        >
          <motion.div
            animate={{ 
              rotate: [-3, 3, -3],
              scale: [1, 1.02, 1]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="inline-block bg-white rounded-2xl p-8 shadow-2xl border-6 border-yellow-400 relative">
              {/* Corner decorations */}
              <span className="absolute -top-5 -left-5 text-5xl">🌟</span>
              <span className="absolute -top-5 -right-5 text-5xl">🌟</span>
              <span className="absolute -bottom-5 -left-5 text-5xl">⭐</span>
              <span className="absolute -bottom-5 -right-5 text-5xl">⭐</span>

              <motion.h1 
                className="text-green-600 uppercase tracking-widest text-5xl font-black relative z-10"
                animate={{
                  textShadow: [
                    "0 0 20px rgba(34, 197, 94, 0.5)",
                    "0 0 40px rgba(34, 197, 94, 0.8)",
                    "0 0 20px rgba(34, 197, 94, 0.5)",
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                APROBADA
              </motion.h1>
            </div>
          </motion.div>

          <motion.p 
            className="text-slate-900 text-xl font-black leading-relaxed bg-white/90 rounded-xl p-4 shadow-xl border-4 border-green-400"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Bueno, la verdad que sí.<br/>Te salió bien. 👏
          </motion.p>
        </motion.div>

        {/* Gift clue */}
        {showClue ? (
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.7 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ 
              type: "spring",
              bounce: 0.5,
              duration: 0.9
            }}
          >
            <motion.div
              animate={{ 
                rotate: [-2, 2, -2],
                scale: [1, 1.03, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="bg-gradient-to-br from-yellow-300 to-orange-300 text-slate-900 p-6 shadow-2xl border-6 border-white rounded-2xl relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-yellow-200/0 via-white/50 to-yellow-200/0"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />
              
              {/* Gift emoji */}
              <motion.div
                className="text-6xl mb-3"
                animate={{ 
                  rotate: [-10, 10, -10],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                🎁
              </motion.div>

              <p className="text-lg mb-3 font-black uppercase tracking-wide relative z-10">
                Tu regalo está:
              </p>
              <motion.p 
                className="text-3xl font-black uppercase tracking-wide relative z-10"
                animate={{ 
                  scale: [1, 1.08, 1],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                {giftClue}
              </motion.p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center space-y-3"
          >
            <motion.div
              className="w-16 h-16 mx-auto border-6 border-white border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <p className="text-white font-black text-base bg-slate-800/80 rounded-full px-5 py-2 inline-block shadow-lg">
              Procesando resultado... 🎯
            </p>
          </motion.div>
        )}

        {/* Final button */}
        {showClue && (
          <motion.button
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, type: "spring", bounce: 0.4 }}
            whileHover={{ 
              scale: 1.05,
              rotate: -1,
            }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white font-black uppercase py-7 px-6 text-2xl shadow-2xl rounded-full border-4 border-white relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.6 }}
            />
            <span className="relative z-10">
              ¡ANDÁ A BUSCARLO! 🎁
            </span>
          </motion.button>
        )}

        {/* Final message */}
        {showClue && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}
            className="text-slate-900 font-bold text-base bg-white/80 rounded-full px-5 py-2 shadow-lg"
          >
            Y dale las gracias a tu profe... 😏✨
          </motion.p>
        )}
      </div>
    </div>
  );
}