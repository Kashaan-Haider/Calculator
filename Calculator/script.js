class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.reset();
    }

    reset() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        this.updateDisplay();
    }

    addNumber(number) {
        const stringNumber = number.toString();
        if (stringNumber === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + stringNumber.toString();
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand + ' ' + operation;
        this.currentOperand = '';
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand.split(' ')[0]);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;

        const operation = this.previousOperand.split(' ')[1];
        
        switch(operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                if (current === 0) {
                    this.currentOperand = 'Cannot divide by 0';
                    this.previousOperand = '';
                    this.operation = undefined;
                    this.updateDisplay();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        // Round to 10 decimal places to avoid floating point errors
        this.currentOperand = Math.round(computation * 10000000000) / 10000000000;
        this.operation = undefined;
        this.previousOperand = '';
        this.updateDisplay();
        this.animateAnswer();
    }

    toggleSign() {
        if (this.currentOperand === '') return;
        const num = parseFloat(this.currentOperand);
        this.currentOperand = (num * -1).toString();
        this.updateDisplay();
    }

    updateDisplay() {
        this.currentOperandElement.innerText = this.currentOperand || '0';
        this.previousOperandElement.innerText = this.previousOperand;
    }

    animateAnswer() {
        // Add a subtle pulse animation
        this.currentOperandElement.style.animation = 'none';
        setTimeout(() => {
            this.currentOperandElement.style.animation = 'fadeInScale 0.4s ease-out';
        }, 10);
    }
}

// Initialize Calculator
const previousOperandElement = document.getElementById('previousOperand');
const currentOperandElement = document.getElementById('currentOperand');
const calculator = new Calculator(previousOperandElement, currentOperandElement);

// Get all buttons
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const actionButtons = document.querySelectorAll('[data-action]');

// Add event listeners to number buttons
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        addRippleEffect(button);
        calculator.addNumber(button.dataset.number);
    });
});

// Add event listeners to operator buttons
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        addRippleEffect(button);
        calculator.chooseOperation(button.dataset.operator);
    });
});

// Add event listeners to action buttons
actionButtons.forEach(button => {
    button.addEventListener('click', () => {
        addRippleEffect(button);
        const action = button.dataset.action;
        
        if (action === 'clear') {
            calculator.reset();
        } else if (action === 'delete') {
            calculator.delete();
        } else if (action === 'calculate') {
            calculator.compute();
        } else if (action === 'toggle-sign') {
            calculator.toggleSign();
        }
    });
});

// Ripple effect function
function addRippleEffect(button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    button.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add button press effect
const allButtons = document.querySelectorAll('.btn');
allButtons.forEach(button => {
    button.addEventListener('mousedown', function() {
        this.style.transform = 'translateY(-1px)';
    });

    button.addEventListener('mouseup', function() {
        this.style.transform = '';
    });

    button.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') calculator.addNumber(e.key);
    if (e.key === '.') calculator.addNumber(e.key);
    if (e.key === '+' || e.key === '-') calculator.chooseOperation(e.key);
    if (e.key === '*') {
        e.preventDefault();
        calculator.chooseOperation('*');
    }
    if (e.key === '/') {
        e.preventDefault();
        calculator.chooseOperation('/');
    }
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculator.compute();
    }
    if (e.key === 'Backspace') {
        e.preventDefault();
        calculator.delete();
    }
    if (e.key === 'Escape') {
        e.preventDefault();
        calculator.reset();
    }
});
