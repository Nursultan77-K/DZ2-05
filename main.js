//Задача 1.1 - Конвертер температуры
const convertTemperature = (celsius, toFahrenheit) => {
    if (toFahrenheit === true){
        return (celsius * 9 / 5) + 32;
    } else {
        return (celsius - 32) * 5 / 9;
    }
}
console.log(convertTemperature(25, true));
console.log(convertTemperature(77, false));
console.log(convertTemperature(0, true));
console.log(convertTemperature(100, true));

//Задача 1.2 - Проверка пароля
const validatePassword = (password) => {
    const hasLength = password.length > 8;
    const hasLetter = /[a-zA-Za-яА-Я]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    return hasLength && hasLetter && hasNumber;
}
console.log(validatePassword("hello12345"));
console.log(validatePassword("12345678"));
console.log(validatePassword("password"));
console.log(validatePassword("Nursultan2007"));

//Задача 1.3 - Калькулятор с операциями
const calculate = (a, b, operation) => {
    switch (operation) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            if (b === 0) {
                return "На ноль делить нельзя!";
            }
            return a / b;
        default:
            return  "Неизвестная операция";
    }
}
console.log(calculate(10, 5, "+"));
console.log(calculate(10, 5, "-"));
console.log(calculate(10, 5, "*"));
console.log(calculate(10, 5, "/"));

//Задача 2 - Интерактивный калькулятор
const num1 = document.querySelector("#num1");
const num2 = document.querySelector("#num2");
const result = document.querySelector("#result");

const buttons = document.querySelectorAll(".operation-btn");

const calculates = (a, b, operation) => {
    switch (operation) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            if (b === 0) {
                return "На ноль делить нельзя!";
            }
            return a / b;
        default:
            return  "Неизвестная операция";
    }
}
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const a = Number(num1.value);
        const b = Number(num2.value);
        if (num1.value === "" || num2.value === ""){
            result.textContent = "Введите оба числа!";
            return;
        }
        const operation = button.dataset.operation;
        const answer = calculates(a, b, operation);
        result.textContent = answer;
    });
});