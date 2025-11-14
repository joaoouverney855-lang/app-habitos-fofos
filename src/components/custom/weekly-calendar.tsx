"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import type { WeeklyHabitData } from "@/lib/types";

interface WeeklyCalendarProps {
  weeklyData: WeeklyHabitData[];
}

const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function WeeklyCalendar({ weeklyData }: WeeklyCalendarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl p-6 shadow-lg"
    >
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-bold text-gray-800">Calendário Semanal</h3>
      </div>

      {/* Cabeçalho dos dias */}
      <div className="grid grid-cols-8 gap-2 mb-4">
        <div className="text-xs font-medium text-gray-500"></div>
        {daysOfWeek.map((day, index) => (
          <div key={index} className="text-center">
            <span className="text-xs font-medium text-gray-600">{day}</span>
          </div>
        ))}
      </div>

      {/* Linhas de hábitos */}
      <div className="space-y-3">
        {weeklyData.map((habit, habitIndex) => (
          <motion.div
            key={habit.habitId}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: habitIndex * 0.05 }}
            className="grid grid-cols-8 gap-2 items-center"
          >
            {/* Nome do hábito */}
            <div className="text-xs font-medium text-gray-700 truncate pr-2">
              {habit.habitName}
            </div>

            {/* Bolinhas dos dias */}
            {habit.days.map((completed, dayIndex) => (
              <div key={dayIndex} className="flex justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: habitIndex * 0.05 + dayIndex * 0.02 }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    completed
                      ? 'shadow-md'
                      : 'bg-gray-100 border-2 border-gray-200'
                  }`}
                  style={{
                    backgroundColor: completed ? habit.color : undefined,
                  }}
                >
                  {completed && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-white text-xs font-bold"
                    >
                      ✓
                    </motion.span>
                  )}
                </motion.div>
              </div>
            ))}
          </motion.div>
        ))}
      </div>

      {/* Legenda */}
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex flex-wrap gap-3">
          {weeklyData.slice(0, 4).map((habit) => (
            <div key={habit.habitId} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: habit.color }}
              />
              <span className="text-xs text-gray-600">{habit.habitName}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
