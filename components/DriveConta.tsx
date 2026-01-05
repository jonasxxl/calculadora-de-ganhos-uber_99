
import React from 'react';
import { DriveContaLogo, GasPumpIllustration } from './icons';

interface DriveContaProps {
  onSkip: () => void;
}

export const DriveConta: React.FC<DriveContaProps> = ({ onSkip }) => {
  return (
    <div className="bg-brand-bg min-h-screen text-brand-primary-text flex flex-col p-8 font-sans animate-fade-in">
        <header className="flex items-center justify-center pt-8">
            <DriveContaLogo className="w-16 h-16" />
            <h1 className="text-4xl font-bold ml-4 tracking-tight">DriveConta</h1>
        </header>

        <main className="flex-grow flex flex-col items-center justify-center text-center space-y-8 relative">
            <div className="absolute inset-0 bg-brand-accent/5 blur-3xl rounded-full transform scale-150 pointer-events-none"></div>
            <div className="relative z-10 bg-brand-card/50 p-8 rounded-full border border-brand-border/30 shadow-glow">
                <GasPumpIllustration className="w-56 h-56 opacity-90" />
            </div>
            
            <div className="space-y-2 max-w-xs z-10">
                <h2 className="text-xl font-semibold text-brand-primary-text">Controle Total</h2>
                <p className="text-brand-secondary-text">
                    Acompanhe seus abastecimentos, preços de combustível, consumo e economize dinheiro!
                </p>
            </div>
        </main>

        <footer className="space-y-4 pb-20">
            <button className="w-full bg-brand-accent text-brand-text-on-accent font-bold py-4 px-4 rounded-2xl shadow-glow transition-transform hover:scale-105 hover:bg-brand-accent-hover">
                Configurar veículo
            </button>
            <button 
                onClick={onSkip}
                className="w-full text-brand-secondary-text font-semibold py-3 px-4 rounded-2xl hover:bg-brand-card hover:text-brand-primary-text transition-colors"
            >
                Pular
            </button>
        </footer>
    </div>
  );
};
