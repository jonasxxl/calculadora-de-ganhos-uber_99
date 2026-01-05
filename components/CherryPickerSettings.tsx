
import React, { useState } from 'react';
import { ArrowLeftIcon, DollarSignIcon, StarIcon, ChatBubbleIcon } from './icons';
import { NumberStepper } from './NumberStepper';

interface CherryPickerSettingsProps {
  onBack: () => void;
}

const ToggleSwitch: React.FC<{ enabled: boolean; onChange: (enabled: boolean) => void; }> = ({ enabled, onChange }) => (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`${enabled ? 'bg-brand-accent' : 'bg-gray-700'} relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 focus:ring-offset-brand-card`}
    >
      <span
        className={`${enabled ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
      />
    </button>
);


const SettingsSection: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
}> = ({ icon, title, description, children }) => (
    <div className="py-6 border-b border-brand-border last:border-b-0">
        <div className="flex items-start gap-4">
            <div className="text-brand-accent mt-1 bg-brand-accent/10 p-2 rounded-lg">{icon}</div>
            <div className="flex-1">
                <h3 className="font-bold text-brand-primary-text text-lg">{title}</h3>
                <p className="text-sm text-brand-secondary-text mt-1 leading-relaxed">{description}</p>
            </div>
        </div>
        <div className="mt-6 pl-0 md:pl-14">
            {children}
        </div>
    </div>
);


export const CherryPickerSettings: React.FC<CherryPickerSettingsProps> = ({ onBack }) => {
    const [earnPerHourBad, setEarnPerHourBad] = useState(20.00);
    const [earnPerHourGood, setEarnPerHourGood] = useState(39.70);
    const [ratingBad, setRatingBad] = useState(4.75);
    const [ratingGood, setRatingGood] = useState(4.85);
    const [earnPerKmBad, setEarnPerKmBad] = useState(1.20);
    const [earnPerKmGood, setEarnPerKmGood] = useState(1.40);
    const [textNotification, setTextNotification] = useState(true);

    const handleSave = (setting: string) => {
        // Placeholder for future save logic
        console.log(`Saving ${setting}...`);
    }

  return (
    <div className="w-full max-w-md mx-auto bg-brand-bg animate-fade-in text-brand-primary-text">
        <header className="flex items-center p-4 sticky top-0 bg-brand-bg/90 backdrop-blur-sm z-10 -mx-4 px-4 border-b border-brand-border">
            <button onClick={onBack} className="mr-4 text-brand-secondary-text hover:text-brand-primary-text">
                <ArrowLeftIcon className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold text-brand-primary-text">Seletor de Corridas</h1>
        </header>

        <main className="space-y-2 pb-24 px-2">
            <SettingsSection
                icon={<DollarSignIcon className="w-6 h-6"/>}
                title="Ganhos por KM"
                description="Defina o valor por KM. 'Ruim' não vale a pena aceitar. 'Bom' vale a pena."
            >
                <div className="flex items-center justify-between bg-brand-card p-4 rounded-xl border border-brand-border">
                     <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-brand-secondary-text w-8">Ruim</span>
                            <NumberStepper value={earnPerKmBad} onChange={setEarnPerKmBad} step={0.05} />
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-brand-secondary-text w-8">Bom</span>
                            <NumberStepper value={earnPerKmGood} onChange={setEarnPerKmGood} step={0.05} />
                        </div>
                    </div>
                    <button onClick={() => handleSave('earnPerKm')} className="self-center bg-brand-bg text-xs text-brand-accent font-bold py-2 px-4 rounded-lg border border-brand-accent hover:bg-brand-accent hover:text-white transition-colors ml-4">
                        SALVAR
                    </button>
                </div>
            </SettingsSection>
            
            <SettingsSection
                icon={<DollarSignIcon className="w-6 h-6"/>}
                title="Ganhos por Hora"
                description="Defina os ganhos por hora preferidos. 'Ruim' não vale a pena aceitar. 'Bom' vale a pena."
            >
                <div className="flex items-center justify-between bg-brand-card p-4 rounded-xl border border-brand-border">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-brand-secondary-text w-8">Ruim</span>
                            <NumberStepper value={earnPerHourBad} onChange={setEarnPerHourBad} step={0.5} />
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-brand-secondary-text w-8">Bom</span>
                            <NumberStepper value={earnPerHourGood} onChange={setEarnPerHourGood} step={0.5} />
                        </div>
                    </div>
                    <button onClick={() => handleSave('earnPerHour')} className="self-center bg-brand-bg text-xs text-brand-accent font-bold py-2 px-4 rounded-lg border border-brand-accent hover:bg-brand-accent hover:text-white transition-colors ml-4">
                        SALVAR
                    </button>
                </div>
            </SettingsSection>

            <SettingsSection
                icon={<StarIcon className="w-6 h-6"/>}
                title="Avaliação do Passageiro"
                description="Defina a avaliação do passageiro. 'Ruim' não vale a pena aceitar. 'Bom' vale a pena."
            >
                 <div className="flex items-center justify-between bg-brand-card p-4 rounded-xl border border-brand-border">
                     <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-brand-secondary-text w-8">Ruim</span>
                            <NumberStepper value={ratingBad} onChange={setRatingBad} step={0.01} />
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-brand-secondary-text w-8">Bom</span>
                            <NumberStepper value={ratingGood} onChange={setRatingGood} step={0.01} />
                        </div>
                    </div>
                    <button onClick={() => handleSave('rating')} className="self-center bg-brand-bg text-xs text-brand-accent font-bold py-2 px-4 rounded-lg border border-brand-accent hover:bg-brand-accent hover:text-white transition-colors ml-4">
                        SALVAR
                    </button>
                </div>
            </SettingsSection>

             <div className="py-6 px-2">
                <div className="flex items-start gap-4">
                    <div className="text-brand-accent mt-1 bg-brand-accent/10 p-2 rounded-lg"><ChatBubbleIcon className="w-6 h-6"/></div>
                    <div className="flex-1">
                        <h3 className="font-bold text-brand-primary-text text-lg">Notificações</h3>
                        <p className="text-sm text-brand-secondary-text mt-1 leading-relaxed">Receba uma notificação de texto/voz resumindo os detalhes de cada viagem calculada.</p>
                        <div className="flex items-center justify-between mt-4 bg-brand-card p-4 rounded-xl border border-brand-border">
                            <span className="text-brand-primary-text font-medium">Notificação de Texto</span>
                            <ToggleSwitch enabled={textNotification} onChange={setTextNotification} />
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>
  );
};
