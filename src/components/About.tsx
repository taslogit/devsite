import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, CheckCircle } from 'lucide-react';

const About = () => {
    const stats = [
        { icon: Users, value: '1000+', label: 'Довольных клиентов' },
        { icon: Clock, value: '10+', label: 'Лет опыта' },
        { icon: Award, value: '100%', label: 'Гарантия качества' },
        { icon: CheckCircle, value: '24/7', label: 'Круглосуточно' }
    ];

    return (
        <section id="about" className="relative py-20 bg-white overflow-hidden">
            {/* Animated transparent background */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-32 h-32 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full opacity-30"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            x: [0, 100, 0],
                            y: [0, -100, 0],
                            scale: [1, 1.2, 1],
                            rotate: [0, 180, 0],
                        }}
                        transition={{
                            duration: 15 + i * 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">О нашей компании</h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Мы — команда профессиональных сантехников с многолетним опытом работы.
                        Предоставляем качественные услуги по доступным ценам с гарантией до 2 лет.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Профессиональный сантехник за работой"
                            className="rounded-2xl shadow-xl w-full h-96 object-cover"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl font-bold text-slate-900">Почему выбирают нас?</h3>
                        <ul className="space-y-4">
                            {[
                                'Быстрый выезд — приедем в течение 40 минут',
                                'Гарантия на все виды работ до 2 лет',
                                'Скидки для пенсионеров, льготников и многодетных семей',
                                'Работаем круглосуточно без выходных',
                                'Используем только качественные материалы',
                                'Фиксированные цены без скрытых доплат'
                            ].map((item, index) => (
                                <li key={index} className="flex items-start space-x-3">
                                    <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                <motion.div
                    className="grid grid-cols-2 md:grid-cols-4 gap-8"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <stat.icon className="h-8 w-8 text-blue-600" />
                            </div>
                            <div className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</div>
                            <div className="text-slate-600">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default About;