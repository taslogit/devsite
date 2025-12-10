import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const Prices = () => {
    const priceCategories = [
        {
            title: 'Устранение протечек',
            items: [
                { service: 'Замена прокладки в кране', price: '800 ₽' },
                { service: 'Устранение протечки трубы', price: '1200 ₽' },
                { service: 'Замена смесителя', price: '1500 ₽' },
                { service: 'Ремонт шарового крана', price: '1000 ₽' }
            ]
        },
        {
            title: 'Сантехнические работы',
            items: [
                { service: 'Установка унитаза', price: '2500 ₽' },
                { service: 'Замена раковины', price: '2000 ₽' },
                { service: 'Установка ванны', price: '4000 ₽' },
                { service: 'Монтаж душевой кабины', price: '3500 ₽' }
            ]
        },
        {
            title: 'Канализация и водопровод',
            items: [
                { service: 'Прочистка канализации', price: '1200 ₽' },
                { service: 'Замена участка трубы', price: '1800 ₽' },
                { service: 'Установка счетчика воды', price: '1800 ₽' },
                { service: 'Разводка водопровода', price: '2500 ₽' }
            ]
        }
    ];

    return (
        <section id="prices" className="relative py-20 bg-white overflow-hidden">
            {/* Animated transparent background */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-32 h-32 bg-gradient-to-r from-green-200 to-blue-200 rounded-full opacity-30"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            x: [0, 120, 0],
                            y: [0, -120, 0],
                            scale: [1, 1.3, 1],
                            rotate: [0, 270, 0],
                        }}
                        transition={{
                            duration: 18 + i * 2,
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
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">Цены на услуги</h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Прозрачное ценообразование без скрытых доплат
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8 mb-12">
                    {priceCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            className="bg-slate-50 rounded-2xl p-8"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="text-xl font-bold text-slate-900 mb-6">{category.title}</h3>
                            <div className="space-y-4">
                                {category.items.map((item, itemIndex) => (
                                    <div key={itemIndex} className="flex justify-between items-center">
                                        <span className="text-slate-700">{item.service}</span>
                                        <span className="font-semibold text-blue-600">{item.price}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-2xl font-bold mb-4">Что входит в стоимость</h3>
                            <ul className="space-y-3">
                                {[
                                    'Диагностика проблемы',
                                    'Работа мастера',
                                    'Гарантия на выполненные работы',
                                    'Консультация по эксплуатации',
                                    'Уборка рабочего места'
                                ].map((item, index) => (
                                    <li key={index} className="flex items-center space-x-3">
                                        <CheckCircle className="h-5 w-5 text-green-400" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="text-center">
                            <div className="bg-white/10 rounded-xl p-6">
                                <h4 className="text-xl font-bold mb-2">Выезд мастера</h4>
                                <div className="text-3xl font-bold mb-2">БЕСПЛАТНО</div>
                                <p className="text-blue-100">При заказе любых работ</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="mt-8 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <p className="text-sm text-slate-500 max-w-4xl mx-auto">
                        * Опубликованная стоимость работ является ориентировочной, информационной и зависит от сложности ремонта
                        (не является публичной офертой, определяемой положениями Статьи 437 Части 2 Гражданского кодекса Российской Федерации).
                        Окончательная стоимость объявляется мастером после диагностики.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Prices;