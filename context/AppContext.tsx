import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { TripAnalysis, SavedTrip, TrafficLightConfig, ProfitZone } from '../types';
import { storage, loadUserData } from '../services/storage';

interface AppState {
    costPerKm: string;
    setCostPerKm: (value: string) => void;
    // analysis
    activeAnalyses: TripAnalysis[];
    addAnalysis: (analysis: TripAnalysis) => void;
    removeAnalysis: (id: string) => void;
    setAnalysisResult: (result: TripAnalysis | null) => void;
    tripHistory: SavedTrip[];
    setTripHistory: React.Dispatch<React.SetStateAction<SavedTrip[]>>;

    // user settings
    userName: string;
    setUserName: (name: string) => void;
    userEmail: string;
    setUserEmail: (email: string) => void;
    userPhoto: string;
    setUserPhoto: (photo: string) => void;
    carModel: string;
    setCarModel: (model: string) => void;
    isDarkMode: boolean;
    setIsDarkMode: (mode: boolean) => void;

    // earnings & expenses
    expenses: any[];
    addExpense: (expense: any) => void;
    refuelHistory: any[];
    addRefuel: (refuel: any) => void;
    setRefuelHistory: React.Dispatch<React.SetStateAction<any[]>>;

    // config
    trafficLightConfig: TrafficLightConfig;
    setTrafficLightConfig: (config: TrafficLightConfig) => void;
    profitZones: ProfitZone[];
    setProfitZones: (zones: ProfitZone[]) => void;

    // mode
    isOperationMode: boolean;
    setIsOperationMode: (mode: boolean) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};

const initialZones: ProfitZone[] = [
    { id: '1', name: 'Casa', color: '#FFA051' },
    { id: '2', name: 'Área Nobre', color: '#22C55E' },
    { id: '3', name: 'Trabalho', color: '#3B82F6' },
];

const initialTrafficLightConfig: TrafficLightConfig = {
    km: [1.40, 3.30],
    hour: [30.00, 75.00],
    minute: [0.50, 1.20],
    rating: [4.22, 4.90],
    cardPosition: 'centro',
    theme: 'escuro',
    fontSize: 3,
    opacity: 100,
    duration: 15,
    orientation: 'horizontal',
    closeOnTouch: true,
    ignoreInactiveApps: false,
    colorBlindMode: false,
    activeApps: ['uber', '99', 'indrive']
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [costPerKm, setCostPerKm] = useState<string>('0.80');
    const [activeAnalyses, setActiveAnalyses] = useState<TripAnalysis[]>([]);
    const [tripHistory, setTripHistory] = useState<SavedTrip[]>([]);
    const [userName, setUserName] = useState<string>('Jenifer');
    const [userEmail, setUserEmail] = useState<string>('jenifer@exemplo.com');
    const [userPhoto, setUserPhoto] = useState<string>('https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1780&auto=format&fit=crop');
    const [carModel, setCarModel] = useState<string>('Honda Civic');
    const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
    const [trafficLightConfig, setTrafficLightConfig] = useState<TrafficLightConfig>(initialTrafficLightConfig);
    const [profitZones, setProfitZones] = useState<ProfitZone[]>(initialZones);
    const [expenses, setExpenses] = useState<any[]>([]);
    const [refuelHistory, setRefuelHistory] = useState<any[]>([]);
    const [isOperationMode, setIsOperationMode] = useState<boolean>(false);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load persisted data on mount
    useEffect(() => {
        const loadData = async () => {
            try {
                const userData = await loadUserData();
                if (userData.userName) setUserName(userData.userName);
                if (userData.userEmail) setUserEmail(userData.userEmail);
                if (userData.userPhoto) setUserPhoto(userData.userPhoto);
                if (userData.carModel) setCarModel(userData.carModel);

                const [
                    storedCostPerKm,
                    storedDarkMode,
                    storedConfig,
                    storedZones,
                    storedRefuelHistory,
                    storedOperationMode
                ] = await Promise.all([
                    storage.getItem<string>('costPerKm', '0.80'),
                    storage.getItem<boolean>('isDarkMode', false),
                    storage.getItem<TrafficLightConfig>('trafficLightConfig', initialTrafficLightConfig),
                    storage.getItem<ProfitZone[]>('profitZones', initialZones),
                    storage.getItem<any[]>('refuelHistory', []),
                    storage.getItem<boolean>('isOperationMode', false)
                ]);

                setCostPerKm(storedCostPerKm || '0.80');
                setIsDarkMode(storedDarkMode || false);
                setTrafficLightConfig(storedConfig || initialTrafficLightConfig);
                setProfitZones(storedZones || initialZones);
                setRefuelHistory(Array.isArray(storedRefuelHistory) ? storedRefuelHistory : []);

                // Check URL param for operation mode
                const params = new URLSearchParams(window.location.search);
                if (params.get('mode') === 'operation') {
                    setIsOperationMode(true);
                } else {
                    setIsOperationMode(storedOperationMode || false);
                }

                setIsLoaded(true);
            } catch (error) {
                console.error('Error loading persisted data:', error);
                setIsLoaded(true);
            }
        };

        loadData();
    }, []);

    // Persistence Effects - Save to storage when values change
    useEffect(() => { if (isLoaded) storage.setItem('userName', userName); }, [userName, isLoaded]);
    useEffect(() => { if (isLoaded) storage.setItem('userEmail', userEmail); }, [userEmail, isLoaded]);
    useEffect(() => { if (isLoaded) storage.setItem('userPhoto', userPhoto); }, [userPhoto, isLoaded]);
    useEffect(() => { if (isLoaded) storage.setItem('carModel', carModel); }, [carModel, isLoaded]);
    useEffect(() => { if (isLoaded) storage.setItem('isDarkMode', isDarkMode); }, [isDarkMode, isLoaded]);
    useEffect(() => { if (isLoaded) storage.setItem('costPerKm', costPerKm); }, [costPerKm, isLoaded]);
    useEffect(() => { if (isLoaded) storage.setItem('trafficLightConfig', trafficLightConfig); }, [trafficLightConfig, isLoaded]);
    useEffect(() => { if (isLoaded) storage.setItem('profitZones', profitZones); }, [profitZones, isLoaded]);
    useEffect(() => { if (isLoaded) storage.setItem('refuelHistory', refuelHistory); }, [refuelHistory, isLoaded]);
    useEffect(() => { if (isLoaded) storage.setItem('isOperationMode', isOperationMode); }, [isOperationMode, isLoaded]);

    // Construct state to pass
    const value = {
        costPerKm, setCostPerKm,
        activeAnalyses,
        addAnalysis: (analysis: TripAnalysis) => {
            const id = Math.random().toString(36).substr(2, 9);
            setActiveAnalyses(prev => [...prev, { ...analysis, id }]);
        },
        removeAnalysis: (id: string) => {
            setActiveAnalyses(prev => prev.filter(a => a.id !== id));
        },
        analysisResult: activeAnalyses[0] || null,
        setAnalysisResult: (res: TripAnalysis | null) => {
            if (res === null) setActiveAnalyses([]);
            else {
                const id = Math.random().toString(36).substr(2, 9);
                setActiveAnalyses([{ ...res, id }]);
            }
        },
        tripHistory, setTripHistory,
        userName, setUserName,
        userEmail, setUserEmail,
        userPhoto, setUserPhoto,
        carModel, setCarModel,
        isDarkMode, setIsDarkMode,
        trafficLightConfig, setTrafficLightConfig,
        profitZones, setProfitZones,
        expenses,
        addExpense: (ex: any) => setExpenses(prev => [...prev, ex]),
        refuelHistory,
        addRefuel: (refuel: any) => setRefuelHistory(prev => [refuel, ...prev]),
        setRefuelHistory,
        isOperationMode, setIsOperationMode
    };

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};
