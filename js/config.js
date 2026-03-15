// Конфигурация DRF API клиента

const CONFIG = {
    // Базовый URL API
    apiBaseUrl: 'https://noncontinuous-zackary-unfated.ngrok-free.dev/api/',
    
    // Таймаут запроса в миллисекундах
    timeout: 30000,
    
    // API Token для аутентификации
    apiToken: '',
    
    // Эндпоинты API
    endpoints: [
        { method: 'GET', path: '/', name: 'Корневой API' },
        { method: 'GET', path: '/users/', name: 'Пользователи' },
        { method: 'GET', path: '/posts/', name: 'Объявления' },
    ],
    
    // Настройки отображения
    display: {
        maxDataLength: 10000,
        indent: 2
    }
};

// Функция для получения полного URL
function getApiUrl(endpoint) {
    return CONFIG.apiBaseUrl + endpoint;
}

// Функция для обновления URL в футере
function updateApiUrlDisplay() {
    const urlElement = document.getElementById('api-url');
    if (urlElement) {
        urlElement.textContent = CONFIG.apiBaseUrl;
    }
}
