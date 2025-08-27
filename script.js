function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateQuestion() {
    // Random slope and intercept
    const m = getRandomInt(-5, 5);
    const b = getRandomInt(-10, 10);
    // Random x in range
    const x = getRandomInt(-8, 8);
    // y from equation or random
    let y;
    // 50% chance point is on the line
    if (Math.random() < 0.5) {
        y = m * x + b;
    } else {
        // Offset y so it's not on the line
        let offset = getRandomInt(1, 5);
        if (Math.random() < 0.5) offset *= -1;
        y = m * x + b + offset;
    }
    return {
        m, b, x, y,
        isOnLine: y === m * x + b
    };
}

let currentQuestion = null;

function showQuestion() {
    currentQuestion = generateQuestion();
    document.getElementById('point').textContent = `Point: (${currentQuestion.x}, ${currentQuestion.y})`;
    document.getElementById('equation').textContent = `Equation: y = ${currentQuestion.m}x + ${currentQuestion.b}`;
    document.getElementById('result').classList.add('hidden');
    document.getElementById('userAnswer').value = '';
    clearGraph();
}

function checkAnswer(e) {
    e.preventDefault();
    const userAnswer = document.getElementById('userAnswer').value;
    if (!userAnswer) return;
    const correct = currentQuestion.isOnLine ? 'yes' : 'no';
    let resultText = '';
    if (userAnswer === correct) {
        resultText = 'Correct!';
    } else {
        resultText = 'Incorrect.';
    }
    resultText += ` The point (${currentQuestion.x}, ${currentQuestion.y}) is${correct === 'yes' ? '' : ' not'} on the line.`;
    document.getElementById('correctAnswer').textContent = resultText;
    document.getElementById('result').classList.remove('hidden');
    drawGraph(currentQuestion);
}

function clearGraph() {
    const canvas = document.getElementById('graph');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function drawGraph(q) {
    const canvas = document.getElementById('graph');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Axes
    ctx.strokeStyle = '#aaa';
    ctx.beginPath();
    ctx.moveTo(200, 0); ctx.lineTo(200, 400); // y-axis
    ctx.moveTo(0, 200); ctx.lineTo(400, 200); // x-axis
    ctx.stroke();
    // Draw line y = mx + b
    ctx.strokeStyle = '#007bff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let px = 0; px <= 400; px++) {
        let graphX = px - 200;
        let graphY = q.m * graphX + q.b;
        let py = 200 - graphY;
        if (px === 0) {
            ctx.moveTo(px, py);
        } else {
            ctx.lineTo(px, py);
        }
    }
    ctx.stroke();
    // Draw point
    ctx.fillStyle = '#e74c3c';
    let px = q.x + 200;
    let py = 200 - q.y;
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, 2 * Math.PI);
    ctx.fill();
    // Labels
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.fillText('x', 390, 210);
    ctx.fillText('y', 210, 10);
    ctx.fillText('(0,0)', 205, 215);
}

document.getElementById('answerForm').addEventListener('submit', checkAnswer);
document.getElementById('newQuestion').addEventListener('click', showQuestion);

showQuestion();
