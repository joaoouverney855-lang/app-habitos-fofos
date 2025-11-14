"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Heart, Sparkles, TrendingUp, Calendar, Brain, LogIn, Crown, Edit3, Lock, Check, Zap, Star } from "lucide-react";
import { PetAvatar } from "@/components/custom/pet-avatar";
import { HabitItem } from "@/components/custom/habit-item";
import { WeeklyCalendar } from "@/components/custom/weekly-calendar";
import { WellnessMissions } from "@/components/custom/wellness-missions";
import { PetCustomization } from "@/components/custom/pet-customization";
import { StatsDashboard } from "@/components/custom/stats-dashboard";
import { PetAdventure } from "@/components/custom/pet-adventure";
import { PetNameModal } from "@/components/custom/pet-name-modal";
import { BottomNavigation } from "@/components/custom/bottom-navigation";
import type { Habit, PetState, UserProgress, WellnessMission, WeeklyHabitData } from "@/lib/types";
import Link from "next/link";
import { useRouter } from "next/navigation";

const initialHabits: Habit[] = [
  { id: '1', title: 'Beber 8 copos de água', icon: '💧', completed: false, category: 'wellness', color: '#60A5FA' },
  { id: '2', title: 'Meditar por 10 minutos', icon: '🧘', completed: false, category: 'mindfulness', color: '#C084FC' },
  { id: '3', title: 'Fazer alongamento', icon: '🤸', completed: false, category: 'physical', color: '#34D399' },
  { id: '4', title: 'Escrever gratidão', icon: '✨', completed: false, category: 'mindfulness', color: '#F472B6' },
  { id: '5', title: 'Caminhar 15 minutos', icon: '🚶', completed: false, category: 'physical', color: '#FBBF24' },
  { id: '6', title: 'Conversar com um amigo', icon: '💬', completed: false, category: 'social', color: '#FB923C' },
];

const initialMissions: WellnessMission[] = [
  {
    id: 'm1',
    title: 'Respiração Profunda',
    description: 'Faça 5 respirações profundas e lentas',
    icon: '🌬️',
    duration: '2 min',
    completed: false,
    type: 'breathing',
  },
  {
    id: 'm2',
    title: 'Diário de Gratidão',
    description: 'Escreva 3 coisas pelas quais você é grato',
    icon: '💝',
    duration: '5 min',
    completed: false,
    type: 'gratitude',
  },
  {
    id: 'm3',
    title: 'Meditação Guiada',
    description: 'Pratique mindfulness por alguns minutos',
    icon: '✨',
    duration: '10 min',
    completed: false,
    type: 'mindfulness',
  },
  {
    id: 'm4',
    title: 'Alongamento Suave',
    description: 'Alongue seu corpo gentilmente',
    icon: '🌸',
    duration: '5 min',
    completed: false,
    type: 'stretch',
  },
];

const motivationalMessages = [
  "Estou orgulhoso de você! 💚",
  "Você está indo muito bem! ✨",
  "Cada pequeno passo conta! 🌟",
  "Continue assim, você consegue! 💪",
  "Você é incrível! 🌈",
  "Estou aqui com você! 🐒",
];

// Dados simulados do calendário semanal
const generateWeeklyData = (habits: Habit[]): WeeklyHabitData[] => {
  return habits.map(habit => ({
    habitId: habit.id,
    habitName: habit.title.split(' ').slice(0, 3).join(' '),
    color: habit.color || '#A8E6CF',
    days: [true, true, false, true, true, true, habit.completed],
  }));
};

export default function Home() {
  const router = useRouter();
  const [habits, setHabits] = useState<Habit[]>(initialHabits);
  const [missions, setMissions] = useState<WellnessMission[]>(initialMissions);
  const [pet, setPet] = useState<PetState>({
    name: 'Motivinho',
    mood: 'neutral',
    energy: 0,
    level: 1,
    color: '#D4A574',
    currentAdventure: 'home',
  });
  const [progress, setProgress] = useState<UserProgress>({
    streak: 5,
    todayCompleted: 0,
    totalHabits: initialHabits.length,
    weeklyProgress: [3, 4, 5, 6, 4, 5, 0],
    bestDay: 'Quarta',
    completionRate: 0,
  });
  const [message, setMessage] = useState(motivationalMessages[0]);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showNameModal, setShowNameModal] = useState(false);
  const [currentDate, setCurrentDate] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>('inicio');

  // Corrigir hydration mismatch - renderizar data apenas no cliente
  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric' }));
  }, []);

  // Atualizar estado do pet baseado no progresso
  useEffect(() => {
    const completedHabits = habits.filter(h => h.completed).length;
    const completedMissions = missions.filter(m => m.completed).length;
    const totalTasks = habits.length + missions.length;
    const completedTasks = completedHabits + completedMissions;
    const completionRate = Math.round((completedTasks / totalTasks) * 100);
    
    setProgress(prev => ({
      ...prev,
      todayCompleted: completedHabits,
      completionRate,
    }));

    setPet(prev => ({
      ...prev,
      energy: completionRate,
      mood: completionRate === 100 ? 'excited' : completionRate >= 50 ? 'happy' : completionRate > 0 ? 'neutral' : 'sleepy',
    }));

    // Mensagem motivacional aleatória com nome do pet
    if (completedTasks > 0) {
      const messages = [
        `${pet.name} está orgulhoso de você! 💚`,
        `Você está indo muito bem! ✨`,
        `${pet.name} está feliz com seu progresso! 🌟`,
        `Continue assim, você consegue! 💪`,
        `${pet.name} te ama! 🌈`,
        `Estou aqui com você! 🐒`,
      ];
      const randomMessage = messages[Math.floor(Math.random() * messages.length)];
      setMessage(randomMessage);
    }

    // Celebração ao completar tudo
    if (completionRate === 100 && completedTasks === totalTasks) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  }, [habits, missions, pet.name]);

  const handleToggleHabit = (id: string) => {
    setHabits(prev => 
      prev.map(habit => 
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    );
  };

  const handleCompleteMission = (id: string) => {
    setMissions(prev =>
      prev.map(mission =>
        mission.id === id ? { ...mission, completed: true } : mission
      )
    );
  };

  const handlePetColorChange = (color: string) => {
    setPet(prev => ({ ...prev, color }));
  };

  const handleAdventureChange = (adventure: 'sky' | 'forest' | 'beach' | 'home') => {
    setPet(prev => ({ ...prev, currentAdventure: adventure }));
  };

  const handlePetNameChange = (newName: string) => {
    setPet(prev => ({ ...prev, name: newName }));
  };

  const handleTabChange = (tabId: string) => {
    if (tabId === 'perfil') {
      router.push('/perfil');
    } else {
      setActiveTab(tabId);
    }
  };

  const weeklyData = generateWeeklyData(habits);

  // Renderizar conteúdo baseado na aba ativa
  const renderContent = () => {
    if (activeTab === 'loja') {
      return (
        <div className="space-y-6">
          {/* Seção Premium */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Header da Loja */}
            <div className="text-center space-y-2">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block text-6xl mb-2"
              >
                👑
              </motion.div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-amber-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
                Premium
              </h2>
              <p className="text-gray-600 text-sm">
                Desbloqueie todo o potencial do seu bem-estar
              </p>
            </div>

            {/* Selo de Oferta - LOGO ABAIXO DO TÍTULO */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex justify-center -mt-2 mb-6"
            >
              <div className="bg-gradient-to-r from-green-400 to-emerald-400 text-white px-8 py-3 rounded-full shadow-xl font-bold text-base flex items-center gap-2">
                <Zap className="w-5 h-5" />
                1 SEMANA GRÁTIS
                <Zap className="w-5 h-5" />
              </div>
            </motion.div>

            {/* Cards de Planos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {/* Plano Mensal */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-pink-100 via-rose-100 to-purple-100 rounded-3xl p-6 shadow-xl relative overflow-hidden"
              >
                {/* Decoração de fundo */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-pink-200/30 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-200/30 rounded-full blur-2xl" />
                
                <div className="relative z-10 space-y-4">
                  {/* Ícone */}
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-300 to-rose-300 rounded-2xl flex items-center justify-center shadow-lg">
                    <Heart className="w-8 h-8 text-white" />
                  </div>

                  {/* Título */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">Mensal</h3>
                    <p className="text-sm text-gray-600">Flexibilidade total</p>
                  </div>

                  {/* Preço */}
                  <div className="py-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-gray-800">R$ 19</span>
                      <span className="text-2xl font-bold text-gray-800">,99</span>
                      <span className="text-gray-600">/mês</span>
                    </div>
                  </div>

                  {/* Benefícios */}
                  <div className="space-y-3">
                    {[
                      'Hábitos personalizados por IA',
                      'Relatórios emocionais',
                      'Temas premium',
                      'Suporte prioritário'
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Botão */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold py-4 rounded-2xl shadow-lg mt-4"
                  >
                    Começar Grátis
                  </motion.button>
                </div>
              </motion.div>

              {/* Plano Anual - DESTAQUE */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-amber-100 via-orange-100 to-rose-100 rounded-3xl p-6 pt-10 shadow-2xl relative overflow-visible border-4 border-amber-300"
              >
                {/* Badge de Melhor Valor - AJUSTADO PARA FICAR VISÍVEL */}
                <div className="absolute -top-2 right-4 bg-gradient-to-r from-amber-400 to-orange-400 text-white px-4 py-2 rounded-full shadow-lg font-bold text-xs flex items-center gap-1 rotate-6 z-10">
                  <Star className="w-3 h-3 fill-white" />
                  MELHOR VALOR
                </div>

                {/* Decoração de fundo */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200/40 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-orange-200/40 rounded-full blur-2xl" />
                
                <div className="relative z-10 space-y-4">
                  {/* Ícone */}
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-300 to-orange-300 rounded-2xl flex items-center justify-center shadow-lg">
                    <Crown className="w-8 h-8 text-white" />
                  </div>

                  {/* Título */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">Anual</h3>
                    <p className="text-sm text-gray-600">Economize 25%</p>
                  </div>

                  {/* Preço */}
                  <div className="py-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-gray-800">R$ 179</span>
                      <span className="text-2xl font-bold text-gray-800">,99</span>
                      <span className="text-gray-600">/ano</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-sm text-gray-500 line-through">R$ 239,88</span>
                      <span className="text-sm font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">
                        Economize R$ 60
                      </span>
                    </div>
                  </div>

                  {/* Benefícios */}
                  <div className="space-y-3">
                    {[
                      'Tudo do plano mensal',
                      'Aventuras premium',
                      'Análises avançadas',
                      'Sem compromisso'
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm text-gray-700 font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Botão */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 text-white font-bold py-4 rounded-2xl shadow-xl mt-4 relative overflow-hidden"
                  >
                    <motion.div
                      animate={{ x: [-100, 300] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                      className="absolute inset-0 w-20 h-full bg-white/30 blur-xl skew-x-12"
                    />
                    <span className="relative z-10">Começar Grátis ✨</span>
                  </motion.button>
                </div>
              </motion.div>
            </div>

            {/* Informações Adicionais */}
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 space-y-4">
              <h4 className="font-bold text-gray-800 text-center mb-4">
                Por que escolher o Premium? 💎
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { icon: '🤖', title: 'IA Personalizada', desc: 'Hábitos criados especialmente para você' },
                  { icon: '📊', title: 'Insights Profundos', desc: 'Entenda melhor seu progresso' },
                  { icon: '🎨', title: 'Experiência Completa', desc: 'Acesso a todos os recursos' }
                ].map((item, index) => (
                  <div key={index} className="text-center space-y-2">
                    <div className="text-3xl">{item.icon}</div>
                    <h5 className="font-bold text-gray-800 text-sm">{item.title}</h5>
                    <p className="text-xs text-gray-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Garantia */}
            <div className="text-center space-y-2 py-4">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-100 to-emerald-100 px-6 py-3 rounded-full">
                <Sparkles className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">
                  Cancele quando quiser, sem complicações
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      );
    }

    // Conteúdo padrão da aba início
    return (
      <>
        {/* Botão Premium Destacado */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.button
            onClick={() => setActiveTab('loja')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-amber-300 via-rose-300 to-purple-300 rounded-3xl p-6 shadow-2xl cursor-pointer relative overflow-hidden"
          >
            {/* Efeito de brilho animado */}
            <motion.div
              animate={{
                x: [-100, 500],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatDelay: 2,
              }}
              className="absolute top-0 left-0 w-32 h-full bg-white/30 blur-xl skew-x-12"
            />
            
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <Crown className="w-7 h-7 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-bold text-white mb-1">
                    Desbloqueie o Premium ✨
                  </h3>
                  <p className="text-white/90 text-sm">
                    Hábitos personalizados por IA e muito mais
                  </p>
                </div>
              </div>
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-6 h-6 text-white" />
              </motion.div>
            </div>
          </motion.button>
        </motion.div>

        {/* Botão Quiz Inteligente */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link href="/quiz">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-purple-300 via-pink-300 to-rose-300 rounded-3xl p-6 shadow-xl cursor-pointer relative overflow-hidden"
            >
              {/* Efeito de brilho */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-3xl" />
              
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <Brain className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">
                      Quiz Inteligente ✨
                    </h3>
                    <p className="text-white/90 text-sm">
                      Descubra hábitos personalizados para você
                    </p>
                  </div>
                </div>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Sparkles className="w-6 h-6 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </Link>
        </motion.div>

        {/* Pet Section com cenários detalhados - Z-INDEX CONTROLADO */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`relative rounded-3xl p-8 shadow-xl overflow-hidden transition-all duration-500 ${
            pet.currentAdventure === 'sky' ? 'bg-gradient-to-br from-sky-200 via-blue-200 to-indigo-200' :
            pet.currentAdventure === 'forest' ? 'bg-gradient-to-br from-green-200 via-emerald-200 to-teal-200' :
            pet.currentAdventure === 'beach' ? 'bg-gradient-to-br from-cyan-200 via-blue-200 to-purple-200' :
            'bg-gradient-to-br from-rose-100 via-pink-100 to-purple-100'
          }`}
        >
          {/* Decorações temáticas de fundo CENTRALIZADAS - Z-INDEX BAIXO */}
          {pet.currentAdventure === 'home' && (
            <div className="absolute inset-0 pointer-events-none z-0">
              {/* Janelas CENTRALIZADAS */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 -ml-32 w-24 h-28 bg-gradient-to-br from-sky-300/40 to-sky-400/30 rounded-xl border-4 border-yellow-300/50 shadow-lg">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-full bg-yellow-300/40" />
                <div className="absolute top-1/2 left-0 w-full h-1 bg-yellow-300/40" />
                <div className="absolute top-2 right-2 w-6 h-6 bg-white/40 rounded-full blur-sm" />
                <div className="absolute bottom-3 left-3 w-4 h-4 bg-white/30 rounded-full blur-sm" />
              </div>
              
              {/* Luminária CENTRALIZADA */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 ml-32 flex flex-col items-center">
                <div className="w-1.5 h-12 bg-gradient-to-b from-gray-400/40 to-gray-500/30 rounded-full" />
                <div className="w-16 h-10 bg-gradient-to-b from-yellow-200/50 to-yellow-300/40 rounded-b-3xl border-2 border-yellow-300/30" />
                <div className="w-14 h-14 bg-yellow-100/40 rounded-full blur-2xl" />
                <div className="w-20 h-20 bg-yellow-50/20 rounded-full blur-3xl -mt-8" />
              </div>
              
              {/* Plantas CENTRALIZADAS */}
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 -ml-40 flex gap-2">
                <div className="relative">
                  <div className="w-4 h-10 bg-gradient-to-t from-green-600/50 to-green-500/40 rounded-t-full" />
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-6 h-6 bg-green-400/40 rounded-full" />
                </div>
                <div className="relative">
                  <div className="w-5 h-14 bg-gradient-to-t from-green-700/45 to-green-600/35 rounded-t-full" />
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-green-500/35 rounded-full" />
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-green-400/30 rounded-full" />
                </div>
                <div className="relative">
                  <div className="w-4 h-8 bg-gradient-to-t from-emerald-600/50 to-emerald-500/40 rounded-t-full" />
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-5 h-5 bg-emerald-400/40 rounded-full" />
                </div>
              </div>
              
              {/* Mesinha CENTRALIZADA */}
              <div className="absolute bottom-16 left-1/2 -translate-x-1/2 ml-36">
                <div className="w-28 h-3 bg-gradient-to-b from-orange-300/50 to-orange-400/40 rounded-t-xl shadow-md" />
                <div className="flex justify-between px-3">
                  <div className="w-2 h-16 bg-gradient-to-b from-orange-400/40 to-orange-500/30 rounded-b-sm" />
                  <div className="w-2 h-16 bg-gradient-to-b from-orange-400/40 to-orange-500/30 rounded-b-sm" />
                </div>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-6 h-6 bg-pink-300/50 rounded-full shadow-sm" />
              </div>
              
              {/* Chão aconchegante */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-orange-200/40 to-transparent">
                <div className="absolute inset-0 opacity-30">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className="absolute bottom-0 h-1.5 bg-gradient-to-r from-orange-300/50 to-orange-400/40 rounded-full" style={{ left: `${i * 8.3}%`, width: '7%' }} />
                  ))}
                </div>
                <div className="absolute bottom-2 left-1/4 right-1/4 h-12 bg-orange-300/20 rounded-2xl border-2 border-orange-300/30" />
              </div>
              
              {/* Quadrinhos decorativos CENTRALIZADOS */}
              <div className="absolute top-16 left-1/2 -translate-x-1/2 -ml-48 w-16 h-16 bg-gradient-to-br from-pink-200/40 to-pink-300/30 rounded-xl border-3 border-pink-300/50 shadow-md">
                <div className="absolute inset-2 bg-pink-100/30 rounded-lg" />
              </div>
              <div className="absolute top-28 left-1/2 -translate-x-1/2 -ml-28 w-12 h-12 bg-gradient-to-br from-purple-200/35 to-purple-300/25 rounded-lg border-2 border-purple-300/40 shadow-sm" />
              
              {/* Prateleira decorativa CENTRALIZADA */}
              <div className="absolute top-36 left-1/2 -translate-x-1/2 ml-40 w-20 h-2 bg-amber-400/40 rounded-full shadow-sm">
                <div className="absolute -top-3 left-2 w-4 h-4 bg-blue-300/50 rounded-full" />
                <div className="absolute -top-4 left-8 w-5 h-5 bg-green-300/45 rounded-full" />
                <div className="absolute -top-3 left-14 w-3 h-3 bg-pink-300/50 rounded-full" />
              </div>
            </div>
          )}

          {/* Decoração de fundo padrão (mantida para suavidade) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 ml-32 w-32 h-32 bg-yellow-200/20 rounded-full blur-3xl z-0" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -ml-32 w-32 h-32 bg-pink-200/20 rounded-full blur-3xl z-0" />
          
          {/* CONTEÚDO DO PET - Z-INDEX ALTO PARA FICAR NA FRENTE */}
          <div className="relative z-20 space-y-6">
            {/* Pet Avatar */}
            <div className="flex flex-col items-center gap-4">
              <PetAvatar 
                mood={pet.mood} 
                energy={pet.energy}
                color={pet.color}
              />
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <h2 className="text-2xl font-bold text-gray-800">{pet.name}</h2>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowNameModal(true)}
                    className="p-2 rounded-full bg-white/50 hover:bg-white/80 transition-all"
                  >
                    <Edit3 className="w-4 h-4 text-gray-600" />
                  </motion.button>
                </div>
                <p className="text-sm text-gray-600 mt-1">{message}</p>
              </div>

              <PetCustomization pet={pet} onColorChange={handlePetColorChange} />
            </div>

            {/* Barra de Energia/Aventura */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-gray-700 flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-yellow-500" />
                  Energia de Aventura
                </span>
                <span className="font-bold text-rose-600">{pet.energy}%</span>
              </div>
              <div className="h-4 bg-white/50 rounded-full overflow-hidden shadow-inner">
                <motion.div
                  className="h-full bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 rounded-full shadow-lg"
                  initial={{ width: 0 }}
                  animate={{ width: `${pet.energy}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Progresso do Dia */}
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
              <TrendingUp className="w-4 h-4" />
              <span>
                {progress.todayCompleted} de {progress.totalHabits} hábitos completados hoje
              </span>
            </div>
          </div>

          {/* Celebração - Z-INDEX MÁXIMO */}
          <AnimatePresence>
            {showCelebration && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="absolute inset-0 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-3xl z-30"
              >
                <div className="text-center space-y-4">
                  <motion.div
                    animate={{ 
                      rotate: [0, 10, -10, 10, 0],
                      scale: [1, 1.2, 1, 1.2, 1]
                    }}
                    transition={{ duration: 0.6, repeat: 3 }}
                    className="text-6xl"
                  >
                    🎉
                  </motion.div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
                    Incrível!
                  </h3>
                  <p className="text-gray-600">{pet.name} está super feliz com você!</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Grid de Conteúdo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Coluna Esquerda */}
          <div className="space-y-6">
            {/* Hábitos Diários - LIBERADO */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-rose-600" />
                  Hábitos de Hoje
                </h3>
                <span className="text-sm text-gray-500">
                  {currentDate}
                </span>
              </div>

              <div className="space-y-3">
                {habits.map((habit, index) => (
                  <motion.div
                    key={habit.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <HabitItem
                      {...habit}
                      onToggle={handleToggleHabit}
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Missões de Bem-Estar - BLOQUEADO PREMIUM */}
            <div className="relative">
              <div 
                onClick={() => setActiveTab('loja')}
                className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-3xl z-10 flex items-center justify-center cursor-pointer hover:bg-white/70 transition-all"
              >
                <div className="text-center space-y-3 p-6">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-200 to-rose-200 rounded-full flex items-center justify-center shadow-lg">
                    <Lock className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Premium</h4>
                    <p className="text-sm text-gray-600">Missões de Bem-Estar</p>
                  </div>
                </div>
              </div>
              <div className="opacity-30 blur-sm pointer-events-none">
                <WellnessMissions missions={missions} onComplete={handleCompleteMission} />
              </div>
            </div>
          </div>

          {/* Coluna Direita */}
          <div className="space-y-6">
            {/* Estatísticas - BLOQUEADO PREMIUM */}
            <div className="relative">
              <div 
                onClick={() => setActiveTab('loja')}
                className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-3xl z-10 flex items-center justify-center cursor-pointer hover:bg-white/70 transition-all"
              >
                <div className="text-center space-y-3 p-6">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-200 to-pink-200 rounded-full flex items-center justify-center shadow-lg">
                    <Lock className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Premium</h4>
                    <p className="text-sm text-gray-600">Estatísticas Avançadas</p>
                  </div>
                </div>
              </div>
              <div className="opacity-30 blur-sm pointer-events-none">
                <StatsDashboard progress={progress} />
              </div>
            </div>

            {/* Aventuras - BLOQUEADO PREMIUM */}
            <div className="relative">
              <div 
                onClick={() => setActiveTab('loja')}
                className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-3xl z-10 flex items-center justify-center cursor-pointer hover:bg-white/70 transition-all"
              >
                <div className="text-center space-y-3 p-6">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-cyan-200 to-blue-200 rounded-full flex items-center justify-center shadow-lg">
                    <Lock className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Premium</h4>
                    <p className="text-sm text-gray-600">Aventuras</p>
                  </div>
                </div>
              </div>
              <div className="opacity-30 blur-sm pointer-events-none">
                <PetAdventure pet={pet} onAdventureChange={handleAdventureChange} />
              </div>
            </div>

            {/* Calendário Semanal - BLOQUEADO PREMIUM */}
            <div className="relative">
              <div 
                onClick={() => setActiveTab('loja')}
                className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-3xl z-10 flex items-center justify-center cursor-pointer hover:bg-white/70 transition-all"
              >
                <div className="text-center space-y-3 p-6">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-green-200 to-emerald-200 rounded-full flex items-center justify-center shadow-lg">
                    <Lock className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Premium</h4>
                    <p className="text-sm text-gray-600">Calendário Semanal</p>
                  </div>
                </div>
              </div>
              <div className="opacity-30 blur-sm pointer-events-none">
                <WeeklyCalendar weeklyData={weeklyData} />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center py-6 space-y-2"
        >
          <p className="text-sm text-gray-500">
            Um pequeno passo já conta ❤️
          </p>
          <p className="text-xs text-gray-400">
            {pet.name} está sempre com você nessa jornada
          </p>
        </motion.div>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      {/* Header com Stats - FIXO NO TOPO COM Z-INDEX ALTO */}
      <div className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-rose-500" />
              <span className="font-bold text-gray-800">{progress.streak} dias</span>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-rose-500 to-purple-500 bg-clip-text text-transparent">
              Motiva 🐒
            </h1>
            <Link href="/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-rose-400 to-purple-400 text-white rounded-xl text-sm font-medium shadow-md"
              >
                <LogIn className="w-4 h-4" />
                Entrar
              </motion.button>
            </Link>
          </div>
        </div>
      </div>

      {/* CONTEÚDO PRINCIPAL COM PADDING-TOP PARA RESPEITAR O HEADER E PADDING-BOTTOM PARA RESPEITAR A NAVEGAÇÃO */}
      <div className="max-w-4xl mx-auto px-4 pt-6 pb-32 space-y-6">
        {renderContent()}
      </div>

      {/* Modal Premium - Z-INDEX MÁXIMO */}
      <AnimatePresence>
        {showPremiumModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setShowPremiumModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-block text-6xl mb-4"
                >
                  👑
                </motion.div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent mb-2">
                  Motiva Premium
                </h2>
                <p className="text-gray-600">
                  Desbloqueie todo o potencial do seu bem-estar
                </p>
              </div>

              <div className="space-y-4 mb-6">
                {[
                  { icon: "🤖", text: "Hábitos personalizados por IA" },
                  { icon: "📊", text: "Relatórios emocionais avançados" },
                  { icon: "🎨", text: "Temas e ambientes premium" },
                  { icon: "🌟", text: "Jornada de bem-estar expandida" },
                  { icon: "💎", text: "Suporte prioritário" },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 p-3 bg-gradient-to-r from-rose-50 to-purple-50 rounded-xl"
                  >
                    <span className="text-2xl">{feature.icon}</span>
                    <span className="text-gray-700 font-medium">{feature.text}</span>
                  </motion.div>
                ))}
              </div>

              <motion.button
                onClick={() => {
                  setShowPremiumModal(false);
                  setActiveTab('loja');
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-gradient-to-r from-amber-400 via-rose-400 to-purple-400 text-white font-bold py-4 rounded-2xl shadow-lg mb-4"
              >
                Assinar Premium ✨
              </motion.button>

              <button
                onClick={() => setShowPremiumModal(false)}
                className="w-full text-gray-500 hover:text-gray-700 py-2 text-sm transition-colors"
              >
                Talvez mais tarde
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de Nome do Pet - Z-INDEX MÁXIMO */}
      <PetNameModal
        isOpen={showNameModal}
        currentName={pet.name}
        onSave={handlePetNameChange}
        onClose={() => setShowNameModal(false)}
      />

      {/* Barra de Navegação Inferior */}
      <BottomNavigation 
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
    </div>
  );
}
