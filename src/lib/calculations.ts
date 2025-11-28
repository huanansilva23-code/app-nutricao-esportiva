import { QuizData, NutritionPlan, Checkpoint } from './types';

// Converte pace/velocidade para minutos por km
function getPaceInMinPerKm(sport: string, pace: string): number {
  if (sport === 'corrida') {
    const paceMap: { [key: string]: number } = {
      '7:00-8:00': 7.5,
      '6:00-7:00': 6.5,
      '5:00-6:00': 5.5,
      '4:00-5:00': 4.5,
      '<4:00': 3.5,
    };
    return paceMap[pace] || 6;
  } else {
    // Ciclismo/Triatlo - converter km/h para min/km
    const speedMap: { [key: string]: number } = {
      '<20': 3.0, // 20 km/h = 3 min/km
      '20-25': 2.5,
      '25-30': 2.2,
      '30-35': 1.9,
      '>35': 1.6,
    };
    return speedMap[pace] || 2.5;
  }
}

// Converte distância para km
function getDistanceInKm(distance: string): number {
  const distanceMap: { [key: string]: number } = {
    '5km': 5,
    '10km': 10,
    '21km': 21,
    '42km': 42,
    '50km+': 50,
    '<50km': 40,
    '50-100km': 75,
    '100-150km': 125,
    '150km+': 160,
    'sprint': 25, // 750m natação + 20km bike + 5km corrida
    'olimpico': 51.5,
    '70.3': 113,
    'ironman': 226,
  };
  return distanceMap[distance] || 10;
}

// Calcula duração total em minutos
function calculateDuration(sport: string, distance: string, pace: string): number {
  const km = getDistanceInKm(distance);
  const minPerKm = getPaceInMinPerKm(sport, pace);
  return Math.round(km * minPerKm);
}

// Formata duração em horas e minutos
function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}min`;
  return `${hours}h${mins > 0 ? mins + 'min' : ''}`;
}

// Calcula hidratação
function calculateHydration(weight: number, climate: string, durationMinutes: number): number {
  const basePerHour = weight * 8; // ml/hora
  
  let adjustment = 1;
  if (climate === 'frio') adjustment = 0.8;
  else if (climate === 'calor') adjustment = 1.3;
  else if (climate === 'muito-quente') adjustment = 1.5;
  
  const hours = durationMinutes / 60;
  return Math.round(basePerHour * adjustment * hours);
}

// Calcula carboidratos por hora
function calculateCarbsPerHour(durationMinutes: number): number {
  const hours = durationMinutes / 60;
  if (hours < 1) return 0;
  if (hours < 2) return 30;
  if (hours < 3) return 60;
  return 75; // 60-90g/h para >3h
}

// Calcula sódio por hora
function calculateSodiumPerHour(climate: string): number {
  let base = 400;
  if (climate === 'calor') base += 200;
  if (climate === 'muito-quente') base += 400;
  return base;
}

// Gera checkpoints durante a atividade
function generateCheckpoints(
  sport: string,
  distance: string,
  pace: string,
  weight: number,
  climate: string
): Checkpoint[] {
  const durationMinutes = calculateDuration(sport, distance, pace);
  const totalKm = getDistanceInKm(distance);
  const carbsPerHour = calculateCarbsPerHour(durationMinutes);
  const sodiumPerHour = calculateSodiumPerHour(climate);
  const waterPerHour = (weight * 8 * (climate === 'frio' ? 0.8 : climate === 'calor' ? 1.3 : climate === 'muito-quente' ? 1.5 : 1));
  
  const checkpoints: Checkpoint[] = [];
  const intervalMinutes = 25; // checkpoint a cada 25 minutos
  
  for (let time = intervalMinutes; time < durationMinutes; time += intervalMinutes) {
    const hours = time / 60;
    const kmProgress = (time / durationMinutes) * totalKm;
    
    const water = Math.round((waterPerHour / 60) * intervalMinutes);
    const carbs = Math.round((carbsPerHour / 60) * intervalMinutes);
    const sodium = Math.round((sodiumPerHour / 60) * intervalMinutes);
    
    let description = '';
    if (carbs > 0) {
      const gels = Math.ceil(carbs / 25);
      description = `${gels} gel${gels > 1 ? 's' : ''} (${carbs}g) + ${water}ml de água`;
    } else {
      description = `${water}ml de água`;
    }
    
    checkpoints.push({
      time: formatDuration(time),
      km: Math.round(kmProgress * 10) / 10,
      water,
      carbs,
      sodium,
      description,
    });
  }
  
  return checkpoints;
}

// Gera plano nutricional completo
export function generateNutritionPlan(data: QuizData): NutritionPlan {
  const durationMinutes = calculateDuration(data.sport, data.distance, data.pace);
  const totalWater = calculateHydration(data.weight, data.climate, durationMinutes);
  const carbsPerHour = calculateCarbsPerHour(durationMinutes);
  const totalCarbs = Math.round(carbsPerHour * (durationMinutes / 60));
  const sodiumPerHour = calculateSodiumPerHour(data.climate);
  const totalSodium = Math.round(sodiumPerHour * (durationMinutes / 60));
  
  const checkpoints = generateCheckpoints(data.sport, data.distance, data.pace, data.weight, data.climate);
  
  // Lista de compras
  const gels = Math.ceil(totalCarbs / 25);
  const isotonicSachets = Math.ceil(totalWater / 500);
  
  return {
    summary: {
      duration: formatDuration(durationMinutes),
      totalWater,
      totalCarbs,
      totalSodium,
    },
    dayBefore: {
      breakfast: 'Pão integral com queijo branco, 1 banana, suco de laranja natural. Evite fibras em excesso.',
      lunch: 'Arroz, frango grelhado, batata doce, salada leve. Hidrate-se bem durante o dia.',
      snack: 'Iogurte natural com granola e mel, ou sanduíche natural.',
      dinner: 'Macarrão integral com molho de tomate caseiro, peito de peru, legumes cozidos. Jantar leve e cedo (até 19h).',
      hydration: 2.5,
    },
    beforeRace: {
      threeHoursBefore: 'Refeição leve: pão branco com geleia, 1 banana, café ou chá. Total: 60-80g de carboidratos.',
      oneHourBefore: '1 gel de carboidrato + 200ml de água. Comece a ativar o sistema digestivo.',
      thirtyMinBefore: 'Últimos goles de água (100-150ml). Não exagere para evitar desconforto.',
    },
    during: checkpoints,
    after: {
      immediate: 'Nos primeiros 30min: bebida de recuperação com carboidrato + proteína (proporção 3:1). Exemplo: 1 banana + 200ml de leite com achocolatado.',
      oneHourAfter: 'Refeição completa: arroz, frango/peixe, batata, salada, suco natural. Seu corpo está em janela anabólica!',
      nextDays: 'Mantenha hidratação elevada (3L/dia), priorize carboidratos complexos e proteínas magras. Durma bem para recuperação muscular.',
    },
    shoppingList: [
      { item: `${gels} géis de carboidrato (25g cada)`, checked: false },
      { item: `${isotonicSachets} sachês de isotônico`, checked: false },
      { item: '2-3 bananas', checked: false },
      { item: 'Pão integral e pão branco', checked: false },
      { item: 'Geleia de frutas', checked: false },
      { item: 'Frango/peixe', checked: false },
      { item: 'Batata doce e batata comum', checked: false },
      { item: 'Arroz e macarrão integral', checked: false },
      { item: 'Iogurte natural', checked: false },
      { item: 'Frutas variadas', checked: false },
    ],
    estimatedCost: Math.round(gels * 4.5 + isotonicSachets * 2.8 + 35),
  };
}
