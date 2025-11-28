import assert from 'node:assert';
import { model } from '../model.js';

console.log('=== ТЕСТЫ ДЛЯ ВАЛИДАЦИИ И ИНТЕГРАЦИИ ===\n');

// Сброс состояния
function resetModel() {
  model.items = [];
  model.nextId = 1;
  model.currentFilter = 'all';
  model.currentSort = null;
}

// ===== Тест 1: Валидация входных данных =====
console.log('Тест 1: Валидация входных данных');
resetModel();

// Пустая строка
let result = model.addItem('');
assert(result === null, 'Пустая строка должна быть отклонена');
console.log('✔ Пустая строка отклонена');

// Только пробелы
result = model.addItem('     ');
assert(result === null, 'Строка с пробелами должна быть отклонена');
console.log('✔ Строка с пробелами отклонена');

// Обрезание пробелов
result = model.addItem('  Товар с пробелами  ');
assert(result.title === 'Товар с пробелами', 'Пробелы должны быть обрезаны');
console.log('✔ Пробелы успешно обрезаны');

console.log('✓ Тест 1: ПРОЙДЕН\n');

// ===== Тест 2: Комбинированная фильтрация и сортировка =====
console.log('Тест 2: Комбинированная фильтрация и сортировка');
resetModel();

model.addItem('Груша');
model.addItem('Яблоко');
model.addItem('Апельсин');
model.toggleItem(1); // Груша куплена
model.toggleItem(3); // Апельсин куплен

// Фильтр по купленным и сортировка по алфавиту
model.setFilter('bought');
model.setSort('alphabet');
const filtered = model.getFilteredItems();

assert(filtered.length === 2, 'Должно быть 2 купленных товара');
const boughtTitles = filtered.map((item) => item.title);
assert(boughtTitles[0] === 'Апельсин', 'Апельсин должен быть первым (по алфавиту)');
assert(boughtTitles[1] === 'Груша', 'Груша должна быть второй (по алфавиту)');
console.log('✔ Комбинированная фильтрация и сортировка работает');

console.log('✓ Тест 2: ПРОЙДЕН\n');

// ===== Тест 3: Переключение фильтров =====
console.log('Тест 3: Переключение фильтров');
resetModel();

model.addItem('Товар 1');
model.addItem('Товар 2');
model.toggleItem(1);

model.setFilter('bought');
assert(model.getFilter() === 'bought', 'Фильтр должен быть "bought"');

model.setFilter('unbought');
assert(model.getFilter() === 'unbought', 'Фильтр должен измениться на "unbought"');

model.setFilter('all');
assert(model.getFilter() === 'all', 'Фильтр должен вернуться на "all"');

console.log('✔ Переключение фильтров работает');
console.log('✓ Тест 3: ПРОЙДЕН\n');

// ===== Тест 4: Переключение сортировок =====
console.log('Тест 4: Переключение сортировок');
resetModel();

model.addItem('Товар Z');
model.addItem('Товар A');
model.addItem('Товар M');

model.setSort('alphabet');
assert(model.getSort() === 'alphabet', 'Сортировка должна быть "alphabet"');

model.setSort('alphabet');
assert(model.getSort() === null, 'Повторное нажатие должно отменить сортировку');

model.setSort('status');
assert(model.getSort() === 'status', 'Сортировка должна быть "status"');

model.setSort('status');
assert(model.getSort() === null, 'Повторное нажатие должно отменить сортировку');

console.log('✔ Переключение сортировок работает');
console.log('✓ Тест 4: ПРОЙДЕН\n');

// ===== Тест 5: Сложный сценарий использования =====
console.log('Тест 5: Сложный сценарий использования');
resetModel();

// Добавляем товары
model.addItem('Молоко');
model.addItem('Хлеб');
model.addItem('Масло');
model.addItem('Яйца');
model.addItem('Сыр');

// Отмечаем некоторые как куплены
model.toggleItem(1); // Молоко куплено
model.toggleItem(3); // Масло куплено
model.toggleItem(4); // Яйца куплены

// Удаляем один товар
model.removeItem(2); // Удаляем хлеб

assert(model.items.length === 4, 'Должно остаться 4 товара');

// Проверяем статистику
const stats = model.getStats();
assert(stats.total === 4, 'Всего товаров: 4');
assert(stats.bought === 3, 'Куплено товаров: 3');
assert(stats.remaining === 1, 'Осталось товаров: 1');

// Фильтруем не купленные
model.setFilter('unbought');
const remaining = model.getFilteredItems();
assert(remaining.length === 1, 'Должен остаться 1 не купленный товар');
assert(remaining[0].title === 'Сыр', 'Не купленный товар должен быть "Сыр"');

// Возвращаемся к исходному состоянию
model.setFilter('all');
model.setSort(null);

// Сортируем по алфавиту
model.setSort('alphabet');
const alphabetSorted = model.getFilteredItems();
const alpTitles = alphabetSorted.map((item) => item.title);
assert(alpTitles[0] === 'Масло', 'Первый товар должен быть "Масло"');

console.log('✔ Сложный сценарий работает корректно');
console.log('✓ Тест 5: ПРОЙДЕН\n');

// ===== Тест 6: Граничные случаи =====
console.log('Тест 6: Граничные случаи');
resetModel();

// Попытка переключить несуществующий товар
result = model.toggleItem(999);
assert(result === null, 'Переключение несуществующего товара вернёт null');
console.log('✔ Переключение несуществующего товара обработано');

// Попытка удалить несуществующий товар
result = model.removeItem(999);
assert(result === false, 'Удаление несуществующего товара вернёт false');
console.log('✔ Удаление несуществующего товара обработано');

// Попытка добавить товар с очень длинным названием
const longTitle = 'А'.repeat(1000);
result = model.addItem(longTitle);
assert(result !== null, 'Товар с длинным названием должен быть добавлен');
assert(result.title.length === 1000, 'Длинное название должно быть сохранено');
console.log('✔ Товар с длинным названием добавлен');

// Фильтрация пустого списка
resetModel();
model.setFilter('bought');
const emptyFiltered = model.getFilteredItems();
assert(emptyFiltered.length === 0, 'Фильтрация пустого списка вернёт пустой массив');
console.log('✔ Фильтрация пустого списка обработана');

console.log('✓ Тест 6: ПРОЙДЕН\n');

console.log('=== ВСЕ ТЕСТЫ ИНТЕГРАЦИИ И ВАЛИДАЦИИ УСПЕШНО ПРОЙДЕНЫ! ===');
