//Samuel Affram - Lab 12


function applyStoredTheme() {
  if (getStoredTheme() === "dark") {
    document.body.classList.add("dark-mode");
  }
}


type Theme = "light" | "dark";

function getStoredTheme(): Theme {
  return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}


const zipInput = document.getElementById("zip") as HTMLInputElement;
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

const likeBtn = document.querySelector<HTMLButtonElement>("#like-btn");
const likeCount = document.querySelector<HTMLParagraphElement>("#like-count");


const LikeCounter = {
  likes: Number(localStorage.getItem("likes")) || 0,
  increment(): void {
    this.likes = this.likes + 1;
    localStorage.setItem("likes", this.likes.toString());
    this.render();
  },
  render(): void {
    if (likeCount) {
      likeCount.textContent = `${this.likes} likes`;
    }
  }
};

LikeCounter.render();  // show the saved count immediately on load

function formatLikes(value: number | string): string {
  if (typeof value === "string") {
    return `${parseInt(value, 10)} likes`;
  }
  return `${value} likes`;
}

console.log(formatLikes(7));      // "7 likes"
console.log(formatLikes("7"));    // "7 likes"

const likeMessage = document.querySelector("#like-message") as HTMLElement;

function updateLikeDisplay(count: number) {
  if (likeCount) {
    likeCount.textContent = `${count} likes`;
  }

  if (count >= 10) {
    likeMessage.textContent = "Wow, thanks for all the likes!";
  } else if (count >= 5) {
    likeMessage.textContent = "Glad you like it!";
  } else {
    likeMessage.textContent = "";
  }
}

if (likeBtn && likeCount) {
  likeBtn.addEventListener("click", function () {
    LikeCounter.increment();
  });
} else {
  console.warn("Like button or count element missing from the page");
}


const themeBtn = document.querySelector("#theme-btn") as HTMLElement;

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});



const goals: string[] = ["HTML", "CSS", "JavaScript", "Git"];
const goalsList = document.querySelector("#goals-list") as HTMLElement;

goals.forEach(function (goal: string) {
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

const factBtn = document.querySelector("#fact-btn") as HTMLElement;
const factDisplay = document.querySelector("#fact-display") as HTMLElement;

interface CatFact {
  fact: string;
  length: number;
}

async function loadFact(): Promise<void> {
  factDisplay.textContent = "Loading...";
  try {
    const response = await fetch("https://catfact.ninja/fact");
    if (!response.ok) {
      throw new Error("Server responded with an error");
    }
    const data = (await response.json()) as CatFact;
    factDisplay.textContent = data.fact;
    saveToStorage<CatFact>("lastFact", data);

  } catch (error) {
    factDisplay.textContent = "Couldn't load a fact right now. Try again";
    console.error(error);
  }

}


factBtn.addEventListener("click", loadFact);

const locationBtn = document.querySelector("#location-btn") as HTMLElement;
const locationDisplay = document.querySelector("#location-display") as HTMLElement;

interface UserLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
}

type PartialLocation = Partial<UserLocation>;
type FixedLocation = Readonly<Required<UserLocation>>;

function demoPartialLocation(): void {
  const empty: PartialLocation = {};
  console.log("PartialLocation with no properties at all is valid:", empty);
}

function demoFixedLocation(): void {
  const fixed: FixedLocation = {
    latitude: 41.88,
    longitude: -87.63,
    accuracy: 10,
  };

  // Uncomment the line below, then run npx tsc, to produce your
  // required screenshot:
//fixed.latitude = 50;
console.log(
    "FixedLocation value (read-only, all three properties guaranteed present):",
    fixed.latitude, fixed.longitude, fixed.accuracy
  );
}

demoPartialLocation();
demoFixedLocation();

locationBtn.addEventListener("click", function () {
  if (!("geolocation" in navigator)) {
    locationDisplay.textContent =
      "Geolocation isn't supported.";
    return;
  }
}
)


navigator.geolocation.getCurrentPosition(function(position) {
  const here: UserLocation = {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
    accuracy: position.coords.accuracy,
  };
  locationDisplay!.textContent =
    `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
}, function(error) { /* unchanged from Lab 10 */ });



function saveToStorage<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadFromStorage<T>(key: string): T | null {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : null;
}


saveToStorage<number>("likes", 5);

const savedLikes = loadFromStorage<number>("likes");
const savedFact = loadFromStorage<CatFact>("lastFact");

console.log("Loaded number:", savedLikes);
console.log("Loaded CatFact:", savedFact?.fact);

LikeCounter.likes = "five"; // intentional type error for CI demo

