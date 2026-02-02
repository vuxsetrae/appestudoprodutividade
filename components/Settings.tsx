import React, { useState } from 'react';
import { RetroButton, THEME, play8BitSound, getThemeColors } from './RetroUtils';
import { Subject } from './StudyMaterials';

interface SettingsProps {
  subjects: Subject[];
  setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>;
  studyLog: Record<string, number>;
  setStudyLog: React.Dispatch<React.SetStateAction<Record<string, number>>>;
  dailyGoal: number;
  setDailyGoal: React.Dispatch<React.SetStateAction<number>>;
  autoTimeMode: boolean;
  setAutoTimeMode: React.Dispatch<React.SetStateAction<boolean>>;
  themeMode: 'mario' | 'minimalist' | 'arcade';
  setThemeMode: React.Dispatch<React.SetStateAction<'mario' | 'minimalist' | 'arcade'>>;
}

export default function Settings({ 
  subjects, 
  setSubjects, 
  studyLog, 
  setStudyLog,
  dailyGoal,
  setDailyGoal,
  autoTimeMode,
  setAutoTimeMode,
  themeMode,
  setThemeMode
}: SettingsProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [message, setMessage] = useState('');

  const colors = getThemeColors(themeMode);
  const isMinimalist = themeMode === 'minimalist';
  const isArcade = themeMode === 'arcade';

  // Função para exportar todos os dados
  const handleExport = () => {
    try {
      const data = {
        version: '1.0',
        exportDate: new Date().toISOString(),
        subjects,
        studyLog,
        dailyGoal,
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `super-mario-study-backup-${new Date().toLocaleDateString('en-CA')}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      play8BitSound('coin');
      setMessage('✅ Backup exportado!');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      play8BitSound('hurt');
      setMessage('❌ Erro ao exportar');
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    }
  };

  // Função para importar dados
  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const data = JSON.parse(content);

        // Validação básica
        if (!data.subjects || !data.studyLog || data.dailyGoal === undefined) {
          throw new Error('Formato inválido');
        }

        // Importar dados
        setSubjects(data.subjects);
        setStudyLog(data.studyLog);
        setDailyGoal(data.dailyGoal);

        // Salvar no localStorage
        localStorage.setItem('subjects', JSON.stringify(data.subjects));
        localStorage.setItem('studyLog', JSON.stringify(data.studyLog));
        localStorage.setItem('dailyGoal', data.dailyGoal.toString());

        play8BitSound('powerup');
        setMessage('✅ Backup importado!');
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      } catch (error) {
        play8BitSound('hurt');
        setMessage('❌ Arquivo inválido');
        setShowError(true);
        setTimeout(() => setShowError(false), 3000);
      }
    };

    reader.readAsText(file);
    event.target.value = ''; // Reset input
  };

  // Função para criar backup no localStorage
  const handleBackupToStorage = () => {
    try {
      const backupKey = `backup-${new Date().toISOString()}`;
      const data = {
        subjects,
        studyLog,
        dailyGoal,
      };
      
      localStorage.setItem(backupKey, JSON.stringify(data));
      
      play8BitSound('coin');
      setMessage('✅ Backup salvo!');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      play8BitSound('hurt');
      setMessage('❌ Erro ao salvar');
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    }
  };

  // Função para resetar todos os dados
  const handleReset = () => {
    if (!confirm('⚠️ Resetar todos os dados?')) {
      return;
    }

    try {
      setSubjects([]);
      setStudyLog({});
      setDailyGoal(60);

      localStorage.removeItem('subjects');
      localStorage.removeItem('studyLog');
      localStorage.removeItem('dailyGoal');

      play8BitSound('hurt');
      setMessage('🗑️ Dados resetados');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      play8BitSound('hurt');
      setMessage('❌ Erro ao resetar');
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    }
  };

  // Estilos comuns para containers internos
  const containerStyle = {
    backgroundColor: isMinimalist ? '#000' : (isArcade ? '#1a0a2f' : '#fff'),
    borderColor: isMinimalist ? '#fff' : (isArcade ? '#ff00ff' : '#000'),
    color: isMinimalist || isArcade ? '#fff' : '#000',
    boxShadow: isArcade ? '0 0 20px rgba(255, 0, 255, 0.5), inset 0 0 20px rgba(138, 43, 226, 0.2)' : 'none',
    background: isArcade ? 'linear-gradient(135deg, #1a0a2f 0%, #0a0a1f 100%)' : undefined
  };

  // Estilo para itens de lista/linhas
  const itemStyle = (defaultBg: string, borderCol: string) => ({
    backgroundColor: isMinimalist ? '#000' : (isArcade ? '#0a0a1f' : defaultBg),
    borderColor: isMinimalist ? '#fff' : (isArcade ? '#00ffff' : borderCol),
    color: isMinimalist || isArcade ? '#fff' : '#000',
    border: (isMinimalist || isArcade) ? '2px solid' : undefined,
    borderColor: isMinimalist ? '#fff' : (isArcade ? '#00ffff' : borderCol),
    boxShadow: isArcade ? '0 0 15px rgba(0, 255, 255, 0.3)' : 'none',
    transition: 'all 0.3s ease'
  });

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="border-4 rounded-lg shadow-2xl overflow-hidden"
           style={{ 
             backgroundColor: colors.ui.background, 
             boxShadow: isMinimalist ? '8px 8px 0 #fff' : (isArcade ? '0 0 40px rgba(255, 0, 255, 0.8), 8px 8px 0 #ff00ff' : '8px 8px 0 rgba(0,0,0,0.5)'), 
             borderColor: isMinimalist ? '#fff' : (isArcade ? '#ff00ff' : '#000'),
             background: isArcade ? 'linear-gradient(135deg, #1a0a2f 0%, #0a0a1f 50%, #1a0a3f 100%)' : colors.ui.background
           }}>
        
        {/* Header */}
        <div className="border-b-4 p-4 text-center relative"
             style={{ 
               backgroundColor: isArcade ? '#ff00ff' : colors.yellow.main, 
               borderColor: isMinimalist ? '#fff' : (isArcade ? '#00ffff' : '#000'),
               boxShadow: isArcade ? '0 0 30px rgba(255, 0, 255, 0.8), inset 0 0 20px rgba(138, 43, 226, 0.5)' : 'none'
             }}>
          <h2 className="text-xl font-bold drop-shadow-md tracking-wider"
              style={{ 
                fontFamily: THEME.font, 
                color: isArcade ? '#000' : colors.yellow.text, 
                textShadow: isMinimalist ? 'none' : (isArcade ? '0 0 20px #00ffff, 2px 2px 0 #00ffff' : '2px 2px 0 white'),
                animation: isArcade ? 'pulse 2s ease-in-out infinite' : 'none'
              }}>
            SETTINGS
          </h2>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          
          {/* Notificações */}
          {showSuccess && (
            <div className="border-4 text-white p-3 rounded-lg text-center text-sm animate-bounce"
                 style={{ 
                   fontFamily: THEME.font, 
                   backgroundColor: isMinimalist ? '#000' : (isArcade ? '#00ff00' : '#22c55e'), 
                   borderColor: isMinimalist ? '#fff' : (isArcade ? '#fff' : '#15803d'), 
                   color: isArcade ? '#000' : '#fff' 
                 }}>
              {message}
            </div>
          )}
          {showError && (
            <div className="border-4 text-white p-3 rounded-lg text-center text-sm animate-bounce"
                 style={{ 
                   fontFamily: THEME.font, 
                   backgroundColor: isMinimalist ? '#000' : (isArcade ? '#ff0000' : '#ef4444'), 
                   borderColor: isMinimalist ? '#fff' : (isArcade ? '#fff' : '#991b1b'), 
                   color: '#fff' 
                 }}>
              {message}
            </div>
          )}

          {/* Seção de Backup */}
          <div className="border-4 rounded-lg p-4 space-y-3" style={containerStyle}>
            <h3 className="text-sm font-bold mb-3 pb-2 border-b-2"
                style={{ 
                  fontFamily: THEME.font, 
                  borderColor: isMinimalist ? '#fff' : (isArcade ? '#ff00ff' : '#e5e7eb'), 
                  color: isMinimalist || isArcade ? '#fff' : '#1f2937' 
                }}>
              BACKUP
            </h3>

            <div className="space-y-2">
              {/* Exportar */}
              <div className="flex items-center justify-between gap-3 p-2 border-2 rounded" style={itemStyle('#e6ffe6', '#86efac')}>
                <span className="text-[10px] font-bold" style={{ fontFamily: THEME.font, color: isMinimalist || isArcade ? '#fff' : '#1f2937' }}>
                  EXPORT
                </span>
                <RetroButton onClick={handleExport} colorType="green" size="small" sound="coin" themeMode={themeMode}>
                  EXPORT
                </RetroButton>
              </div>

              {/* Importar */}
              <div className="flex items-center justify-between gap-3 p-2 border-2 rounded" style={itemStyle('#e6f2ff', '#93c5fd')}>
                <span className="text-[10px] font-bold" style={{ fontFamily: THEME.font, color: isMinimalist || isArcade ? '#fff' : '#1f2937' }}>
                  IMPORT
                </span>
                <label>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImport}
                    className="hidden"
                  />
                  <RetroButton as="span" colorType="blue" size="small" sound="open" themeMode={themeMode}>
                    IMPORT
                  </RetroButton>
                </label>
              </div>

              {/* Backup Local */}
              <div className="flex items-center justify-between gap-3 p-2 border-2 rounded" style={itemStyle('#fffde6', '#fde047')}>
                <span className="text-[10px] font-bold" style={{ fontFamily: THEME.font, color: isMinimalist || isArcade ? '#fff' : '#1f2937' }}>
                  QUICK SAVE
                </span>
                <RetroButton onClick={handleBackupToStorage} colorType="yellow" size="small" sound="coin" themeMode={themeMode}>
                  SAVE
                </RetroButton>
              </div>
            </div>
          </div>

          {/* Seção de Customização */}
          <div className="border-4 rounded-lg p-4 space-y-3" style={containerStyle}>
            <h3 className="text-sm font-bold mb-3 pb-2 border-b-2"
                style={{ 
                  fontFamily: THEME.font, 
                  borderColor: isMinimalist ? '#fff' : (isArcade ? '#ff00ff' : '#e5e7eb'), 
                  color: isMinimalist || isArcade ? '#fff' : '#1f2937' 
                }}>
              CUSTOMIZE
            </h3>

            <div className="space-y-2">
              {/* Modo de Horário Automático - Toggle */}
              <div 
                onClick={() => {
                  play8BitSound('click');
                  setAutoTimeMode(prev => !prev);
                }}
                className="flex items-center justify-between gap-3 p-2 border-2 rounded cursor-pointer transition-colors select-none"
                style={itemStyle('#e6f2ff', '#93c5fd')}
              >
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold" style={{ fontFamily: THEME.font, color: isMinimalist || isArcade ? '#fff' : '#1f2937' }}>
                    AUTO TIME MODE
                  </span>
                  <span className="text-[8px]" style={{ fontFamily: THEME.font, color: isMinimalist || isArcade ? '#ccc' : '#4b5563' }}>
                    {autoTimeMode ? 'Background changes by time of day' : 'Background uses default palette'}
                  </span>
                </div>
                <div className={`px-3 py-1 text-[10px] font-bold rounded border-2 transition-colors ${autoTimeMode ? (isMinimalist ? 'bg-white text-black border-white' : (isArcade ? 'bg-green-500 text-black border-green-500' : 'bg-green-500 text-white border-green-700')) : (isMinimalist ? 'bg-black text-white border-white' : (isArcade ? 'bg-gray-600 text-white border-gray-600' : 'bg-gray-400 text-white border-gray-600'))}`}
                     style={{ fontFamily: THEME.font }}>
                  {autoTimeMode ? 'ON' : 'OFF'}
                </div>
              </div>

              {/* TEMA - Toggle */}
              <div className="flex flex-col gap-3 p-2 border-2 rounded" style={itemStyle('#f3e6ff', '#d8b4fe')}>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold" style={{ fontFamily: THEME.font, color: isMinimalist || isArcade ? '#fff' : '#1f2937' }}>
                    WORLD THEME
                  </span>
                  <span className="text-[8px]" style={{ fontFamily: THEME.font, color: isMinimalist || isArcade ? '#ccc' : '#4b5563' }}>
                    Select your map style
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                    <button 
                        onClick={() => { play8BitSound('click'); setThemeMode('mario'); }}
                        className={`px-2 py-1 text-[8px] font-bold border-2 ${themeMode === 'mario' ? 'bg-yellow-400 border-black text-black' : 'bg-gray-200 border-gray-400 text-gray-500'}`}
                        style={{ fontFamily: THEME.font }}>
                        MARIO
                    </button>
                    <button 
                        onClick={() => { play8BitSound('click'); setThemeMode('minimalist'); }}
                        className={`px-2 py-1 text-[8px] font-bold border-2 ${themeMode === 'minimalist' ? 'bg-white text-black border-white' : 'bg-gray-200 border-gray-400 text-gray-500'}`}
                        style={{ fontFamily: THEME.font }}>
                        MINI
                    </button>
                    <button 
                        onClick={() => { play8BitSound('click'); setThemeMode('arcade'); }}
                        className={`px-2 py-1 text-[8px] font-bold border-2 ${themeMode === 'arcade' ? 'text-black border-pink-500' : 'bg-gray-200 border-gray-400 text-gray-500'}`}
                        style={{ 
                          fontFamily: THEME.font,
                          backgroundColor: themeMode === 'arcade' ? '#ff00ff' : undefined
                        }}>
                        ARCADE
                    </button>
                </div>
              </div>

            </div>
          </div>

          {/* Seção de Perigo */}
          <div className="border-4 rounded-lg p-4 space-y-3" 
               style={itemStyle(
                 isMinimalist ? '#000' : (isArcade ? '#0a0a1f' : '#fee2e2'), 
                 isMinimalist ? '#fff' : (isArcade ? '#ff0000' : '#ef4444')
               )}>
            <h3 className="text-sm font-bold mb-3 pb-2 border-b-2"
                style={{ 
                  fontFamily: THEME.font, 
                  color: isMinimalist || isArcade ? '#fff' : '#991b1b', 
                  borderColor: isMinimalist ? '#fff' : (isArcade ? '#ff0000' : '#f87171') 
                }}>
              DANGER
            </h3>

            <div className="flex items-center justify-between gap-3 p-2 border-2 rounded" 
                 style={itemStyle(
                   isMinimalist ? '#000' : (isArcade ? '#0a0a1f' : '#fef2f2'), 
                   isMinimalist ? '#fff' : (isArcade ? '#ff0000' : '#fca5a5')
                 )}>
              <span className="text-[10px] font-bold" style={{ fontFamily: THEME.font, color: isMinimalist || isArcade ? '#fff' : '#991b1b' }}>
                RESET ALL
              </span>
              <RetroButton onClick={handleReset} colorType="red" size="small" sound="hurt" themeMode={themeMode}>
                RESET
              </RetroButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
