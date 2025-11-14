"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  User, 
  Settings, 
  Trophy, 
  Target, 
  Calendar, 
  TrendingUp,
  Award,
  Star,
  Flame,
  Heart,
  ArrowLeft,
  Edit,
  Camera
} from "lucide-react";
import Link from "next/link";

export default function PerfilPage() {
  const [userName, setUserName] = useState("Você");
  const [isEditingName, setIsEditingName] = useState(false);

  // Dados do usuário
  const userStats = {
    streak: 15,
    totalHabits: 42,
    completionRate: 78,
    level: 5,
    xp: 2450,
    nextLevelXp: 3000,
  };

  const achievements = [
    { id: 1, title: "Primeira Semana", icon: "🎯", unlocked: true, date: "15 Jan 2024" },
    { id: 2, title: "Mestre da Consistência", icon: "🔥", unlocked: true, date: "20 Jan 2024" },
    { id: 3, title: "Explorador", icon: "🗺️", unlocked: true, date: "22 Jan 2024" },
    { id: 4, title: "Guerreiro do Bem-Estar", icon: "⚔️", unlocked: false },
    { id: 5, title: "Lenda Motivacional", icon: "👑", unlocked: false },
  ];

  const recentActivity = [
    { date: "Hoje", habits: 6, completion: 100 },
    { date: "Ontem", habits: 5, completion: 83 },
    { date: "2 dias atrás", habits: 6, completion: 100 },
    { date: "3 dias atrás", habits: 4, completion: 67 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-700" />
              </motion.button>
            </Link>
            <h1 className="text-xl font-bold bg-gradient-to-r from-rose-500 to-purple-500 bg-clip-text text-transparent">
              Meu Perfil
            </h1>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <Settings className="w-5 h-5 text-gray-700" />
            </motion.button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 pb-32">
        {/* Card de Perfil */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-rose-100 via-pink-100 to-purple-100 rounded-3xl p-8 shadow-xl relative overflow-hidden"
        >
          {/* Decoração de fundo */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-200/30 rounded-full blur-2xl" />

          <div className="relative z-10 flex flex-col items-center gap-4">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-rose-300 to-purple-300 rounded-full flex items-center justify-center shadow-lg">
                <User className="w-12 h-12 text-white" />
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md"
              >
                <Camera className="w-4 h-4 text-gray-600" />
              </motion.button>
            </div>

            {/* Nome */}
            <div className="text-center">
              {isEditingName ? (
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  onBlur={() => setIsEditingName(false)}
                  className="text-2xl font-bold text-gray-800 bg-white/50 rounded-xl px-4 py-2 text-center"
                  autoFocus
                />
              ) : (
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold text-gray-800">{userName}</h2>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsEditingName(true)}
                    className="p-1 rounded-full hover:bg-white/50 transition-colors"
                  >
                    <Edit className="w-4 h-4 text-gray-600" />
                  </motion.button>
                </div>
              )}
              <p className="text-sm text-gray-600 mt-1">Nível {userStats.level} • {userStats.xp} XP</p>
            </div>

            {/* Barra de Progresso de Nível */}
            <div className="w-full space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span>Nível {userStats.level}</span>
                <span>Nível {userStats.level + 1}</span>
              </div>
              <div className="h-3 bg-white/50 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(userStats.xp / userStats.nextLevelXp) * 100}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-rose-400 to-purple-400 rounded-full"
                />
              </div>
              <p className="text-xs text-center text-gray-600">
                {userStats.nextLevelXp - userStats.xp} XP para o próximo nível
              </p>
            </div>
          </div>
        </motion.div>

        {/* Estatísticas Rápidas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Flame className="w-6 h-6" />, label: "Sequência", value: `${userStats.streak} dias`, color: "from-orange-400 to-red-400" },
            { icon: <Target className="w-6 h-6" />, label: "Hábitos", value: userStats.totalHabits, color: "from-blue-400 to-cyan-400" },
            { icon: <TrendingUp className="w-6 h-6" />, label: "Taxa", value: `${userStats.completionRate}%`, color: "from-green-400 to-emerald-400" },
            { icon: <Trophy className="w-6 h-6" />, label: "Conquistas", value: "3/5", color: "from-amber-400 to-yellow-400" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-4 shadow-md"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-white mb-3`}>
                {stat.icon}
              </div>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-xs text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Conquistas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 shadow-xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-bold text-gray-800">Conquistas</h3>
          </div>

          <div className="space-y-3">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${
                  achievement.unlocked
                    ? "bg-gradient-to-r from-amber-50 to-yellow-50"
                    : "bg-gray-50 opacity-50"
                }`}
              >
                <div className="text-4xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800">{achievement.title}</h4>
                  {achievement.unlocked && (
                    <p className="text-xs text-gray-600">{achievement.date}</p>
                  )}
                </div>
                {achievement.unlocked && (
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Atividade Recente */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 shadow-xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-blue-500" />
            <h3 className="text-lg font-bold text-gray-800">Atividade Recente</h3>
          </div>

          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl"
              >
                <div>
                  <p className="font-medium text-gray-800">{activity.date}</p>
                  <p className="text-sm text-gray-600">{activity.habits} hábitos</p>
                </div>
                <div className="text-right">
                  <p className={`text-2xl font-bold ${
                    activity.completion === 100 ? "text-green-500" : "text-gray-700"
                  }`}>
                    {activity.completion}%
                  </p>
                  {activity.completion === 100 && (
                    <p className="text-xs text-green-600">Perfeito!</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
