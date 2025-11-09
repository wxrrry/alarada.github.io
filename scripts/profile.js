// Тестовые данные пользователей
const testUsers = {
    'admin': {
        password: 'admin123',
        username: 'Admin',
        race: 'Демоны',
        city: 'Фанагория',
        faction: 'Администрация',
        playTime: 1247,
        balance: 50000,
        level: 45,
        achievements: 23,
        lastLogin: '2025-01-15 14:30'
    },
    'player1': {
        password: 'player1',
        username: 'Игрок_Один',
        race: 'Люди',
        city: 'Новоград',
        faction: 'Строители',
        playTime: 342,
        balance: 12500,
        level: 18,
        achievements: 8,
        lastLogin: '2025-01-15 12:15'
    },
    'elf': {
        password: 'elf123',
        username: 'Эльф_Лесной',
        race: 'Наомарские эльфы',
        city: 'Лунная Роща',
        faction: 'Хранители Природы',
        playTime: 589,
        balance: 28000,
        level: 32,
        achievements: 15,
        lastLogin: '2025-01-15 10:45'
    },
    'orc': {
        password: 'orc123',
        username: 'Орк_Воитель',
        race: 'Орда',
        city: 'Крепость Силы',
        faction: 'Воинство',
        playTime: 876,
        balance: 35000,
        level: 38,
        achievements: 19,
        lastLogin: '2025-01-15 08:20'
    },
    'undead': {
        password: 'undead123',
        username: 'Проклятый_Воин',
        race: 'Проклятые',
        city: 'Некрополь',
        faction: 'Легион Мертвых',
        playTime: 234,
        balance: 8900,
        level: 12,
        achievements: 5,
        lastLogin: '2025-01-14 22:10'
    },
    'alfei': {
        password: 'alfei123',
        username: 'Алфей_Морской',
        race: 'Алфеи',
        city: 'Подводный Дворец',
        faction: 'Дети Мо\'аквона',
        playTime: 456,
        balance: 42000,
        level: 28,
        achievements: 12,
        lastLogin: '2025-01-15 16:00'
    },
    'test': {
        password: 'test',
        username: 'Тестовый_Игрок',
        race: 'Люди',
        city: 'Не состоит',
        faction: 'Нейтральная',
        playTime: 45,
        balance: 500,
        level: 3,
        achievements: 1,
        lastLogin: '2025-01-15 18:30'
    }
};

// Проверка авторизации при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        const userData = JSON.parse(currentUser);
        showUserProfile(userData);
    }
});

// Обработка формы входа
const loginForm = document.getElementById('loginForm');
const statsSection = document.getElementById('statsSection');
const authSection = document.querySelector('.auth-section-redesigned');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = document.getElementById('username').value.trim().toLowerCase();
        const password = document.getElementById('password').value;
        
        // Проверка тестовых данных
        if (testUsers[username] && testUsers[username].password === password) {
            const userData = {
                ...testUsers[username],
                login: username
            };
            
            // Сохраняем данные в localStorage
            localStorage.setItem('currentUser', JSON.stringify(userData));
            
            // Показываем профиль
            showUserProfile(userData);
            
            showNotification('Вход выполнен успешно!', 'success');
        } else {
            showNotification('Неверное имя пользователя или пароль', 'error');
        }
    });
}

// Функция отображения профиля пользователя
function showUserProfile(userData) {
    // Скрываем форму входа
    if (authSection) {
        authSection.style.display = 'none';
    }
    
    // Показываем статистику
    if (statsSection) {
        statsSection.style.display = 'block';
    }
    
    // Обновляем имя пользователя
    const usernameElement = document.getElementById('profileUsername');
    if (usernameElement && userData.username) {
        usernameElement.textContent = userData.username;
    }
    
    // Обновляем статистику
    updateStats(userData);
    
    // Обновляем информацию о персонаже
    updatePlayerInfo(userData);
}

// Обновление статистики
function updateStats(userData) {
    const statCards = {
        '⏱️': userData.playTime ? `${userData.playTime} часов` : '0 часов',
        '💰': userData.balance ? `${userData.balance.toLocaleString('ru-RU')} BRC` : '0 монет',
        '🏆': userData.level || '1',
        '🎯': userData.achievements || '0'
    };
    
    document.querySelectorAll('.stat-card-redesigned-profile').forEach((card, index) => {
        const icon = card.querySelector('.stat-icon-redesigned-profile');
        const valueElement = card.querySelector('.stat-value-redesigned-profile');
        
        if (icon && valueElement) {
            const iconText = icon.textContent.trim();
            if (statCards[iconText]) {
                valueElement.textContent = statCards[iconText];
            }
        }
    });
}

// Обновление информации о персонаже
function updatePlayerInfo(userData) {
    const infoItems = {
        'Раса:': userData.race || 'Не выбрана',
        'Город:': userData.city || 'Не состоит',
        'Фракция:': userData.faction || 'Нейтральная',
        'Последний вход:': userData.lastLogin || 'Никогда'
    };
    
    document.querySelectorAll('.info-item-redesigned').forEach(item => {
        const label = item.querySelector('.info-label-redesigned');
        const value = item.querySelector('.info-value-redesigned');
        
        if (label && value) {
            const labelText = label.textContent.trim();
            if (infoItems[labelText]) {
                value.textContent = infoItems[labelText];
            }
        }
    });
}

// Функция выхода
function logout() {
    localStorage.removeItem('currentUser');
    
    // Показываем форму входа
    if (authSection) {
        authSection.style.display = 'flex';
    }
    
    // Скрываем статистику
    if (statsSection) {
        statsSection.style.display = 'none';
    }
    
    // Очищаем форму
    if (loginForm) {
        loginForm.reset();
    }
    
    showNotification('Вы вышли из системы', 'success');
}

// Экспорт функции для использования в HTML
window.logout = logout;

