import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import { Send } from 'lucide-react';

const formSchema = z.object({
    name: z.string().min(2, 'Имя должно содержать минимум 2 символа'),
    phone: z.string().min(10, 'Введите корректный номер телефона'),
    email: z.string().email('Введите корректный email').optional().or(z.literal('')),
    message: z.string().optional(),
    consent: z.boolean().refine(val => val === true, 'Необходимо согласие на обработку данных')
});

type FormData = z.infer<typeof formSchema>;

const ContactForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showConsent, setShowConsent] = useState(false);

    const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
        resolver: zodResolver(formSchema)
    });

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);

        // Simulate email sending
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));

            const emailBody = `
            Новая заявка с сайта главный-сантехник.рф
            
            Имя: ${data.name}
            Телефон: ${data.phone}
            Email: ${data.email || 'Не указан'}
            Сообщение: ${data.message || 'Не указано'}
            
            Время заявки: ${new Date().toLocaleString('ru-RU')}
          `;

            console.log('Email would be sent:', emailBody);

            toast.success('Заявка отправлена! Мы свяжемся с вами в течение 15 минут.');
            reset();
        } catch (error) {
            toast.error('Ошибка отправки заявки. Попробуйте еще раз.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Оставить заявку</h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <input
                        {...register('name')}
                        type="text"
                        placeholder="Ваше имя *"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                    {errors.name && (
                        <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                    )}
                </div>

                <div>
                    <input
                        {...register('phone')}
                        type="tel"
                        placeholder="Телефон *"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                    {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                    )}
                </div>

                <div>
                    <input
                        {...register('email')}
                        type="email"
                        placeholder="Email (необязательно)"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                </div>

                <div>
                    <textarea
                        {...register('message')}
                        placeholder="Опишите проблему (необязательно)"
                        rows={3}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    />
                </div>

                <div className="flex items-start space-x-3">
                    <input
                        {...register('consent')}
                        type="checkbox"
                        id="consent"
                        className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
                    />
                    <label htmlFor="consent" className="text-sm text-slate-600">
                        Я согласен на{' '}
                        <button
                            type="button"
                            onClick={() => setShowConsent(true)}
                            className="text-blue-600 hover:underline"
                        >
                            обработку персональных данных
                        </button>
                        {' '}*
                    </label>
                </div>
                {errors.consent && (
                    <p className="text-red-500 text-sm">{errors.consent.message}</p>
                )}

                <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    {isSubmitting ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                    ) : (
                        <>
                            <Send className="h-5 w-5" />
                            <span>Отправить заявку</span>
                        </>
                    )}
                </motion.button>
            </form>

            {showConsent && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-4xl max-h-[80vh] overflow-y-auto p-6">
                        <h4 className="text-lg font-bold mb-4">Согласие на обработку персональных данных</h4>
                        <div className="text-sm text-slate-600 space-y-2 mb-4">
                            <p>Пользователь, оставляя заявку на сайте https://главный-сантехник.рф/, принимает настоящее Согласие на обработку персональных данных (далее – Согласие). Действуя свободно, своей волей и в своем интересе, а также подтверждая свою дееспособность, Пользователь дает согласие ООО «Экспекто» (ИНН 7814713412), расположенному по адресу 197183, г. Санкт-Петербург, Липовая аллея, д. 9, строение А, помещение 12Н, на обработку своих персональных данных со следующими условиями:</p>

                            <p><strong>1.</strong> Данное Согласие дается на обработку персональных данных, как без использования средств автоматизации, так и с их использованием.</p>

                            <p><strong>2.</strong> Согласие дается на обработку следующих персональных данных: персональные данные, не являющиеся специальными или биометрическими: контактные телефоны; адреса электронной почты; место работы и занимаемая должность; пользовательские данные (сведения о местоположении; тип и версия ОС; тип и версия Браузера; тип устройства и разрешение его экрана; источник откуда пришел на сайт пользователь; с какого сайта или по какой рекламе; язык ОС и Браузера; какие страницы открывает и на какие кнопки нажимает пользователь; ip-адрес.</p>

                            <p><strong>3.</strong> Персональные данные не являются общедоступными.</p>

                            <p><strong>4.</strong> Цель обработки персональных данных: обработка входящих запросов физических лиц с целью консультирования; аналитика действий физического лица на сайте и функционирования сайта; проведение рекламных и новостных рассылок.</p>

                            <p><strong>5.</strong> Основание обработки персональных данных: ст. 24 Конституции Российской Федерации; ст. 6 Федерального закона №152-ФЗ «О персональных данных»; настоящее согласие на обработку персональных данных.</p>

                            <p><strong>6.</strong> В ходе обработки с персональными данными будут совершены следующие действия: сбор; запись; систематизация; накопление; хранение; уточнение (обновление, изменение); извлечение; использование; передача (распространение, предоставление, доступ); блокирование; удаление; уничтожение.</p>

                            <p><strong>7.</strong> Персональные данные обрабатываются до отписки физического лица от рекламных и новостных рассылок. Также обработка персональных данных может быть прекращена по запросу субъекта персональных данных. Хранение персональных данных, зафиксированных на бумажных носителях, осуществляется согласно Федеральному закону №125-ФЗ «Об архивном деле в Российской Федерации» и иным нормативно правовым актам в области архивного дела и архивного хранения.</p>

                            <p><strong>8.</strong> Согласие может быть отозвано субъектом персональных данных или его представителем путем направления письменного заявления в ООО «Экспекто» или его представителю по адресу, указанному в начале данного Согласия.</p>

                            <p><strong>9.</strong> В случае отзыва субъектом персональных данных или его представителем согласия на обработку персональных данных ООО «Экспекто» вправе продолжить обработку персональных данных без согласия субъекта персональных данных при наличии оснований, указанных в пунктах 2 – 11 части 1 статьи 6, части 2 статьи 10 и части 2 статьи 11 Федерального закона №152-ФЗ «О персональных данных» от 27.07.2006 г.</p>

                            <p><strong>10.</strong> Настоящее согласие действует все время до момента прекращения обработки персональных данных, указанных в п.п. 7 и 8 данного Согласия.</p>
                        </div>
                        <button
                            onClick={() => setShowConsent(false)}
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Закрыть
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ContactForm;