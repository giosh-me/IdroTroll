import { motion } from 'framer-motion';
import { useWater } from '../context/WaterContext';
import { format, subDays, isSameDay } from 'date-fns';
import { it } from 'date-fns/locale';
import { ChevronLeft } from 'lucide-react';

export function Stats({ onBack }) {
    const { data } = useWater();

    // Calculate last 7 days
    const last7Days = Array.from({ length: 7 }, (_, i) => {
        const date = subDays(new Date(), 6 - i);
        const dayIntake = data.history
            .filter(entry => isSameDay(new Date(entry.timestamp), date))
            .reduce((acc, curr) => acc + curr.amount, 0);

        return {
            date,
            amount: dayIntake,
            percentage: Math.min(100, (dayIntake / data.dailyGoal) * 100)
        };
    });

    return (
        <div className="absolute inset-0 bg-gray-900 z-40 overflow-y-auto">
            <div className="p-4 safe-area-padding">
                {/* Header */}
                <div className="flex items-center mb-8">
                    <button
                        onClick={onBack}
                        className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors"
                    >
                        <ChevronLeft size={28} />
                    </button>
                    <h1 className="text-2xl font-bold ml-2 text-white">Statistiche</h1>
                </div>

                <div className="max-w-sm mx-auto space-y-8">
                    {/* Weekly Chart */}
                    <section>
                        <h3 className="text-sm font-bold text-gray-500 uppercase mb-4 tracking-wider">Ultimi 7 Giorni</h3>
                        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 h-64 flex items-end justify-between gap-2">
                            {last7Days.map((day, i) => (
                                <div key={i} className="flex flex-col items-center flex-1 h-full justify-end group">
                                    <div className="relative w-full flex justify-center items-end h-[80%]">
                                        <div className="w-full bg-gray-700/30 rounded-t-sm absolute inset-0"></div>
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${day.percentage}%` }}
                                            className={`w-full rounded-t-sm transition-colors ${day.percentage >= 100 ? 'bg-blue-500' :
                                                    day.percentage > 50 ? 'bg-blue-400' : 'bg-blue-900'
                                                }`}
                                        />
                                        {/* Tooltipish value */}
                                        <div className="absolute -top-8 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black/50 px-2 py-1 rounded">
                                            {day.amount}ml
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-400 mt-2 font-mono uppercase">
                                        {format(day.date, 'EEE', { locale: it })}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Summary */}
                    <section className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                            <span className="block text-xs text-gray-400 mb-1">Totale Bevuto</span>
                            <span className="text-2xl font-bold text-white">
                                {(data.history.reduce((a, b) => a + b.amount, 0) / 1000).toFixed(1)}L
                            </span>
                        </div>
                        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                            <span className="block text-xs text-gray-400 mb-1">Giorni completati</span>
                            <span className="text-2xl font-bold text-white">
                                {/* Dummy calculation for now or real if we improved data shape */}
                                {last7Days.filter(d => d.percentage >= 100).length}
                            </span>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
