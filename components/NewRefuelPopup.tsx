
import React, { useState, useEffect } from 'react';
import {
    SteeringWheelIcon, FuelDropIcon, GasCanIcon, DollarSignIcon, CostsIcon,
    ClockIcon, LocationPinIcon, SunIcon
} from './icons';

interface NewRefuelPopupProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: any) => void;
}

const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

const getDefaultDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
};

const ToggleSwitch: React.FC<{ enabled: boolean; onChange: (enabled: boolean) => void; }> = ({ enabled, onChange }) => (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`${enabled ? 'bg-brand-accent' : 'bg-gray-700'} relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent/50`}
      aria-pressed={enabled}
    >
      <span
        className={`${enabled ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
      />
    </button>
);

const InputRow: React.FC<{ label: string; icon: React.ReactNode; children: React.ReactNode; }> = ({ label, icon, children }) => (
    <div>
        <label className="text-xs text-brand-secondary-text font-semibold mb-1 block uppercase tracking-wider">{label}</label>
        <div className="flex items-center gap-3 bg-brand-bg p-3 rounded-lg border border-brand-border focus-within:border-brand-accent focus-within:ring-1 focus-within:ring-brand-accent/50 transition-all">
            <div className="text-brand-secondary-text">{icon}</div>
            <div className="flex-grow text-brand-primary-text">{children}</div>
        </div>
    </div>
);

export const NewRefuelPopup: React.FC<NewRefuelPopupProps> = ({ isOpen, onClose, onSave }) => {
    const [odometer, setOdometer] = useState('');
    const [liters, setLiters] = useState('');
    const [pricePerLiter, setPricePerLiter] = useState('');
    const [totalCost, setTotalCost] = useState(0);
    const [dateTime, setDateTime] = useState(getDefaultDateTime());
    const [stationName, setStationName] = useState('');
    const [isGpsEnabled, setIsGpsEnabled] = useState(false);

    // Helper to format input automatically (e.g. 550 -> 5,50)
    const handleDecimalChange = (value: string, setter: (val: string) => void) => {
        // Remove non-numeric characters
        const numericValue = value.replace(/\D/g, '');

        if (!numericValue) {
            setter('');
            return;
        }

        // Convert to float (divide by 100 for 2 decimal places)
        const floatValue = parseFloat(numericValue) / 100;

        // Format to PT-BR string
        const formatted = floatValue.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        setter(formatted);
    };

    // Helper to parse the formatted string back to a number for calculation
    const parseFormattedNumber = (value: string) => {
        if (!value) return 0;
        // Remove thousands separators (dots) and replace decimal separator (comma) with dot
        return parseFloat(value.replace(/\./g, '').replace(',', '.')) || 0;
    };

    useEffect(() => {
        const l = parseFormattedNumber(liters);
        const p = parseFormattedNumber(pricePerLiter);
        setTotalCost(l * p);
    }, [liters, pricePerLiter]);

    useEffect(() => {
        if (isGpsEnabled) {
            setStationName('Posto Ipiranga - Av. Paulista'); // Simulate GPS detection
        } else {
            setStationName('');
        }
    }, [isGpsEnabled]);

    const handleSaveClick = () => {
        // Use the parsing logic to get clean numbers for saving
        const cleanLiters = parseFormattedNumber(liters).toString().replace('.', ',');
        const cleanPrice = parseFormattedNumber(pricePerLiter).toString().replace('.', ',');
        
        const data = { odometer, liters: cleanLiters, pricePerLiter: cleanPrice, totalCost, dateTime, stationName };
        onSave(data);
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-title"
        >
            <div 
                className="bg-brand-card rounded-2xl w-full max-w-md flex flex-col shadow-soft border border-brand-border max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 id="popup-title" className="shrink-0 text-center text-xl font-bold text-brand-primary-text py-4 border-b border-brand-border">
                    Novo Abastecimento
                </h2>
                
                <div className="flex-1 overflow-y-auto p-6 space-y-4 text-brand-primary-text min-h-0">
                    <InputRow label="Quilometragem Atual" icon={<SteeringWheelIcon className="w-5 h-5"/>}>
                        <input type="number" placeholder="0" className="w-full bg-transparent outline-none font-semibold text-brand-primary-text placeholder-brand-secondary-text" value={odometer} onChange={e => setOdometer(e.target.value)} />
                        <span className="text-sm text-brand-secondary-text font-semibold">km</span>
                    </InputRow>

                    <InputRow label="Litros Abastecidos" icon={<FuelDropIcon className="w-5 h-5"/>}>
                        <input 
                            type="text" 
                            inputMode="numeric" 
                            placeholder="0,00" 
                            className="w-full bg-transparent outline-none font-semibold text-brand-primary-text placeholder-brand-secondary-text" 
                            value={liters} 
                            onChange={e => handleDecimalChange(e.target.value, setLiters)} 
                        />
                         <span className="text-sm text-brand-secondary-text font-semibold">L</span>
                    </InputRow>
                    
                     <InputRow label="Tipo de Combustível" icon={<GasCanIcon className="w-5 h-5"/>}>
                        <select className="w-full bg-transparent outline-none font-semibold appearance-none text-brand-primary-text">
                            <option className="bg-brand-bg">Gasolina Comum</option>
                            <option className="bg-brand-bg">Gasolina Aditivada</option>
                            <option className="bg-brand-bg">Etanol</option>
                            <option className="bg-brand-bg">Diesel</option>
                            <option className="bg-brand-bg">GNV</option>
                        </select>
                    </InputRow>

                    <InputRow label="Preço por Litro" icon={<DollarSignIcon className="w-5 h-5"/>}>
                        <span className="text-sm text-brand-secondary-text font-semibold mr-1">R$</span>
                        <input 
                            type="text" 
                            inputMode="numeric" 
                            placeholder="0,00" 
                            className="w-full bg-transparent outline-none font-semibold text-brand-primary-text placeholder-brand-secondary-text" 
                            value={pricePerLiter} 
                            onChange={e => handleDecimalChange(e.target.value, setPricePerLiter)} 
                        />
                    </InputRow>

                    <InputRow label="Custo Total" icon={<CostsIcon className="w-5 h-5"/>}>
                         <input type="text" readOnly value={formatCurrency(totalCost)} className="w-full bg-transparent outline-none font-bold text-brand-accent" />
                    </InputRow>
                    
                    <InputRow label="Data e Hora do Abastecimento" icon={<ClockIcon className="w-5 h-5"/>}>
                        <input type="datetime-local" value={dateTime} onChange={e => setDateTime(e.target.value)} className="w-full bg-transparent outline-none font-semibold text-brand-primary-text [color-scheme:dark]"/>
                    </InputRow>

                    <InputRow label="Posto de Abastecimento" icon={<LocationPinIcon className={`w-5 h-5 transition-colors ${isGpsEnabled ? 'text-brand-accent' : 'text-brand-secondary-text'}`}/>}>
                         <input type="text" placeholder="Digite o nome do posto" value={stationName} onChange={e => setStationName(e.target.value)} disabled={isGpsEnabled} className="w-full bg-transparent outline-none font-semibold text-brand-primary-text placeholder-brand-secondary-text disabled:text-brand-secondary-text disabled:cursor-not-allowed rounded-md px-1"/>
                         <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-brand-secondary-text">GPS</span>
                            <ToggleSwitch enabled={isGpsEnabled} onChange={setIsGpsEnabled}/>
                         </div>
                    </InputRow>

                    <InputRow label="Condições Climáticas" icon={<SunIcon className="w-5 h-5"/>}>
                        <p className="font-semibold text-brand-secondary-text text-sm">25°C, 70% Umidade, Ensolarado</p>
                    </InputRow>
                </div>
                
                <div className="shrink-0 flex justify-between items-center p-4 bg-brand-bg/50 border-t border-brand-border rounded-b-2xl">
                    <button 
                        onClick={onClose}
                        type="button"
                        className="font-bold text-brand-secondary-text px-6 py-3 rounded-lg hover:bg-brand-bg transition-colors"
                    >
                        Cancelar
                    </button>
                    <button 
                        onClick={handleSaveClick}
                        type="button"
                        className="bg-brand-accent text-brand-text-on-accent font-bold px-8 py-3 rounded-lg shadow-glow hover:bg-brand-accent-hover transition-all transform hover:scale-105"
                    >
                        Salvar
                    </button>
                </div>
            </div>
        </div>
    );
};
