const noBtn = document.getElementById("noBtn");
const box = document.getElementById("mainBox");

const yesBtn = document.getElementById("yesBtn");
const thankyouMsg = document.getElementById("thankyouMsg");

noBtn.addEventListener("mouseover", () => {

    const maxX = window.innerWidth - box.offsetWidth;
    const maxY = window.innerHeight - box.offsetHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    box.style.left = randomX + "px";
    box.style.top = randomY + "px";
});

yesBtn.addEventListener("click", () => {

    box.style.display = "none";

    thankyouMsg.style.display = "block";
});