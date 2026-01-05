import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PulsatingLoader from '../components/ui/pulsating-loader';

export const SplashScreen: React.FC = () => {
    const navigate = useNavigate();
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsExiting(true);
            // Aguarda animação de saída antes de navegar
            setTimeout(() => {
                const hasSeenWelcome = localStorage.getItem('hasSeenWelcome');
                if (hasSeenWelcome === 'true') {
                    navigate('/dashboard', { replace: true });
                } else {
                    navigate('/welcome', { replace: true });
                }
            }, 500); // Tempo da animação de fade-out
        }, 4000); // Aumentado para 4 segundos

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div
            className={`fixed inset-0 bg-black flex items-center justify-center transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'
                }`}
            style={{ zIndex: 99999 }}
        >
            <div className="relative flex flex-col items-center animate-in fade-in zoom-in duration-1000">
                {/* New Kadu Logo Image - Enlarged and Centered */}
                <div className="w-full max-w-sm px-8 flex items-center justify-center mb-12">
                    <img
                        src="/assets/kadu-logo.png"
                        alt="Kadu Logo"
                        className="w-full h-auto object-contain"
                    />
                </div>

                {/* Loading Animation - Smaller */}
                <div className="mt-4 scale-75">
                    <PulsatingLoader />
                </div>
            </div>
        </div>
    );
};
