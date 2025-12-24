import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { StartScreen } from "./components/StartScreen";
import { QuestionScreen } from "./components/QuestionScreen";
import { FeedbackScreen } from "./components/FeedbackScreen";
import { FinalScreen } from "./components/FinalScreen";

type Screen = "start" | "question" | "feedback" | "final";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  secondaryCorrectAnswer?: number; // Para pregunta 5
  imageUrl: string;
  feedbackCorrect: string;
  feedbackWrong: string;
}

const questions: Question[] = [
  {
    question: "Después de tantos años de maestra rural, el sistema educativo te dejó principalmente:",
    options: [
      "🌾 Amor por el campo (hasta que llueve)",
      "🧠 Un ojo clínico para detectar boludos",
      "😤 Bronca funcional y bien entrenada",
      "🧓 El cuerpo pasado por arriba"
    ],
    correctAnswer: 3,
    imageUrl: "https://images.unsplash.com/photo-1578815484572-fedc09af0d27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHJpc3RtYXMlMjBkaW5uZXIlMjBjaGFvc3xlbnwxfHx8fDE3NjYxNTQ2MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    feedbackCorrect: "Bien. No era tan difícil. Pensá.",
    feedbackWrong: "No. Esto lo sabés mejor que nadie.",
  },
  {
    question: "Un viaje ideal para vos es cuando:",
    options: [
      "🌍 Caminás mucho y te quejás",
      "🏛️ Mirás cosas y criticás",
      "🍷 Hay vino asegurado",
      "🧳 Te vas sin explicar nada"
    ],
    correctAnswer: 3,
    imageUrl: "https://images.unsplash.com/photo-1707339254292-69767a88096d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJudCUyMGZvb2QlMjBkaXNhc3RlcnxlbnwxfHx8fDE3NjYxNTQ2MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    feedbackCorrect: "Aprobado. Desaparecer un poco es salud.",
    feedbackWrong: "No. Eso es chamuyo.",
  },
  {
    question: "Una guitarreada se termina cuando:",
    options: [
      "🎸 Se cansan los dedos",
      "🍷 Se acaba el vino",
      "🎶 Cantan cada vez peor",
      "😤 Te levantás caliente"
    ],
    correctAnswer: 1,
    imageUrl: "https://images.unsplash.com/photo-1761671612696-a3258e61b4f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFtcGFnbmUlMjB0b2FzdCUyMHBhcnR5fGVufDF8fHx8MTc2NjE1NDYyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    feedbackCorrect: "Correcto. Sin vino no hay patria.",
    feedbackWrong: "Incorrecto. Eso pasa antes.",
  },
  {
    question: "Tu paciencia hoy está:",
    options: [
      "😇 En extinción",
      "🙂 Con aviso previo",
      "😐 Depende quién joda",
      "😈 Jubilada también"
    ],
    correctAnswer: 3,
    imageUrl: "https://images.unsplash.com/photo-1477728275068-39b7f46df4d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWQlMjBjaHJpc3RtYXMlMjBnaWZ0fGVufDF8fHx8MTc2NjE1NDYyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    feedbackCorrect: "Esto explica muchas cosas.",
    feedbackWrong: "No te mientas.",
  },
  {
    question: "Tu edad es:",
    options: [
      "🎂 La del DNI (mentirosa)",
      "🎂 Aproximada",
      "🚫 No se pregunta eso",
      "🧠 Un número falopa"
    ],
    correctAnswer: 2,
    secondaryCorrectAnswer: 3,
    imageUrl: "https://images.unsplash.com/photo-1639696317686-f5350dbf2d95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHJpc3RtYXMlMjBmYW1pbHklMjBkaW5uZXJ8ZW58MXx8fHwxNzY2MTI3NTE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    feedbackCorrect: "Aprobada. Seguimos con vida.",
    feedbackWrong: "No insistas.",
  },
];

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

export default function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [lastAnswerWasCorrect, setLastAnswerWasCorrect] = useState(false);

  const handleStart = () => {
    setScreen("question");
    setCurrentQuestion(0);
  };

  const handleAnswer = (wasCorrect: boolean) => {
    setLastAnswerWasCorrect(wasCorrect);
    setScreen("feedback");
  };

  const handleContinue = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setScreen("question");
    } else {
      setScreen("final");
    }
  };

  const pageTransition = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.3 },
  };

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {screen === "start" && (
          <motion.div key="start" {...pageTransition}>
            <StartScreen onStart={handleStart} />
          </motion.div>
        )}

        {screen === "question" && (
          <motion.div key={`question-${currentQuestion}`} {...pageTransition}>
            <QuestionScreen
              questionNumber={currentQuestion + 1}
              question={questions[currentQuestion].question}
              options={questions[currentQuestion].options}
              correctAnswer={questions[currentQuestion].correctAnswer}
              secondaryCorrectAnswer={questions[currentQuestion].secondaryCorrectAnswer}
              imageUrl={questions[currentQuestion].imageUrl}
              onAnswer={handleAnswer}
            />
          </motion.div>
        )}

        {screen === "feedback" && (
          <motion.div key={`feedback-${currentQuestion}`} {...pageTransition}>
            <FeedbackScreen
              feedback={lastAnswerWasCorrect 
                ? questions[currentQuestion].feedbackCorrect 
                : questions[currentQuestion].feedbackWrong}
              onContinue={handleContinue}
              backgroundImage={getBackgroundImage(currentQuestion + 1)}
            />
          </motion.div>
        )}

        {screen === "final" && (
          <motion.div key="final" {...pageTransition}>
            <FinalScreen giftClue="En el fiel compañero el tordo" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}