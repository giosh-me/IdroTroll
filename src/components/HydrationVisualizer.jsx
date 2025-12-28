import { motion } from 'framer-motion';
import { useWater } from '../context/WaterContext';

export function HydrationVisualizer() {
    const { percentage } = useWater();

    // Calculate wave height based on percentage (clamp between 0-100)
    const clampedPercentage = Math.min(100, Math.max(0, percentage));

    return (
        <div className="relative w-64 h-64 mx-auto my-8">
            {/* Container Circle */}
            <div className="absolute inset-0 rounded-full border-4 border-gray-700 bg-gray-900 overflow-hidden shadow-2xl shadow-blue-500/20">

                {/* Water Level */}
                <motion.div
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-600 to-cyan-400 opacity-80"
                    initial={{ height: "0%" }}
                    animate={{ height: `${clampedPercentage}%` }}
                    transition={{ type: "spring", bounce: 0, duration: 1 }}
                >
                    {/* Bubbles could go here */}
                </motion.div>

                {/* Text Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10 mix-blend-difference">
                    <span className="text-6xl font-black text-white font-mono">
                        {clampedPercentage}%
                    </span>
                    <span className="text-xs uppercase tracking-widest text-white/50 mt-2 font-bold">
                        Livello Acqua
                    </span>
                </div>
            </div>
        </div>
    );
}
