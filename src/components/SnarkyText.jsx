import { AnimatePresence, motion } from 'framer-motion';
import { useWater } from '../context/WaterContext';
import { getMessage } from '../data/personalities';
import { useEffect, useState } from 'react';

export function SnarkyText() {
    const { percentage, data } = useWater();
    const [message, setMessage] = useState("");

    // Update message when percentage crosses thresholds or personality changes
    // To avoid spamming new messages on every single sip, we could debounce or cache
    // But for now, randomness on every render/sip is fun.

    useEffect(() => {
        setMessage(getMessage(data.personality, percentage, data.profile));
    }, [percentage, data.personality, data.profile]);

    return (
        <div className="h-24 flex items-center justify-center p-4">
            <AnimatePresence mode="wait">
                <motion.p
                    key={message}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-center text-xl font-medium text-white/90 italic"
                >
                    "{message}"
                </motion.p>
            </AnimatePresence>
        </div>
    );
}
