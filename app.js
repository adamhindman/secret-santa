// Pre-generated Secret Santa assignments
// This list is fixed to ensure consistency across sessions.
const assignments = {
  "Jake Radford": "Linda Hindman",
  "Linda Hindman": "Kristi Radford",
  "Kristi Radford": "Kate Buffington",
  "Kate Buffington": "Lanny Hindman",
  "Lanny Hindman": "Daniel Radford",
  "Daniel Radford": "Ashlynn Hoffman",
  "Ashlynn Hoffman": "Adam Hindman",
  "Adam Hindman": "Justin Hoffman",
  "Justin Hoffman": "Benjamin Buffington",
  "Benjamin Buffington": "Jake Radford",
};

const nameInput = document.getElementById("nameInput");
const lookup = document.getElementById("lookup");
const suggestion = document.getElementById("suggestion");
const reveal = document.getElementById("reveal");
const giverFirst = document.getElementById("giverFirst");
const receiverEl = document.getElementById("receiver");
const resetBtn = document.getElementById("resetBtn");

// Simple fuzzy matching function
function fuzzyMatch(str, pattern) {
  const strLower = str.toLowerCase();
  const patternLower = pattern.toLowerCase();

  let patternIdx = 0;
  let strIdx = 0;

  while (patternIdx < patternLower.length && strIdx < strLower.length) {
    if (patternLower[patternIdx] === strLower[strIdx]) {
      patternIdx++;
    }
    strIdx++;
  }

  return patternIdx === patternLower.length;
}

// Calculate fuzzy match score (lower is better)
function fuzzyScore(str, pattern) {
  const strLower = str.toLowerCase();
  const patternLower = pattern.toLowerCase();

  let patternIdx = 0;
  let strIdx = 0;
  let score = 0;

  while (patternIdx < patternLower.length && strIdx < strLower.length) {
    if (patternLower[patternIdx] === strLower[strIdx]) {
      patternIdx++;
      score += strIdx; // Lower index matches get lower scores (better)
    }
    strIdx++;
  }

  if (patternIdx !== patternLower.length) {
    return Infinity; // No match
  }

  return score;
}

// Best fuzzy match for what's been typed, or null
function bestMatch(text) {
  const matches = Object.keys(assignments)
    .filter((name) => fuzzyMatch(name, text))
    .map((name) => ({ name, score: fuzzyScore(name, text) }))
    .sort((a, b) => a.score - b.score);
  return matches.length ? matches[0].name : null;
}

let currentMatch = null;

// While typing, only show WHO matched (above the input). The recipient is
// revealed only after the person confirms it's them.
nameInput.addEventListener("input", function () {
  const text = this.value.trim();
  suggestion.replaceChildren();
  currentMatch = text ? bestMatch(text) : null;

  if (!text) return;

  if (currentMatch) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "suggestion-btn";
    const name = document.createElement("strong");
    name.textContent = currentMatch;
    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.textContent = "Reveal →";
    btn.append("I'm ", name, arrow);
    btn.addEventListener("click", () => showReveal(currentMatch));
    suggestion.append(btn);
  } else {
    const p = document.createElement("p");
    p.className = "suggestion-missing";
    p.textContent = "Name not found. Please contact Adam.";
    suggestion.append(p);
  }
});

// "Go" on the phone keyboard confirms the current match
nameInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    if (currentMatch) showReveal(currentMatch);
    else this.blur();
  }
});

function showReveal(giver) {
  nameInput.blur(); // close the keyboard
  giverFirst.textContent = giver.split(" ")[0];
  receiverEl.textContent = assignments[giver];
  lookup.hidden = true;
  reveal.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

resetBtn.addEventListener("click", function () {
  reveal.hidden = true;
  lookup.hidden = false;
  nameInput.value = "";
  suggestion.replaceChildren();
  currentMatch = null;
  nameInput.focus();
});

// Create animated Christmas emojis
const emojiContainer = document.querySelector(".emoji-container");
const christmasEmojis = ["❄\uFE0E", "✦", "❅\uFE0E", "✧", "❆\uFE0E", "⋆"];

// Falling snowflakes and stars (fewer on small screens to save battery)
const flakeCount = window.matchMedia("(max-width: 600px)").matches ? 12 : 18;
for (let i = 0; i < flakeCount; i++) {
  const emoji = document.createElement("div");
  emoji.className = "emoji";
  emoji.textContent = christmasEmojis[i % christmasEmojis.length];

  // Randomize horizontal position
  emoji.style.left = Math.random() * 100 + "%";

  // Randomize animation delay
  emoji.style.animationDelay = Math.random() * 5 + "s";

  // Randomize animation duration
  emoji.style.animationDuration = 8 + Math.random() * 6 + "s";

  emojiContainer.appendChild(emoji);
}
