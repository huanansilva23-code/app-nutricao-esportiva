'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import QuizCard from '@/components/custom/QuizCard';
import { QuizData, Sport, Distance, Pace, Climate, Level, Gender } from '@/lib/types';

export default function Home() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [quizData, setQuizData] = useState<Partial<QuizData>>({
    newsletter: true,
  });
  const [selectedDistances, setSelectedDistances] = useState<string[]>([]);

  const updateData = (field: keyof QuizData, value: any) => {
    setQuizData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };

  const handleSubmit = () => {
    // Validações
    if (!quizData.age || quizData.age < 15 || quizData.age > 80) {
      alert('Idade deve estar entre 15 e 80 anos');
      return;
    }
    if (!quizData.weight || quizData.weight < 40 || quizData.weight > 150) {
      alert('Peso deve estar entre 40 e 150 kg');
      return;
    }
    if (!quizData.height || quizData.height < 140 || quizData.height > 220) {
      alert('Altura deve estar entre 140 e 220 cm');
      return;
    }
    if (!quizData.email || !quizData.email.includes('@')) {
      alert('Por favor, insira um email válido');
      return;
    }

    // Salvar no localStorage e redirecionar
    localStorage.setItem('pacenutri-quiz', JSON.stringify(quizData));
    router.push('/resultado');
  };

  const toggleDistance = (distance: string) => {
    setSelectedDistances((prev) => {
      if (prev.includes(distance)) {
        return prev.filter((d) => d !== distance);
      } else {
        return [...prev, distance];
      }
    });
  };

  // Tela inicial
  if (step === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="bg-zinc-900 rounded-3xl shadow-2xl p-8 sm:p-12 max-w-2xl w-full text-center border border-zinc-800">
          <div className="mb-6">
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent mb-3">
              PaceNutri
            </h1>
            <p className="text-lg sm:text-xl text-gray-300">
              Seu plano nutricional personalizado em 2 minutos
            </p>
          </div>
          
          <div className="bg-zinc-800 rounded-2xl p-6 mb-8 border border-zinc-700">
            <p className="text-gray-300 mb-4">
              Descubra o que beber e comer para sua melhor performance
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-sm">
              <span className="bg-zinc-900 border border-zinc-700 text-gray-300 px-4 py-2 rounded-full">🏃 Corrida</span>
              <span className="bg-zinc-900 border border-zinc-700 text-gray-300 px-4 py-2 rounded-full">🚴 Ciclismo</span>
              <span className="bg-zinc-900 border border-zinc-700 text-gray-300 px-4 py-2 rounded-full">🏊 Triatlo</span>
            </div>
          </div>

          <button
            onClick={nextStep}
            className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 text-white font-bold text-lg px-12 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Começar →
          </button>

          <Link 
            href="/comunidade"
            className="mt-4 inline-block text-gray-400 hover:text-orange-500 transition-colors text-sm"
          >
            Ou visite nossa comunidade →
          </Link>
        </div>
      </div>
    );
  }

  // Pergunta 1: Esporte
  if (step === 1) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <QuizCard title="Qual seu esporte?">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { value: 'corrida', icon: '🏃', label: 'Corrida' },
              { value: 'ciclismo', icon: '🚴', label: 'Ciclismo' },
              { value: 'triatlo', icon: '🏊', label: 'Triatlo' },
            ].map((sport) => (
              <button
                key={sport.value}
                onClick={() => {
                  updateData('sport', sport.value as Sport);
                  setSelectedDistances([]); // Reset distâncias ao mudar esporte
                  nextStep();
                }}
                className="bg-zinc-800 hover:bg-gradient-to-r hover:from-orange-400 hover:via-orange-500 hover:to-orange-600 hover:text-white border-2 border-zinc-700 hover:border-orange-500 rounded-2xl p-6 transition-all duration-300 transform hover:scale-105 text-gray-300"
              >
                <div className="text-4xl mb-2">{sport.icon}</div>
                <div className="font-bold text-lg">{sport.label}</div>
              </button>
            ))}
          </div>
        </QuizCard>
      </div>
    );
  }

  // Pergunta 2: Distância
  if (step === 2) {
    // Se for triatlo, mostra múltipla escolha
    if (quizData.sport === 'triatlo') {
      const triatloDistances = [
        { value: 'sprint', label: 'Sprint (750m natação, 20km bike, 5km corrida)' },
        { value: 'olimpico', label: 'Olímpico (1.5km natação, 40km bike, 10km corrida)' },
        { value: 'ironman-70.3', label: 'Ironman 70.3 (1.9km natação, 90km bike, 21km corrida)' },
        { value: 'ironman', label: 'Ironman (3.8km natação, 180km bike, 42km corrida)' },
      ];

      return (
        <div className="min-h-screen bg-white flex items-center justify-center p-4">
          <QuizCard title="Quais distâncias você vai treinar/competir?">
            <p className="text-gray-400 text-center mb-6 text-sm">
              Selecione uma ou mais opções
            </p>
            <div className="space-y-3">
              {triatloDistances.map((distance) => (
                <label
                  key={distance.value}
                  className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                    selectedDistances.includes(distance.value)
                      ? 'bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 border-orange-500 text-white'
                      : 'bg-zinc-800 border-zinc-700 text-gray-300 hover:border-orange-500'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedDistances.includes(distance.value)}
                    onChange={() => toggleDistance(distance.value)}
                    className="w-5 h-5 mt-1 accent-orange-500"
                  />
                  <div className="flex-1">
                    <div className="font-bold text-base">{distance.label}</div>
                  </div>
                </label>
              ))}
            </div>
            <button
              onClick={() => {
                if (selectedDistances.length === 0) {
                  alert('Selecione pelo menos uma distância');
                  return;
                }
                updateData('distance', selectedDistances.join(', '));
                nextStep();
              }}
              className="w-full mt-6 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 text-white font-bold text-lg py-4 rounded-full transition-all duration-300"
            >
              Continuar →
            </button>
          </QuizCard>
        </div>
      );
    }

    // Para corrida e ciclismo, mantém input livre
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <QuizCard title="Qual distância você vai treinar/competir?">
          <div className="mb-4">
            <input
              type="text"
              placeholder={
                quizData.sport === 'corrida' 
                  ? 'Ex: 15km, 21km, 42km' 
                  : 'Ex: 80km, 120km'
              }
              className="w-full text-2xl text-center border-2 border-zinc-700 bg-zinc-800 text-gray-300 rounded-2xl p-6 focus:outline-none focus:border-orange-500 transition-all"
              onChange={(e) => updateData('distance', e.target.value)}
            />
            <p className="text-gray-500 text-center mt-2 text-sm">
              Digite a distância que você vai percorrer
            </p>
          </div>
          <button
            onClick={nextStep}
            className="w-full mt-6 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 text-white font-bold text-lg py-4 rounded-full transition-all duration-300"
          >
            Continuar →
          </button>
        </QuizCard>
      </div>
    );
  }

  // Pergunta 3: Pace/Velocidade
  if (step === 3) {
    const paces: { [key in Sport]: { value: Pace; label: string }[] } = {
      corrida: [
        { value: '7:00-8:00', label: '7:00-8:00 min/km' },
        { value: '6:00-7:00', label: '6:00-7:00 min/km' },
        { value: '5:00-6:00', label: '5:00-6:00 min/km' },
        { value: '4:00-5:00', label: '4:00-5:00 min/km' },
        { value: '<4:00', label: 'Menos de 4:00 min/km' },
      ],
      ciclismo: [
        { value: '<20', label: 'Menos de 20 km/h' },
        { value: '20-25', label: '20-25 km/h' },
        { value: '25-30', label: '25-30 km/h' },
        { value: '30-35', label: '30-35 km/h' },
        { value: '>35', label: 'Mais de 35 km/h' },
      ],
      triatlo: [
        { value: '7:00-8:00', label: '7:00-8:00 min/km (corrida)' },
        { value: '6:00-7:00', label: '6:00-7:00 min/km (corrida)' },
        { value: '5:00-6:00', label: '5:00-6:00 min/km (corrida)' },
        { value: '4:00-5:00', label: '4:00-5:00 min/km (corrida)' },
        { value: '<4:00', label: 'Menos de 4:00 min/km (corrida)' },
      ],
    };

    const currentPaces = paces[quizData.sport as Sport] || paces.corrida;
    const title = quizData.sport === 'corrida' 
      ? 'Qual seu pace médio?' 
      : quizData.sport === 'triatlo'
      ? 'Qual seu pace médio na corrida?'
      : 'Velocidade média?';

    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <QuizCard title={title}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentPaces.map((pace) => (
              <button
                key={pace.value}
                onClick={() => {
                  updateData('pace', pace.value);
                  // Se for triatlo, adiciona pergunta extra para velocidade da bike
                  if (quizData.sport === 'triatlo') {
                    setStep(3.5); // Passo intermediário
                  } else {
                    nextStep();
                  }
                }}
                className="bg-zinc-800 hover:bg-gradient-to-r hover:from-orange-400 hover:via-orange-500 hover:to-orange-600 hover:text-white border-2 border-zinc-700 hover:border-orange-500 rounded-2xl p-5 transition-all duration-300 transform hover:scale-105 font-bold text-gray-300"
              >
                {pace.label}
              </button>
            ))}
          </div>
        </QuizCard>
      </div>
    );
  }

  // Pergunta 3.5: Velocidade da bike (apenas para triatlo)
  if (step === 3.5) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <QuizCard title="Velocidade média na bicicleta?">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { value: '<20', label: 'Menos de 20 km/h' },
              { value: '20-25', label: '20-25 km/h' },
              { value: '25-30', label: '25-30 km/h' },
              { value: '30-35', label: '30-35 km/h' },
              { value: '>35', label: 'Mais de 35 km/h' },
            ].map((speed) => (
              <button
                key={speed.value}
                onClick={() => {
                  updateData('bikeSpeed', speed.value);
                  setStep(4); // Vai para próxima pergunta
                }}
                className="bg-zinc-800 hover:bg-gradient-to-r hover:from-orange-400 hover:via-orange-500 hover:to-orange-600 hover:text-white border-2 border-zinc-700 hover:border-orange-500 rounded-2xl p-5 transition-all duration-300 transform hover:scale-105 font-bold text-gray-300"
              >
                {speed.label}
              </button>
            ))}
          </div>
        </QuizCard>
      </div>
    );
  }

  // Pergunta 4: Idade
  if (step === 4) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <QuizCard title="Quantos anos você tem?">
          <input
            type="number"
            placeholder="Ex: 32"
            min="15"
            max="80"
            className="w-full text-2xl text-center border-2 border-zinc-700 bg-zinc-800 text-gray-300 rounded-2xl p-6 focus:outline-none focus:border-orange-500 transition-all"
            onChange={(e) => updateData('age', parseInt(e.target.value))}
          />
          <button
            onClick={nextStep}
            className="w-full mt-6 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 text-white font-bold text-lg py-4 rounded-full transition-all duration-300"
          >
            Continuar →
          </button>
        </QuizCard>
      </div>
    );
  }

  // Pergunta 5: Peso
  if (step === 5) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <QuizCard title="Seu peso atual:">
          <input
            type="number"
            placeholder="Ex: 70"
            min="40"
            max="150"
            className="w-full text-2xl text-center border-2 border-zinc-700 bg-zinc-800 text-gray-300 rounded-2xl p-6 focus:outline-none focus:border-orange-500 transition-all"
            onChange={(e) => updateData('weight', parseInt(e.target.value))}
          />
          <p className="text-gray-500 text-center mt-2">kg</p>
          <button
            onClick={nextStep}
            className="w-full mt-6 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 text-white font-bold text-lg py-4 rounded-full transition-all duration-300"
          >
            Continuar →
          </button>
        </QuizCard>
      </div>
    );
  }

  // Pergunta 6: Altura
  if (step === 6) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <QuizCard title="Sua altura:">
          <input
            type="number"
            placeholder="Ex: 175"
            min="140"
            max="220"
            className="w-full text-2xl text-center border-2 border-zinc-700 bg-zinc-800 text-gray-300 rounded-2xl p-6 focus:outline-none focus:border-orange-500 transition-all"
            onChange={(e) => updateData('height', parseInt(e.target.value))}
          />
          <p className="text-gray-500 text-center mt-2">cm</p>
          <button
            onClick={nextStep}
            className="w-full mt-6 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 text-white font-bold text-lg py-4 rounded-full transition-all duration-300"
          >
            Continuar →
          </button>
        </QuizCard>
      </div>
    );
  }

  // Pergunta 7: Gênero
  if (step === 7) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <QuizCard title="Gênero:">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { value: 'masculino', label: 'Masculino' },
              { value: 'feminino', label: 'Feminino' },
              { value: 'outro', label: 'Outro' },
            ].map((gender) => (
              <button
                key={gender.value}
                onClick={() => {
                  updateData('gender', gender.value as Gender);
                  nextStep();
                }}
                className="bg-zinc-800 hover:bg-gradient-to-r hover:from-orange-400 hover:via-orange-500 hover:to-orange-600 hover:text-white border-2 border-zinc-700 hover:border-orange-500 rounded-2xl p-6 transition-all duration-300 transform hover:scale-105 font-bold text-gray-300"
              >
                {gender.label}
              </button>
            ))}
          </div>
        </QuizCard>
      </div>
    );
  }

  // Pergunta 8: Clima
  if (step === 8) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <QuizCard title="Como vai estar o clima no dia?">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { value: 'frio', icon: '❄️', label: 'Frio', temp: '<15°C' },
              { value: 'ameno', icon: '🌤️', label: 'Ameno', temp: '15-25°C' },
              { value: 'calor', icon: '☀️', label: 'Calor', temp: '25-30°C' },
              { value: 'muito-quente', icon: '🔥', label: 'Muito quente', temp: '>30°C' },
            ].map((climate) => (
              <button
                key={climate.value}
                onClick={() => {
                  updateData('climate', climate.value as Climate);
                  nextStep();
                }}
                className="bg-zinc-800 hover:bg-gradient-to-r hover:from-orange-400 hover:via-orange-500 hover:to-orange-600 hover:text-white border-2 border-zinc-700 hover:border-orange-500 rounded-2xl p-6 transition-all duration-300 transform hover:scale-105 text-gray-300"
              >
                <div className="text-3xl mb-2">{climate.icon}</div>
                <div className="font-bold text-lg">{climate.label}</div>
                <div className="text-sm text-gray-500">{climate.temp}</div>
              </button>
            ))}
          </div>
        </QuizCard>
      </div>
    );
  }

  // Pergunta 9: Nível
  if (step === 9) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <QuizCard title="Qual seu nível?">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { value: 'iniciante', icon: '🐣', label: 'Iniciante' },
              { value: 'intermediario', icon: '🏃', label: 'Intermediário' },
              { value: 'avancado', icon: '🏆', label: 'Avançado' },
              { value: 'profissional', icon: '💪', label: 'Profissional' },
            ].map((level) => (
              <button
                key={level.value}
                onClick={() => {
                  updateData('level', level.value as Level);
                  nextStep();
                }}
                className="bg-zinc-800 hover:bg-gradient-to-r hover:from-orange-400 hover:via-orange-500 hover:to-orange-600 hover:text-white border-2 border-zinc-700 hover:border-orange-500 rounded-2xl p-6 transition-all duration-300 transform hover:scale-105 text-gray-300"
              >
                <div className="text-3xl mb-2">{level.icon}</div>
                <div className="font-bold text-sm">{level.label}</div>
              </button>
            ))}
          </div>
        </QuizCard>
      </div>
    );
  }

  // Pergunta 10: Email
  if (step === 10) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <QuizCard title="Quase lá! Deixe seu email para receber o plano:">
          <div className="mb-4">
            <div className="text-4xl text-center mb-4">📧</div>
            <input
              type="email"
              placeholder="seu@email.com"
              className="w-full text-lg text-center border-2 border-zinc-700 bg-zinc-800 text-gray-300 rounded-2xl p-4 focus:outline-none focus:border-orange-500 transition-all"
              onChange={(e) => updateData('email', e.target.value)}
            />
          </div>
          
          <label className="flex items-center gap-3 bg-zinc-800 border border-zinc-700 p-4 rounded-xl cursor-pointer hover:bg-zinc-700 transition-all">
            <input
              type="checkbox"
              defaultChecked
              className="w-5 h-5 accent-orange-500"
              onChange={(e) => updateData('newsletter', e.target.checked)}
            />
            <span className="text-gray-300">Quero receber dicas gratuitas</span>
          </label>

          <button
            onClick={handleSubmit}
            className="w-full mt-6 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 text-white font-bold text-lg py-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Gerar Meu Plano →
          </button>
        </QuizCard>
      </div>
    );
  }

  return null;
}
