const calcButton = document.querySelector('#calc');
const startTime = document.querySelector('#startTime');
const endTime = document.querySelector('#endTime');
const h2TimeLunch = document.querySelector('#timeLunch')
const h2TimeFull = document.querySelector('#timeFull')

const resetButton = document.querySelector('#reset')


function calcDiffInMinutes(startTime, endTime){
    let time1Milli = startTime.valueOf();
    let time2Milli = endTime.valueOf();

    let diffInMilli = time2Milli - time1Milli;

    if (diffInMilli < 0) {
        alert('End time must be after start time.');
        return;
    }

    const diffMinutes = Math.floor(diffInMilli / (1000 * 60));

    return diffMinutes;
}

function calcTimeFormatted(diffMins){
    let timeEntryHours = Math.floor(diffMins / 60); 
    let timeEntryMinutes = Math.floor( (diffMins - (timeEntryHours * 60))/ 6)
    return `${timeEntryHours}.${timeEntryMinutes}`;
} 


function calcTimeEntry(diffMins, lunch = 30){
    
    const calcTimeObj = {
        wLunch: 0,
        total: 0
    }

    calcTimeObj.total = calcTimeFormatted(diffMins);
    calcTimeObj.wLunch = calcTimeFormatted((diffMins - lunch));
    return calcTimeObj;

}

calcButton.addEventListener('click',(evt) => {
    evt.preventDefault();
    h2TimeLunch.textContent = '';
    h2TimeFull.textContent = '';
    if(!startTime.value || !endTime.value){
        alert('Both times must be entered.');
        return;
    }else {
        let time1 = new Date(`1970-01-01T${startTime.value}Z`);
        let time2 = new Date(`1970-01-01T${endTime.value}Z`);

        const diffMinutes = calcDiffInMinutes(time1, time2);
        if(!diffMinutes){
            return;
        }
        const finalCalcTimeObj = calcTimeEntry(diffMinutes);
        h2TimeLunch.append(`With Lunch: ${finalCalcTimeObj.wLunch}`);
        h2TimeFull.append(`Full: ${finalCalcTimeObj.total}`)
        console.log('test')
    }
})

resetButton.addEventListener('click',(evt) => {
    evt.preventDefault();
    h2TimeLunch.textContent = '';
    h2TimeFull.textContent = '';
    startTime.value = null; 
    endTime.value = null;
})