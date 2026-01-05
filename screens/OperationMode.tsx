import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ResultCard } from '../components/ResultCard';
import { KaduLogo } from '../components/icons';

export const OperationMode: React.FC = () => {
    const { activeAnalyses, removeAnalysis, trafficLightConfig } = useAppContext();

    if (activeAnalyses.length === 0) {
        return (
            <div className="fixed bottom-4 right-4 flex items-center gap-2 bg-black backdrop-blur-md p-2 pl-4 rounded-full border border-[#38F704]/30 shadow-[0_0_20px_rgba(56,247,4,0.2)] animate-pulse">
                <span className="text-[10px] font-bold text-white uppercase tracking-tighter">Aguardando Corrida...</span>
                <div className="w-8 h-8">
                    <KaduLogo />
                </div>
            </div>
        );
    }

    const sortedAnalyses = [...activeAnalyses].sort((a, b) => b.netProfit - a.netProfit);

    return (
        <div className="fixed inset-0 flex flex-col items-center justify-center p-4 pointer-events-none gap-4 overflow-y-auto">
            <div className="flex flex-col items-center gap-4 w-full max-w-md pointer-events-auto py-10">
                <div className="flex justify-center mb-2">
                    <KaduLogo className="w-10 h-10 drop-shadow-[0_0_10px_rgba(56,247,4,0.5)]" />
                </div>

                {sortedAnalyses.map((analysis, index) => (
                    <div
                        key={analysis.id || index}
                        className="w-full animate-in slide-in-from-bottom-4 duration-300"
                        style={{ zIndex: 100 - index }}
                    >
                        <ResultCard
                            analysis={analysis}
                            onReset={() => analysis.id && removeAnalysis(analysis.id)}
                            config={trafficLightConfig}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
