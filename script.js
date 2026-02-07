const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let previousInput = '';
let operator = null;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent.trim();

        if (value === 'C') {
            currentInput = '';
            previousInput = '';
            operator = null;
            display.value = '0';
        } else if (value === '=') {
            if (previousInput && currentInput && operator) {
                const result = calculate(previousInput, currentInput, operator);
                display.value = result;
                currentInput = result;
                previousInput = '';
                operator = null;
            }
        } else if (value === '+/-') {
            if (currentInput) {
                currentInput = (parseFloat(currentInput) * -1).toString();
                display.value = currentInput;
            }
        } else if (value === '%') {
            if (currentInput) {
                currentInput = (parseFloat(currentInput) / 100).toString();
                display.value = currentInput;
            }
        } else if (['+', '−', '×', '÷'].includes(value)) {
            if (currentInput) {
                previousInput = currentInput;
                operator = value;
                currentInput = '';
            }
        } else if (value === '.') {
            if (!currentInput.includes('.')) {
                currentInput += value;
                display.value = currentInput;
            }
        } else {
            if (currentInput === '0') {
                currentInput = value;
            } else {
                currentInput += value;
            }
            display.value = currentInput;
        }
    });
});

function calculate(prev, current, op) {
    const a = parseFloat(prev);
    const b = parseFloat(current);
    switch (op) {
        case '+': return a + b;
        case '−': return a - b;
        case '×': return a * b;
        case '÷': return b !== 0 ? a / b : 'Error';
        default: return 0;
    }
}
