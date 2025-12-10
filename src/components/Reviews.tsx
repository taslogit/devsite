import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Reviews = () => {
    const reviews = [
        {
            name: 'Анна Петрова',
            rating: 5,
            text: 'Отличная работа! Мастер приехал быстро, устранил протечку качественно. Цены адекватные, рекомендую!',
            date: '15 января 2025'
        },
        {
            name: 'Михаил Сидоров',
            rating: 5,
            text: 'Заменили всю сантехнику в ванной. Работали аккуратно, убрали за собой. Гарантию дали на 2 года.',
            date: '8 января 2025'
        },
        {
            name: 'Елена Козлова',
            rating: 5,
            text: 'Вызывала мастера ночью из-за прорыва трубы. Приехали за 30 минут, быстро все починили. Спасибо!',
            date: '3 января 2025'
        },
        {
            name: 'Владимир Иванов',
            rating: 5,
            text: 'Профессиональный подход, качественные материалы. Установили новый унитаз, все работает отлично.',
            date: '28 декабря 2024'
        },
        {
            name: 'Мария Николаева',
            rating: 5,
            text: 'Как пенсионерка получила скидку 15%. Мастер вежливый, работу выполнил качественно и быстро.',
            date: '22 декабря 2024'
        },
        {
            name: 'Дмитрий Смирнов',
            rating: 5,
            text: 'Прочистили канализацию, заменили несколько труб. Работа выполнена на высшем уровне, цены честные.',
            date: '18 декабря 2024'
        }
    ];

    return (
        <section id="reviews" className="relative py-20 bg-slate-50 overflow-hidden">
            {/* Animated transparent background */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-32 h-32 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full opacity-30"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            x: [0, 140, 0],
                            y: [0, -140, 0],
                            scale: [1, 1.4, 1],
                            rotate: [0, 360, 0],
                        }}
                        transition={{
                            duration: 20 + i * 2,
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
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">Отзывы клиентов</h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Более 1000 довольных клиентов доверили нам свои сантехнические проблемы
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={index}
                            className="bg-white rounded-2xl p-8 shadow-lg relative"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                        >
                            <Quote className="h-8 w-8 text-blue-200 mb-4" />

                            <div className="flex items-center mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                                ))}
                            </div>

                            <p className="text-slate-700 mb-6 leading-relaxed">{review.text}</p>

                            <div className="border-t border-slate-200 pt-4">
                                <div className="font-semibold text-slate-900">{review.name}</div>
                                <div className="text-sm text-slate-500">{review.date}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className="mt-16 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <div className="bg-white rounded-2xl p-8 shadow-lg inline-block">
                        <div className="flex items-center justify-center space-x-4 mb-4">
                            <div className="text-4xl font-bold text-slate-900">4.9</div>
                            <div>
                                <div className="flex items-center mb-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                                <div className="text-slate-600">Средняя оценка</div>
                            </div>
                        </div>
                        <div className="text-slate-500">На основе 1000+ отзывов</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Reviews;