const expression = document.querySelector(".expression");
let answer = document.querySelector(".answer");
let buttons = document.querySelectorAll("button");  // selects all the buttons
let down = document.querySelector(".down");
let isCalculated = false;

down.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return; // nothing happens if clicked outside the buttons

    if (isCalculated) {

        if (e.target.classList.contains("operator")) {
            expression.textContent = answer.textContent;
            answer.textContent = "";

        } else {
            expression.textContent = "";
            answer.textContent = "0";
        }
        isCalculated = false;
    }

    if (e.target.classList.contains("del")) {
        expression.textContent = expression.textContent.slice(0, -1);  // goes back in string and deletes only one character

    } else if (e.target.classList.contains("ac")) {  // All clear
        expression.textContent = "";
        answer.textContent = "0";

    } else if (e.target.classList.contains("eql-btn")) {    // calculates result
        try {
            answer.textContent = eval(expression.textContent.replaceAll("^", "**"));
            isCalculated = true;

        } catch (error) {
            answer.textContent = "Error";
        }

    } else if (e.target.textContent === "sin") {
        try {
            // convert angle from degree to radian and then take sine
            const rad = (Number(expression.textContent) * Math.PI / 180);   // string --> number
            answer.textContent = Math.sin(rad);

        } catch (error) {
            answer.textContent = "Error";
        }

    } else if (e.target.textContent === "cos") {
        try {
            // convert angle from degree to radian and then take cosine
            const rad = (Number(expression.textContent) * Math.PI / 180);
            answer.textContent = Math.cos(rad);

        } catch (error) {
            answer.textContent = "Error";
        }

    } else if (e.target.textContent === "log") {
        try {
            const number = Number(expression.textContent);
            answer.textContent = Math.log10(number);
        } catch (error) {
            answer.textContent = "Error";
        }

    } else if (e.target.textContent === "ln") {
        try {
            const number = Number(expression.textContent);
            answer.textContent = Math.log(number);
        } catch (error) {
            answer.textContent = "Error";
        }

    } else if (e.target.textContent === "√") {
        try {
            answer.textContent = Math.sqrt(Number(expression.textContent));
        } catch (error) {
            answer.textContent = "Error";
        }

    } else if (e.target.classList.contains("exp-btn")) {
        try {
            answer.textContent = Math.exp(Number(expression.textContent));;
        } catch (error) {
            answer.textContent = "Error";
        }

    } else if (e.target.textContent === "^") {
        expression.textContent += "^";

    } else if (e.target.textContent === "%") {
        answer.textContent = Number(expression.textContent) / 100;
        expression.textContent = `${answer.textContent}*`;

    } else if (e.target.textContent === ".") {
        let parts = expression.textContent.split(/[+\-*/^]/);
        let currentNumber = parts[parts.length - 1];

        if (!currentNumber.includes("."))
            expression.textContent += ".";

    } else {
        let lastOperator = expression.textContent.slice(-1);
        if (lastOperator === "/" ||
            lastOperator === "*" ||
            lastOperator === "-" ||
            lastOperator === "+") {
            if (e.target.textContent == "/" || e.target.textContent == "*" || e.target.textContent == "+") return;
        }
        expression.textContent += e.target.textContent;
    }

})

// To use calculator with a physical keyboard
window.addEventListener("keydown", (e) => {
    switch (e.key) {
        case 'Enter':
            e.preventDefault();
            document.querySelector(".eql-btn").click();
            break;

        case 'Backspace':
            e.preventDefault();
            document.querySelector(".del").click();
            break;

        case 'Escape':
            e.preventDefault();
            document.querySelector(".ac").click();
            break;

        case '0':
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
        case '7':
        case '8':
        case '9':
        case '.':
        case '+':
        case '-':
        case '*':
        case '/':
            e.preventDefault();
            buttons.forEach(btn => {
                if (btn.textContent === e.key)
                    btn.click();
            });
            break;
    }

})