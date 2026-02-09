// DOM Elements
const loadingScreen = document.getElementById("loading-screen");
const progressBar = document.getElementById("progress-bar");
const loadingText = document.getElementById("loading-text");
const revealSection = document.getElementById("reveal-section");
const revealBtn = document.getElementById("reveal-btn");
const celebrationContent = document.getElementById("celebration-content");
const birthdayImg = document.getElementById("birthday-img");
const mainHeading = document.getElementById("main-heading");

// Configuration
// Configuration
const targetText = "Happy Birthday🎂, Swagath!";
const binaryChars = "01";

// --- Confetti Logic ---
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let confettiPixels = [];

function initConfetti() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  confettiPixels = [];
  for (let i = 0; i < 250; i++) {
    confettiPixels.push(new ConfettiPixel());
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiPixels.forEach((p) => p.draw());
  requestAnimationFrame(animateConfetti);
}

class ConfettiPixel {
  constructor() {
    this.reset(true); // Initial spawn
  }

  reset(initial = false) {
    this.x = Math.random() * canvas.width;
    this.y = initial ? Math.random() * canvas.height : -10;
    this.color = [
      "#011836", // User requested dark blue
      "#283978", // User requested medium blue
      "#ffffff", // White for contrast
      "#48dbfb", // Cyan for pop
      "#feca57", // Gold for celebration
    ][Math.floor(Math.random() * 5)];
    this.size = Math.random() * 10 + 5;
    this.speedY = Math.random() * 3 + 2;
    this.speedX = Math.random() * 2 - 1;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 10 - 5;
  }

  draw() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.rotation += this.rotationSpeed;

    if (this.y > canvas.height) this.reset();

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.fillStyle = this.color;
    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    ctx.restore();
  }
}

// Start Confetti Immediately -- Removed, now starts after reveal
window.addEventListener("resize", initConfetti);
// initConfetti();
// animateConfetti();

// --- Binary Animation Logic ---
function animateBinaryInsertions() {
  mainHeading.classList.add("binary");
  const finalLength = [...targetText].length;
  let currentLength = 0;

  // Inserting binary characters one by one
  const insertionInterval = setInterval(() => {
    currentLength++;

    // Generate a binary string of currentLength
    let randomBinary = "";
    for (let i = 0; i < currentLength; i++) {
      randomBinary += Math.floor(Math.random() * 2);
    }

    mainHeading.innerText = randomBinary;

    if (currentLength >= finalLength) {
      clearInterval(insertionInterval);
      // Flip to real text
      setTimeout(flipToRealText, 200);
    }
  }, 80); // Speed of insertion
}

function flipToRealText() {
  let iterations = 0;
  const targetChars = [...targetText];

  const interval = setInterval(() => {
    mainHeading.innerText = targetChars
      .map((letter, index) => {
        if (index < iterations) {
          return targetChars[index];
        }
        return Math.floor(Math.random() * 2);
      })
      .join("");

    if (iterations >= targetChars.length) {
      clearInterval(interval);
      mainHeading.classList.remove("binary");

      // --- SEQUENCE COMPLETE ---
      // 1. Unblur Image
      birthdayImg.classList.remove("blur-effect");

      // 2. Blast Confetti & Show Balloons
      initConfetti();
      animateConfetti();
      document.querySelector(".balloons").classList.add("visible");

      // 3. Show Thanks Message
      setTimeout(() => {
        const thanksMsg = document.getElementById("thanks-message");
        thanksMsg.innerText = "Thank you for being an inspiring leader!";
        thanksMsg.classList.remove("hidden");
        void thanksMsg.offsetWidth; // Force reflow
        thanksMsg.classList.add("visible");
      }, 500);
    }

    iterations += 1 / 2;
  }, 50);
}

// --- Loading Simulation ---
function simulateLoading() {
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 5;
    if (progress > 100) progress = 100;

    progressBar.style.width = `${progress}%`;

    // Custom Loading Text
    if (progress < 30) loadingText.innerText = "Gathering well wishes...";
    else if (progress < 60) loadingText.innerText = "Wrapping the surprise...";
    else if (progress < 90) loadingText.innerText = "Lighting the candles...";
    else loadingText.innerText = "Let's Party!";

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loadingScreen.classList.add("hidden");
        revealSection.classList.remove("hidden");
      }, 500);
    }
  }, 100);
}

function revealSurprise() {
  revealSection.classList.add("hidden");
  celebrationContent.classList.remove("hidden");

  // Show Image BLURRED initially
  birthdayImg.classList.remove("hidden");
  birthdayImg.classList.add("blur-effect");

  // Start Name Animation ONLY (Confetti & Balloons deferred)
  animateBinaryInsertions();
}

// Event Listeners
revealBtn.addEventListener("click", revealSurprise);

// Start
simulateLoading();
