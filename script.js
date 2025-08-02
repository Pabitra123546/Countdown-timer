let countdownDate;
let timerInterval;

function updateCountdown() {
  const now = new Date().getTime();
  const distance = countdownDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = formatNumber(days);
  document.getElementById("hours").innerText = formatNumber(hours);
  document.getElementById("minutes").innerText = formatNumber(minutes);
  document.getElementById("seconds").innerText = formatNumber(seconds);

  if (distance < 0) {
    clearInterval(timerInterval);
    document.getElementById("days").innerText = "00";
    document.getElementById("hours").innerText = "00";
    document.getElementById("minutes").innerText = "00";
    document.getElementById("seconds").innerText = "00";
  }
}

function formatNumber(num) {
  return num < 10 ? "0" + num : num;
}

function startCountdown() {
  const input = document.getElementById("datetime").value;
  if (!input) {
    alert("Please select a date and time.");
    return;
  }
  countdownDate = new Date(input).getTime();
  clearInterval(timerInterval);
  timerInterval = setInterval(updateCountdown, 1000);
  updateCountdown();
}

function stopCountdown() {
  clearInterval(timerInterval);
}

function resetCountdown() {
  stopCountdown();
  document.getElementById("datetime").value = "";
  document.getElementById("days").innerText = "00";
  document.getElementById("hours").innerText = "00";
  document.getElementById("minutes").innerText = "00";
  document.getElementById("seconds").innerText = "00";
}
