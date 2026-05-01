import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CustomizationPanelProps {
  character: {
    hair: string;
    eyes: string;
    outfit: string;
    accessory: string;
    mood: string;
    theme: string;
  };
  onCharacterUpdate: (key: string, value: string) => void;
}

/**
 * CustomizationPanel Component
 * Left panel with character customization options
 * Design: Rounded cards with pastel colors and smooth interactions
 */

export default function CustomizationPanel({
  character,
  onCharacterUpdate,
}: CustomizationPanelProps) {
  const options = {
    hair: [
      { value: "pastel-pink", label: "Rosa Pastel" },
      { value: "lavender", label: "Lavanda" },
      { value: "mint", label: "Menta" },
      { value: "peach", label: "Pêssego" },
      { value: "sky-blue", label: "Azul Céu" },
      { value: "cream", label: "Creme" },
    ],
    eyes: [
      { value: "sky-blue", label: "Azul Céu" },
      { value: "purple", label: "Roxo" },
      { value: "green", label: "Verde" },
      { value: "amber", label: "Âmbar" },
      { value: "pink", label: "Rosa" },
      { value: "mint", label: "Menta" },
    ],
    outfit: [
      { value: "magical-sailor-uniform", label: "Marinheira" },
      { value: "cozy-sweater", label: "Suéter" },
      { value: "fairy-dress", label: "Fada" },
      { value: "tech-wear", label: "Tech Wear" },
      { value: "school-uniform", label: "Escolar" },
      { value: "princess-dress", label: "Princesa" },
    ],
    accessory: [
      { value: "giant-bow", label: "Laço Gigante" },
      { value: "bunny-ears", label: "Orelhas Coelho" },
      { value: "glasses", label: "Óculos" },
      { value: "wand", label: "Varinha" },
      { value: "crown", label: "Coroa" },
      { value: "cat-ears", label: "Orelhas Gato" },
      { value: "headphones", label: "Fones" },
      { value: "flower-crown", label: "Coroa Flores" },
    ],
    mood: [
      { value: "cheerful", label: "Alegre" },
      { value: "dreamy", label: "Sonhador" },
      { value: "excited", label: "Animado" },
      { value: "peaceful", label: "Tranquilo" },
      { value: "shy", label: "Tímido" },
      { value: "cool", label: "Descolado" },
    ],
    theme: [
      { value: "galaxy", label: "Galáxia" },
      { value: "candy", label: "Doces" },
      { value: "ocean", label: "Oceano" },
      { value: "forest", label: "Floresta" },
      { value: "sunset", label: "Pôr do Sol" },
      { value: "winter", label: "Inverno" },
    ],
  };

  const categoryColors = {
    hair: "text-pastel-pink",
    eyes: "text-pastel-blue",
    outfit: "text-pastel-peach",
    accessory: "text-pastel-lavender",
    mood: "text-pastel-mint",
    theme: "text-pastel-pink",
  };

  const categoryLabels = {
    hair: "Cabelo",
    eyes: "Olhos",
    outfit: "Roupa",
    accessory: "Acessório",
    mood: "Humor",
    theme: "Tema",
  };

  return (
    <div className="h-full rounded-3xl border-4 border-pastel-pink bg-white shadow-lg p-6 overflow-y-auto flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Sparkles size={24} className="text-pastel-pink" />
        <h2 className="font-bold text-xl text-text-dark">CUSTOMIZAR</h2>
      </div>

      {/* Customization Categories */}
      {Object.entries(options).map(([category, items]) => (
        <div key={category} className="flex flex-col gap-2">
          <label
            className={`font-bold text-xs uppercase tracking-wide ${
              categoryColors[category as keyof typeof categoryColors]
            }`}
          >
            {categoryLabels[category as keyof typeof categoryLabels]}
          </label>

          <div className="grid grid-cols-2 gap-1.5">
            {items.map((item) => (
              <button
                key={item.value}
                onClick={() => onCharacterUpdate(category, item.value)}
                className={`px-2 py-1.5 rounded-lg text-xs font-semibold transition-all text-center ${
                  character[category as keyof typeof character] === item.value
                    ? "bg-pastel-pink text-white shadow-md scale-105"
                    : "bg-gray-100 text-text-dark hover:bg-gray-200"
                }`}
                title={item.label}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* Create Art Button */}
      <Button
        className="w-full mt-auto bg-gradient-to-r from-pastel-blue to-pastel-blue hover:shadow-lg hover:scale-105 transition-all text-white font-bold py-2 rounded-full border-0 gap-2 text-sm"
      >
        <Sparkles size={16} />
        CRIAR ARTE
      </Button>
    </div>
  );
}
