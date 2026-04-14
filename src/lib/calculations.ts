import type { UserSettings, DailyRecord } from '../types';

// Fórmula Mifflin-St Jeor (2024) - Mais precisa que Harris-Benedict
export function calculateTMB(settings: UserSettings): number {
  const { sex, age, height, weight } = settings;
  
  if (sex === 'M') {
    // Homem: (10 × peso) + (6.25 × altura) - (5 × idade) + 5
    return (10 * weight) + (6.25 * height) - (5 * age) + 5;
  } else {
    // Mulher: (10 × peso) + (6.25 × altura) - (5 × idade) - 161
    return (10 * weight) + (6.25 * height) - (5 * age) - 161;
  }
}

// Fator de atividade baseado em níveis
export function getActivityFactor(level: number): number {
  switch (level) {
    case 1: return 1.2;  // Sedentário
    case 2: return 1.375; // Leve (1-3 dias/semana)
    case 3: return 1.55;  // Moderado (3-5 dias/semana)
    case 4: return 1.725; // Ativo (6-7 dias/semana)
    case 5: return 1.9;   // Muito ativo (2x/dia)
    default: return 1.2;
  }
}

// TDEE = TMB × Fator de Atividade
export function calculateTDEE(tmb: number, activityLevel: number): number {
  return tmb * getActivityFactor(activityLevel);
}

// Cálculo de gasto com exercício (MET × peso × horas)
export function calculateExerciseExpenditure(
  met: number,
  weight: number,
  hours: number,
  minutes: number
): number {
  const totalHours = hours + minutes / 60;
  return met * weight * totalHours;
}

// TEF (Thermic Effect of Food) - 10% da ingestão
export function calculateTEF(caloriesIntake: number, tef: number): number {
  return (caloriesIntake * tef) / 100;
}

// Gasto total diário
export function calculateDailyExpenditure(
  tmb: number,
  neat: number,
  exerciseExpenditure: number,
  tef: number
): number {
  return tmb + neat + exerciseExpenditure + tef;
}

// Balanço energético
export function calculateBalance(intake: number, expenditure: number): number {
  return intake - expenditure;
}

// Resumo de período
export function calculatePeriodSummary(
  records: DailyRecord[],
  days: number
): {
  totalIntake: number;
  totalExpenditure: number;
  totalBalance: number;
  averageDaily: number;
} {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  
  const filtered = records.filter(r => new Date(r.date) >= cutoffDate);
  
  const totalIntake = filtered.reduce((sum, r) => sum + r.caloriesIntake, 0);
  const totalExpenditure = filtered.reduce((sum, r) => sum + r.totalExpenditure, 0);
  const totalBalance = totalIntake - totalExpenditure;
  const averageDaily = filtered.length > 0 ? totalBalance / filtered.length : 0;
  
  return {
    totalIntake,
    totalExpenditure,
    totalBalance,
    averageDaily,
  };
}
