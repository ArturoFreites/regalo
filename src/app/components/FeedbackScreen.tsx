import { motion } from "motion/react";
import { useState, useEffect } from "react";

interface FeedbackScreenProps {
  feedback: string;
  onContinue: () => void;
  backgroundImage: string;
}

const randomEmojis = ["😤", "🙄", "😏", "👀", "💀", "🔥", "✅", "📝", "👏", "💯"];
const celebrationEmojis = ["🎉", "🎊", "⭐", "✨", "🌟"];

export function FeedbackScreen({ feedback, onContinue, backgroundImage }: FeedbackScreenProps) {
  const [showButton, setShowButton] = useState(false);
  const [emoji] = useState(randomEmojis[Math.floor(Math.random() * randomEmojis.length)]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${backgroundImage})`,
        }}
      />
      {/* Dark overlay */}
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

      <div className="max-w-sm w-full space-y-6 relative z-10">
        {/* Feedback text */}
        <motion.div
          initial={{ scale: 0.3, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ 
            duration: 0.7,
            type: "spring",
            bounce: 0.6
          }}
          className="text-center"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [-2, 2, -2]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
          >
            <div className="bg-white rounded-2xl px-8 py-6 shadow-2xl border-6 border-green-600 relative">
              {/* Emoji decoration */}
              <motion.div
                className="absolute -top-10 left-1/2 transform -translate-x-1/2 text-6xl bg-white rounded-full p-3 border-6 border-red-600 shadow-xl"
                initial={{ y: -30, opacity: 0, rotate: -45 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: "spring", bounce: 0.7 }}
              >
                {emoji}
              </motion.div>

              <motion.p 
                className="text-4xl font-black uppercase tracking-wide text-red-600 mt-6"
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {feedback}
              </motion.p>
            </div>
          </motion.div>
        </motion.div>

        {/* Fake loading */}
        {!showButton && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center space-y-3"
          >
            <div className="w-full bg-white rounded-full p-1.5 shadow-xl border-4 border-green-600">
              <motion.div
                className="h-4 bg-gradient-to-r from-red-600 via-green-600 to-red-600 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5 }}
              />
            </div>
            <p className="text-white font-bold text-base bg-slate-800/80 rounded-full px-5 py-2 inline-block shadow-lg">
              Anotando en el registro... 📝
            </p>
          </motion.div>
        )}

        {/* Continue button */}
        {showButton && (
          <motion.button
            initial={{ y: 40, opacity: 0, scale: 0.7 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ 
              type: "spring",
              bounce: 0.5,
              duration: 0.6
            }}
            whileHover={{ 
              scale: 1.05,
              rotate: -1,
            }}
            whileTap={{ scale: 0.95 }}
            onClick={onContinue}
            className="w-full bg-gradient-to-r from-green-600 to-red-600 text-white font-black uppercase py-6 px-6 text-xl shadow-2xl rounded-full border-4 border-white relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.6 }}
            />
            <span className="relative z-10">SIGUIENTE 👉</span>
          </motion.button>
        )}

        {/* Extra troll message */}
        {showButton && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-center text-slate-900 font-bold text-sm bg-white rounded-full px-4 py-2 shadow-lg border-2 border-green-600"
          >
            Dale, no tengo todo el día... ⏰
          </motion.p>
        )}
      </div>
    </div>
  );
}