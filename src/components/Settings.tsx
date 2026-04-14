import React, { useState } from 'react';
import { Settings as SettingsIcon, X } from 'lucide-react';
import type { UserSettings } from '../types';
import { calculateTMB } from '../lib/calculations';

interface SettingsProps {
  settings: UserSettings;
  onSave: (settings: UserSettings) => void;
  onClose: () => void;
}

export function Settings({ settings, onSave, onClose }: SettingsProps) {
  const [formData, setFormData] = useState(settings);
  const [tmb, setTmb] = useState(calculateTMB(settings));

  const handleChange = (field: keyof UserSettings, value: any) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    if (['sex', 'age', 'height', 'weight'].includes(field)) {
      setTmb(calculateTMB(updated));
    }
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-lg shadow-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <SettingsIcon className="text-green-500" size={24} />
            <h2 className="text-2xl font-bold text-white">Configurações</h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-4">
          {/* Sexo */}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Sexo
            </label>
            <select
              value={formData.sex}
              onChange={(e) => handleChange('sex', e.target.value as 'M' | 'F')}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-green-500"
            >
              <option value="M">Masculino</option>
              <option value="F">Feminino</option>
            </select>
          </div>

          {/* Idade */}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Idade (anos)
            </label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => handleChange('age', parseInt(e.target.value))}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-green-500"
            />
          </div>

          {/* Altura */}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Altura (cm)
            </label>
            <input
              type="number"
              value={formData.height}
              onChange={(e) => handleChange('height', parseInt(e.target.value))}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-green-500"
            />
          </div>

          {/* Peso */}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Peso (kg)
            </label>
            <input
              type="number"
              step="0.1"
              value={formData.weight}
              onChange={(e) => handleChange('weight', parseFloat(e.target.value))}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-green-500"
            />
          </div>

          {/* TMB Calculado */}
          <div className="bg-green-900 bg-opacity-30 border border-green-700 rounded p-3">
            <p className="text-sm text-slate-300">TMB Calculado (Mifflin-St Jeor)</p>
            <p className="text-2xl font-bold text-green-400">{Math.round(tmb)} kcal/dia</p>
          </div>

          {/* Nível de Atividade */}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Nível de Atividade
            </label>
            <select
              value={formData.activityLevel}
              onChange={(e) => handleChange('activityLevel', parseInt(e.target.value))}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-green-500"
            >
              <option value="1">Sedentário (pouco exercício)</option>
              <option value="2">Leve (1-3 dias/semana)</option>
              <option value="3">Moderado (3-5 dias/semana)</option>
              <option value="4">Ativo (6-7 dias/semana)</option>
              <option value="5">Muito Ativo (2x/dia)</option>
            </select>
          </div>

          {/* NEAT */}
          <div className="border-t border-slate-700 pt-4">
            <div className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                id="useNEAT"
                checked={formData.useNEAT}
                onChange={(e) => handleChange('useNEAT', e.target.checked)}
                className="rounded"
              />
              <label htmlFor="useNEAT" className="text-sm font-medium text-slate-200">
                Usar NEAT (Atividades Diárias)
              </label>
            </div>
            {formData.useNEAT && (
              <input
                type="number"
                value={formData.neat}
                onChange={(e) => handleChange('neat', parseInt(e.target.value))}
                placeholder="kcal/dia"
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-green-500"
              />
            )}
          </div>

          {/* TEF */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                id="useTEF"
                checked={formData.useTEF}
                onChange={(e) => handleChange('useTEF', e.target.checked)}
                className="rounded"
              />
              <label htmlFor="useTEF" className="text-sm font-medium text-slate-200">
                Usar TEF (Termogênese Alimentar)
              </label>
            </div>
            {formData.useTEF && (
              <input
                type="number"
                value={formData.tef}
                onChange={(e) => handleChange('tef', parseInt(e.target.value))}
                placeholder="%"
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-green-500"
              />
            )}
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded font-medium transition"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded font-medium transition"
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}
