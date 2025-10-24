const STORAGE_KEYS = {
  USERS: 'dikidi_users',
  CURRENT_USER_EMAIL: 'dikidi_current_user_email',
  BOOKINGS: 'dikidi_bookings',
};

function loadUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error('Не удалось прочитать пользователей из localStorage', error);
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function findUserByEmail(email) {
  return loadUsers().find((user) => user.email.toLowerCase() === email.toLowerCase());
}

function setCurrentUserEmail(email) {
  if (email) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER_EMAIL, email);
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER_EMAIL);
  }
}

function getCurrentUserEmail() {
  return localStorage.getItem(STORAGE_KEYS.CURRENT_USER_EMAIL);
}

function getCurrentUser() {
  const email = getCurrentUserEmail();
  if (!email) {
    return null;
  }
  return findUserByEmail(email);
}

function updateUser(updatedUser) {
  const users = loadUsers();
  const index = users.findIndex((user) => user.email.toLowerCase() === updatedUser.email.toLowerCase());
  if (index !== -1) {
    users[index] = updatedUser;
    saveUsers(users);
  }
}

function ensureSeedUsers() {
  const users = loadUsers();
  if (users.length === 0) {
    const seed = [
      {
        email: 'client@dikidiclone.ru',
        password: 'client123',
        fullName: 'Анастасия Клиент',
        roles: { client: true, specialist: false },
      },
      {
        email: 'master@dikidiclone.ru',
        password: 'master123',
        fullName: 'Марина Мастер',
        roles: { client: false, specialist: true },
      },
    ];
    saveUsers(seed);
  }
}

ensureSeedUsers();

// Работа с заявками на бронирование
function loadBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error('Не удалось прочитать заявки из localStorage', error);
    return [];
  }
}

function saveBookings(bookings) {
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
}

function addBooking(booking) {
  const bookings = loadBookings();
  bookings.push(booking);
  saveBookings(bookings);
}

function findBookingsByUserEmail(email) {
  return loadBookings().filter((booking) => {
    return booking.userEmail && booking.userEmail.toLowerCase() === email.toLowerCase();
  });
}
