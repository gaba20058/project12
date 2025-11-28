import assert from 'node:assert';
import { model } from '../model.js';

// Сброс состояния перед каждым тестом
function resetModel() {
  model.items = [];
  model.nextId = 1;
  model.currentFilter = 'all';
  model.currentSort = null;
}

console.log('=== ТЕСТЫ ДЛЯ МОДЕЛИ СПИСКА ПОКУПОК ===\n');

// ===== Задача 1: Добавление товара =====
console.log('Задача 1: Добавление товара');
resetModel();

const item1 = model.addItem('Молоко');
assert(item1, 'addItem должен возвращать объект товара');
assert(item1.id === 1, 'Первый товар должен иметь id = 1');
assert(item1.title === 'Молоко', 'Название товара должно сохраниться');
assert(item1.bought === false, 'Новый товар должен быть не куплен');
console.log('✔ Товар успешно добавлен');

// Проверка валидации - обрезание пробелов
const item2 = model.addItem('  Хлеб  ');
assert(item2.title === 'Хлеб', 'Пробелы должны быть обрезаны');
console.log('✔ Пробелы успешно обрезаны');

// Проверка валидации - пустая строка
const emptyItem = model.addItem('   ');
assert(emptyItem === null, 'Пустая строка не должна добавляться');
console.log('✔ Пустая строка отклонена');

const emptyItem2 = model.addItem('');
assert(emptyItem2 === null, 'Пустая строка не должна добавляться');
console.log('✔ Пустая строка (без пробелов) отклонена');

console.log('✓ Задача 1: ПРОЙДЕНА\n');

// ===== Задача 2: Отметить товар как купленный =====
console.log('Задача 2: Отметить товар как купленный');
resetModel();

model.addItem('Яйца');
model.addItem('Масло');

const toggledItem = model.toggleItem(1);
assert(toggledItem, 'toggleItem должен возвращать товар');
assert(toggledItem.bought === true, 'Товар должен быть отмечен как куплен');
console.log('✔ Товар отмечен как куплен');

const toggledAgain = model.toggleItem(1);
assert(toggledAgain.bought === false, 'Товар должен быть отмечен как не куплен');
console.log('✔ Статус успешно переключается');

const notFound = model.toggleItem(999);
assert(notFound === null, 'toggleItem должен вернуть null для несуществующего товара');
console.log('✔ Переключение несуществующего товара обработано');

console.log('✓ Задача 2: ПРОЙДЕНА\n');

// ===== Задача 3: Удаление товара =====
console.log('Задача 3: Удаление товара');
resetModel();

model.addItem('Помидоры');
model.addItem('Огурцы');
model.addItem('Перец');

const removed = model.removeItem(2);
assert(removed === true, 'removeItem должен вернуть true при успешном удалении');
assert(model.items.length === 2, 'Количество товаров должно уменьшиться');
assert(!model.items.find((item) => item.id === 2), 'Удаленный товар не должен быть в списке');
console.log('✔ Товар успешно удален');

const notRemoved = model.removeItem(999);
assert(notRemoved === false, 'removeItem должен вернуть false для несуществующего товара');
console.log('✔ Попытка удаления несуществующего товара обработана');

console.log('✓ Задача 3: ПРОЙДЕНА\n');

// ===== Задача 4: Фильтрация товаров =====
console.log('Задача 4: Фильтрация товаров');
resetModel();

model.addItem('Рис');
model.addItem('Гречка');
model.addItem('Макароны');

model.toggleItem(1); // Рис куплен
model.toggleItem(2); // Гречка куплена

// Фильтр "Все"
model.setFilter('all');
let filtered = model.getFilteredItems();
assert(filtered.length === 3, 'Фильтр "все" должен показать все товары');
console.log('✔ Фильтр "Все" работает');

// Фильтр "Купленные"
model.setFilter('bought');
filtered = model.getFilteredItems();
assert(filtered.length === 2, 'Фильтр "купленные" должен показать 2 товара');
assert(filtered.every((item) => item.bought), 'Все отфильтрованные товары должны быть куплены');
console.log('✔ Фильтр "Куплены" работает');

// Фильтр "Не купленные"
model.setFilter('unbought');
filtered = model.getFilteredItems();
assert(filtered.length === 1, 'Фильтр "не купленные" должен показать 1 товар');
assert(filtered.every((item) => !item.bought), 'Все отфильтрованные товары должны быть не куплены');
console.log('✔ Фильтр "Не куплены" работает');

// Проверка getFilter
assert(model.getFilter() === 'unbought', 'getFilter должен вернуть текущий фильтр');
console.log('✔ getFilter возвращает правильное значение');

console.log('✓ Задача 4: ПРОЙДЕНА\n');

// ===== Задача 5: Сортировка товаров =====
console.log('Задача 5: Сортировка товаров');
resetModel();

model.addItem('Яблоки');
model.addItem('Бананы');
model.addItem('Апельсины');
model.toggleItem(2); // Бананы куплены

// Сортировка по алфавиту
model.setSort('alphabet');
filtered = model.getFilteredItems();
const titles = filtered.map((item) => item.title);
assert(titles[0] === 'Апельсины', 'Первый товар должен быть "Апельсины" (по алфавиту)');
assert(titles[1] === 'Бананы', 'Второй товар должен быть "Бананы"');
assert(titles[2] === 'Яблоки', 'Третий товар должен быть "Яблоки"');
console.log('✔ Сортировка по алфавиту работает');

// Проверка, что переключение сортировки отменяет её
model.setSort('alphabet');
assert(model.getSort() === null, 'Повторное нажатие сортировки должно её отменить');
console.log('✔ Отмена сортировки работает');

// Сортировка по статусу (не куплено вверху)
model.setSort('status');
filtered = model.getFilteredItems();
const statusOrder = filtered.map((item) => item.bought);
assert(statusOrder[0] === false, 'Первый товар должен быть не куплен');
assert(statusOrder[1] === false, 'Второй товар должен быть не куплен');
assert(statusOrder[2] === true, 'Третий товар должен быть куплен');
console.log('✔ Сортировка по статусу работает');

// Проверка getSort
assert(model.getSort() === 'status', 'getSort должен вернуть текущую сортировку');
console.log('✔ getSort возвращает правильное значение');

console.log('✓ Задача 5: ПРОЙДЕНА\n');

// ===== Структура данных =====
console.log('Задача 7: Структура данных');
resetModel();

const testItem = model.addItem('Тест');
assert(typeof testItem.id === 'number', 'id должен быть числом');
assert(typeof testItem.title === 'string', 'title должен быть строкой');
assert(typeof testItem.bought === 'boolean', 'bought должен быть boolean');
console.log('✔ Структура данных соответствует требованиям');

console.log('✓ Задача 7: ПРОЙДЕНА\n');

// ===== Получение статистики =====
console.log('Дополнительная функция: Статистика');
resetModel();

model.addItem('Товар 1');
model.addItem('Товар 2');
model.addItem('Товар 3');
model.toggleItem(1);

const stats = model.getStats();
assert(stats.total === 3, 'Всего товаров должно быть 3');
assert(stats.bought === 1, 'Куплено товаров должно быть 1');
assert(stats.remaining === 2, 'Осталось товаров должно быть 2');
console.log('✔ Статистика работает корректно');

console.log('\n=== ВСЕ ТЕСТЫ УСПЕШНО ПРОЙДЕНЫ! ===');
console.log('\nРезюме:');
console.log('✓ Задача 1: Добавление товара - ПРОЙДЕНА');
console.log('✓ Задача 2: Отметить товар как купленный - ПРОЙДЕНА');
console.log('✓ Задача 3: Удаление товара - ПРОЙДЕНА');
console.log('✓ Задача 4: Фильтрация товаров - ПРОЙДЕНА');
console.log('✓ Задача 5: Сортировка товаров - ПРОЙДЕНА');
console.log('✓ Задача 7: Структура данных - ПРОЙДЕНА');
