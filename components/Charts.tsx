import React, { useEffect, useState } from 'react';

// Animated Bar Chart Component
interface BarChartProps {
    data: { label: string; value: number; color: string }[];
    height?: number;
    animated?: boolean;
}

export const BarChart: React.FC<BarChartProps> = ({ data, height = 140, animated = true }) => {
    const [isVisible, setIsVisible] = useState(!animated);
    const maxValue = Math.max(...data.map(d => d.value));

    useEffect(() => {
        if (animated) {
            const timer = setTimeout(() => setIsVisible(true), 100);
            return () => clearTimeout(timer);
        }
    }, [animated]);

    return (
        <div className="flex items-end justify-between gap-2 px-2" style={{ height }}>
            {data.map((item, index) => {
                const heightPercent = (item.value / maxValue) * 100;
                return (
                    <div key={index} className="flex flex-col items-center gap-2 flex-1">
                        <div
                            className="w-full rounded-t-xl transition-all duration-700 ease-out"
                            style={{
                                height: isVisible ? `${heightPercent}%` : '0%',
                                background: `linear-gradient(to top, ${item.color}CC, ${item.color})`,
                                minHeight: isVisible ? '8px' : '0px',
                                transitionDelay: `${index * 50}ms`,
                                boxShadow: `0 0 20px ${item.color}40`
                            }}
                        />
                        <span className="text-[10px] text-gray-500 font-bold uppercase">{item.label}</span>
                    </div>
                );
            })}
        </div>
    );
};

// Animated Donut Chart Component
interface DonutChartProps {
    value: number;
    maxValue?: number;
    size?: number;
    strokeWidth?: number;
    colors?: string[];
    animated?: boolean;
    centerContent?: React.ReactNode;
}

export const DonutChart: React.FC<DonutChartProps> = ({
    value,
    maxValue = 100,
    size = 160,
    strokeWidth = 14,
    colors = ['#00FF94', '#E0FF00', '#FF6B9D'],
    animated = true,
    centerContent
}) => {
    const [progress, setProgress] = useState(animated ? 0 : value);
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const percentage = Math.min(progress / maxValue, 1);
    const strokeDashoffset = circumference - (percentage * circumference);

    useEffect(() => {
        if (animated) {
            const timer = setTimeout(() => setProgress(value), 100);
            return () => clearTimeout(timer);
        }
    }, [value, animated]);

    // Create gradient ID
    const gradientId = `donut-gradient-${size}`;

    return (
        <div className="relative" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="transform -rotate-90">
                {/* Background circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth={strokeWidth}
                />
                {/* Gradient definition */}
                <defs>
                    <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={colors[0]} />
                        <stop offset="50%" stopColor={colors[1] || colors[0]} />
                        <stop offset="100%" stopColor={colors[2] || colors[0]} />
                    </linearGradient>
                </defs>
                {/* Progress circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke={`url(#${gradientId})`}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                    style={{ filter: `drop-shadow(0 0 10px ${colors[0]}50)` }}
                />
            </svg>
            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                {centerContent || (
                    <span className="text-4xl font-black text-white">{Math.round(progress)}</span>
                )}
            </div>
        </div>
    );
};

// Line Chart Component
interface LineChartProps {
    data: { label: string; value: number }[];
    height?: number;
    color?: string;
    secondaryColor?: string;
}

export const LineChart: React.FC<LineChartProps> = ({
    data,
    height = 80,
    color = '#00FF94',
    secondaryColor = '#FF6B9D'
}) => {
    const maxValue = Math.max(...data.map(d => d.value));
    const minValue = Math.min(...data.map(d => d.value));
    const range = maxValue - minValue || 1;

    const points = data.map((d, i) => {
        const x = (i / (data.length - 1)) * 100;
        const y = 100 - ((d.value - minValue) / range) * 100;
        return `${x},${y}`;
    }).join(' ');

    return (
        <div style={{ height }} className="relative w-full">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Primary line */}
                <polyline
                    points={points}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                {/* Secondary line (offset) */}
                {secondaryColor && (
                    <polyline
                        points={data.map((d, i) => {
                            const x = (i / (data.length - 1)) * 100;
                            const y = 100 - ((d.value * 0.8 - minValue) / range) * 100;
                            return `${x},${y}`;
                        }).join(' ')}
                        fill="none"
                        stroke={secondaryColor}
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                )}
            </svg>
            {/* Labels */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[10px] text-gray-500">
                {data.map((d, i) => (
                    <span key={i}>{d.label}</span>
                ))}
            </div>
        </div>
    );
};

// Stats Card Component
interface StatsCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    icon?: React.ReactNode;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    color?: 'green' | 'purple' | 'yellow' | 'default';
    onClick?: () => void;
}

export const StatsCard: React.FC<StatsCardProps> = ({
    title,
    value,
    subtitle,
    icon,
    trend,
    trendValue,
    color = 'default',
    onClick
}) => {
    const colorClasses = {
        green: 'text-[#00FF94]',
        purple: 'text-[#9D00FF]',
        yellow: 'text-[#E0FF00]',
        default: 'text-white'
    };

    return (
        <div
            className={`glass-card p-5 ${onClick ? 'cursor-pointer card-interactive' : ''}`}
            onClick={onClick}
        >
            <div className="flex items-center gap-2 mb-3">
                {icon && <div className="text-gray-400">{icon}</div>}
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-wide">{title}</span>
            </div>
            <div className="flex items-baseline gap-2">
                <span className={`text-3xl font-black ${colorClasses[color]}`}>
                    {value}
                </span>
                {subtitle && <span className="text-sm text-gray-500">{subtitle}</span>}
            </div>
            {trend && trendValue && (
                <div className={`flex items-center gap-1 mt-2 text-xs ${trend === 'up' ? 'text-green-400' : trend === 'down' ? 'text-red-400' : 'text-gray-400'}`}>
                    {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}
                    <span>{trendValue}</span>
                </div>
            )}
        </div>
    );
};

// Platform Badge Component
interface PlatformBadgeProps {
    name: string;
    icon?: string;
    color?: string;
}

export const PlatformBadge: React.FC<PlatformBadgeProps> = ({ name, icon, color = '#FF0000' }) => (
    <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full">
        <div
            className="w-5 h-5 rounded flex items-center justify-center text-white text-[10px] font-bold"
            style={{ backgroundColor: color }}
        >
            {icon || name.charAt(0)}
        </div>
        <span className="text-sm text-white font-medium">{name}</span>
    </div>
);

// Progress Bar Component
interface ProgressBarProps {
    value: number;
    maxValue?: number;
    color?: string;
    height?: number;
    showLabel?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
    value,
    maxValue = 100,
    color = '#00FF94',
    height = 8,
    showLabel = false
}) => {
    const [width, setWidth] = useState(0);
    const percentage = Math.min((value / maxValue) * 100, 100);

    useEffect(() => {
        const timer = setTimeout(() => setWidth(percentage), 100);
        return () => clearTimeout(timer);
    }, [percentage]);

    return (
        <div className="w-full">
            <div
                className="w-full bg-white/5 rounded-full overflow-hidden"
                style={{ height }}
            >
                <div
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{
                        width: `${width}%`,
                        background: `linear-gradient(90deg, ${color}, ${color}CC)`,
                        boxShadow: `0 0 10px ${color}50`
                    }}
                />
            </div>
            {showLabel && (
                <div className="flex justify-between mt-1 text-xs text-gray-500">
                    <span>{value}</span>
                    <span>{maxValue}</span>
                </div>
            )}
        </div>
    );
};
