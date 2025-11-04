let currentInput = '';
let expression = '';
let angleMode = 'deg'; // default to degrees

function setMode(mode) {
    angleMode = mode;
    document.getElementById('degBtn').classList.remove('active');
    document.getElementById('radBtn').classList.remove('active');
    
    if (mode === 'deg') {
        document.getElementById('degBtn').classList.add('active');
    } else {
        document.getElementById('radBtn').classList.add('active');
    }
}

function toRadians(degrees) {
    return degrees * (Math.PI / 180);
}

function updateDisplay() {
    document.getElementById('expression').textContent = expression || '';
    document.getElementById('result').textContent = currentInput || '0';
}

function insertValue(value) {
    currentInput += value;
    updateDisplay();
}

function insertFunction(func) {
    currentInput += func;
    updateDisplay();
}

function clearAll() {
    currentInput = '';
    expression = '';
    updateDisplay();
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        expression = currentInput;
        
        let evalString = currentInput
            .replace(/π/g, 'Math.PI')
            .replace(/e/g, 'Math.E')
            .replace(/\^/g, '**');

        // Handle trigonometric functions based on mode
        if (angleMode === 'deg') {
            evalString = evalString
                .replace(/sin\(([^)]+)\)/g, (match, angle) => `Math.sin(toRadians(${angle}))`)
                .replace(/cos\(([^)]+)\)/g, (match, angle) => `Math.cos(toRadians(${angle}))`)
                .replace(/tan\(([^)]+)\)/g, (match, angle) => `Math.tan(toRadians(${angle}))`);
        } else {
            evalString = evalString
                .replace(/sin\(/g, 'Math.sin(')
                .replace(/cos\(/g, 'Math.cos(')
                .replace(/tan\(/g, 'Math.tan(');
        }

        // Handle other functions
        evalString = evalString
            .replace(/log\(/g, 'Math.log10(')
            .replace(/ln\(/g, 'Math.log(')
            .replace(/sqrt\(/g, 'Math.sqrt(');

        // Evaluate the expression
        let result = eval(evalString);
        
        // Round to avoid floating point errors
        result = Math.round(result * 1000000000000) / 1000000000000;
        
        currentInput = result.toString();
        updateDisplay();
    } catch (error) {
        currentInput = 'Error';
        updateDisplay();
        setTimeout(() => {
            currentInput = '';
            expression = '';
            updateDisplay();
        }, 1500);
    }
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        insertValue(key);
    } else if (key === '.') {
        insertValue('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        insertValue(key);
    } else if (key === 'Enter') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape') {
        clearAll();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === '(' || key === ')') {
        insertValue(key);
    }
});

updateDisplay();