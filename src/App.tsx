import React, { useState } from 'react';
import { LogOut, Settings as SettingsIcon, Plus, Trash2 } from 'lucide-react';
import { LoginForm } from './components/LoginForm';
import { Settings } from './components/Settings';
import { DailyRecord as DailyRecordForm } from './components/DailyRecord';
import { useAuth } from './hooks/useAuth';
import { useAppData } from './hooks/useAppData';
import { calculatePeriodSummary } from './lib/calculations';
import './App.css';

function App() {
  const { isAuthenticated, isLoading: authLoading, login, logout } = useAuth();
  const { data, isLoading: dataLoading, updateSettings, addRecord, deleteRecord } = useAppData();
  const [showSettings, setShowSettings] = useState(false);
  const [showDailyRecord, setShowDailyRecord] = useState(false);
  const [loginError, setLoginError] = useState('');

  if (authLoading || dataLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Carregando...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <LoginForm
        onLogin={(password) => {
          if (!login(password)) {
            setLoginError('Senha incorreta!');
            setTimeout(() => setLoginError(''), 3000);
          } else {
            setLoginError('');
          }
        }}
        error={loginError}
      />
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Erro ao carregar dados</div>
      </div>
    );
  }

  const summary7 = calculatePeriodSummary(data.records, 7);
  const summary14 = calculatePeriodSummary(data.records, 14);
  const summary30 = calculatePeriodSummary(data.records, 30);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Get Real</h1>
            <p className="text-slate-400 text-sm">Balanço Energético</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition"
              title="Configurações"
            >
              <SettingsIcon size={24} />
            </button>
            <button
              onClick={logout}
              className="p-2 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition"
              title="Sair"
            >
              <LogOut size={24} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Resumos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-slate-400 text-sm font-medium mb-2">Últimos 7 dias</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-300">Ingestão:</span>
                <span className="text-white font-semibold">{Math.round(summary7.totalIntake)} kcal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Gasto:</span>
                <span className="text-white font-semibold">{Math.round(summary7.totalExpenditure)} kcal</span>
              </div>
              <div className={`flex justify-between pt-2 border-t border-slate-700 ${summary7.totalBalance > 0 ? 'text-green-400' : summary7.totalBalance < 0 ? 'text-red-400' : 'text-slate-400'}`}>
                <span className="font-medium">Balanço:</span>
                <span className="font-bold">{summary7.totalBalance > 0 ? '+' : ''}{Math.round(summary7.totalBalance)} kcal</span>
              </div>
              <div className={`text-sm ${summary7.averageDaily > 0 ? 'text-green-400' : summary7.averageDaily < 0 ? 'text-red-400' : 'text-slate-400'}`}>
                Média/dia: {summary7.averageDaily > 0 ? '+' : ''}{Math.round(summary7.averageDaily)} kcal
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-slate-400 text-sm font-medium mb-2">Últimos 14 dias</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-300">Ingestão:</span>
                <span className="text-white font-semibold">{Math.round(summary14.totalIntake)} kcal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Gasto:</span>
                <span className="text-white font-semibold">{Math.round(summary14.totalExpenditure)} kcal</span>
              </div>
              <div className={`flex justify-between pt-2 border-t border-slate-700 ${summary14.totalBalance > 0 ? 'text-green-400' : summary14.totalBalance < 0 ? 'text-red-400' : 'text-slate-400'}`}>
                <span className="font-medium">Balanço:</span>
                <span className="font-bold">{summary14.totalBalance > 0 ? '+' : ''}{Math.round(summary14.totalBalance)} kcal</span>
              </div>
              <div className={`text-sm ${summary14.averageDaily > 0 ? 'text-green-400' : summary14.averageDaily < 0 ? 'text-red-400' : 'text-slate-400'}`}>
                Média/dia: {summary14.averageDaily > 0 ? '+' : ''}{Math.round(summary14.averageDaily)} kcal
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-slate-400 text-sm font-medium mb-2">Últimos 30 dias</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-300">Ingestão:</span>
                <span className="text-white font-semibold">{Math.round(summary30.totalIntake)} kcal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Gasto:</span>
                <span className="text-white font-semibold">{Math.round(summary30.totalExpenditure)} kcal</span>
              </div>
              <div className={`flex justify-between pt-2 border-t border-slate-700 ${summary30.totalBalance > 0 ? 'text-green-400' : summary30.totalBalance < 0 ? 'text-red-400' : 'text-slate-400'}`}>
                <span className="font-medium">Balanço:</span>
                <span className="font-bold">{summary30.totalBalance > 0 ? '+' : ''}{Math.round(summary30.totalBalance)} kcal</span>
              </div>
              <div className={`text-sm ${summary30.averageDaily > 0 ? 'text-green-400' : summary30.averageDaily < 0 ? 'text-red-400' : 'text-slate-400'}`}>
                Média/dia: {summary30.averageDaily > 0 ? '+' : ''}{Math.round(summary30.averageDaily)} kcal
              </div>
            </div>
          </div>
        </div>

        {/* Botão Novo Registro */}
        <button
          onClick={() => setShowDailyRecord(true)}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition mb-8"
        >
          <Plus size={20} />
          Novo Registro
        </button>

        {/* Histórico */}
        <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-700">
            <h2 className="text-xl font-bold text-white">Histórico</h2>
          </div>
          
          {data.records.length === 0 ? (
            <div className="px-6 py-8 text-center text-slate-400">
              Nenhum registro ainda. Comece adicionando um novo registro!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-200">Data</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-200">Exercício</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-slate-200">Duração</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-slate-200">Ingestão</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-slate-200">Gasto</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-slate-200">Balanço</th>
                    <th className="px-6 py-3 text-center text-sm font-semibold text-slate-200">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {[...data.records].reverse().map(record => (
                    <tr key={record.id} className="hover:bg-slate-700 transition">
                      <td className="px-6 py-3 text-sm text-white">
                        {new Date(record.date).toLocaleDateString('pt-BR')}
                      </td>
                      <td className="px-6 py-3 text-sm text-slate-300">{record.exercise}</td>
                      <td className="px-6 py-3 text-sm text-right text-slate-300">
                        {record.hours}h {record.minutes}m
                      </td>
                      <td className="px-6 py-3 text-sm text-right text-white font-semibold">
                        {Math.round(record.caloriesIntake)} kcal
                      </td>
                      <td className="px-6 py-3 text-sm text-right text-white font-semibold">
                        {Math.round(record.totalExpenditure)} kcal
                      </td>
                      <td className={`px-6 py-3 text-sm text-right font-semibold ${record.balance > 0 ? 'text-green-400' : record.balance < 0 ? 'text-red-400' : 'text-slate-400'}`}>
                        {record.balance > 0 ? '+' : ''}{Math.round(record.balance)} kcal
                      </td>
                      <td className="px-6 py-3 text-center">
                        <button
                          onClick={() => deleteRecord(record.id)}
                          className="text-red-400 hover:text-red-300 transition"
                          title="Deletar"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Modais */}
      {showSettings && data && (
        <Settings
          settings={data.settings}
          onSave={updateSettings}
          onClose={() => setShowSettings(false)}
        />
      )}

      {showDailyRecord && data && (
        <DailyRecordForm
          settings={data.settings}
          onAdd={addRecord}
          onClose={() => setShowDailyRecord(false)}
        />
      )}
    </div>
  );
}

export default App;
