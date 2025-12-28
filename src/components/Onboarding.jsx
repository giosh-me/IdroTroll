import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWater } from '../context/WaterContext';
import { PERSONALITIES } from '../data/personalities';

export function Onboarding() {
    const { updateProfile, setPersonality } = useWater();
    const [step, setStep] = useState(0);
    const [formData, setFormData] = useState({
        name: '',
        gender: '', // M or F
        personality: 'passive_aggressive'
    });

    const handleNext = () => {
        if (step === 2) {
            // Final save
            updateProfile({
                name: formData.name,
                gender: formData.gender,
                onboarded: true
            });
            setPersonality(formData.personality);
        } else {
            if (step === 0 && !formData.name) return; // Validation
            if (step === 1 && !formData.gender) return; // Validation
            setStep(p => p + 1);
        }
    };

    const steps = [
        // Step 0: Name
        <div key="name" className="space-y-6 text-center">
            <h2 className="text-2xl font-bold text-blue-400">Chi sei?</h2>
            <p className="text-gray-400">Dimmi come ti chiami, così posso aiutarti a bere nel modo giusto.</p>
            <input
                type="text"
                placeholder="Il tuo nome"
                className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg p-4 text-white focus:border-blue-500 focus:outline-none transition-colors"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
        </div>,

        // Step 1: Gender
        <div key="gender" className="space-y-6 text-center">
            <h2 className="text-2xl font-bold text-blue-400">Genere?</h2>
            <p className="text-gray-400">Serve per la grammatica.</p>
            <div className="grid grid-cols-2 gap-4">
                <button
                    onClick={() => setFormData({ ...formData, gender: 'M' })}
                    className={`p-6 rounded-xl border-2 transition-all ${formData.gender === 'M'
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-gray-700 hover:border-gray-500'
                        }`}
                >
                    <span className="text-4xl block mb-2">u</span>
                    Maschio
                </button>
                <button
                    onClick={() => setFormData({ ...formData, gender: 'F' })}
                    className={`p-6 rounded-xl border-2 transition-all ${formData.gender === 'F'
                        ? 'border-pink-500 bg-pink-500/10'
                        : 'border-gray-700 hover:border-gray-500'
                        }`}
                >
                    <span className="text-4xl block mb-2">d</span>
                    Femmina
                </button>
            </div>
        </div>,

        // Step 2: Personality
        <div key="personality" className="space-y-6 text-center">
            <h2 className="text-2xl font-bold text-blue-400">Chi ti deve motivare?</h2>
            <div className="space-y-3">
                {Object.entries(PERSONALITIES).map(([key, p]) => (
                    <button
                        key={key}
                        onClick={() => setFormData({ ...formData, personality: key })}
                        className={`w-full p-4 rounded-xl border-2 text-left transition-all ${formData.personality === key
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-gray-700 hover:border-gray-500'
                            }`}
                    >
                        <div className="font-bold text-lg text-white">{p.name}</div>
                        <div className="text-sm text-gray-400">{p.description}</div>
                    </button>
                ))}
            </div>
        </div>
    ];

    return (
        <div className="fixed inset-0 bg-gray-900 z-50 flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="mb-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.2 }}
                        >
                            {steps[step]}
                        </motion.div>
                    </AnimatePresence>
                </div>

                <button
                    onClick={handleNext}
                    disabled={
                        (step === 0 && !formData.name) ||
                        (step === 1 && !formData.gender)
                    }
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl font-bold text-white text-lg disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95 transition-all"
                >
                    {step === steps.length - 1 ? 'Iniziamo a bere' : 'Avanti'}
                </button>
            </motion.div>
        </div>
    );
}
