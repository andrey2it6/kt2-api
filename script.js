/*
© 2025 Igor Silin. Все права защищены.
JavaScript для работы с локальным хранилищем браузера
*/

// Глобальная переменная для хранения текущего типа хранилища
let currentStorage = localStorage;

// Заголовок для пустой таблицы
const emptyHeader = "Хранилище пустое";

/**
 * ЗАДАНИЕ 1: Функция updateTable
 * - очищает таблицу (удаляет все tr в tbody)
 * - зачитывает данные из текущего хранилища
 * - если данных нет, создаёт tr с emptyHeader
 * - если есть, в цикле заполняет таблицу данными
 * - в колонку "Удалить" вставить span с текстом 'X' и повесить на его onclick функцию deleteItem
 */
function updateTable() {
    const tableBody = document.getElementById('tableBody');
    
    // Очищаем таблицу (удаляем все tr в tbody)
    tableBody.innerHTML = '';
    
    // Получаем все ключи из текущего хранилища
    const keys = Object.keys(currentStorage);
    
    // Если данных нет, создаём tr с emptyHeader
    if (keys.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.className = 'empty-row';
        emptyRow.innerHTML = `
            <td colspan="3">${emptyHeader}</td>
        `;
        tableBody.appendChild(emptyRow);
    } else {
        // Если есть данные, в цикле заполняем таблицу
        keys.forEach(key => {
            const value = currentStorage.getItem(key);
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>${key}</td>
                <td>${value}</td>
                <td>
                    <span class="delete-btn" onclick="deleteItem('${key}')">X</span>
                </td>
            `;
            
            tableBody.appendChild(row);
        });
    }
}

/**
 * ЗАДАНИЕ 2: Функция getStorage
 * - выбирает текущее хранилище
 * - записывает результат в currentStorage
 * - вызывает функцию updateTable()
 */
function getStorage() {
    // Получаем выбранный тип хранилища из радио-кнопок
    const selectedStorage = document.querySelector('input[name="storage"]:checked').value;
    
    // Записываем результат в currentStorage
    if (selectedStorage === 'localStorage') {
        currentStorage = localStorage;
        console.log('Выбрано localStorage');
    } else if (selectedStorage === 'sessionStorage') {
        currentStorage = sessionStorage;
        console.log('Выбрано sessionStorage');
    }
    
    // Вызываем функцию updateTable()
    updateTable();
}

/**
 * ЗАДАНИЕ 3: Функция saveItem
 * - получает ключ и значение для новой записи
 * - добавляет новую запись в хранилище
 * - вызывает updateTable()
 */
function saveItem() {
    // Получаем ключ и значение из полей ввода
    const keyInput = document.getElementById('itemKey');
    const valueInput = document.getElementById('itemValue');
    
    const key = keyInput.value.trim();
    const value = valueInput.value.trim();
    
    // Проверяем, что ключ и значение не пустые
    if (!key) {
        alert('Пожалуйста, введите ключ!');
        keyInput.focus();
        return;
    }
    
    if (!value) {
        alert('Пожалуйста, введите значение!');
        valueInput.focus();
        return;
    }
    
    // Добавляем новую запись в хранилище
    currentStorage.setItem(key, value);
    
    // Очищаем поля ввода
    keyInput.value = '';
    valueInput.value = '';
    
    // Показываем сообщение об успешном сохранении
    console.log(`Сохранено: ${key} = ${value}`);
    
    // Вызываем updateTable()
    updateTable();
}

/**
 * ЗАДАНИЕ 4: Функция clearStorage
 * - спрашивает пользователя: "Вы уверены, что хотите полностью очистить локальное хранилище?"
 * - при положительном ответе пользователя удаляет все записи из хранилища
 * - вызывает updateTable()
 */
function clearStorage() {
    // Определяем тип текущего хранилища для корректного сообщения
    const storageType = currentStorage === localStorage ? 'локальное хранилище' : 'сессионное хранилище';
    
    // Спрашиваем пользователя подтверждение
    const confirmed = confirm(`Вы уверены, что хотите полностью очистить ${storageType}?`);
    
    // При положительном ответе удаляем все записи
    if (confirmed) {
        currentStorage.clear();
        console.log(`${storageType} очищено`);
        
        // Вызываем updateTable()
        updateTable();
    }
}

/**
 * Функция deleteItem для удаления отдельной записи
 * @param {string} key - ключ записи для удаления
 */
function deleteItem(key) {
    // Подтверждение удаления конкретной записи
    const confirmed = confirm(`Удалить запись с ключом "${key}"?`);
    
    if (confirmed) {
        // Удаляем запись из хранилища
        currentStorage.removeItem(key);
        console.log(`Удалена запись: ${key}`);
        
        // Обновляем таблицу
        updateTable();
    }
}

/**
 * Функция для обработки нажатия Enter в полях ввода
 */
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        saveItem();
    }
}

/**
 * Инициализация приложения
 * Добавляем функцию updateTable как обработчик события onload текущего окна
 */
window.onload = function() {
    console.log('Приложение загружено');
    
    // Инициализируем с localStorage по умолчанию
    currentStorage = localStorage;
    
    // Обновляем таблицу при загрузке
    updateTable();
    
    // Добавляем обработчики событий для полей ввода
    document.getElementById('itemKey').addEventListener('keypress', handleKeyPress);
    document.getElementById('itemValue').addEventListener('keypress', handleKeyPress);
    
    // Добавляем обработчик изменения типа хранилища
    document.querySelectorAll('input[name="storage"]').forEach(radio => {
        radio.addEventListener('change', getStorage);
    });
    
    console.log('Все обработчики событий установлены');
};

/**
 * Дополнительные функции для улучшения пользовательского опыта
 */

// Функция для экспорта данных хранилища в JSON
function exportStorage() {
    const data = {};
    const keys = Object.keys(currentStorage);
    
    keys.forEach(key => {
        data[key] = currentStorage.getItem(key);
    });
    
    const jsonData = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'storage_backup.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Функция для получения статистики хранилища
function getStorageStats() {
    const keys = Object.keys(currentStorage);
    const totalItems = keys.length;
    let totalSize = 0;
    
    keys.forEach(key => {
        const value = currentStorage.getItem(key);
        totalSize += key.length + value.length;
    });
    
    return {
        items: totalItems,
        size: totalSize,
        sizeFormatted: formatBytes(totalSize)
    };
}

// Функция для форматирования размера в байтах
function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Логирование для отладки
console.log('© 2024 Igor Silin. Скрипт для работы с хранилищем загружен');
