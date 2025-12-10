import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import ContactForm from './ContactForm';

const Contact = () => {
    const contactInfo = [
        {
            icon: Phone,
            title: 'Телефон',
            details: ['+7 (812) 345-67-89', '+7 (921) 123-45-67'],
            color: 'text-green-600'
        },
        {
            icon: Mail,
            title: 'Email',
            details: ['info@главный-сантехник.рф', 'zakaz@главный-сантехник.рф'],
            color: 'text-blue-600'
        },
        {
            icon: MapPin,
            title: 'Адрес',
            details: ['г. Санкт-Петербург', 'Липовая аллея, д. 9, стр. А, помещение 12Н'],
            color: 'text-red-600'
        },
        {
            icon: Clock,
            title: 'Режим работы',
            details: ['Круглосуточно', '24 часа в сутки, 7 дней в неделю'],
            color: 'text-purple-600'
        }
    ];

    return (
        <section id="contact" className="relative py-20 bg-white overflow-hidden">
            {/* Animated transparent background */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-32 h-32 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full opacity-30"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            x: [0, 160, 0],
                            y: [0, -160, 0],
                            scale: [1, 1.5, 1],
                            rotate: [0, 180, 0],
                        }}
                        transition={{
                            duration: 22 + i * 2,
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
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">Контакты</h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Свяжитесь с нами любым удобным способом. Мы работаем круглосуточно!
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="grid sm:grid-cols-2 gap-8 mb-8">
                            {contactInfo.map((info, index) => (
                                <div key={index} className="text-center">
                                    <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <info.icon className={`h-8 w-8 ${info.color}`} />
                                    </div>
                                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{info.title}</h3>
                                    {info.details.map((detail, detailIndex) => (
                                        <p key={detailIndex} className="text-slate-600">{detail}</p>
                                    ))}
                                </div>
                            ))}
                        </div>

                        <div className="bg-slate-50 rounded-2xl p-8">
                            <h3 className="text-xl font-bold text-slate-900 mb-4">Наши преимущества</h3>
                            <ul className="space-y-3">
                                {[
                                    'Выезд в течение 40 минут',
                                    'Гарантия до 2 лет на все работы',
                                    'Скидки льготным категориям граждан',
                                    'Работаем без выходных и праздников',
                                    'Бесплатная диагностика при заказе работ'
                                ].map((item, index) => (
                                    <li key={index} className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                        <span className="text-slate-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <ContactForm />
                    </motion.div>
                </div>

                <motion.div
                    className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h3 className="text-2xl font-bold mb-4">Экстренный вызов</h3>
                    <p className="text-blue-100 mb-6">
                        Прорвало трубу? Не работает канализация? Звоните прямо сейчас!
                    </p>
                    <a
                        href="tel:+78123456789"
                        className="inline-flex items-center space-x-2 bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                        <Phone className="h-5 w-5" />
                        <span>+7 (812) 345-67-89</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;