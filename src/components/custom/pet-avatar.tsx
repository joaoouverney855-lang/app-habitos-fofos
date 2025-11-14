"use client";

import { motion } from "framer-motion";

interface PetAvatarProps {
  mood?: "happy" | "neutral" | "sleepy" | "excited" | "celebrating" | "arms-up";
  energy?: number;
  size?: "small" | "medium" | "large";
  color?: string;
}

export function PetAvatar({ 
  mood = "neutral", 
  energy = 0, 
  size = "medium",
  color = "#A67C52",
}: PetAvatarProps) {
  const sizeClasses = {
    small: "w-32 h-32",
    medium: "w-56 h-56",
    large: "w-72 h-72",
  };

  // Animação suave de respiração
  const breathAnimation = {
    y: [0, -4, 0],
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  // Função para escurecer a cor (para partes mais escuras do corpo)
  const darkenColor = (hex: string, percent: number) => {
    const num = parseInt(hex.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) - amt;
    const G = (num >> 8 & 0x00FF) - amt;
    const B = (num & 0x0000FF) - amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
      (B < 255 ? B < 1 ? 0 : B : 255))
      .toString(16).slice(1);
  };

  const bodyColor = color;
  const darkerBodyColor = darkenColor(color, 15);

  return (
    <div className={`relative ${sizeClasses[size]} flex items-center justify-center`}>
      <motion.div
        animate={breathAnimation}
        className="relative w-full h-full"
      >
        {/* SVG do Macaquinho - LIMPO E HARMONIOSO */}
        <svg
          viewBox="0 0 200 240"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Cauda fofa */}
          <motion.path
            d="M 165 145 Q 190 165 185 190"
            stroke={darkerBodyColor}
            strokeWidth="14"
            fill="none"
            strokeLinecap="round"
            animate={{
              d: [
                "M 165 145 Q 190 165 185 190",
                "M 165 145 Q 195 160 190 185",
                "M 165 145 Q 190 165 185 190",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Perna esquerda */}
          <ellipse
            cx="80"
            cy="185"
            rx="22"
            ry="42"
            fill={bodyColor}
          />
          <ellipse
            cx="80"
            cy="215"
            rx="18"
            ry="13"
            fill="#F5DEB3"
          />

          {/* Perna direita */}
          <ellipse
            cx="120"
            cy="185"
            rx="22"
            ry="42"
            fill={bodyColor}
          />
          <ellipse
            cx="120"
            cy="215"
            rx="18"
            ry="13"
            fill="#F5DEB3"
          />

          {/* Corpo */}
          <ellipse
            cx="100"
            cy="145"
            rx="65"
            ry="70"
            fill={bodyColor}
          />

          {/* Barriga grande e fofa */}
          <ellipse
            cx="100"
            cy="150"
            rx="50"
            ry="56"
            fill="#F5DEB3"
          />

          {/* Braço esquerdo - SIMÉTRICO E ALINHADO */}
          <ellipse
            cx="50"
            cy="145"
            rx="18"
            ry="44"
            fill={bodyColor}
          />
          <circle cx="45" cy="175" r="16" fill="#F5DEB3" />

          {/* Braço direito - SIMÉTRICO E ALINHADO */}
          <ellipse
            cx="150"
            cy="145"
            rx="18"
            ry="44"
            fill={bodyColor}
          />
          <circle cx="155" cy="175" r="16" fill="#F5DEB3" />

          {/* Cabeça grande e super redonda */}
          <circle
            cx="100"
            cy="70"
            r="68"
            fill={bodyColor}
          />

          {/* Orelha esquerda maior e mais fofa */}
          <circle cx="45" cy="52" r="32" fill={bodyColor} />
          <circle cx="45" cy="52" r="20" fill="#F5DEB3" />

          {/* Orelha direita maior e mais fofa */}
          <circle cx="155" cy="52" r="32" fill={bodyColor} />
          <circle cx="155" cy="52" r="20" fill="#F5DEB3" />

          {/* Rosto grande e expressivo */}
          <ellipse
            cx="100"
            cy="78"
            rx="54"
            ry="56"
            fill="#F5DEB3"
          />

          {/* Olho esquerdo - ENORME e super expressivo */}
          <ellipse
            cx="75"
            cy="68"
            rx="23"
            ry="25"
            fill="white"
          />

          {/* Olho direito - ENORME e super expressivo */}
          <ellipse
            cx="125"
            cy="68"
            rx="23"
            ry="25"
            fill="white"
          />

          {/* Pupila esquerda grande */}
          <circle
            cx="75"
            cy="72"
            r="11"
            fill="#2C1810"
          />

          {/* Pupila direita grande */}
          <circle
            cx="125"
            cy="72"
            r="11"
            fill="#2C1810"
          />

          {/* Brilho nos olhos - maior e mais intenso */}
          <circle cx="79" cy="66" r="7" fill="white" opacity="0.95" />
          <circle cx="129" cy="66" r="7" fill="white" opacity="0.95" />
          <circle cx="72" cy="70" r="3.5" fill="white" opacity="0.7" />
          <circle cx="122" cy="70" r="3.5" fill="white" opacity="0.7" />

          {/* Nariz fofo e arredondado */}
          <ellipse
            cx="100"
            cy="92"
            rx="10"
            ry="8"
            fill={darkerBodyColor}
          />

          {/* Boca neutra e amigável */}
          <path
            d="M 83 102 Q 100 108 117 102"
            stroke={darkerBodyColor}
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />

          {/* Bochechas rosadas GRANDES e sempre visíveis */}
          <circle cx="52" cy="84" r="16" fill="#FFB6C1" opacity="0.75" />
          <circle cx="148" cy="84" r="16" fill="#FFB6C1" opacity="0.75" />
        </svg>
      </motion.div>
    </div>
  );
}
