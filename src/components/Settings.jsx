import { motion } from 'framer-motion';
import { useWater } from '../context/WaterContext';
import { PERSONALITIES } from '../data/personalities';
import { ChevronLeft } from 'lucide-react';

export function Settings({ onBack }) {
    const { data, setDailyGoal, updateProfile, setPersonality, resetData } = useWater();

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
                    <h1 className="text-2xl font-bold ml-2 text-white">Impostazioni</h1>
                </div>

                <div className="space-y-8 max-w-sm mx-auto">
                    {/* Profile Section */}
                    <section>
                        <h3 className="text-sm font-bold text-gray-500 uppercase mb-4 tracking-wider">Profilo</h3>
                        <div className="space-y-4">
                            <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                                <label className="block text-xs text-gray-400 mb-1">Nome</label>
                                <input
                                    type="text"
                                    value={data.profile.name}
                                    onChange={(e) => updateProfile({ name: e.target.value })}
                                    className="w-full bg-transparent text-lg font-bold text-white focus:outline-none border-b border-gray-700 focus:border-blue-500 py-1"
                                />
                            </div>

                            <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 flex gap-4">
                                <button
                                    onClick={() => updateProfile({ gender: 'M' })}
                                    className={`flex-1 py-2 rounded-lg transition-colors ${data.profile.gender === 'M' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-400'}`}
                                >
                                    Maschio
                                </button>
                                <button
                                    onClick={() => updateProfile({ gender: 'F' })}
                                    className={`flex-1 py-2 rounded-lg transition-colors ${data.profile.gender === 'F' ? 'bg-pink-600 text-white' : 'bg-gray-700 text-gray-400'}`}
                                >
                                    Femmina
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Goal Section */}
                    <section>
                        <h3 className="text-sm font-bold text-gray-500 uppercase mb-4 tracking-wider">Obiettivo Giornaliero</h3>
                        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                            <div className="flex items-end gap-2">
                                <input
                                    type="number"
                                    value={data.dailyGoal}
                                    onChange={(e) => setDailyGoal(Number(e.target.value))}
                                    className="w-full bg-transparent text-3xl font-bold text-blue-400 focus:outline-none border-b border-gray-700 focus:border-blue-500 py-1"
                                />
                                <span className="mb-2 text-gray-500 font-bold">ml</span>
                            </div>
                        </div>
                    </section>

                    {/* Personality Section */}
                    <section>
                        <h3 className="text-sm font-bold text-gray-500 uppercase mb-4 tracking-wider">Chi ti insulta?</h3>
                        <div className="space-y-3">
                            {Object.entries(PERSONALITIES).map(([key, p]) => (
                                <button
                                    key={key}
                                    onClick={() => setPersonality(key)}
                                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${data.personality === key
                                            ? 'border-blue-500 bg-blue-500/10'
                                            : 'border-gray-700 bg-gray-800'
                                        }`}
                                >
                                    <div className="font-bold text-white">{p.name}</div>
                                    <div className="text-xs text-gray-400 mt-1">{p.description}</div>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Danger Zone */}
                    <section className="pt-8">
                        <button
                            onClick={resetData}
                            className="w-full py-3 text-red-500 font-bold text-sm bg-red-500/10 rounded-xl hover:bg-red-500/20 transition-colors"
                        >
                            Resetta Dati
                        </button>
                    </section>
                </div>
            </div>
        </div>
    );
}
