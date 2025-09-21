import React, { useState, useCallback } from 'react';
import { PuzzlePieceIcon } from '../ui/Icons';
import Button from '../ui/Button';

const DISTRACTIONS = [
  "Ouça sua música animada favorita.",
  "Assista a um vídeo engraçado online.",
  "Dê uma caminhada de 5 minutos, prestando atenção ao que vê e ouve.",
  "Beba um copo de água gelada lentamente.",
  "Coma algo que você goste, saboreando cada mordida.",
  "Envie uma mensagem para um amigo ou familiar querido.",
  "Organize uma pequena área, como uma gaveta ou prateleira.",
  "Escreva 3 coisas pelas quais você é grato hoje.",
  "Faça um alongamento simples por 2 minutos.",
  "Jogue um jogo rápido no seu celular.",
  "Leia algumas páginas de um livro ou revista.",
  "Planeje algo pequeno e agradável para amanhã."
];

const QuickDistractions: React.FC = () => {
  const [currentDistraction, setCurrentDistraction] = useState(() => DISTRACTIONS[Math.floor(Math.random() * DISTRACTIONS.length)]);

  const getNewDistraction = useCallback(() => {
    let newDistraction = currentDistraction;
    while (newDistraction === currentDistraction) {
      newDistraction = DISTRACTIONS[Math.floor(Math.random() * DISTRACTIONS.length)];
    }
    setCurrentDistraction(newDistraction);
  }, [currentDistraction]);

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200">
        <div className="flex items-center gap-3 bg-indigo-50 text-indigo-700 p-4 rounded-md mb-4">
            <PuzzlePieceIcon className="h-8 w-8 flex-shrink-0" />
            <p className="font-semibold">{currentDistraction}</p>
        </div>
        <Button onClick={getNewDistraction} variant="secondary">
            Tentar outra distração
        </Button>
    </div>
  );
};

export default QuickDistractions;
