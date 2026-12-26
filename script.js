const LEVELS = [
  {
    level: 1,
    theme: "Sa Hapag-kainan",
    grid: [
      "K", "U", "T", "S",
      "A", "N", "I", "A",
      "B", "N", "K", "R",
      "A", "S", "O", "A"
    ],
    words: ["KUTSARA", "BASO", "KANIN"]
  },
  {
    level: 2,
    theme: "Sa Palengke",
    grid: [
      "I", "S", "D", "A",
      "K", "A", "R", "N",
      "G", "U", "L", "E",
      "Y", "A", "N", "I"
    ],
    words: ["ISDA", "KARNE", "GULAY"]
  },
  {
    level: 3,
    theme: "Mga Prutas",
    grid: [
      "M", "A", "N", "G",
      "S", "A", "G", "G",
      "P", "I", "N", "A",
      "A", "K", "W", "Y"
    ],
    words: ["MANGGA", "SAGING", "PAKWAN", "PINYA"]
  },
  {
    level: 4,
    theme: "Sa Paaralan",
    grid: [
      "L", "A", "P", "I",
      "P", "A", "P", "S",
      "L", "I", "B", "E",
      "O", "R", "O", "L"
    ],
    words: ["LAPIS", "PAPEL", "LIBRO"]
  },
  {
    level: 5,
    theme: "Almusal ng Pinoy",
    grid: [
      "K", "A", "P", "E",
      "T", "I", "N", "D",
      "Y", "A", "P", "E",
      "L", "A", "S", "A"
    ],
    words: ["KAPE", "TINAPAY", "PANDESAL"]
  },
  {
    level: 6,
    theme: "Mga Hayop",
    grid: [
      "P", "U", "S", "A",
      "L", "K", "A", "O",
      "N", "M", "B", "Y",
      "G", "I", "A", "E"
    ],
    words: ["ASO", "PUSA", "KABAYO", "KAMBING"]
  },
  {
    level: 7,
    theme: "Mga Kulay",
    grid: [
      "P", "U", "L", "A",
      "D", "I", "L", "W",
      "A", "S", "U", "E",
      "B", "E", "R", "D"
    ],
    words: ["PULA", "ASUL", "DILAW", "BERDE"]
  },
  {
    level: 8,
    theme: "Bahagi ng Katawan",
    grid: [
      "M", "A", "T", "A",
      "I", "L", "O", "N",
      "B", "B", "I", "G",
      "U", "L", "O", "K"
    ],
    words: ["MATA", "ILONG", "BIBIG", "ULO"]
  },
  {
    level: 9,
    theme: "Sa Loob ng Bahay",
    grid: [
      "L", "A", "M", "E",
      "K", "U", "S", "A",
      "P", "I", "N", "A",
      "X", "T", "O", "Y"
    ],
    words: ["LAMESA", "PINTO", "KUSINA"]
  },
  {
    level: 10,
    theme: "Transportasyon",
    grid: [
      "D", "Y", "I", "P",
      "B", "A", "N", "G",
      "U", "S", "A", "K",
      "K", "O", "T", "E"
    ],
    words: ["DYIP", "BUS", "BANGKA", "KOTSE"]
  },
  {
    level: 11,
    theme: "Panahon",
    grid: [
      "U", "L", "A", "N",
      "P", "A", "R", "W",
      "H", "A", "N", "G",
      "X", "N", "I", "Y"
    ],
    words: ["ULAN", "ARAW", "HANGIN", "ULAP"]
  },
  {
    level: 12,
    theme: "Emosyon",
    grid: [
      "S", "A", "Y", "A",
      "L", "U", "N", "G",
      "G", "A", "K", "O",
      "T", "L", "I", "T"
    ],
    words: ["SAYA", "LUNGKOT", "GALIT", "TAKOT"]
  },
  {
    level: 13,
    theme: "Handaan ng Pista",
    grid: [
      "L", "E", "T", "S",
      "P", "A", "N", "O",
      "P", "X", "S", "I",
      "U", "T", "O", "T"
    ],
    words: ["LETSON", "PANSIT", "PUTO"]
  },
  {
    level: 14,
    theme: "Kalikasan",
    grid: [
      "B", "U", "N", "D",
      "I", "L", "O", "K",
      "D", "A", "G", "X",
      "Y", "N", "A", "T"
    ],
    words: ["BUNDOK", "ILOG", "DAGAT", "ULAN"]
  },
  {
    level: 15,
    theme: "Pamilya",
    grid: [
      "N", "A", "N", "A",
      "T", "A", "T", "Y",
      "K", "U", "Y", "A",
      "X", "E", "T", "W"
    ],
    words: ["NANAY", "TATAY", "ATE", "KUYA"]
  },
  {
    level: 16,
    theme: "Mga Puno",
    grid: [
      "N", "A", "R", "R",
      "A", "K", "A", "A",
      "N", "I", "S", "Y",
      "G", "O", "Y", "A"
    ],
    words: ["NARRA", "NIYOG", "AKASYA"]
  },
  {
    level: 17,
    theme: "Sa Kusina",
    grid: [
      "K", "A", "L", "A",
      "S", "A", "N", "D",
      "P", "L", "O", "K",
      "M", "A", "T", "O"
    ],
    words: ["KALAN", "SANDOK", "PLATO", "SALA"]
  },
  {
    level: 18,
    theme: "Kasuotan",
    grid: [
      "B", "A", "R", "O",
      "S", "A", "Y", "A",
      "P", "A", "N", "T",
      "N", "O", "L", "A"
    ],
    words: ["BARO", "SAYA", "PANTALON"]
  },
  {
    level: 19,
    theme: "Sa Bukid",
    grid: [
      "P", "A", "L", "A",
      "K", "A", "B", "Y",
      "U", "B", "O", "W",
      "A", "R", "A", "R"
    ],
    words: ["PALAY", "KALABAW", "ARARO", "KUBO"]
  },
  {
    level: 20,
    theme: "Laro ng Lahi",
    grid: [
      "P", "A", "T", "I",
      "S", "I", "N", "T",
      "L", "K", "R", "E",
      "O", "U", "S", "O"
    ],
    words: ["PATINTERO", "SIPA", "LUKSO", "PIKO"]
  },
  {
    level: 21,
    theme: "Mga Bulaklak",
    grid: [
      "G", "U", "M", "A",
      "R", "O", "L", "M",
      "S", "A", "E", "I",
      "S", "G", "N", "L"
    ],
    words: ["ROSAS", "GUMAMELA", "ILANG"]
  },
  {
    level: 22,
    theme: "Instrumento",
    grid: [
      "M", "U", "T", "A",
      "B", "A", "R", "T",
      "L", "O", "I", "A",
      "P", "P", "N", "G"
    ],
    words: ["GITARA", "PIANO", "PLAUTA", "TAMBOL"]
  },
  {
    level: 23,
    theme: "Sa Baryo",
    grid: [
      "A", "D", "I", "T",
      "P", "Y", "N", "K",
      "O", "A", "B", "U",
      "S", "N", "L", "T"
    ],
    words: ["NAYON", "BUKID", "TULAY", "SAPA"]
  },
  {
    level: 24,
    theme: "Mga Insekto",
    grid: [
      "L", "A", "A", "L",
      "N", "M", "G", "P",
      "O", "G", "A", "I",
      "L", "K", "T", "W"
    ],
    words: ["LANGGAM", "LAMOK", "LANGAW", "TIPAKLONG"]
  },
  {
    level: 25,
    theme: "Meryenda ng Pinoy",
    grid: [
      "U", "M", "A", "T",
      "A", "S", "U", "R",
      "K", "N", "O", "Y",
      "O", "I", "B", "A"
    ],
    words: ["SUMAN", "BIKO", "TURON", "MARUYA"]
  },
  {
    level: 26,
    theme: "Mga Ulam",
    grid: [
      "S", "I", "A", "D",
      "O", "N", "O", "B",
      "I", "G", "L", "O",
      "T", "A", "N", "G"
    ],
    words: ["ADOBO", "SINIGANG", "TINOLA"]
  },
  {
    level: 27,
    theme: "Sa Dagat",
    grid: [
      "L", "O", "E", "R",
      "N", "A", "P", "L",
      "K", "I", "A", "P",
      "T", "W", "S", "U"
    ],
    words: ["ALON", "PERLAS", "PUSIT", "PAWIKAN"]
  },
  {
    level: 28,
    theme: "Mga Ibon",
    grid: [
      "G", "O", "I", "T",
      "G", "A", "P", "A",
      "W", "I", "L", "Y",
      "U", "K", "A", "M"
    ],
    words: ["AGILA", "MAYA", "KUWAGO", "KALAPATI"]
  },
  {
    level: 29,
    theme: "Sa Ospital",
    grid: [
      "D", "O", "K", "N",
      "M", "A", "T", "A",
      "G", "S", "R", "O",
      "K", "A", "M", "A"
    ],
    words: ["DOKTOR", "NARS", "GAMOT", "KAMA"]
  },
  {
    level: 30,
    theme: "Pasko sa Pinas",
    grid: [
      "P", "B", "N", "A",
      "E", "A", "G", "I",
      "R", "L", "N", "N",
      "O", "D", "E", "O"
    ],
    words: ["PAROL", "NINONG", "BELEN", "AGINALDO"]
  },
  {
    level: 31,
    theme: "Sa Tindahan",
    grid: [
      "K", "L", "K", "U",
      "B", "I", "A", "S",
      "A", "Y", "I", "D",
      "R", "T", "N", "A"
    ],
    words: ["TINDA", "SUKLI", "BAYAD", "BARYA"]
  },
  {
    level: 32,
    theme: "Mga Trabaho",
    grid: [
      "G", "O", "L", "N",
      "R", "U", "I", "A",
      "P", "E", "S", "R",
      "B", "M", "O", "B"
    ],
    words: ["GURO", "PULIS", "BOMBERO", "NARS"]
  },
  {
    level: 33,
    theme: "Sa Langit",
    grid: [
      "A", "L", "P", "B",
      "U", "I", "A", "I",
      "A", "N", "U", "T",
      "K", "W", "B", "P"
    ],
    words: ["BITUIN", "BUWAN", "ULAP", "TALA"]
  },
  {
    level: 34,
    theme: "Mga Gulay",
    grid: [
      "S", "I", "E", "P",
      "T", "C", "G", "N",
      "H", "A", "L", "O",
      "W", "Y", "R", "K"
    ],
    words: ["TALONG", "SITAW", "OKRA", "PECHAY"]
  },
  {
    level: 35,
    theme: "Sa Simbahan",
    grid: [
      "D", "S", "U", "R",
      "A", "A", "K", "K",
      "L", "N", "L", "P",
      "D", "I", "R", "A"
    ],
    words: ["PARI", "KANDILA", "KRUS", "DASAL"]
  },
  {
    level: 36,
    theme: "Sinusuot sa Paa",
    grid: [
      "T", "S", "I", "N",
      "B", "O", "L", "E",
      "S", "A", "T", "A",
      "P", "A", "O", "S"
    ],
    words: ["TSINELAS", "SAPATOS", "BOTA"]
  },
  {
    level: 37,
    theme: "Sa Opisina",
    grid: [
      "M", "E", "P", "I",
      "S", "A", "L", "S",
      "A", "Y", "P", "I",
      "N", "B", "L", "A"
    ],
    words: ["MESA", "PAPEL", "LAPIS", "SILYA"]
  },
  {
    level: 38,
    theme: "Mga Kagamitan",
    grid: [
      "T", "L", "Y", "O",
      "R", "I", "B", "K",
      "E", "A", "A", "L",
      "M", "N", "G", "P"
    ],
    words: ["MARTILYO", "LAGARI", "PAKO", "BARENA"]
  },
  {
    level: 39,
    theme: "Sa Kalsada",
    grid: [
      "D", "L", "T", "I",
      "A", "W", "U", "L",
      "Y", "A", "A", "K",
      "N", "E", "Y", "L"
    ],
    words: ["ILAW", "TULAY", "KALYE", "DAAN"]
  },
  {
    level: 40,
    theme: "Pista ng Bayan",
    grid: [
      "W", "P", "Y", "K",
      "B", "A", "A", "I",
      "A", "D", "R", "S",
      "N", "E", "U", "M"
    ],
    words: ["BANDERA", "MUSIKA", "PARADA", "SAYAW"]
  }
];
const STORAGE_KEY = "findout_miguel_progress";

function loadSavedProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        currentLevelIndex: typeof parsed.currentLevelIndex === "number" ? parsed.currentLevelIndex : 0,
        unlockedLevelIndex: typeof parsed.unlockedLevelIndex === "number" ? parsed.unlockedLevelIndex : 0
      };
    }
  } catch (e) {}
  return { currentLevelIndex: 0, unlockedLevelIndex: 0 };
}

function saveProgress(currIdx, unlockedIdx) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentLevelIndex: currIdx,
      unlockedLevelIndex: unlockedIdx
    }));
  } catch (e) {}
}

let progressData = loadSavedProgress();
let currentLevelIndex = progressData.currentLevelIndex;
let unlockedLevelIndex = progressData.unlockedLevelIndex;
let foundWords = [];
let selectedIndices = [];
let isDragging = false;
let hintsLeft = 3;
let revealedLettersCount = {};
let timerInterval = null;
let secondsElapsed = 0;
let modalCallback = null;

const levelDisplay = document.getElementById("level-display");
const themeTitle = document.getElementById("theme-title");
const timerEl = document.getElementById("timer");
const gridBoard = document.getElementById("grid-board");
const hintsContainer = document.getElementById("hints-container");
const canvas = document.getElementById("line-canvas");
const ctx = canvas.getContext("2d");
const hintCountEl = document.getElementById("hint-count");

const customModal = document.getElementById("custom-modal");
const modalTag = document.getElementById("modal-tag");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalLevelGrid = document.getElementById("modal-level-grid");
const modalBtn = document.getElementById("modal-btn");
function showModal(options) {
  modalTag.textContent = options.tag;
  modalTitle.textContent = options.title;
  modalBody.innerHTML = options.bodyHTML;
  modalBtn.textContent = options.btnText || "Magpatuloy";
  modalCallback = options.onConfirm || null;

  if (options.showLevels) {
    modalLevelGrid.style.display = "grid";
    modalLevelGrid.innerHTML = "";
    LEVELS.forEach(function(lvl, idx) {
      const btn = document.createElement("button");
      btn.className = "level-select-btn";
      if (idx === currentLevelIndex) btn.classList.add("current");

      if (idx <= unlockedLevelIndex) {
        btn.textContent = "Level " + lvl.level;
        btn.addEventListener("click", function() {
          closeModal();
          initGame(idx);
        });
      } else {
        btn.textContent = "Locked";
        btn.style.opacity = "0.45";
        btn.style.cursor = "not-allowed";
      }
      modalLevelGrid.appendChild(btn);
    });
  } else {
    modalLevelGrid.style.display = "none";
  }

  customModal.classList.add("active");
}

function closeModal() {
  customModal.classList.remove("active");
  if (modalCallback) {
    const cb = modalCallback;
    modalCallback = null;
    cb();
  }
}

modalBtn.addEventListener("click", closeModal);

function initGame(levelIdx) {
  if (typeof levelIdx === "undefined") levelIdx = currentLevelIndex;
  currentLevelIndex = levelIdx % LEVELS.length;
  if (currentLevelIndex > unlockedLevelIndex) {
    unlockedLevelIndex = currentLevelIndex;
  }
  saveProgress(currentLevelIndex, unlockedLevelIndex);

  const levelData = LEVELS[currentLevelIndex];

  foundWords = [];
  selectedIndices = [];
  isDragging = false;
  hintsLeft = 3;
  revealedLettersCount = {};

  levelDisplay.textContent = "LEVEL " + levelData.level;
  themeTitle.textContent = levelData.theme;
  hintCountEl.textContent = hintsLeft;

  gridBoard.innerHTML = "";
  levelData.grid.forEach(function(letter, index) {
    const tile = document.createElement("div");
    tile.className = "tile";
    tile.dataset.index = index;

    const span = document.createElement("span");
    span.className = "tile-letter";
    span.textContent = letter;

    tile.appendChild(span);
    gridBoard.appendChild(tile);
  });

  renderHints();
  setTimeout(resizeCanvas, 50);
  startTimer();
}

function renderHints() {
  const levelData = LEVELS[currentLevelIndex];
  hintsContainer.innerHTML = "";

  levelData.words.forEach(function(word) {
    const pill = document.createElement("div");
    pill.className = "hint-pill";
    pill.dataset.word = word;
    if (foundWords.includes(word)) {
      pill.classList.add("solved");
      pill.textContent = word;
    } else {
      pill.textContent = word.length;
    }
    hintsContainer.appendChild(pill);
  });
}

function animateWordToPill(word, indices, onComplete) {
  const tiles = document.querySelectorAll(".tile");
  const targetPill = hintsContainer.querySelector('.hint-pill[data-word="' + word + '"]');

  if (!targetPill || indices.length === 0) {
    renderHints();
    if (onComplete) onComplete();
    return;
  }

  let sumX = 0;
  let sumY = 0;
  indices.forEach(function(idx) {
    const rect = tiles[idx].getBoundingClientRect();
    sumX += rect.left + rect.width / 2;
    sumY += rect.top + rect.height / 2;
  });

  const startX = sumX / indices.length;
  const startY = sumY / indices.length;

  const pillRect = targetPill.getBoundingClientRect();
  const endX = pillRect.left + pillRect.width / 2;
  const endY = pillRect.top + pillRect.height / 2;

  const floater = document.createElement("div");
  floater.className = "flying-word";
  floater.textContent = word;
  floater.style.left = startX + "px";
  floater.style.top = startY + "px";
  document.body.appendChild(floater);

  floater.getBoundingClientRect();

  requestAnimationFrame(function() {
    floater.style.left = endX + "px";
    floater.style.top = endY + "px";
    floater.style.transform = "translate(-50%, -50%) scale(0.9)";
  });

  setTimeout(function() {
    floater.remove();
    renderHints();

    const updatedPill = hintsContainer.querySelector('.hint-pill[data-word="' + word + '"]');
    if (updatedPill) {
      updatedPill.classList.add("pop-in");
    }

    if (onComplete) onComplete();
  }, 450);
}

function resizeCanvas() {
  const rect = gridBoard.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  drawLine();
}

window.addEventListener("resize", resizeCanvas);

function startTimer() {
  clearInterval(timerInterval);
  secondsElapsed = 0;
  updateTimerDisplay();
  timerInterval = setInterval(function() {
    secondsElapsed++;
    updateTimerDisplay();
  }, 1000);
}

function updateTimerDisplay() {
  const mins = String(Math.floor(secondsElapsed / 60)).padStart(2, "0");
  const secs = String(secondsElapsed % 60).padStart(2, "0");
  timerEl.textContent = mins + ":" + secs;
}

function isAdjacent(idx1, idx2) {
  const r1 = Math.floor(idx1 / 4);
  const c1 = idx1 % 4;
  const r2 = Math.floor(idx2 / 4);
  const c2 = idx2 % 4;
  return Math.abs(r1 - r2) <= 1 && Math.abs(c1 - c2) <= 1 && idx1 !== idx2;
}

function getTileIndexFromPoint(clientX, clientY) {
  const el = document.elementFromPoint(clientX, clientY);
  if (!el) return null;
  const tile = el.closest(".tile");
  if (!tile) return null;
  return parseInt(tile.dataset.index, 10);
}

function handleStart(clientX, clientY) {
  const idx = getTileIndexFromPoint(clientX, clientY);
  if (idx === null) return;

  isDragging = true;
  selectedIndices = [idx];
  updateTileStyles();
  drawLine();
}

function handleMove(clientX, clientY) {
  if (!isDragging) return;
  const idx = getTileIndexFromPoint(clientX, clientY);
  if (idx === null) return;

  const lastIdx = selectedIndices[selectedIndices.length - 1];

  if (selectedIndices.length > 1 && idx === selectedIndices[selectedIndices.length - 2]) {
    selectedIndices.pop();
    updateTileStyles();
    drawLine();
    return;
  }

  if (!selectedIndices.includes(idx) && isAdjacent(lastIdx, idx)) {
    selectedIndices.push(idx);
    updateTileStyles();
    drawLine();
  }
}

function handleEnd() {
  if (!isDragging) return;
  isDragging = false;
  checkSelectedWord();
  selectedIndices = [];
  updateTileStyles();
  drawLine();
}

function updateTileStyles() {
  const tiles = document.querySelectorAll(".tile");
  tiles.forEach(function(tile, idx) {
    if (selectedIndices.includes(idx)) {
      tile.classList.add("selected");
    } else {
      tile.classList.remove("selected");
    }
  });
}

function drawLine() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (selectedIndices.length === 0) return;

  const boardRect = gridBoard.getBoundingClientRect();
  const tiles = document.querySelectorAll(".tile");

  const points = selectedIndices.map(function(idx) {
    const r = tiles[idx].getBoundingClientRect();
    return {
      x: r.left - boardRect.left + r.width / 2,
      y: r.top - boardRect.top + r.height / 2
    };
  });

  const lineWidth = Math.min(canvas.width, canvas.height) * 0.13;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = lineWidth;

  if (points.length === 1) {
    ctx.fillStyle = "#10b981";
    ctx.beginPath();
    ctx.arc(points[0].x, points[0].y, lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  const start = points[0];
  const end = points[points.length - 1];
  const gradient = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
  gradient.addColorStop(0, "#10b981");
  gradient.addColorStop(0.35, "#3b82f6");
  gradient.addColorStop(0.65, "#ec4899");
  gradient.addColorStop(1, "#f59e0b");

  ctx.strokeStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.stroke();
}

function checkSelectedWord() {
  const levelData = LEVELS[currentLevelIndex];
  const currentIndices = selectedIndices.slice();
  const formedWord = currentIndices.map(function(i) {
    return levelData.grid[i];
  }).join("");

  if (levelData.words.includes(formedWord) && !foundWords.includes(formedWord)) {
    foundWords.push(formedWord);

    const tiles = document.querySelectorAll(".tile");
    currentIndices.forEach(function(i) {
      tiles[i].classList.add("found");
    });

    const isLevelComplete = foundWords.length === levelData.words.length;
    if (isLevelComplete) {
      clearInterval(timerInterval);
    }

    animateWordToPill(formedWord, currentIndices, function() {
      if (isLevelComplete) {
        const isLastLevel = currentLevelIndex === LEVELS.length - 1;
        const nextIdx = isLastLevel ? 0 : currentLevelIndex + 1;

        if (!isLastLevel && nextIdx > unlockedLevelIndex) {
          unlockedLevelIndex = nextIdx;
        }
        saveProgress(nextIdx, unlockedLevelIndex);

        setTimeout(function() {
          if (isLastLevel) {
            showModal({
              tag: "KUMPLETO NA",
              title: "Natapos Mo Na ang Lahat!",
              bodyHTML: "Binabati kita! Natapos mo ang lahat ng <strong>" + LEVELS.length + " levels</strong> ng findout. by MIGUEL.<br><br>Mag-abang sa mga susunod na updates para sa mga bagong levels!",
              btnText: "Bumalik sa Level 1",
              onConfirm: function() {
                initGame(0);
              }
            });
          } else {
            showModal({
              tag: "TAGUMPAY",
              title: "Tapos na ang Level " + levelData.level,
              bodyHTML: "Natuklasan mo ang lahat ng salita sa loob ng <strong>" + timerEl.textContent + "</strong>.<br>Handa ka na ba sa susunod na tema?",
              btnText: "Susunod na Level",
              onConfirm: function() {
                initGame(nextIdx);
              }
            });
          }
        }, 250);
      }
    });
  }
}

gridBoard.addEventListener("touchstart", function(e) {
  e.preventDefault();
  const touch = e.touches[0];
  handleStart(touch.clientX, touch.clientY);
}, { passive: false });

gridBoard.addEventListener("touchmove", function(e) {
  e.preventDefault();
  const touch = e.touches[0];
  handleMove(touch.clientX, touch.clientY);
}, { passive: false });

gridBoard.addEventListener("touchend", handleEnd);

gridBoard.addEventListener("mousedown", function(e) {
  handleStart(e.clientX, e.clientY);
});

window.addEventListener("mousemove", function(e) {
  handleMove(e.clientX, e.clientY);
});

window.addEventListener("mouseup", handleEnd);

document.getElementById("btn-hint").addEventListener("click", function() {
  if (hintsLeft <= 0) {
    showModal({
      tag: "PAALALA",
      title: "Ubos na ang Hint",
      bodyHTML: "Nagamit mo na ang lahat ng 3 hint para sa level na ito. Babalik ito sa 3 sa susunod na level.",
      btnText: "Naintindihan"
    });
    return;
  }

  const levelData = LEVELS[currentLevelIndex];
  const remainingWords = levelData.words.filter(function(w) {
    return !foundWords.includes(w);
  });

  if (remainingWords.length > 0) {
    let wordToReveal = remainingWords[0];
    const currentRevealed = revealedLettersCount[wordToReveal] || 0;

    if (currentRevealed >= wordToReveal.length && remainingWords.length > 1) {
      wordToReveal = remainingWords[1];
    }

    const prevCount = revealedLettersCount[wordToReveal] || 0;
    const nextCount = Math.min(prevCount + 1, wordToReveal.length);
    revealedLettersCount[wordToReveal] = nextCount;

    hintsLeft--;
    hintCountEl.textContent = hintsLeft;

    const maskedDisplay = wordToReveal
      .split("")
      .map(function(char, i) {
        return i < nextCount ? char : "_";
      })
      .join(" ");

    showModal({
      tag: "CLUE (" + nextCount + " NG " + wordToReveal.length + " LETRA)",
      title: "Karagdagang Gabay",
      bodyHTML: "Narito ang susunod na letra para sa hinahanap na salita (" + wordToReveal.length + " na letra):<span class='clue-letters'>" + maskedDisplay + "</span>",
      btnText: "Isara"
    });
  }
});

document.getElementById("btn-levels").addEventListener("click", function() {
  showModal({
    tag: "MGA LEVEL",
    title: "Pumili ng Stage",
    bodyHTML: "Pindutin ang level na gusto mong laruin:",
    btnText: "Kanselahin",
    showLevels: true
  });
});

document.getElementById("btn-menu").addEventListener("click", function() {
  showModal({
    tag: "PAANO LARUIN",
    title: "findout. by MIGUEL",
    bodyHTML: "I-drag ang iyong daliri sa magkakatabing letra upang mabuo ang mga salitang may kaugnayan sa tema.\n\nMayroon kang 3 progressive hints na nagre-reset sa bawat level.",
    btnText: "Simulan"
  });
});

initGame(currentLevelIndex);
