const SERVICES_STORAGE_KEY = 'dikidi_services';

function getDefaultServices() {
  // Базовые услуги (без владельца), часть со слотами для демонстрации
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const pad = (n) => String(n).padStart(2, '0');
  const makeISO = (d, h, m) => {
    const date = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m, 0);
    return date.toISOString();
  };

  return [
    {
      id: 'manicure-premium',
      title: 'Премиум маникюр с покрытием',
      category: 'Ногтевой сервис',
      description: 'Комплекс: аппаратный маникюр, выравнивание и гель-лак. Длительность 1 час 40 минут.',
      price: 2200,
      ownerEmail: null,
      slots: [makeISO(tomorrow, 10, 0), makeISO(tomorrow, 12, 0), makeISO(tomorrow, 15, 30)],
    },
    {
      id: 'brows-lamination',
      title: 'Ламинирование бровей',
      category: 'Брови',
      description: 'Создает идеальную форму и укладку до 6 недель. Консультация и подбор формы в подарок.',
      price: 1800,
      ownerEmail: null,
      slots: [],
    },
    {
      id: 'massage-relax',
      title: 'Релакс-массаж всего тела',
      category: 'Массаж',
      description: 'Шведская техника, 90 минут. Ароматерапия и музыка для полного расслабления.',
      price: 3500,
      ownerEmail: null,
      slots: [makeISO(tomorrow, 11, 0)],
    },
    {
      id: 'haircolor-airtouch',
      title: 'Окрашивание Airtouch',
      category: 'Волосы',
      description: 'Сложное окрашивание с плавными переходами. Тонирование и уход Olaplex включены.',
      price: 7200,
      ownerEmail: null,
      slots: [],
    },
    {
      id: 'makeup-evening',
      title: 'Вечерний макияж',
      category: 'Макияж',
      description: 'Стойкий макияж для торжеств. Подбор образа и консультация по уходу.',
      price: 2500,
      ownerEmail: null,
      slots: [],
    },
  ];
}

function loadServices() {
  try {
    const raw = localStorage.getItem(SERVICES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Ошибка чтения услуг из localStorage', e);
    return [];
  }
}

function saveServices(services) {
  localStorage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(services));
}

function ensureSeedServices() {
  const existing = loadServices();
  if (!existing || existing.length === 0) {
    saveServices(getDefaultServices());
  }
}

function getAllServices() {
  ensureSeedServices();
  return loadServices();
}

function findServiceById(id) {
  return getAllServices().find((s) => s.id === id);
}

function generateServiceId(title) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-zа-я0-9\s-]/gi, '')
    .trim()
    .replace(/\s+/g, '-');
  return `svc-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}-${slug}`;
}

function normalizeSlotToISO(slotString) {
  if (!slotString) return null;
  const trimmed = slotString.trim();
  // Поддержка форматов: YYYY-MM-DDTHH:mm, YYYY-MM-DD HH:mm
  const isoLike = trimmed.replace(' ', 'T');
  const date = new Date(isoLike);
  if (isNaN(date.getTime())) return null;
  return date.toISOString();
}

function addServiceForCurrentUser({ title, category, description, price, slots }) {
  const user = getCurrentUser();
  if (!user) throw new Error('Не авторизован');
  const services = getAllServices();
  const id = generateServiceId(title);
  const normalizedSlots = Array.isArray(slots)
    ? slots.map(normalizeSlotToISO).filter(Boolean)
    : [];
  const service = { id, title, category, description, price: Number(price) || 0, ownerEmail: user.email, slots: normalizedSlots };
  services.push(service);
  saveServices(services);
  return service;
}

function addSlotToService(serviceId, slotString) {
  const iso = normalizeSlotToISO(slotString);
  if (!iso) return false;
  const services = getAllServices();
  const idx = services.findIndex((s) => s.id === serviceId);
  if (idx === -1) return false;
  services[idx].slots = services[idx].slots || [];
  if (!services[idx].slots.includes(iso)) {
    services[idx].slots.push(iso);
  }
  saveServices(services);
  return true;
}

function deleteService(serviceId) {
  const services = getAllServices();
  const filtered = services.filter((s) => s.id !== serviceId);
  saveServices(filtered);
}
