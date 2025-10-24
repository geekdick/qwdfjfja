const SERVICES = [
  {
    id: 'manicure-premium',
    title: 'Премиум маникюр с покрытием',
    category: 'Ногтевой сервис',
    description: 'Комплекс: аппаратный маникюр, выравнивание и гель-лак. Длительность 1 час 40 минут.',
    price: 2200,
  },
  {
    id: 'brows-lamination',
    title: 'Ламинирование бровей',
    category: 'Брови',
    description: 'Создает идеальную форму и укладку до 6 недель. Консультация и подбор формы в подарок.',
    price: 1800,
  },
  {
    id: 'massage-relax',
    title: 'Релакс-массаж всего тела',
    category: 'Массаж',
    description: 'Шведская техника, 90 минут. Ароматерапия и музыка для полного расслабления.',
    price: 3500,
  },
  {
    id: 'haircolor-airtouch',
    title: 'Окрашивание Airtouch',
    category: 'Волосы',
    description: 'Сложное окрашивание с плавными переходами. Тонирование и уход Olaplex включены.',
    price: 7200,
  },
  {
    id: 'makeup-evening',
    title: 'Вечерний макияж',
    category: 'Макияж',
    description: 'Стойкий макияж для торжеств. Подбор образа и консультация по уходу.',
    price: 2500,
  },
];

function findServiceById(id) {
  return SERVICES.find((service) => service.id === id);
}
