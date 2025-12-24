import { useState, useEffect } from "react";
import { motion } from "motion/react";

interface QuestionScreenProps {
  questionNumber: number;
  question: string;
  options: string[];
  correctAnswer: number;
  secondaryCorrectAnswer?: number;
  imageUrl: string;
  onAnswer: (wasCorrect: boolean) => void;
}

const trollMessages = [
  "Apurate que no tengo todo el día",
  "¿Tan difícil es?",
  "Dale, pensá un toque",
  "Así me tomabas lección a mí?",
  "Estás nerviosa, se nota",
  "Concentrate, negra",
];

const wrongAnswerMessages = [
  "MAL, negra. Pensá mejor",
  "Esa no es. Concentrate",
  "INCORRECTO. Volvé a intentar",
  "Qué desastre... seguí participando",
  "Nop. Probá de nuevo",
  "Errado. Dale que podés",
  "Así me corregías a mí? Intentá otra vez",
  "Mal ahí. A ver si ahora le pegás",
];

const questionEmojis = ["🤔", "🎄", "🎅", "🎁", "⭐", "❄️", "🔔"];

// Función para obtener el fondo según el número de pregunta
const getBackgroundImage = (questionNumber: number): string => {
  const backgrounds = [
    "https://i.ibb.co/pvYCqSYY/fondo-1.webp", // Pregunta 1
    "https://i.ibb.co/KcS1DK1X/fondo-2.webp", // Pregunta 2
    "https://i.ibb.co/Rkxs1Yrr/fondo-5.webp", // Pregunta 3
    "https://i.ibb.co/x8dY6HZL/fondo-4.webp", // Pregunta 4
    "https://i.ibb.co/hF1X6cWc/fondo-3.webp", // Pregunta 5
  ];
  return backgrounds[questionNumber - 1] || backgrounds[0];
};

// Simple beep sound generator - VERSION MOLESTA
const playBeep = (frequency: number, duration: number, volume: number = 0.4) => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = frequency;
  oscillator.type = 'square'; // Onda cuadrada es más molesta que senoidal
  
  gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
};

// Beep doble para máxima molestia
const playDoubleBeep = (frequency: number) => {
  playBeep(frequency, 0.08, 0.5);
  setTimeout(() => playBeep(frequency, 0.08, 0.5), 100);
};

export function QuestionScreen({
  questionNumber,
  question,
  options,
  correctAnswer,
  secondaryCorrectAnswer,
  imageUrl,
  onAnswer,
}: QuestionScreenProps) {
  const [showQuestion, setShowQuestion] = useState(false);
  const [trollMessage, setTrollMessage] = useState("");
  const [wrongMessage, setWrongMessage] = useState("");
  const [dodgeIndex, setDodgeIndex] = useState<number | null>(null);
  const [shakeAll, setShakeAll] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const backgroundImage = getBackgroundImage(questionNumber);

  // Fake countdown timer troll
  useEffect(() => {
    if (showQuestion && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          const newTime = prev <= 1 ? 30 : prev - 1;
          
          // Sound effects - MÁS MOLESTOS
          if (newTime <= 3) {
            // Últimos 3 segundos: beeps dobles súper agudos y molestos
            playDoubleBeep(1400);
          } else if (newTime <= 5) {
            // 4-5 segundos: beeps agudos rápidos
            playBeep(1200, 0.12, 0.6);
          } else if (newTime <= 10) {
            // 6-10 segundos: beeps urgentes más molestos
            playBeep(1000, 0.15, 0.5);
          } else if (newTime === 15) {
            // Warning beep a los 15 segundos
            playBeep(800, 0.2, 0.4);
          } else if (newTime === 20) {
            // Otro beep a los 20
            playBeep(700, 0.18, 0.35);
          } else if (newTime % 5 === 0) {
            // Tick cada 5 segundos - más audible
            playBeep(600, 0.1, 0.3);
          }
          
          return newTime;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [showQuestion, timeLeft]);

  // Random troll messages
  useEffect(() => {
    if (showQuestion) {
      const interval = setInterval(() => {
        if (Math.random() > 0.7) {
          const randomMsg = trollMessages[Math.floor(Math.random() * trollMessages.length)];
          setTrollMessage(randomMsg);
          setTimeout(() => setTrollMessage(""), 2000);
        }
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [showQuestion]);

  // Random shake effect
  useEffect(() => {
    if (showQuestion) {
      const interval = setInterval(() => {
        if (Math.random() > 0.85) {
          setShakeAll(true);
          setTimeout(() => setShakeAll(false), 500);
        }
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [showQuestion]);

  const handleMouseEnter = (index: number) => {
    if (Math.random() > 0.7 && dodgeIndex === null) {
      setDodgeIndex(index);
      setTimeout(() => setDodgeIndex(null), 1000);
    }
  };

  const handleAnswerClick = (index: number) => {
    console.log('Clicked option:', index, 'Correct answer:', correctAnswer, 'Secondary:', secondaryCorrectAnswer);
    
    const isCorrect = index === correctAnswer || index === secondaryCorrectAnswer;
    
    if (isCorrect) {
      // Respuesta correcta - avanzar
      console.log('✅ CORRECT!');
      onAnswer(true);
    } else {
      // Respuesta incorrecta - mostrar mensaje burlón
      console.log('❌ WRONG!');
      const randomWrongMsg = wrongAnswerMessages[Math.floor(Math.random() * wrongAnswerMessages.length)];
      setWrongMessage(randomWrongMsg);
      setShakeAll(true);
      
      // Sonido de error molesto
      playBeep(200, 0.3, 0.6);
      
      setTimeout(() => {
        setWrongMessage("");
        setShakeAll(false);
      }, 2500);
    }
  };

  if (!showQuestion) {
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
        <div className="absolute inset-0 bg-black/50" />
        
        <div className="max-w-sm w-full space-y-6 relative z-10">
          {/* Question number badge */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, type: "spring", bounce: 0.6 }}
            className="text-center"
          >
            <div className="inline-block bg-white rounded-full p-6 shadow-2xl border-6 border-green-500">
              <p className="text-5xl font-black text-green-600">
                {questionNumber}
              </p>
            </div>
          </motion.div>

          {/* Reveal button */}
          <motion.button
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6, type: "spring", bounce: 0.4 }}
            whileHover={{ scale: 1.05, rotate: -1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowQuestion(true)}
            className="w-full bg-gradient-to-r from-red-600 to-green-600 text-white font-black uppercase py-8 px-6 shadow-2xl text-2xl rounded-3xl border-4 border-white relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.6 }}
            />
            <span className="relative z-10">
              VER PREGUNTA {questionEmojis[questionNumber - 1]}
            </span>
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden p-4 pb-6">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${backgroundImage})`,
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Animated decorations - navideñas */}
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

      <div className="max-w-sm mx-auto space-y-4 relative z-20">
        {/* Question number and timer */}
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-white rounded-full px-5 py-2 shadow-lg border-4 border-red-600"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-green-600 font-black text-lg">
              Pregunta {questionNumber}/5
            </span>
          </motion.div>

          {/* Fake timer - TROLL */}
          <motion.div
            animate={{
              scale: timeLeft <= 5 ? [1, 1.1, 1] : 1,
            }}
            transition={{ duration: 0.5, repeat: timeLeft <= 5 ? Infinity : 0 }}
            className={`bg-white rounded-full px-5 py-2 shadow-lg border-4 ${
              timeLeft <= 10 ? "border-red-600" : "border-green-600"
            }`}
          >
            <span
              className={`font-black text-lg ${
                timeLeft <= 10 ? "text-red-600" : "text-green-600"
              }`}
            >
              ⏰ {timeLeft}s
            </span>
          </motion.div>
        </div>

        {/* Troll message */}
        {trollMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white text-slate-900 font-black p-5 text-center text-xl rounded-2xl shadow-2xl border-4 border-red-600"
          >
            <div className="flex items-center justify-center gap-2">
              <span className="text-3xl">😤</span>
              <span>{trollMessage}</span>
            </div>
          </motion.div>
        )}

        {/* Wrong answer message - ESTILO DIFERENTE Y MÁS AGRESIVO */}
        {wrongMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              rotate: [0, 2, -2, 2, -2, 0],
            }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ 
              rotate: { duration: 0.5, repeat: 2 },
              scale: { duration: 0.3 }
            }}
            className="bg-gradient-to-r from-orange-500 via-red-600 to-orange-500 text-white font-black p-6 text-center text-2xl rounded-3xl shadow-[0_0_40px_rgba(239,68,68,0.6)] border-4 border-white relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-black/20"
              animate={{ 
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{ 
                duration: 0.3,
                repeat: Infinity,
              }}
            />
            <div className="flex items-center justify-center gap-3 relative z-10">
              <motion.span 
                className="text-5xl"
                animate={{ 
                  rotate: [0, -15, 15, -15, 15, 0],
                  scale: [1, 1.2, 1, 1.2, 1]
                }}
                transition={{ 
                  duration: 0.6,
                  repeat: 2
                }}
              >
                ❌
              </motion.span>
              <span className="drop-shadow-lg">{wrongMessage}</span>
              <motion.span 
                className="text-5xl"
                animate={{ 
                  rotate: [0, 15, -15, 15, -15, 0],
                  scale: [1, 1.2, 1, 1.2, 1]
                }}
                transition={{ 
                  duration: 0.6,
                  repeat: 2
                }}
              >
                ❌
              </motion.span>
            </div>
          </motion.div>
        )}

        {/* Question */}
        <motion.div
          initial={{ y: 30, opacity: 0, scale: 0.9 }}
          animate={{ 
            y: 0, 
            opacity: 1,
            scale: 1,
            ...(shakeAll && {
              scale: [1, 1.02, 1],
              transition: { duration: 0.5 }
            })
          }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-2xl border-4 border-green-600"
        >
          <p className="text-2xl font-black leading-snug text-slate-900">
            {question}
          </p>
        </motion.div>

        {/* Options - fondo blanco con bordes SOLO rojo, verde y blanco */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-2.5"
        >
          {options.map((option, index) => (
            <motion.button
              key={index}
              onMouseEnter={() => handleMouseEnter(index)}
              onClick={() => handleAnswerClick(index)}
              initial={{ x: 0 }}
              animate={{ 
                x: dodgeIndex === index ? (Math.random() > 0.5 ? 30 : -30) : 0,
                ...(shakeAll && {
                  y: [0, -5, 5, -5, 0],
                  transition: { duration: 0.5 }
                })
              }}
              whileHover={{ 
                scale: dodgeIndex === index ? 1 : 1.02,
                rotate: dodgeIndex === index ? 0 : -0.5,
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ 
                type: "spring", 
                stiffness: 300,
                damping: 20
              }}
              className={`
                w-full text-left font-bold text-base p-3.5 shadow-xl rounded-xl border-4 bg-white
                transition-all duration-300 relative overflow-hidden
                ${index % 2 === 0 ? 'border-red-600 hover:bg-red-50' : 'border-green-600 hover:bg-green-50'}
              `}
            >
              <motion.div
                className={`absolute inset-0 opacity-10
                  ${index % 2 === 0 ? 'bg-red-600' : 'bg-green-600'}
                `}
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              <span className="relative z-10 flex items-start gap-2 text-slate-900">
                <span className={`text-xl font-black flex-shrink-0
                  ${index % 2 === 0 ? 'text-red-600' : 'text-green-600'}
                `}>
                  {String.fromCharCode(65 + index)}.
                </span>
                <span className="leading-snug pt-0.5">{option}</span>
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </div>
  );
}