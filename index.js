
// Roman numerals
const romanNumbers = [
    "XII", "I", "II", "III", "IV", "V",
    "VI", "VII", "VIII", "IX", "X", "XI"
];

const clock = document.getElementById("clock");
const radius = 135;

// Create Roman numerals
romanNumbers.forEach((num, i) => {
    const angle = (i * 30 - 90) * Math.PI / 180;

    const x = 160 + radius * Math.cos(angle);
    const y = 160 + radius * Math.sin(angle);

    const div = document.createElement("div");
    div.className = "number";
    div.innerText = num;
    div.style.left = `${x}px`;
    div.style.top = `${y}px`;

    clock.appendChild(div);
});

// Update clock hands
function updateClock() {
    const now = new Date();

    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();

    const secondDeg = seconds * 6;
    const minuteDeg = minutes * 6 + seconds * 0.1;
    const hourDeg = (hours % 12) * 30 + minutes * 0.5;

    document.getElementById("second").style.transform =
        `rotate(${secondDeg}deg)`;

    document.getElementById("minute").style.transform =
        `rotate(${minuteDeg}deg)`;

    document.getElementById("hour").style.transform =
        `rotate(${hourDeg}deg)`;
}

updateClock();
setInterval(updateClock, 1000);

const analogue = document.getElementById('analogue');
analogue.addEventListener('mouseover', event=>{
    event.target.style.backgroundColor = 'lightblue';
});
analogue.addEventListener('mouseout', event=>{
    event.target.style.backgroundColor = '';
});


