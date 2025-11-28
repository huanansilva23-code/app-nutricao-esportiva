// Tipos do PaceNutri

export type Sport = 'corrida' | 'ciclismo' | 'triatlo';

export type Distance = 
  | '5km' | '10km' | '21km' | '42km' | '50km+'
  | '<50km' | '50-100km' | '100-150km' | '150km+'
  | 'sprint' | 'olimpico' | '70.3' | 'ironman';

export type Pace = 
  | '7:00-8:00' | '6:00-7:00' | '5:00-6:00' | '4:00-5:00' | '<4:00'
  | '<20' | '20-25' | '25-30' | '30-35' | '>35';

export type Climate = 'frio' | 'ameno' | 'calor' | 'muito-quente';

export type Level = 'iniciante' | 'intermediario' | 'avancado' | 'profissional';

export type Gender = 'masculino' | 'feminino' | 'outro';

export interface QuizData {
  sport: Sport;
  distance: Distance;
  pace: Pace;
  age: number;
  weight: number;
  height: number;
  gender: Gender;
  climate: Climate;
  level: Level;
  email: string;
  newsletter: boolean;
}

export interface Checkpoint {
  time: string;
  km?: number;
  water: number;
  carbs: number;
  sodium: number;
  description: string;
}

export interface NutritionPlan {
  summary: {
    duration: string;
    totalWater: number;
    totalCarbs: number;
    totalSodium: number;
  };
  dayBefore: {
    breakfast: string;
    lunch: string;
    snack: string;
    dinner: string;
    hydration: number;
  };
  beforeRace: {
    threeHoursBefore: string;
    oneHourBefore: string;
    thirtyMinBefore: string;
  };
  during: Checkpoint[];
  after: {
    immediate: string;
    oneHourAfter: string;
    nextDays: string;
  };
  shoppingList: {
    item: string;
    checked: boolean;
  }[];
  estimatedCost: number;
}
