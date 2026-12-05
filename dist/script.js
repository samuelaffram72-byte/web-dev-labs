"use strict";
//Samuel Affram - Lab 12
function applyStoredTheme() {
    if (getStoredTheme() === "dark") {
        document.body.classList.add("dark-mode");
    }
}
function getStoredTheme() {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}
const zipInput = document.getElementById("zip");
const zipPattern = /^\d{5}$/;
zipInput.addEventListener("input", () => {
    const isValidZip = zipPattern.test(zipInput.value);
    console.log(isValidZip);
});
const myName = "Samuel Affram";
let labsCompleted = 11;
let isEnabled = false;
labsCompleted = labsCompleted + 1;
console.log(`${myName} has completed ${labsCompleted} labs.`);
//const likeBtn = document.querySelector("#like-btn") as HTMLElement;
//const likeCount = document.querySelector("#like-count") as HTMLElement;
const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");
const LikeCounter = {
    likes: Number(localStorage.getItem("likes")) || 0,
    increment() {
        this.likes = this.likes + 1;
        localStorage.setItem("likes", this.likes.toString());
        this.render();
    },
    render() {
        if (likeCount) {
            likeCount.textContent = `${this.likes} likes`;
        }
    }
};
LikeCounter.render(); // show the saved count immediately on load
function formatLikes(value) {
    if (typeof value === "string") {
        return `${parseInt(value, 10)} likes`;
    }
    return `${value} likes`;
}
console.log(formatLikes(7)); // "7 likes"
console.log(formatLikes("7")); // "7 likes"
const likeMessage = document.querySelector("#like-message");
function updateLikeDisplay(count) {
    if (likeCount) {
        likeCount.textContent = `${count} likes`;
    }
    if (count >= 10) {
        likeMessage.textContent = "Wow, thanks for all the likes!";
    }
    else if (count >= 5) {
        likeMessage.textContent = "Glad you like it!";
    }
    else {
        likeMessage.textContent = "";
    }
}
if (likeBtn && likeCount) {
    likeBtn.addEventListener("click", function () {
        LikeCounter.increment();
    });
}
else {
    console.warn("Like button or count element missing from the page");
}
const themeBtn = document.querySelector("#theme-btn");
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
});
const goals = ["HTML", "CSS", "JavaScript", "Git"];
const goalsList = document.querySelector("#goals-list");
goals.forEach(function (goal) {
    const item = document.createElement("li");
    item.textContent = goal;
    goalsList.appendChild(item);
});
function getGreetingAfterDelay() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("Hello from the future!");
        }, 800);
    });
}
async function showGreeting() {
    const message = await getGreetingAfterDelay();
    console.log(message);
}
showGreeting();
const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");
async function loadFact() {
    factDisplay.textContent = "Loading...";
    try {
        const response = await fetch("https://catfact.ninja/fact");
        if (!response.ok) {
            throw new Error("Server responded with an error");
        }
        const data = (await response.json());
        factDisplay.textContent = data.fact;
        saveToStorage("lastFact", data);
    }
    catch (error) {
        factDisplay.textContent = "Couldn't load a fact right now. Try again";
        console.error(error);
    }
}
factBtn.addEventListener("click", loadFact);
const locationBtn = document.querySelector("#location-btn");
const locationDisplay = document.querySelector("#location-display");
function demoPartialLocation() {
    const empty = {};
    console.log("PartialLocation with no properties at all is valid:", empty);
}
function demoFixedLocation() {
    const fixed = {
        latitude: 41.88,
        longitude: -87.63,
        accuracy: 10,
    };
    // Uncomment the line below, then run npx tsc, to produce your
    // required screenshot:
    //fixed.latitude = 50;
    console.log("FixedLocation value (read-only, all three properties guaranteed present):", fixed.latitude, fixed.longitude, fixed.accuracy);
}
demoPartialLocation();
demoFixedLocation();
locationBtn.addEventListener("click", function () {
    if (!("geolocation" in navigator)) {
        locationDisplay.textContent =
            "Geolocation isn't supported.";
        return;
    }
});
navigator.geolocation.getCurrentPosition(function (position) {
    const here = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
    };
    locationDisplay.textContent =
        `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
}, function (error) { });
function saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}
function loadFromStorage(key) {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
}
saveToStorage("likes", 5);
const savedLikes = loadFromStorage("likes");
const savedFact = loadFromStorage("lastFact");
console.log("Loaded number:", savedLikes);
console.log("Loaded CatFact:", savedFact?.fact);
