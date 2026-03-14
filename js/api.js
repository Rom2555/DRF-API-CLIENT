// Модуль для работы с DRF API

const API = {
    /**
     * Выполнение GET запроса
     * @param {string} endpoint - эндпоинт API
     * @returns {Promise} - промис с данными
     */
    async get(endpoint) {
        const url = getApiUrl(endpoint);
        
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), CONFIG.timeout);
            
            // Подготовка заголовков с аутентификацией
            const headers = {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            };
            
            // Добавление токена авторизации, если он настроен
            if (CONFIG.apiToken) {
                headers['Authorization'] = 'Token ' + CONFIG.apiToken;
            }
            
            const response = await fetch(url, {
                method: 'GET',
                headers: headers,
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            return { success: true, data: data };
            
        } catch (error) {
            return { 
                success: false, 
                error: error.name === 'AbortError' 
                    ? 'Превышен таймаут запроса' 
                    : error.message 
            };
        }
    },
    
    /**
     * Выполнение POST запроса
     * @param {string} endpoint - эндпоинт API
     * @param {object} data - данные для отправки
     * @returns {Promise} - промис с результатом
     */
    async post(endpoint, data) {
        const url = getApiUrl(endpoint);
        
        try {
            // Подготовка заголовков с аутентификацией
            const headers = {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            };
            
            // Добавление токена авторизации, если он настроен
            if (CONFIG.apiToken) {
                headers['Authorization'] = 'Token ' + CONFIG.apiToken;
            }
            
            const response = await fetch(url, {
                method: 'POST',
                headers: headers,
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const result = await response.json();
            return { success: true, data: result };
            
        } catch (error) {
            return { success: false, error: error.message };
        }
    },
    
    /**
     * Выполнение PUT запроса
     * @param {string} endpoint - эндпоинт API
     * @param {object} data - данные для обновления
     * @returns {Promise} - промис с результатом
     */
    async put(endpoint, data) {
        const url = getApiUrl(endpoint);
        
        try {
            // Подготовка заголовков с аутентификацией
            const headers = {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            };
            
            // Добавление токена авторизации, если он настроен
            if (CONFIG.apiToken) {
                headers['Authorization'] = 'Token ' + CONFIG.apiToken;
            }
            
            const response = await fetch(url, {
                method: 'PUT',
                headers: headers,
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const result = await response.json();
            return { success: true, data: result };
            
        } catch (error) {
            return { success: false, error: error.message };
        }
    },
    
    /**
     * Выполнение DELETE запроса
     * @param {string} endpoint - эндпоинт API
     * @returns {Promise} - промис с результатом
     */
    async delete(endpoint) {
        const url = getApiUrl(endpoint);
        
        try {
            // Подготовка заголовков с аутентификацией
            const headers = {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            };
            
            // Добавление токена авторизации, если он настроен
            if (CONFIG.apiToken) {
                headers['Authorization'] = 'Token ' + CONFIG.apiToken;
            }
            
            const response = await fetch(url, {
                method: 'DELETE',
                headers: headers
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return { success: true };
            
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
};
