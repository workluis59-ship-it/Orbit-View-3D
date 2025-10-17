const radius = 280;
let rotateSpeed = 20;
let autoRotate = true;
let direction = 1;
let currentAngle = 0;
let lastTime = performance.now();

const odrag = document.getElementById('drag-container');
const ospin = document.getElementById('spin-container');
const aImg = ospin.getElementsByTagName('img');
const ground = document.getElementById('ground');

ground.style.width = radius * 3.5 + "px";
ground.style.height = radius * 3.5 + "px";

function init(delayTime) {
    for (let i = 0; i < aImg.length; i++) {
        aImg[i].style.transform = `rotateY(${i * (360 / aImg.length)}deg) translateZ(${radius}px)`;
        aImg[i].style.transition = "transform 1s";
        aImg[i].style.transitionDelay = delayTime || (aImg.length - i) / 4 + "s";
    }
}
setTimeout(init, 100);

function animate() {
    if (autoRotate) {
        const now = performance.now();
        const delta = (now - lastTime) / 1000;
        lastTime = now;
        currentAngle += direction * (360 / rotateSpeed) * delta;
        ospin.style.transform = `rotateY(${currentAngle}deg)`;
    }
    requestAnimationFrame(animate);
}
requestAnimationFrame(animate);

function changeSpeed(newSpeed) {
    const startSpeed = rotateSpeed;
    const endSpeed = newSpeed;
    const duration = 600;
    const start = performance.now();

    function smoothChange(time) {
        const progress = Math.min(1, (time - start) / duration);
        rotateSpeed = startSpeed + (endSpeed - startSpeed) * progress;
        if (progress < 1) requestAnimationFrame(smoothChange);
    }
    requestAnimationFrame(smoothChange);
}

function changeDirection() {
    direction *= -1;
}

const speedDisplay = document.getElementById('speed-display');
const speedUp = document.getElementById('speedUp');
const speedDown = document.getElementById('speedDown');
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const reverseBtn = document.getElementById('reverseBtn');
const resetBtn = document.getElementById('resetBtn');

function updateSpeed(delta) {
    const newSpeed = Math.max(5, Math.min(50, rotateSpeed + delta));
    speedDisplay.textContent = (20 / newSpeed).toFixed(1) + 'x';
    changeSpeed(newSpeed);
}

speedUp.onclick = () => updateSpeed(-5);
speedDown.onclick = () => updateSpeed(5);

playBtn.onclick = function() {
    autoRotate = !autoRotate;
    playIcon.textContent = autoRotate ? '⏸' : '▶';
    playBtn.classList.toggle('active', autoRotate);
};

reverseBtn.onclick = function() {
    changeDirection();
};

resetBtn.onclick = function() {
    currentAngle = 0;
    rotateSpeed = 20;
    direction = 1;
    autoRotate = true;
    speedDisplay.textContent = '1x';
    playIcon.textContent = '⏸';
    playBtn.classList.add('active');
};
