const openers = [
  "You made it through days you once wondered how you would face.",
  "Before the new year begins, take a moment to give yourself credit.",
  "Your journey has had its quiet battles, but it has also shown your courage.",
  "You may not have everything figured out, and that's perfectly alright.",
  "Some of your biggest wins this year may be the ones nobody else noticed.",
  "You are allowed to be proud of the progress that only you can see.",
  "The year may not have gone exactly as planned, but your story is not over.",
  "You have grown in ways that won't always show up in pictures or numbers.",
  "Remember the version of you who hoped to reach the place you're standing now.",
  "You don't need a perfect year to have made meaningful progress."
];

const middles = [
  "Keep making room for the people, ideas and opportunities that bring out the best in you.",
  "May you find the courage to try again, the wisdom to choose well and the peace to let go.",
  "Keep showing up for your dreams, even when progress feels slower than you hoped.",
  "Protect your peace, celebrate your small victories and never make your worth depend on applause.",
  "May the next chapter bring clearer direction, genuine friendships and reasons to smile.",
  "Make space for rest, too. You do not have to earn the right to breathe.",
  "Trust yourself enough to take the next honest step, even if you cannot see the whole road.",
  "You can change direction, start smaller or begin again. None of that makes you a failure.",
  "Keep the lessons, release the weight and carry forward only what helps you grow.",
  "Let your next steps be guided by what matters to you, not by someone else's timeline."
];

const endings = [
  "May 2027 meet you with peace, good health, meaningful progress and beautiful surprises.",
  "Here's to a year of becoming, discovering and receiving more than you expected.",
  "May the new year bring you closer to the life you've been working towards.",
  "May 2027 be kind to you, and may you be kind to yourself along the way.",
  "Your next chapter is waiting. Step into it with hope. ❤️",
  "Here's to new opportunities, answered hopes and memories worth keeping.",
  "Keep going at your own pace. There is still so much good ahead. ❤️",
  "Wishing you a year filled with purpose, laughter and people who truly show up."
];

const STORAGE = "bigabdul_christmas_gifts_v1";
let currentName = "";

function normalise(name) {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

function hash(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function getAssignments() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE) || "{}");
  } catch {
    return {};
  }
}

function getGift(name) {
  const key = normalise(name);
  const assignments = getAssignments();

  if (assignments[key]) return assignments[key].message;

  const total = openers.length * middles.length * endings.length;
  const used = new Set(Object.values(assignments).map(x => x.index));
  const start = hash(key) % total;

  let chosen = start;
  for (let i = 0; i < total; i++) {
    const candidate = (start + i) % total;
    if (!used.has(candidate)) {
      chosen = candidate;
      break;
    }
  }

  const oi = Math.floor(chosen / (middles.length * endings.length));
  const mi = Math.floor(chosen / endings.length) % middles.length;
  const ei = chosen % endings.length;

  const message =
    openers[oi] + " " + middles[mi] + "\n\n" + endings[ei];

  assignments[key] = { index: chosen, message };

  try {
    localStorage.setItem(STORAGE, JSON.stringify(assignments));
  } catch (e) {
    console.warn("Could not save this browser's gift assignment.");
  }

  return message;
}

const form = document.getElementById("giftForm");
const result = document.getElementById("result");

form.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const error = document.getElementById("error");

  if (!name) {
    error.textContent = "Please enter your name first.";
    return;
  }

  if (name.length > 32) {
    error.textContent = "Please use a shorter name.";
    return;
  }

  error.textContent = "";
  currentName = name;

  document.getElementById("cardName").textContent =
    "Hey " + name + ", ❤️";

  document.getElementById("message").textContent = getGift(name);

  result.classList.remove("hidden");
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

function downloadCard() {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 1500;

  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#102A25";
  ctx.fillRect(0, 0, 1200, 1500);

  ctx.strokeStyle = "#E9B96E";
  ctx.lineWidth = 4;
  ctx.strokeRect(55, 55, 1090, 1390);

  ctx.fillStyle = "#17372F";
  ctx.fillRect(90, 90, 1020, 1320);

  ctx.textAlign = "center";
  ctx.fillStyle = "#E9B96E";
  ctx.font = "bold 25px Arial";
  ctx.fillText("A CHRISTMAS GIFT FOR YOU", 600, 230);

  ctx.fillStyle = "#F8F3E8";
  ctx.font = "bold 52px Georgia";
  wrapText(ctx, "Hey " + currentName + ", ❤️", 600, 370, 900, 70);

  ctx.font = "29px Arial";
  wrapText(ctx, document.getElementById("message").textContent, 600, 550, 850, 55);

  ctx.fillStyle = "#E9B96E";
  ctx.font = "bold 21px Arial";
  ctx.fillText("MAY 2027 BRING YOU BEAUTIFUL THINGS", 600, 1270);

  ctx.fillStyle = "#F8F3E8";
  ctx.font = "20px Arial";
  ctx.fillText("Made with care by @BigAbdulWeb3", 600, 1330);

  const link = document.createElement("a");
  link.download = "my-christmas-gift.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const paragraphs = text.split("\n");
  let currentY = y;

  paragraphs.forEach(paragraph => {
    if (!paragraph) {
      currentY += lineHeight * 0.5;
      return;
    }

    const words = paragraph.split(" ");
    let line = "";

    words.forEach(word => {
      const test = line ? line + " " + word : word;

      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, currentY);
        line = word;
        currentY += lineHeight;
      } else {
        line = test;
      }
    });

    ctx.fillText(line, x, currentY);
    currentY += lineHeight * 1.3;
  });
}

document.getElementById("download").addEventListener("click", downloadCard);

document.getElementById("share").addEventListener("click", () => {
  downloadCard();

  const post =
    "I just received a little Christmas gift from @BigAbdulWeb3 🎁❤️\n\n" +
    "A reminder to keep believing in the good ahead. Claim yours here:";

  const site = window.location.href;

  const xUrl =
    "https://twitter.com/intent/tweet?text=" +
    encodeURIComponent(post) +
    "&url=" + encodeURIComponent(site) +
    "&hashtags=ClaimYourChristmasGift";

  window.open(xUrl, "_blank", "noopener,noreferrer");
});
