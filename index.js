const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let expression = '';

const operators = ['+', '-', '*', '/'];

buttons.forEach(button => {
    button.addEventListener('click', () => {
        switch (button.id) {
            case 'clear':
                expression = '';
                display.value = '0';
                break;
            case 'delete':
                expression = expression.slice(0, -1);
                display.value = expression || '0';
                break;
            case 'equals':
                try {
                    // Prevent eval on empty or invalid expressions
                    if (
                        expression === '' ||
                        operators.includes(expression.slice(-1))
                    ) {
                        display.value = 'Error';
                        expression = '';
                        return;
                    }
                    const result = eval(expression);
                    display.value = result;
                    expression = result.toString();
                } catch (error) {
                    display.value = 'Error';
                    expression = '';
                }
                break;
            case 'divide':
                if (
                    expression === '' ||
                    operators.includes(expression.slice(-1))
                ) return;
                expression += '/';
                display.value = expression;
                break;
            case 'multiply':
                if (
                    expression === '' ||
                    operators.includes(expression.slice(-1))
                ) return;
                expression += '*';
                display.value = expression;
                break;
            case 'plus':
                if (
                    expression === '' ||
                    operators.includes(expression.slice(-1))
                ) return;
                expression += '+';
                display.value = expression;
                break;
            case 'minus':
                if (
                    expression === '' ||
                    operators.includes(expression.slice(-1))
                ) return;
                expression += '-';
                display.value = expression;
                break;
            case 'zero':
                // Prevent leading zeros
                if (expression === '' || expression === '0') {
                    expression = '0';
                } else {
                    expression += '0';
                }
                display.value = expression;
                break;
            default:
                // For number buttons
                if (expression === '0') {
                    expression = button.textContent;
                } else {
                    expression += button.textContent;
                }
                display.value = expression;
        }
    });
});