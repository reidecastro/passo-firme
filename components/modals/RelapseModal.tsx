import React, { useState, useMemo } from 'react';
import Button from '../ui/Button';
import { ChevronLeftIcon, ChevronRightIcon } from '../ui/Icons';

interface RelapseModalProps {
  onClose: () => void;
  onConfirm: (date: Date) => void;
}

const RelapseModal: React.FC<RelapseModalProps> = ({ onClose, onConfirm }) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [displayDate, setDisplayDate] = useState(new Date());

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const handleDateClick = (day: number) => {
    const newDate = new Date(displayDate.getFullYear(), displayDate.getMonth(), day);
    if (newDate <= today) {
        setSelectedDate(newDate);
    }
  };

  const changeMonth = (amount: number) => {
    setDisplayDate(prev => new Date(prev.getFullYear(), prev.getMonth() + amount, 1));
  };
  
  const handleConfirmClick = () => {
    if (selectedDate) {
      onConfirm(selectedDate);
    }
  };

  const calendarGrid = useMemo(() => {
    const year = displayDate.getFullYear();
    const month = displayDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const grid = [];
    let day = 1;
    for (let i = 0; i < 6; i++) {
        const week = [];
        for (let j = 0; j < 7; j++) {
            if (i === 0 && j < firstDayOfMonth) {
                week.push(<td key={`empty-start-${j}`} className="p-1"></td>);
            } else if (day > daysInMonth) {
                week.push(<td key={`empty-end-${j}`} className="p-1"></td>);
            } else {
                const currentDate = new Date(year, month, day);
                const isToday = currentDate.getTime() === today.getTime();
                const isSelected = selectedDate && currentDate.getTime() === new Date(selectedDate.setHours(0,0,0,0)).getTime();
                const isFuture = currentDate > today;

                let classes = "w-10 h-10 flex items-center justify-center rounded-full transition-colors text-sm";
                if (isFuture) {
                    classes += " text-slate-300 cursor-not-allowed";
                } else if (isSelected) {
                    classes += " bg-blue-600 text-white font-bold shadow-md";
                } else if (isToday) {
                    classes += " bg-blue-100 text-blue-700 font-semibold";
                } else {
                    classes += " text-slate-700 hover:bg-slate-100";
                }
                
                week.push(
                    <td key={day} className="p-1">
                        <button 
                            onClick={() => handleDateClick(day)}
                            disabled={isFuture}
                            className={classes}
                        >
                            {day}
                        </button>
                    </td>
                );
                day++;
            }
        }
        grid.push(<tr key={i}>{week}</tr>);
        if (day > daysInMonth) break;
    }
    return grid;

  }, [displayDate, selectedDate, today]);

  const monthYearString = displayDate.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in-fast" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6" onClick={e => e.stopPropagation()}>
        <h2 id="modal-title" className="text-xl font-bold text-slate-800 mb-2">Registrar Recaída</h2>
        <p className="text-slate-600 mb-6 text-sm">Selecione o dia em que ocorreu a recaída. Ser honesto consigo mesmo é um passo crucial na recuperação.</p>
        
        {/* Calendar */}
        <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-slate-100" aria-label="Mês anterior"><ChevronLeftIcon /></button>
                <p className="font-semibold text-slate-700 capitalize">{monthYearString}</p>
                <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-slate-100" aria-label="Próximo mês"><ChevronRightIcon /></button>
            </div>
            <table className="w-full text-center">
                <thead>
                    <tr>
                        {['D','S','T','Q','Q','S','S'].map(d => <th key={d} className="text-xs font-medium text-slate-500 pb-2">{d}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {calendarGrid}
                </tbody>
            </table>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={onClose} variant="secondary">Cancelar</Button>
          <Button onClick={handleConfirmClick} disabled={!selectedDate}>Confirmar Recaída</Button>
        </div>
      </div>
    </div>
  );
};

export default RelapseModal;
