import React from 'react';
    import { Wrench, Phone, Mail, MapPin } from 'lucide-react';

    const Footer = () => {
      return (
        <footer className="bg-slate-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="bg-blue-500 p-2 rounded-lg">
                    <Wrench className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Главный Сантехник</h3>
                    <p className="text-sm text-slate-400">Сантехнические работы</p>
                  </div>
                </div>
                <p className="text-slate-400 text-sm">
                  Профессиональные сантехнические услуги в Санкт-Петербурге. 
                  Работаем круглосуточно с гарантией качества.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Услуги</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li><a href="#services" className="hover:text-white transition-colors">Устранение протечек</a></li>
                  <li><a href="#services" className="hover:text-white transition-colors">Замена сантехники</a></li>
                  <li><a href="#services" className="hover:text-white transition-colors">Прочистка канализации</a></li>
                  <li><a href="#services" className="hover:text-white transition-colors">Монтаж водопровода</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Информация</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li><a href="#about" className="hover:text-white transition-colors">О компании</a></li>
                  <li><a href="#prices" className="hover:text-white transition-colors">Цены</a></li>
                  <li><a href="#reviews" className="hover:text-white transition-colors">Отзывы</a></li>
                  <li><a href="#contact" className="hover:text-white transition-colors">Контакты</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Контакты</h4>
                <div className="space-y-3 text-sm text-slate-400">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4" />
                    <span>+7 (812) 345-67-89</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4" />
                    <span>info@главный-сантехник.рф</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 mt-0.5" />
                    <span>г. Санкт-Петербург<br />Липовая аллея, д. 9</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-8">
              <div className="text-center text-sm text-slate-400 space-y-4">
                <p>
                  © 2025 ООО «Экспекто». Все права защищены. ИНН 7814713412
                </p>
                <p className="max-w-4xl mx-auto leading-relaxed">
                  Опубликованная стоимость работ является ориентировочной, информационной и зависит от сложности ремонта 
                  (не является публичной офертой, определяемой положениями Статьи 437 Части 2 Гражданского кодекса Российской Федерации). 
                  Окончательная стоимость объявляется мастером после диагностики.
                </p>
              </div>
            </div>
          </div>
        </footer>
      );
    };

    export default Footer;