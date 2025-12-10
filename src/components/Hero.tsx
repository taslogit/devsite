import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Shield, Users, Percent } from 'lucide-react';

const Hero = () => {
    const features = [
        { icon: Clock, text: 'Приедем за 40 минут', color: 'text-blue-500' },
        { icon: Shield, text: 'Гарантия до 2 лет', color: 'text-green-500' },
        { icon: Users, text: 'Скидки пенсионерам', color: 'text-purple-500' },
        { icon: Percent, text: 'Работаем 24/7', color: 'text-orange-500' }
    ];

    return (
        <section className="relative min-h-screen bg-gradient-to-br from-slate-800 to-slate-900 pt-16 overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-40 h-40 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-70"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            x: [0, 150, 0],
                            y: [0, -150, 0],
                            scale: [1, 1.5, 1],
                            rotate: [0, 360, 0],
                        }}
                        transition={{
                            duration: 12 + i * 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <motion.h1
                            className="text-4xl md:text-6xl font-bold text-white mb-6"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            Сантехнические работы{' '}
                            <span className="text-blue-400">любой сложности</span>
                        </motion.h1>

                        <motion.p
                            className="text-xl text-slate-300 mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            Профессиональные сантехники с опытом работы более 10 лет.
                            Качественно, быстро, с гарантией.
                        </motion.p>

                        <motion.div
                            className="grid grid-cols-2 gap-4 mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center space-x-3 bg-slate-700/80 p-4 rounded-lg backdrop-blur-sm">
                                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                                    <span className="text-slate-200 font-medium">{feature.text}</span>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Профессиональный сантехник за работой"
                            className="rounded-2xl shadow-xl w-full h-96 object-cover"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;