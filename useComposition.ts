import { Heart } from "lucide-react";

interface CreativeTipsPanelProps {
  character: {
    hair: string;
    eyes: string;
    outfit: string;
    accessory: string;
    mood: string;
    theme: string;
  };
}

/**
 * CreativeTipsPanel Component
 * Right panel with creative tips and inspiration
 * Design: Pastel cards with motivational quotes and style suggestions
 */

export default function CreativeTipsPanel({
  character,
}: CreativeTipsPanelProps) {
  const tips = [
    "Cada personagem que você gera é uma sentença para uma nova história. Tente mudar o tema para ver resultados inesperados!",
    "Não existe escolha errada! Combine características que parecem não combinar e descubra combinações únicas.",
    "Salve seus personagens favoritos para criar uma galeria pessoal de inspiração.",
    "Use a paleta de cores do personagem como referência para seu próprio desenho.",
  ];

  const styleChecks = [
    { color: "bg-pastel-pink", label: "Rosa" },
    { color: "bg-pastel-blue", label: "Azul" },
    { color: "bg-pastel-peach", label: "Pêssego" },
  ];

  const randomTip = tips[Math.floor(Math.random() * tips.length)];

  return (
    <div className="h-full rounded-3xl border-4 border-pastel-pink bg-white shadow-lg p-6 overflow-y-auto flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Heart size={24} className="text-pastel-pink fill-pastel-pink" />
        <h2 className="font-bold text-xl text-text-dark">DICA CRIATIVA</h2>
      </div>

      {/* Tip Card */}
      <div className="rounded-2xl bg-gradient-to-br from-pastel-lavender/20 to-pastel-pink/20 border-2 border-pastel-lavender p-4 flex flex-col gap-3">
        <Heart size={20} className="text-pastel-pink fill-pastel-pink" />
        <p className="text-sm text-text-dark italic leading-relaxed">
          "{randomTip}"
        </p>
      </div>

      {/* Character Info */}
      <div className="flex flex-col gap-3">
        <h3 className="font-bold text-sm text-text-dark uppercase">
          Seu Personagem
        </h3>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-text-light">Cabelo:</span>
            <span className="font-semibold text-text-dark capitalize">
              {character.hair}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-light">Olhos:</span>
            <span className="font-semibold text-text-dark capitalize">
              {character.eyes}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-light">Roupa:</span>
            <span className="font-semibold text-text-dark capitalize">
              {character.outfit}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-light">Acessório:</span>
            <span className="font-semibold text-text-dark capitalize">
              {character.accessory}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-light">Humor:</span>
            <span className="font-semibold text-text-dark capitalize">
              {character.mood}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-light">Tema:</span>
            <span className="font-semibold text-text-dark capitalize">
              {character.theme}
            </span>
          </div>
        </div>
      </div>

      {/* Style Check */}
      <div className="flex flex-col gap-3">
        <h3 className="font-bold text-sm text-text-dark uppercase">
          Style Check
        </h3>
        <div className="flex gap-2">
          {styleChecks.map((check) => (
            <div
              key={check.label}
              className={`flex-1 h-12 rounded-lg ${check.color} shadow-md flex items-center justify-center`}
              title={check.label}
            />
          ))}
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Footer Message */}
      <div className="text-center text-xs text-text-light italic">
        Cada geração é uma nova oportunidade de criar ✨
      </div>
    </div>
  );
}
