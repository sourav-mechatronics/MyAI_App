const powerStatus = document.getElementById("power-status");
const powerOn = document.getElementById("power-on");
const powerOff = document.getElementById("power-off");
const soundMeter = document.getElementById("sound-meter");
const soundUp = document.getElementById("sound-up");
const soundDown = document.getElementById("sound-down");

let volume = 35;

const updateVolume = (nextVolume) => {
  volume = Math.max(0, Math.min(100, nextVolume));
  soundMeter.style.width = `${volume}%`;
  soundMeter.parentElement.setAttribute("aria-valuenow", volume.toString());
};

powerOn.addEventListener("click", () => {
  powerStatus.textContent = "On";
});

powerOff.addEventListener("click", () => {
  powerStatus.textContent = "Off";
});

soundUp.addEventListener("click", () => {
  updateVolume(volume + 10);
});

soundDown.addEventListener("click", () => {
  updateVolume(volume - 10);
});
