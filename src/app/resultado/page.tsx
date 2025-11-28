'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ResultCard from '@/components/custom/ResultCard';
import { QuizData, NutritionPlan } from '@/lib/types';
import { generateNutritionPlan } from '@/lib/calculations';
import { Clock, Circle, Flame, Battery } from 'lucide-react';

export default function ResultadoPage() {
  const router = useRouter();
  const [plan, setPlan] = useState<NutritionPlan | null>(null);
  const [quizData, setQuizData] = useState<QuizData | null>(null);

  useEffect(() => {
    const data = localStorage.getItem('pacenutri-quiz');
    if (!data) {
      router.push('/');
      return;
    }

    const parsedData = JSON.parse(data) as QuizData;
    setQuizData(parsedData);
    const generatedPlan = generateNutritionPlan(parsedData);
    setPlan(generatedPlan);
  }, [router]);

  if (!plan || !quizData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-2xl text-gray-700">Gerando seu plano...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#FF6B35] mb-3">
            Seu Plano Está Pronto! 🎉
          </h1>
          <p className="text-lg text-gray-700">
            Preparamos tudo para você arrasar na sua {quizData.sport}!
          </p>
        </div>

        {/* Seção 1: Resumo */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📊 Resumo da Atividade</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white border-2 border-gray-200 rounded-2xl shadow-lg p-6 text-center hover:border-[#FF6B35] transition-all duration-300">
              <div className="flex justify-center mb-3">
                <Clock className="w-10 h-10 text-[#FF6B35]" strokeWidth={1.5} />
              </div>
              <div className="text-sm text-gray-600 mb-1">Duração</div>
              <div className="text-2xl font-bold text-[#FF6B35]">{plan.summary.duration}</div>
            </div>
            <div className="bg-white border-2 border-gray-200 rounded-2xl shadow-lg p-6 text-center hover:border-blue-500 transition-all duration-300">
              <div className="flex justify-center mb-3">
                <Circle className="w-10 h-10 text-blue-500" strokeWidth={1.5} />
              </div>
              <div className="text-sm text-gray-600 mb-1">Hidratação</div>
              <div className="text-2xl font-bold text-blue-500">{plan.summary.totalWater}ml</div>
            </div>
            <div className="bg-white border-2 border-gray-200 rounded-2xl shadow-lg p-6 text-center hover:border-amber-500 transition-all duration-300">
              <div className="flex justify-center mb-3">
                <Flame className="w-10 h-10 text-amber-500" strokeWidth={1.5} />
              </div>
              <div className="text-sm text-gray-600 mb-1">Carboidrato</div>
              <div className="text-2xl font-bold text-amber-500">{plan.summary.totalCarbs}g</div>
            </div>
            <div className="bg-white border-2 border-gray-200 rounded-2xl shadow-lg p-6 text-center hover:border-gray-500 transition-all duration-300">
              <div className="flex justify-center mb-3">
                <Battery className="w-10 h-10 text-gray-500" strokeWidth={1.5} />
              </div>
              <div className="text-sm text-gray-600 mb-1">Sódio</div>
              <div className="text-2xl font-bold text-gray-500">{plan.summary.totalSodium}mg</div>
            </div>
          </div>
        </div>

        {/* Seção 2: 1 Dia Antes */}
        <ResultCard icon="📅" title="1 Dia Antes" className="mb-8">
          <div className="space-y-4">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <div className="font-bold text-gray-800 mb-2">☕ Café da manhã (7h)</div>
              <p className="text-gray-700">{plan.dayBefore.breakfast}</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <div className="font-bold text-gray-800 mb-2">🍽️ Almoço (12h)</div>
              <p className="text-gray-700">{plan.dayBefore.lunch}</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <div className="font-bold text-gray-800 mb-2">🥪 Lanche (16h)</div>
              <p className="text-gray-700">{plan.dayBefore.snack}</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <div className="font-bold text-gray-800 mb-2">🌙 Jantar (19h)</div>
              <p className="text-gray-700">{plan.dayBefore.dinner}</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-4">
              <div className="font-bold text-blue-700 mb-2">💧 Hidratação</div>
              <p className="text-blue-600">Beba {plan.dayBefore.hydration}L de água ao longo do dia</p>
            </div>
          </div>
        </ResultCard>

        {/* Seção 3: Dia da Prova - Antes */}
        <ResultCard icon="🌅" title="Dia da Prova - ANTES" className="mb-8">
          <div className="space-y-4">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <div className="font-bold text-gray-800 mb-2">⏰ 3 horas antes</div>
              <p className="text-gray-700">{plan.beforeRace.threeHoursBefore}</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <div className="font-bold text-gray-800 mb-2">⏰ 1h30 antes</div>
              <p className="text-gray-700">{plan.beforeRace.oneHourBefore}</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <div className="font-bold text-gray-800 mb-2">⏰ 30 minutos antes</div>
              <p className="text-gray-700">{plan.beforeRace.thirtyMinBefore}</p>
            </div>
          </div>
        </ResultCard>

        {/* Seção 4: Durante (Principal) */}
        <ResultCard icon="🏃" title="DURANTE a Atividade" className="mb-8">
          <p className="text-gray-700 mb-6">
            Siga este cronograma para manter sua energia e hidratação ideais:
          </p>
          <div className="space-y-3">
            {plan.during.map((checkpoint, index) => (
              <div key={index} className="bg-gray-50 border-l-4 border-[#FF6B35] rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-bold text-gray-800">
                    {checkpoint.km ? `Km ${checkpoint.km}` : checkpoint.time}
                  </div>
                  <div className="text-sm text-gray-600">{checkpoint.time}</div>
                </div>
                <p className="text-gray-700">{checkpoint.description}</p>
                {checkpoint.sodium > 0 && (
                  <p className="text-sm text-gray-600 mt-1">+ {checkpoint.sodium}mg de sódio (isotônico)</p>
                )}
              </div>
            ))}
          </div>
          <div className="mt-6 bg-amber-50 border-2 border-amber-300 rounded-xl p-4">
            <p className="text-amber-700 font-bold">💡 Dica importante:</p>
            <p className="text-amber-600 mt-1">
              Não espere sentir sede ou fome! Siga o cronograma mesmo se não sentir necessidade no momento.
            </p>
          </div>
        </ResultCard>

        {/* Seção 5: Depois */}
        <ResultCard icon="🎯" title="DEPOIS da Atividade" className="mb-8">
          <div className="space-y-4">
            <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4">
              <div className="font-bold text-green-700 mb-2">⚡ Imediato (0-30min)</div>
              <p className="text-green-600">{plan.after.immediate}</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <div className="font-bold text-gray-800 mb-2">🍽️ 1 hora depois</div>
              <p className="text-gray-700">{plan.after.oneHourAfter}</p>
            </div>
            <div className="bg-blue-50 border border-blue-300 rounded-xl p-4">
              <div className="font-bold text-blue-700 mb-2">📆 Próximos dias</div>
              <p className="text-blue-600">{plan.after.nextDays}</p>
            </div>
          </div>
        </ResultCard>

        {/* Seção 6: Lista de Compras */}
        <ResultCard icon="🛒" title="Lista de Compras" className="mb-8">
          <div className="space-y-2 mb-4">
            {plan.shoppingList.map((item, index) => (
              <label key={index} className="flex items-center gap-3 bg-gray-50 border border-gray-200 p-3 rounded-xl cursor-pointer hover:bg-gray-100 transition-all">
                <input type="checkbox" className="w-5 h-5 accent-[#FF6B35]" />
                <span className="text-gray-800">{item.item}</span>
              </label>
            ))}
          </div>
          <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-green-700">💰 Custo estimado:</span>
              <span className="text-2xl font-bold text-green-600">R$ {plan.estimatedCost}</span>
            </div>
          </div>
        </ResultCard>

        {/* Seção 7: CTA Premium */}
        <div className="bg-gradient-to-r from-[#FF6B35] to-[#ff5722] rounded-3xl shadow-2xl p-8 text-white text-center mb-8">
          <h3 className="text-3xl font-bold mb-4">Gostou do seu plano? 🚀</h3>
          <p className="text-lg mb-6">
            Por apenas <span className="text-4xl font-bold">R$ 19,90/mês</span> ou <span className="text-4xl font-bold">R$ 79,90/ano</span> tenha:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-left">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <span>Planos ilimitados</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <span>50+ receitas exclusivas</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <span>Comunidade VIP</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <span>Suporte prioritário</span>
            </div>
          </div>
          <button className="bg-white text-[#FF6B35] font-bold text-xl px-12 py-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
            Teste Grátis 7 Dias →
          </button>
        </div>

        {/* Botões de ação */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <button
            onClick={() => router.push('/')}
            className="flex-1 bg-white border-2 border-[#FF6B35] text-[#FF6B35] font-bold py-4 rounded-full transition-all duration-300 hover:bg-gray-50"
          >
            ← Fazer Novo Plano
          </button>
          <button className="flex-1 bg-[#FF6B35] hover:bg-[#ff5722] text-white font-bold py-4 rounded-full transition-all duration-300">
            📥 Baixar PDF
          </button>
        </div>
      </div>
    </div>
  );
}
