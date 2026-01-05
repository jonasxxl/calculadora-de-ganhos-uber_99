import { motion } from 'framer-motion';

export default function AudioWaveLoader() {
    const bars = [1, 2, 3, 4, 5];

    return (
        <div className="flex items-center justify-center gap-1.5 h-12">
            {bars.map((bar, index) => (
                <motion.div
                    key={index}
                    className="w-2 bg-[#c0fd3f] rounded-full"
                    initial={{ height: "20%" }}
                    animate={{
                        height: ["20%", "70%", "20%"]
                    }}
                    transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.15, // Stagger for wave effect
                    }}
                />
            ))}
        </div>
    );
}
