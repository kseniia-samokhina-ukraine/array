'use strict';

// Мінімум

// Створи масив «Список покупок». Кожен елемент масиву є об'єктом, який містить назву продукту, кількість і куплений він чи ні, ціну за одиницю товару, сума. Написати кілька функцій для роботи з таким масивом:

let shoppingList = [
    {
        name: 'milk',
        quantity: 5,
        isBought: true,
        price: 40,
        sum:    function() {
                return this.price * this.quantity;
            }
    },
    {
        name: 'bread',
        quantity: 3,
        isBought: false,
        price: 20,
        sum:    function() {
                return this.price * this.quantity;
            }
    },
    {
        name: 'apple',
        quantity: 7,
        isBought: true,
        price: 50,
        sum:    function() {
                return this.price * this.quantity;
            }
    },
    {
        name: 'cheese',
        quantity: 3,
        isBought: false,
        price: 80,
        sum:    function() {
                return this.price * this.quantity;
            }
    },
    {
        name: 'butter',
        quantity: 8,
        isBought: true,
        price: 100,
        sum:    function() {
                return this.price * this.quantity;
            }
    }
]


// Покупка продукту. Функція приймає назву продукту і відзначає його як придбаний.
// Додавання покупки в список. Враховуй, що при додаванні покупки з уже існуючим в списку продуктом, необхідно збільшувати кількість в існуючій покупці, а не додавати нову. При цьому також повинна змінитися сума, наприклад, якщо ціна за одиницю 12, а кількості товарів стало 2, то сума буде 24.

let buyItem = prompt('Що хочете придбати?');

let itemToUpdate = shoppingList.find(item => item.name === buyItem);

if (itemToUpdate) {
    itemToUpdate.isBought = true;
    itemToUpdate.quantity += 1;
    let newSum = itemToUpdate.sum();
    console.log(`Ви придбали: ${itemToUpdate.name}. Статус оновлено.`);
    console.log(`Нова кількість: ${itemToUpdate.quantity}`);
    console.log(`Нова сума: ${newSum}`);
} else {
    console.log(`Товар "${buyItem}" не знайдено у списку.`);
}

// Виводити весь список на екран таким чином, щоб спочатку йшли продукти, що ще не придбані, а потім - ті, що вже придбали.

shoppingList.sort((a, b) => {
    
    if (a.isBought < b.isBought) {
        return -1;
    }
    if (a.isBought > b.isBought) {
        return 1;
    }
    return 0;
});

console.log(shoppingList);

// Видалення продукту зі списку (видалення повинно проводитися шляхом створення нового масиву, в якому продукт, що ми шукаємо, буде відсутнім)

let itemToDelete = prompt('Який продукт видалити?');
const originalLength = shoppingList.length;
let newShoppingList = shoppingList.filter(item => item.name !== itemToDelete);

if (newShoppingList.length < originalLength) {
    console.log(`Продукт "${itemToDelete}" був видалений зі списку.`);
    console.log(newShoppingList);
} else {
    console.log(`Продукту "${itemToDelete}" немає у списку.`);
}


// Максимум

// Підрахунок суми всіх продуктів (враховуючи кількість кожного) в списку.

let totalSum = shoppingList.reduce((accumulator, currentItem) => {
    return accumulator + (currentItem.price * currentItem.quantity);
}, 0);

console.log(totalSum);

// Підрахунок суми всіх (не) придбаних продуктів.

let boughtItems = shoppingList.filter(item => item.isBought === true);
let totalBoughtSum = boughtItems.reduce((accumulator, currentItem) => {
    return accumulator + (currentItem.price * currentItem.quantity);
}, 0);

console.log(`Загальна сума придбаних продуктів: ${totalBoughtSum}`);

// Показання продуктів в залежності від суми, (від більшого до меншого / від меншого до більшого, в залежності від параметра функції, який вона приймає)