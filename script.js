const bulb = document.getElementById("bulb");
const switchBtn = document.getElementById("switchBtn");
const lamp = document.getElementById("lamp");

switchBtn.addEventListener("click", () => {
    switchBtn.classList.toggle("on");
    bulb.classList.toggle("on");
    lamp.classList.toggle("active");
});