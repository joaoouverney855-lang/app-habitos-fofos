"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Palette, X } from "lucide-react";
import { useState } from "react";
import type { PetState } from "@/lib/types";

interface PetCustomizationProps {
  pet: PetState;
  onColorChange: (color: string) => void;
}

const DEFAULT_COLOR = '#A67C52';

const petColors = [
  { name: 'Padrão', color: DEFAULT_COLOR },
  { name: 'Menta', color: '#A8E6CF' },
  { name: 'Rosa', color: '#FFD3E1' },
  { name: 'Lavanda', color: '#E8D5F2' },
  { name: 'Pêssego', color: '#FFE5B4' },
  { name: 'Azul', color: '#B4E4FF' },
  { name: 'Coral', color: '#FFB6A3' },
];

export function PetCustomization({ pet, onColorChange }: PetCustomizationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleColorSelect = (color: string) => {
    onColorChange(color);
  };

  return (
    <>
      {/* Botão de abrir */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
      >
        <Palette className="w-4 h-4 text-purple-600" />
        <span className="text-sm font-medium text-gray-700">Personalizar</span>
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl z-[100]"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">
                  Personalizar {pet.name}
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Cores */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-gray-700">Escolha uma cor:</h4>
                <div className="grid grid-cols-3 gap-3">
                  {petColors.map((colorOption) => {
                    const isSelected = pet.color === colorOption.color;
                    const isDefault = colorOption.color === DEFAULT_COLOR;
                    
                    return (
                      <motion.button
                        key={colorOption.color}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleColorSelect(colorOption.color)}
                        className={`relative p-4 rounded-2xl transition-all duration-300 ${
                          isSelected
                            ? 'ring-4 ring-purple-500 ring-offset-2 shadow-lg'
                            : 'hover:ring-2 hover:ring-purple-300 hover:shadow-md'
                        } ${isDefault ? 'border-2 border-dashed border-gray-300' : ''}`}
                        style={{ backgroundColor: colorOption.color }}
                      >
                        <div className="aspect-square rounded-full bg-white/30 flex items-center justify-center">
                          {isSelected && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="text-2xl"
                            >
                              ✓
                            </motion.span>
                          )}
                        </div>
                        <p className={`text-xs font-medium mt-2 text-center ${
                          isDefault ? 'text-gray-800 font-bold' : 'text-gray-700'
                        }`}>
                          {colorOption.name}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Em breve */}
              <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl">
                <p className="text-sm text-gray-600 text-center">
                  🎩 Acessórios e roupas em breve!
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
