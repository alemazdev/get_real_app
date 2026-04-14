import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { DailyRecord as DailyRecordType, UserSettings } from '../types';
import { EXERCISES } from '../data/exercises';
import {
  calculateExerciseExpenditure,
  calculateTEF,
  calculateDailyExpenditure,
  calculateBalance,
  calculateTMB,
} from '../lib/calculations';

interface DailyRecordProps {
  settings: UserSettings;
  onAdd: (record: DailyRecordType) => void;
  onClose: () => void;
}

export function DailyRecord({ settings, onAdd, onClose }: DailyRecordProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    exercise: EXERCISES[0].id,
    hours: 0,
    minutes: 30,
    caloriesIntake: 2000,
  });

  const selectedExercise = EXERCISES.find(e => e.id === formData.exercise);
  const tmb = calculateTMB(settings);
  const neat = settings.useNEAT ? settings.neat : 0;
  const exerciseExpenditure = selectedExercise
    ? calculateExerciseExpenditure(
        selectedExercise.met,
        settings.weight,
        formData.hours,
        formData.minutes
      )
    : 0;
  const tef = settings.useTEF
    ? calculateTEF(formData.caloriesIntake, settings.tef)
    : 0;
  const totalExpenditure = calculateDailyExpenditure(
    tmb,
    neat,
    exerciseExpenditure,
    tef
  );
  const balance = calculateBalance(formData.caloriesIntake, totalExpenditure);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const record: DailyRecordType = {
      id: Date.now().toString(),
      date: formData.date,
      exercise: selectedExercise?.name || '',
      hours: formData.hours,
      minutes: formData.minutes,
      caloriesIntake: formData.caloriesIntake,
      tmb,
      neat,
      exerciseExpenditure,
      tef,
      totalExpenditure,
      balance,
    };

    onAdd(record);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-lg shadow-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Plus className="text-green-500" size={24} />
            <h2 className="text-2xl font-bold text-white">Novo Registro</h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Data */}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Data
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-green-500"
            />
          </div>

          {/* Exercício */}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Exercício
            </label>
            <select
              value={formData.exercise}
              onChange={(e) => setFormData({ ...formData, exercise: e.target.value })}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-green-500"
            >
              {EXERCISES.map(ex => (
                <option key={ex.id} value={ex.id}>{ex.name}</option>
              ))}
            </select>
          </div>

          {/* Duração */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-2">
                Horas
              </label>
              <input
                type="number"
                min="0"
                max="23"
                value={formData.hours}
                onChange={(e) => setFormData({ ...formData, hours: parseInt(e.target.value) })}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-green-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-2">
                Minutos
              </label>
              <input
                type="number"
                min="0"
                max="59"
                value={formData.minutes}
                onChange={(e) => setFormData({ ...formData, minutes: parseInt(e.target.value) })}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-green-500"
              />
            </div>
          </div>

          {/* Ingestão */}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Ingestão Calórica (kcal)
            </label>
            <input
              type="number"
              value={formData.caloriesIntake}
              onChange={(e) => setFormData({ ...formData, caloriesIntake: parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-green-500"
            />
          </div>

          {/* Resumo */}
          <div className="bg-slate-700 rounded p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-300">TMB:</span>
              <span className="text-white font-semibold">{Math.round(tmb)} kcal</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Exercício:</span>
              <span className="text-white font-semibold">{Math.round(exerciseExpenditure)} kcal</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">NEAT:</span>
              <span className="text-white font-semibold">{Math.round(neat)} kcal</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">TEF:</span>
              <span className="text-white font-semibold">{Math.round(tef)} kcal</span>
            </div>
            <div className="border-t border-slate-600 pt-2 flex justify-between">
              <span className="text-slate-300 font-medium">Gasto Total:</span>
              <span className="text-white font-bold">{Math.round(totalExpenditure)} kcal</span>
            </div>
            <div className={`flex justify-between pt-2 ${balance > 0 ? 'text-green-400' : balance < 0 ? 'text-red-400' : 'text-slate-400'}`}>
              <span className="font-medium">Balanço:</span>
              <span className="font-bold">{balance > 0 ? '+' : ''}{Math.round(balance)} kcal</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded font-medium transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded font-medium transition"
            >
              Registrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
