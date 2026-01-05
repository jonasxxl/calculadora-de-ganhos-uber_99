import React from 'react';
import { useNavigate } from 'react-router-dom';

export const ExpenseControlBanner = () => {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate('/new-expense')}
            className="relative w-full aspect-[2/1] sm:aspect-[2.5/1] rounded-[2rem] overflow-hidden shadow-2xl bg-[#0F1C15] group cursor-pointer active:scale-[0.98] transition-all duration-300 border border-white/5"
        >
            {/* Dark Green Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#122e15] to-[#0a120b] z-0"></div>

            {/* Diagonal Divider / Design Element */}
            <div
                className="absolute inset-y-0 right-0 w-[45%] bg-gradient-to-l from-black/60 to-transparent skew-x-[-15deg] origin-bottom-right z-0"
            ></div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center px-6 py-4">

                {/* Header Tag */}
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-[9px] font-black tracking-[0.2em] text-[#ccfd34] uppercase opacity-90">Controle Financeiro</span>
                </div>

                {/* Main Title */}
                <h2 className="text-2xl sm:text-3xl font-black text-white leading-[0.9] tracking-tighter mb-2">
                    CONTROLE <br />
                    <span className="text-white">TOTAL.</span>
                </h2>

                <p className="text-[10px] sm:text-[11px] font-bold text-gray-400 mb-4 max-w-[65%] leading-tight">
                    Maximize seu lucro com tecnologia de elite.
                </p>

                {/* Button */}
                <button className="w-fit bg-[#ccfd34] hover:bg-[#b0e022] text-[#0a130c] text-[10px] sm:text-[11px] font-black px-5 py-2.5 rounded-xl uppercase tracking-wider shadow-[0_0_20px_rgba(204,253,52,0.2)] transition-all">
                    Registrar Gastos
                </button>
            </div>

            {/* Background Image Effect (Car Dashboard / Night City) */}
            <div className="absolute inset-y-0 right-0 w-1/2 opacity-40 mix-blend-overlay z-0 pointer-events-none">
                <img
                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1000"
                    alt="Night Drive"
                    className="w-full h-full object-cover mask-image-linear-to-l"
                    style={{ maskImage: 'linear-gradient(to left, black, transparent)' }}
                />
            </div>
        </div>
    );
};
