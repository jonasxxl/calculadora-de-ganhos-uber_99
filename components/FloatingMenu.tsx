import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export const FloatingMenu = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        {
            id: 'home',
            icon: 'home',
            label: 'Home',
            route: '/dashboard'
        },
        {
            id: 'stations',
            icon: 'local_gas_station',
            label: 'Postos',
            route: '/nearby-stations'
        },
        {
            id: 'history',
            icon: 'receipt_long',
            label: 'Extrato',
            route: '/history'
        },
        {
            id: 'profile',
            icon: 'person',
            label: 'Perfil',
            route: '/settings'
        }
    ];

    const isActive = (route: string) => location.pathname === route;

    const mainRoutes = ['/dashboard', '/nearby-stations', '/settings', '/history', '/earnings-calculator', '/versus-comparison', '/new-expense'];
    const shouldShowMenu = mainRoutes.includes(location.pathname);

    if (!shouldShowMenu) return null;

    return (
        <div className="fixed bottom-8 left-0 right-0 z-[100] flex justify-center px-4">
            <div className="bg-[#1c1c1e]/80 backdrop-blur-2xl rounded-full p-2 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 flex items-center">
                {menuItems.map((item) => {
                    const active = isActive(item.route);
                    return (
                        <motion.button
                            key={item.id}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate(item.route)}
                            className={`flex items-center justify-center transition-all duration-300 px-4 py-3 rounded-full ${active
                                ? 'bg-[#c0fd3f] text-black shadow-[0_10px_20px_rgba(192,253,63,0.3)] mx-1'
                                : 'text-white/40 hover:text-white'
                                }`}
                        >
                            <span className={`material-symbols-outlined ${active ? 'text-[22px] font-bold' : 'text-[26px]'}`}>
                                {item.icon}
                            </span>
                            {active && (
                                <span className="ml-2 font-black text-xs uppercase tracking-widest whitespace-nowrap">
                                    {item.label}
                                </span>
                            )}
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
};
