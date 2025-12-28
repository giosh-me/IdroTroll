import { createContext, useContext, useEffect, useState } from 'react';
import { startOfDay, isSameDay } from 'date-fns';

const WaterContext = createContext();

const DEFAULT_GOAL = 2000;
const STORAGE_KEY = 'ironic-water-data';

const DEFAULT_PROFILE = {
    name: 'Utente',
    gender: 'M', // 'M', 'F'
    onboarded: false
};

export const WaterProvider = ({ children }) => {
    // State
    const [data, setData] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : {
            history: [],
            dailyGoal: DEFAULT_GOAL,
            profile: DEFAULT_PROFILE,
            personality: 'passive_aggressive'
        };
    });

    // Derived state for today
    const today = startOfDay(new Date());

    const todayIntake = data.history
        .filter(entry => isSameDay(new Date(entry.timestamp), today))
        .reduce((acc, curr) => acc + curr.amount, 0);

    const percentage = Math.min(100, Math.round((todayIntake / data.dailyGoal) * 100));

    // Persistence
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }, [data]);

    // Actions
    const addWater = (amount) => {
        const newEntry = {
            id: Date.now(),
            amount,
            timestamp: new Date().toISOString()
        };

        setData(prev => ({
            ...prev,
            history: [...prev.history, newEntry]
        }));
    };

    const updateProfile = (updates) => {
        setData(prev => ({
            ...prev,
            profile: { ...prev.profile, ...updates }
        }));
    };

    const setPersonality = (personality) => {
        setData(prev => ({ ...prev, personality }));
    };

    const setDailyGoal = (goal) => {
        setData(prev => ({ ...prev, dailyGoal: goal }));
    };

    const resetData = () => {
        // Debug helper
        setData({
            history: [],
            dailyGoal: DEFAULT_GOAL,
            profile: DEFAULT_PROFILE,
            personality: 'passive_aggressive'
        });
    };

    return (
        <WaterContext.Provider value={{
            data,
            todayIntake,
            percentage,
            addWater,
            updateProfile,
            setPersonality,
            setDailyGoal,
            resetData
        }}>
            {children}
        </WaterContext.Provider>
    );
};

export const useWater = () => {
    const context = useContext(WaterContext);
    if (!context) throw new Error('useWater must be used within WaterProvider');
    return context;
};
