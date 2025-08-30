let firstName = prompt("Adınız: ");

let spanName = document.querySelector("#myName");
let myClock = document.querySelector("#myClock");

spanName.innerHTML = firstName;

function showTime() {
    let now = new Date();
    let days = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];

    let hours = now.getHours().toString().padStart(2, "0");
    let minutes = now.getMinutes().toString().padStart(2, "0");
    let seconds = now.getSeconds().toString().padStart(2, "0");

    let result = `${hours}:${minutes}:${seconds} ${days[now.getDay()]}`;
    myClock.innerHTML = result;
}

showTime();
setInterval(showTime,1000);