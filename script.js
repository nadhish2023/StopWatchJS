let timer;
let startTime=0;
let elapsedTime=0;
let isRunning=false;

const timeDisplay = document.getElementById("timeDisplay");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
stopBtn.disabled=true;

function startTimer(params) {
    if (!isRunning) {
        isRunning=true;
        startTime=Date.now() - elapsedTime;
        timer = setInterval(() => {
            updateTimer()
        }, 10);
        startBtn.disabled=true;
        stopBtn.disabled=false;
    }
}

function stopTimer(params) {
    if (isRunning) {
        isRunning=false;
        clearInterval(timer);
    }
    startBtn.disabled=false;
    stopBtn.disabled=true;
    startBtn.innerText='Resume';
}

function resetTimer(params) {
    isRunning=false;
    elapsedTime=0;
    clearInterval(timer);
    startBtn.disabled=false;
    stopBtn.disabled=true;
    startBtn.innerText='Start';
    timeDisplay.innerText="00:00:00:00";
}

function updateTimer(params) {

    elapsedTime=Date.now() - startTime;

    let hours=String(Math.round( elapsedTime/ (1000*60*60))).padStart(2,'0');
    let mins=String(Math.round( elapsedTime/ (1000*60))).padStart(2,'0');
    let secs=String(Math.round( elapsedTime/ 1000)).padStart(2,'0');
    let millis=String(Math.round( elapsedTime%1000 /10)).padStart(2,'0');

    timeDisplay.innerText= `${hours}:${mins}:${secs}:${millis}`;
}
