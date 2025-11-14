"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Lock, Check, ChevronRight, Home } from "lucide-react";
import { PetAvatar } from "@/components/custom/pet-avatar";
import type { QuizQuestion, QuizAnswer, AIAnalysis } from "@/lib/types";
import Link from "next/link";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Como você gostaria de se sentir no seu dia a dia?",
    type: "multiple",
    options: [
      { id: "a", text: "Mais produtivo e organizado", emoji: "🎯" },
      { id: "b", text: "Mais calmo e equilibrado", emoji: "🧘" },
      { id: "c", text: "Mais energizado e motivado", emoji: "⚡" },
      { id: "d", text: "Mais confiante e feliz", emoji: "✨" },
    ],
  },
  {
    id: 2,
    question: "Qual é o seu maior desafio atualmente?",
    type: "open",
    placeholder: "Escreva aqui o que você sente...",
  },
  {
    id: 3,
    question: "Como está sua rotina de autocuidado?",
    type: "multiple",
    options: [
      { id: "a", text: "Não tenho uma rotina ainda", emoji: "🌱" },
      { id: "b", text: "Estou começando agora", emoji: "🌿" },
      { id: "c", text: "Já tenho alguns hábitos", emoji: "🌳" },
      { id: "d", text: "Tenho uma rotina consistente", emoji: "🌲" },
    ],
  },
  {
    id: 4,
    question: "O que te motiva a cuidar melhor de você?",
    type: "open",
    placeholder: "Compartilhe sua motivação...",
  },
  {
    id: 5,
    question: "Quanto tempo você consegue dedicar por dia?",
    type: "multiple",
    options: [
      { id: "a", text: "5-10 minutos", emoji: "⏱️" },
      { id: "b", text: "15-20 minutos", emoji: "⏰" },
      { id: "c", text: "30 minutos ou mais", emoji: "🕐" },
      { id: "d", text: "Varia bastante", emoji: "🔄" },
    ],
  },
];

const motivationalPhrases = [
  "Você está indo muito bem 🌱",
  "Continue, você está crescendo ✨",
  "Orgulho de você 🧡",
  "Cada resposta é um passo 💚",
  "Você está se conhecendo melhor 🌟",
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [openAnswer, setOpenAnswer] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [motivationalPhrase, setMotivationalPhrase] = useState(motivationalPhrases[0]);
  const [petMood, setPetMood] = useState<"happy" | "neutral" | "sleepy" | "excited">("neutral");
  const [petName, setPetName] = useState("Motivinho");

  const totalQuestions = quizQuestions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  // Carregar nome do pet do localStorage
  useEffect(() => {
    const savedPetName = localStorage.getItem('petName');
    if (savedPetName) {
      setPetName(savedPetName);
    }
  }, []);

  useEffect(() => {
    // Mudar frase motivacional a cada pergunta
    setMotivationalPhrase(motivationalPhrases[currentQuestion % motivationalPhrases.length]);
    
    // Atualizar humor do pet baseado no progresso
    if (progress >= 80) {
      setPetMood("excited");
    } else if (progress >= 40) {
      setPetMood("happy");
    } else {
      setPetMood("neutral");
    }
  }, [currentQuestion, progress]);

  const handleMultipleChoice = (optionId: string) => {
    setSelectedOption(optionId);
    setPetMood("happy");
  };

  const handleNext = () => {
    const question = quizQuestions[currentQuestion];
    let answer: QuizAnswer;

    if (question.type === "multiple" && selectedOption) {
      const option = question.options?.find(opt => opt.id === selectedOption);
      answer = {
        questionId: question.id,
        type: "multiple",
        value: option?.text || "",
        emoji: option?.emoji,
      };
    } else if (question.type === "open" && openAnswer.trim()) {
      answer = {
        questionId: question.id,
        type: "open",
        value: openAnswer,
      };
    } else {
      return; // Não avançar se não houver resposta
    }

    setAnswers([...answers, answer]);
    setShowFeedback(true);
    setPetMood("excited");

    setTimeout(() => {
      setShowFeedback(false);
      setSelectedOption(null);
      setOpenAnswer("");

      if (currentQuestion < totalQuestions - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setPetMood("neutral");
      } else {
        // Quiz completo - gerar análise
        generateAnalysis([...answers, answer]);
        setIsComplete(true);
      }
    }, 1500);
  };

  const generateAnalysis = (allAnswers: QuizAnswer[]) => {
    // Simulação de análise por IA
    const mockAnalysis: AIAnalysis = {
      summary: `Entendi que seu foco é melhorar sua rotina e sentir mais equilíbrio no dia a dia. Isso é poderoso e já mostra sua vontade de crescer 🧡. ${petName} está aqui para te apoiar nessa jornada!`,
      emotionalState: "esperançoso e determinado",
      mainGoal: "criar uma rotina de autocuidado consistente",
      recommendedHabits: [
        {
          id: "h1",
          title: "Meditação matinal de 10 minutos",
          description: "Comece o dia com clareza mental",
          icon: "🧘",
          locked: true,
        },
        {
          id: "h2",
          title: "Diário de gratidão antes de dormir",
          description: "Cultive pensamentos positivos",
          icon: "✨",
          locked: true,
        },
        {
          id: "h3",
          title: "Caminhada de 15 minutos",
          description: "Movimente seu corpo gentilmente",
          icon: "🚶",
          locked: true,
        },
        {
          id: "h4",
          title: "Pausas conscientes durante o dia",
          description: "Respire e reconecte consigo",
          icon: "🌬️",
          locked: true,
        },
      ],
    };

    setAnalysis(mockAnalysis);
  };

  if (isComplete && analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-pink-50">
        <div className="max-w-2xl mx-auto px-4 py-8">
          {/* Animação de Conclusão */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mb-8"
          >
            {/* Confetes */}
            <div className="relative">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, y: -20, x: 0 }}
                  animate={{
                    opacity: 0,
                    y: 100,
                    x: Math.random() * 200 - 100,
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.1,
                    ease: "easeOut",
                  }}
                  className="absolute top-0 left-1/2"
                  style={{
                    fontSize: "24px",
                  }}
                >
                  {["🎉", "✨", "💚", "🌟", "💛"][i % 5]}
                </motion.div>
              ))}
            </div>

            {/* Mascote Comemorando */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 0.6,
                repeat: 2,
              }}
              className="mb-6"
            >
              <PetAvatar mood="excited" energy={100} color="#D4A574" size="large" petName={petName} />
            </motion.div>

            {/* Frase Positiva */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent mb-4"
            >
              Você concluiu o Quiz! 🎉
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-gray-600 text-lg"
            >
              {petName} está super orgulhoso de você! ✨
            </motion.p>
          </motion.div>

          {/* Resumo da IA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white rounded-3xl p-6 md:p-8 shadow-xl mb-6"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  Sua Análise Personalizada
                </h2>
                <p className="text-gray-600 leading-relaxed">{analysis.summary}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-4">
                <p className="text-sm text-gray-600 mb-1">Estado Emocional</p>
                <p className="font-semibold text-gray-800">{analysis.emotionalState}</p>
              </div>
              <div className="bg-gradient-to-br from-pink-50 to-orange-50 rounded-2xl p-4">
                <p className="text-sm text-gray-600 mb-1">Objetivo Principal</p>
                <p className="font-semibold text-gray-800">{analysis.mainGoal}</p>
              </div>
            </div>
          </motion.div>

          {/* Hábitos Recomendados (Bloqueados) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-white rounded-3xl p-6 md:p-8 shadow-xl mb-6"
          >
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Hábitos Recomendados para Você
              </h2>
              <p className="text-gray-600">
                Criados especialmente pela nossa IA ✨
              </p>
            </div>

            <div className="space-y-3">
              {analysis.recommendedHabits.map((habit, index) => (
                <motion.div
                  key={habit.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  className="relative bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-4 border-2 border-gray-200"
                >
                  {/* Overlay de bloqueio */}
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <div className="text-center">
                      <Lock className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-600">Premium</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 opacity-50">
                    <div className="text-4xl">{habit.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800">{habit.title}</h3>
                      <p className="text-sm text-gray-600">{habit.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="text-center text-sm text-gray-500 mt-4"
            >
              Desbloqueie no Premium para acessar ✨
            </motion.p>
          </motion.div>

          {/* Apresentação Premium */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7 }}
            className="bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-500 rounded-3xl p-6 md:p-8 shadow-2xl text-white mb-6"
          >
            <h2 className="text-2xl font-bold mb-6 text-center">
              Desbloqueie Todo o Potencial 🚀
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {[
                { icon: "🤖", text: "Hábitos personalizados por IA" },
                { icon: "📊", text: "Relatórios emocionais avançados" },
                { icon: "🐒", text: `Acessórios exclusivos para ${petName}` },
                { icon: "🎨", text: "Temas exclusivos" },
                { icon: "👔", text: "Customização avançada" },
                { icon: "🌟", text: "Jornada de bem-estar expandida" },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.9 + index * 0.1 }}
                  className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3"
                >
                  <span className="text-2xl">{feature.icon}</span>
                  <span className="text-sm font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-white text-orange-600 font-bold py-4 rounded-2xl shadow-lg flex items-center justify-center gap-2 hover:shadow-xl transition-all"
            >
              Desbloquear Versão Premium ✨
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Botão Voltar */}
          <Link href="/">
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="w-full flex items-center justify-center gap-2 text-gray-600 hover:text-gray-800 py-4 font-medium transition-colors"
            >
              <Home className="w-5 h-5" />
              Voltar para o início
            </motion.button>
          </Link>
        </div>
      </div>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-pink-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header com Progresso */}
        <div className="mb-8">
          {/* Frase Motivacional */}
          <AnimatePresence mode="wait">
            <motion.p
              key={currentQuestion}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="text-center text-gray-600 mb-4 font-medium"
            >
              {motivationalPhrase}
            </motion.p>
          </AnimatePresence>

          {/* Barra de Progresso */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>Pergunta {currentQuestion + 1} de {totalQuestions}</span>
              <span className="font-bold text-orange-600">{Math.round(progress)}%</span>
            </div>
            <div className="h-3 bg-white/50 rounded-full overflow-hidden shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>

        {/* Mascote Reagindo */}
        <motion.div
          key={`pet-${currentQuestion}`}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex justify-center mb-8"
        >
          <PetAvatar mood={petMood} energy={progress} color="#D4A574" petName={petName} />
        </motion.div>

        {/* Pergunta */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl p-6 md:p-8 shadow-xl mb-6"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
              {question.question}
            </h2>

            {/* Respostas Múltipla Escolha */}
            {question.type === "multiple" && question.options && (
              <div className="space-y-3">
                {question.options.map((option) => (
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleMultipleChoice(option.id)}
                    className={`w-full p-4 rounded-2xl border-2 transition-all text-left flex items-center gap-4 ${
                      selectedOption === option.id
                        ? "border-orange-500 bg-gradient-to-r from-orange-50 to-pink-50 shadow-lg"
                        : "border-gray-200 bg-white hover:border-orange-300 hover:shadow-md"
                    }`}
                  >
                    <span className="text-3xl">{option.emoji}</span>
                    <span className="flex-1 font-medium text-gray-800">
                      {option.text}
                    </span>
                    {selectedOption === option.id && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center"
                      >
                        <Check className="w-4 h-4 text-white" />
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
            )}

            {/* Resposta Aberta */}
            {question.type === "open" && (
              <div>
                <textarea
                  value={openAnswer}
                  onChange={(e) => {
                    setOpenAnswer(e.target.value);
                    if (e.target.value.length > 10) {
                      setPetMood("happy");
                    }
                  }}
                  placeholder={question.placeholder}
                  className="w-full p-4 rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none transition-all resize-none min-h-[150px] text-gray-800"
                />
                <p className="text-sm text-gray-500 mt-2 text-center">
                  Compartilhe seus pensamentos de forma honesta 💭
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Botão Próxima */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNext}
          disabled={
            (question.type === "multiple" && !selectedOption) ||
            (question.type === "open" && !openAnswer.trim())
          }
          className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-all ${
            (question.type === "multiple" && selectedOption) ||
            (question.type === "open" && openAnswer.trim())
              ? "bg-gradient-to-r from-orange-500 to-pink-500 hover:shadow-xl"
              : "bg-gray-300 cursor-not-allowed"
          }`}
        >
          {currentQuestion < totalQuestions - 1 ? "Próxima" : "Finalizar"}
          <ArrowRight className="w-5 h-5" />
        </motion.button>

        {/* Feedback Visual */}
        <AnimatePresence>
          {showFeedback && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl px-6 py-4 shadow-2xl flex items-center gap-3 z-50"
            >
              <motion.span
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5 }}
                className="text-3xl"
              >
                💛
              </motion.span>
              <span className="font-medium text-gray-800">
                {petName} adorou sua resposta! ✨
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Botão Voltar para Home */}
        <Link href="/">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-gray-700 py-4 mt-4 text-sm transition-colors"
          >
            <Home className="w-4 h-4" />
            Voltar para o início
          </motion.button>
        </Link>
      </div>
    </div>
  );
}
