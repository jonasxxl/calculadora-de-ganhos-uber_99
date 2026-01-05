import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export const Welcome: React.FC = () => {
    const navigate = useNavigate();
    const { setIsOperationMode } = useAppContext();

    const handleGetStarted = () => {
        localStorage.setItem('hasSeenWelcome', 'true');
        navigate('/login');
    };

    return (
        <div className="bg-[#121212] min-h-screen flex flex-col relative overflow-hidden text-white font-sans">
            {/* Top Section with Background Image */}
            <div className="relative h-[60%] w-full overflow-hidden">
                <img
                    alt="Motorista usando App"
                    className="w-full h-full object-cover"
                    src="/welcome_bg.png"
                />
                {/* Gradient Overlay to blend with bottom section */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#121212]"></div>
            </div>

            {/* Bottom Content Section */}
            <div className="absolute bottom-0 w-full h-[50%] bg-[#121212] rounded-t-[3rem] px-8 pt-12 pb-8 flex flex-col justify-between z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.3)]">
                <div className="space-y-4">
                    <h1 className="text-4xl font-bold leading-[1.15] text-white tracking-tight">
                        Maximize seus ganhos <br />
                        na Uber e 99 com <br />
                        inteligência real!
                    </h1>
                    <p className="text-gray-400 text-sm font-normal leading-relaxed max-w-xs pt-2">
                        O VIA calcula automaticamente o lucro de cada corrida em tempo real, ajudando você a escolher apenas as melhores ofertas.
                    </p>
                </div>

                <div className="w-full mt-8">
                    <button
                        onClick={handleGetStarted}
                        className="w-full group relative bg-[#c0fd3f] hover:bg-[#a8e030] active:scale-[0.98] transition-all duration-300 rounded-2xl h-14 pl-6 pr-2 shadow-lg flex items-center justify-between"
                    >
                        <span className="text-black font-bold text-base tracking-wide">Começar agora</span>
                        <div className="w-10 h-10 flex items-center justify-center text-black group-hover:translate-x-1 transition-transform duration-300">
                            <span className="material-symbols-outlined text-2xl font-light">arrow_right_alt</span>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};
