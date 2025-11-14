"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { PetAvatar } from "./pet-avatar";

interface PetNameModalProps {
  isOpen: boolean;
  currentName: string;
  onSave: (newName: string) => void;
  onClose: () => void;
}

export function PetNameModal({ isOpen, currentName, onSave, onClose }: PetNameModalProps) {
  const [petName, setPetName] = useState(currentName);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    if (petName.trim()) {
      onSave(petName.trim());
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onClose();
      }, 1500);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden"
          >
            {/* Decoração de fundo */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-200/30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-200/30 rounded-full blur-3xl" />

            <div className="relative z-10">
              {/* Mascote */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex justify-center mb-6"
              >
                <PetAvatar mood="happy" energy={100} color="#D4A574" size="medium" petName={petName || currentName} />
              </motion.div>

              {/* Título */}
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-2">
                  <Heart className="w-6 h-6 text-pink-500" />
                  Dê um nome ao seu amigo
                </h2>
                <p className="text-gray-600 text-sm">
                  Escolha um nome especial para o seu companheiro de jornada
                </p>
              </div>

              {/* Input de Nome */}
              <div className="mb-6">
                <input
                  type="text"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  placeholder="Digite o nome aqui..."
                  maxLength={15}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none transition-all text-center text-lg font-medium text-gray-800"
                  autoFocus
                />
                <p className="text-xs text-gray-500 text-center mt-2">
                  {petName.length}/15 caracteres
                </p>
              </div>

              {/* Sugestões */}
              <div className="mb-6">
                <p className="text-xs text-gray-500 mb-2 text-center">Sugestões:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {["Motivinho", "Mel", "Coco", "Buddy", "Sunny", "Luna"].map((suggestion) => (
                    <motion.button
                      key={suggestion}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setPetName(suggestion)}
                      className="px-3 py-1 bg-gradient-to-r from-orange-100 to-pink-100 text-gray-700 rounded-full text-sm font-medium hover:from-orange-200 hover:to-pink-200 transition-all"
                    >
                      {suggestion}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Botões */}
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSave}
                  disabled={!petName.trim()}
                  className={`w-full py-3 rounded-2xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-all ${
                    petName.trim()
                      ? "bg-gradient-to-r from-orange-500 to-pink-500 hover:shadow-xl"
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
                >
                  <Sparkles className="w-5 h-5" />
                  Salvar Nome
                </motion.button>

                <button
                  onClick={onClose}
                  className="w-full text-gray-500 hover:text-gray-700 py-2 text-sm transition-colors"
                >
                  Cancelar
                </button>
              </div>

              {/* Feedback de Sucesso */}
              <AnimatePresence>
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-3xl flex items-center justify-center"
                  >
                    <div className="text-center">
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.5 }}
                        className="text-6xl mb-4"
                      >
                        💚
                      </motion.div>
                      <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                        Perfeito!
                      </h3>
                      <p className="text-gray-600 mt-2">
                        {petName} está muito feliz! ✨
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
