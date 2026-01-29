// CHANGE THIS PASSWORD
// ✅ Password for unlocking
const correctPassword = "01-06-2021";

// 🎵 Get the single audio element
const audio = document.getElementById("bg-music");
audio.volume = 0.7;  // Set initial volume

// 🔒 Unlock the content
function unlock() {
    const input = document.getElementById("password").value.trim();
    const error = document.getElementById("error");

    if (input === correctPassword) {
        // Hide login screen
        document.getElementById("login-screen").style.display = "none";

        // Show main content
        document.getElementById("content").classList.remove("hidden");

        // Play the audio with fade-in
        fadeInAudio(audio, 3000); // 3-second fade-in


        // Reveal the days with animation
        revealDays();

    } else {
        error.textContent = "Wrong password 💔 Try again";
    }
}

// 🌸 Reveal day sections with a small delay animation
function revealDays() {
    const dayDivs = document.querySelectorAll(".day");

    dayDivs.forEach((div, index) => {
        setTimeout(() => {
            div.classList.add("show"); // Add class for fade-in animation
        }, index * 300); // 300ms stagger
    });
}
// 🎶 Fade-in audio function
function fadeInAudio(audio, duration = 3000) {
    const targetVolume = 0.7;
    const stepTime = 50;
    const steps = duration / stepTime;
    const volumeStep = targetVolume / steps;

    audio.volume = 0;
    audio.play().catch(() => {
        console.log("Autoplay blocked. Must be triggered by user click.");
    });

    let currentStep = 0;
    const fadeInterval = setInterval(() => {
        currentStep++;
        audio.volume = Math.min(audio.volume + volumeStep, targetVolume);
        if (currentStep >= steps) clearInterval(fadeInterval);
    }, stepTime);
}
