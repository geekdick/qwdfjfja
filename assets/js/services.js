const SERVICES = [
  {
    id: 'manicure-premium',
    title: 'Премиум маникюр с покрытием',
    category: 'Ногтевой сервис',
    description: 'Комплекс: аппаратный маникюр, выравнивание и гель-лак. Длительность 1 час 40 минут.',
    price: 2200,
    duration: 100,
    timeSlots: ['9:00-10:40', '11:00-12:40', '14:00-15:40', '16:00-17:40']
  },
  {
    id: 'brows-lamination',
    title: 'Ламинирование бровей',
    category: 'Брови',
    description: 'Создает идеальную форму и укладку до 6 недель. Консультация и подбор формы в подарок.',
    price: 1800,
    duration: 60,
    timeSlots: ['10:00-11:00', '12:00-13:00', '15:00-16:00', '17:00-18:00']
  },
  {
    id: 'massage-relax',
    title: 'Релакс-массаж всего тела',
    category: 'Массаж',
    description: 'Шведская техника, 90 минут. Ароматерапия и музыка для полного расслабления.',
    price: 3500,
    duration: 90,
    timeSlots: ['9:00-10:30', '11:00-12:30', '14:00-15:30', '16:00-17:30']
  },
  {
    id: 'haircolor-airtouch',
    title: 'Окрашивание Airtouch',
    category: 'Волосы',
    description: 'Сложное окрашивание с плавными переходами. Тонирование и уход Olaplex включены.',
    price: 7200,
    duration: 180,
    timeSlots: ['9:00-12:00', '13:00-16:00']
  },
  {
    id: 'makeup-evening',
    title: 'Вечерний макияж',
    category: 'Макияж',
    description: 'Стойкий макияж для торжеств. Подбор образа и консультация по уходу.',
    price: 2500,
    duration: 90,
    timeSlots: ['10:00-11:30', '13:00-14:30', '16:00-17:30', '18:00-19:30']
  },
];

function findServiceById(id) {
  return SERVICES.find((service) => service.id === id);
}
