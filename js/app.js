// Основная логика приложения DRF API клиента

(function() {
    // Элементы DOM
    let endpointsList;
    let dataDisplay;
    let loadingElement;
    let errorMessageElement;
    let tokenInput;
    let saveTokenBtn;
    
    /**
     * Инициализация приложения
     */
    function init() {
        // Получение элементов DOM
        endpointsList = document.getElementById('endpoints-list');
        dataDisplay = document.getElementById('data-display');
        loadingElement = document.getElementById('loading');
        errorMessageElement = document.getElementById('error-message');
        tokenInput = document.getElementById('api-token');
        saveTokenBtn = document.getElementById('save-token-btn');
        
        // Проверка наличия всех необходимых элементов
        if (!endpointsList || !dataDisplay || !loadingElement || !errorMessageElement) {
            console.error('Не найдены необходимые элементы DOM');
            return;
        }
        
        // Загрузка сохранённого токена
        loadToken();
        
        // Обработчик сохранения токена
        if (saveTokenBtn) {
            saveTokenBtn.addEventListener('click', handleSaveToken);
        }
        
        // Обновление URL в футере
        updateApiUrlDisplay();
        
        // Рендеринг списка эндпоинтов
        renderEndpoints();
        
        // Обработчик клика на документе для деактивации кнопок
        document.addEventListener('click', handleDocumentClick);
    }
    
    /**
     * Загрузка сохранённого токена из localStorage
     */
    function loadToken() {
        const savedToken = localStorage.getItem('drf_api_token');
        if (savedToken && tokenInput) {
            tokenInput.value = savedToken;
            CONFIG.apiToken = savedToken;
        }
    }
    
    /**
     * Обработчик сохранения токена
     */
    function handleSaveToken() {
        if (tokenInput) {
            const token = tokenInput.value.trim();
            CONFIG.apiToken = token;
            localStorage.setItem('drf_api_token', token);
            alert(token ? 'Токен сохранён!' : 'Токен очищен');
        }
    }
    
    /**
     * Рендеринг списка эндпоинтов
     */
    function renderEndpoints() {
        endpointsList.innerHTML = '';
        
        CONFIG.endpoints.forEach((endpoint, index) => {
            const button = document.createElement('button');
            button.className = 'endpoint-btn';
            button.dataset.endpoint = endpoint.path;
            button.dataset.method = endpoint.method;
            button.innerHTML = `
                <span class="method ${endpoint.method.toLowerCase()}">${endpoint.method}</span>
                <span class="path">${endpoint.path} - ${endpoint.name}</span>
            `;
            button.addEventListener('click', handleEndpointClick);
            endpointsList.appendChild(button);
        });
    }
    
    /**
     * Обработчик клика на эндпоинт
     */
    async function handleEndpointClick(event) {
        const button = event.currentTarget;
        const endpoint = button.dataset.endpoint;
        const method = button.dataset.method;
        
        // Удаление класса active со всех кнопок
        document.querySelectorAll('.endpoint-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Добавление класса active к выбранной кнопке
        button.classList.add('active');
        
        // Загрузка данных
        await loadData(endpoint, method);
    }
    
    /**
     * Обработчик клика на документ
     */
    function handleDocumentClick(event) {
        // Можно добавить дополнительную логику
    }
    
    /**
     * Загрузка данных с API
     */
    async function loadData(endpoint, method) {
        // Показ индикатора загрузки
        showLoading();
        
        // Скрытие предыдущих ошибок
        hideError();
        
        try {
            let result;
            
            switch (method) {
                case 'GET':
                    result = await API.get(endpoint);
                    break;
                case 'POST':
                    // Для примера - можно расширить
                    result = { success: false, error: 'POST запрос не реализован в демо' };
                    break;
                case 'PUT':
                    result = { success: false, error: 'PUT запрос не реализован в демо' };
                    break;
                case 'DELETE':
                    result = { success: false, error: 'DELETE запрос не реализован в демо' };
                    break;
                default:
                    result = { success: false, error: 'Неизвестный метод' };
            }
            
            // Скрытие индикатора загрузки
            hideLoading();
            
            if (result.success) {
                displayData(result.data);
            } else {
                showError(result.error);
            }
            
        } catch (error) {
            hideLoading();
            showError(error.message);
        }
    }
    
    /**
     * Отображение данных
     */
    function displayData(data) {
        // Очистка контейнера
        dataDisplay.innerHTML = '';
        
        // Проверка на пустые данные
        if (data === null || data === undefined) {
            dataDisplay.innerHTML = '<p class="placeholder">Нет данных для отображения</p>';
            return;
        }
        
        // Форматирование данных в JSON
        let jsonString;
        try {
            jsonString = JSON.stringify(data, null, CONFIG.display.indent);
            
            // Ограничение длины
            if (jsonString.length > CONFIG.display.maxDataLength) {
                jsonString = jsonString.substring(0, CONFIG.display.maxDataLength) + '\n... (данные обрезаны)';
            }
        } catch (error) {
            jsonString = String(data);
        }
        
        // Создание пре-элемента
        const pre = document.createElement('pre');
        pre.textContent = jsonString;
        dataDisplay.appendChild(pre);
    }
    
    /**
     * Показать индикатор загрузки
     */
    function showLoading() {
        loadingElement.classList.remove('hidden');
        dataDisplay.innerHTML = '';
        errorMessageElement.classList.add('hidden');
    }
    
    /**
     * Скрыть индикатор загрузки
     */
    function hideLoading() {
        loadingElement.classList.add('hidden');
    }
    
    /**
     * Показать сообщение об ошибке
     */
    function showError(message) {
        errorMessageElement.textContent = 'Ошибка: ' + message;
        errorMessageElement.classList.remove('hidden');
        dataDisplay.innerHTML = '<p class="placeholder">Произошла ошибка при загрузке данных</p>';
    }
    
    /**
     * Скрыть сообщение об ошибке
     */
    function hideError() {
        errorMessageElement.classList.add('hidden');
    }
    
    // Инициализация при загрузке DOM
    document.addEventListener('DOMContentLoaded', init);
})();
