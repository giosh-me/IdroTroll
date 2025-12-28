import { motion } from 'framer-motion';
import { useWater } from '../context/WaterContext';
import { WATER_AMOUNTS } from '../utils/constants';
import * as Icons from 'lucide-react';

export function Controls() {
    const { addWater } = useWater();

    return (
        <div className="grid grid-cols-3 gap-4 w-full max-w-sm mx-auto mt-8">
            {Object.values(WATER_AMOUNTS).map((item) => {
                const Icon = Icons[item.icon] || Icons.HelpCircle;

                return (
                    <motion.button
                        key={item.label}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => addWater(item.amount)}
                        className="flex flex-col items-center justify-center p-4 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 rounded-2xl transition-all"
                    >
                        <div className="bg-blue-500/20 p-3 rounded-full mb-2 text-blue-400">
                            <Icon size={24} />
                        </div>
                        <span className="font-bold text-sm text-gray-200">{item.label}</span>
                        <span className="text-xs text-gray-500">{item.amount}ml</span>
                    </motion.button>
                );
            })}
        </div>
    );
}
