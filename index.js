#!/usr/bin/env node

// 🎉 Добро пожаловать в Node.js!
// Это простой проект для проверки установки Node.js и npm
const { parseArgs } = require('node:util');
const { calculatePercentage } = require('./utils/calculator');
const stringHelper = require('./utils/stringHelper');



console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('🚀 Node.js работает! Поздравляем!');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

// Показываем информацию о системе
console.log('📊 Информация о вашей системе:');
console.log(`   Node.js версия: ${process.version}`);
console.log(`   Платформа: ${process.platform}`);
console.log(`   Архитектура: ${process.arch}\n`);

// Обработка аргументов командной строки
const options = {
  name: {
    type: 'string',
  },
};

const { values } = parseArgs({ options, args: process.argv.slice(2), strict: false });
const userName = values.name || 'Разработчик';


// Простая функция для демонстрации
function greet(name) {
  return `Привет, ${name}! 👋`;
}

console.log('💬 ' + greet(userName));

// Простая математика
console.log('\n🔢 Простые вычисления:');
const a = 5;
const b = 3;
console.log(`   ${a} + ${b} = ${a + b}`);
console.log(`   ${a} × ${b} = ${a * b}`);

// Работа с массивами
console.log('\n📋 Работа с массивами:');
const languages = ['JavaScript', 'Python', 'Go', 'Rust'];
console.log(`   Языки программирования: ${languages.join(', ')}`);
console.log(`   Всего языков: ${languages.length}`);

// Текущая дата и время
console.log('\n📅 Текущая дата и время:');
const now = new Date();
console.log(`   ${now.toLocaleString('ru-RU')}`);

// Таблица умножения
function printMultiplicationTable(number) {
  console.log(`\n✖️ Таблица умножения для числа ${number}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`   ${number} × ${i} = ${number * i}`);
  }
}

printMultiplicationTable(5);

// Вычисление процентов
console.log('\n📉 Вычисление процентов:');
const total = 800;
const percent = 15;
console.log(`   ${percent}% от ${total} = ${calculatePercentage(total, percent)}`);

// Работа со строками
console.log('\n📝 Работа со строками:');
const text = 'hello node js world';
console.log(`   Исходный текст: "${text}"`);
console.log(`   Capitalize: "${stringHelper.capitalize(text)}"`);
console.log(`   Reverse: "${stringHelper.reverse(text)}"`);
console.log(`   Slugify: "${stringHelper.slugify(text)}"`);
console.log(`   Count words: ${stringHelper.countWords(text)}`);
console.log(`   Truncate (10 chars): "${stringHelper.truncate(text, 10)}"`);

// Успешное завершение
console.log('\n✅ Всё работает отлично!');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
console.log('💡 Совет: Попробуйте изменить этот файл с помощью Vibe Code!');
console.log('   Например, попросите ИИ добавить новую функцию.\n');
