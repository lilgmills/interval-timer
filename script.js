let startWait, lapTime, restTime, numReps;
let timerRunning = false;
let intervalId;
const statusElem = document.getElementById('status');
const beepSound = document.getElementById('beepSound');

const inputIDs = [
        'lap-time',
        'rest-time',
        'start-wait',
        'num-reps'
    ];



function parse(domId) {
    return parseInt(document.getElementById(domId).value);
}

function beep() {
    beepSound.play().catch(e => console.log("Audio play error:", e));
}

function talk(notice) {
    beep();
    statusElem.textContent = notice;
}

// "Promisify" setTimeout
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function wait() {
    await delay(startWait * 1000)
}

async function lap() {
    await delay(lapTime * 1000)
}

async function rest() {
    await delay(restTime * 1000)
}

async function iterate() {
    await lap()
    for(let i = 1; i < numReps; i++) {
        talk(`Lap ${i}/${numReps} finished. Lap starts in ${restTime} seconds`);
        await rest()
        talk(`Lap ${i + 1}/${numReps} started. Lap ends in ${lapTime} seconds`);
        await lap()
    }
    //stupid little hack to make the click happen twice at the end
    talk('Finished')
    await delay(250)
    talk('Finished')
    stopTimer();
}



function startTimer() {
    [lapTime,restTime,startWait,numReps
    ] = inputIDs.map((id)=>parse(id));
    
    if (timerRunning) return;
    timerRunning = true;

    talk(`Timer started. Lap starting in ${startWait} seconds`);

    wait()
        .then(()=>{
            if(numReps == 1) talk(`Lap started. Lap ends in ${lapTime} seconds`)
            else talk(`Lap 1/${numReps} started. Lap ends in ${lapTime} seconds`);
            iterate();
        })
}

//the button actually doesn't do anything while the timer is running.
// that is an issue
function stopTimer() {
    timerRunning = false;
}