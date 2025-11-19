




// ==============================
// ClockAI - World Time (No API Needed)
// ==============================

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const timeCard = document.getElementById("timeCard");

const leftEye = document.getElementById("leftEye");
const rightEye = document.getElementById("rightEye");
const aiWatchIcon = document.getElementById("aiWatchIcon");

// Cursor tracking for AI watch eyes
document.addEventListener('mousemove', (e) => {
    if (!aiWatchIcon || !leftEye || !rightEye) return;
    const iconRect = aiWatchIcon.getBoundingClientRect();
    const centerX = iconRect.left + iconRect.width / 2;
    const centerY = iconRect.top + iconRect.height / 2;
    const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
    const moveDistance = 5;
    const moveX = Math.cos(angle) * moveDistance;
    const moveY = Math.sin(angle) * moveDistance;
    leftEye.style.transform = `translate(${moveX}px, ${moveY}px)`;
    rightEye.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

searchBtn.addEventListener("click", updateTime);
cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") updateTime();
});

function updateTime() {
    const city = cityInput.value.trim();
    if (!city) return alert("Please enter a city/timezone! Example: Asia/Karachi");

    // --- Check if timezone is valid ---
    let timezoneName;
    try {
        Intl.DateTimeFormat('en-US', { timeZone: city });
        timezoneName = city;
    } catch (err) {
        alert("Invalid city/timezone! Use format like 'Asia/Karachi', 'Europe/London', etc.");
        return;
    }

    const now = new Date();

    // --- Format Time ---
    const formattedTime = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit', minute: '2-digit', second: '2-digit',
        hour12: true, timeZone: timezoneName
    }).format(now);

    // --- Format Date ---
    const formattedDate = new Intl.DateTimeFormat('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        timeZone: timezoneName
    }).format(now);

    // --- Get Hour for Day/Night ---
    const hour = parseInt(new Intl.DateTimeFormat('en-US', {
        hour: 'numeric', hour12: false, timeZone: timezoneName
    }).format(now));
    const statusText = hour >= 6 && hour < 18 ? "☀️ Day Time" : "🌙 Night Time";

    // --- Update UI ---
    document.getElementById("locationName").innerText = city.toUpperCase();
    document.getElementById("currentTime").innerText = formattedTime;
    document.getElementById("dateInfo").innerText = formattedDate;
    document.getElementById("timeZone").innerText = `Time Zone: ${timezoneName}`;
    document.getElementById("dayStatus").innerText = statusText;

    timeCard.classList.remove("hidden");
    changeBackground(hour);
}

function changeBackground(hour) {
    const isDay = hour >= 6 && hour < 18;
    document.body.classList.toggle("day-bg", isDay);
    document.body.classList.toggle("night-bg", !isDay);
}
