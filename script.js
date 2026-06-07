const theirName = document.getElementById("theirName");
const yourName = document.getElementById("yourName");
const questionSelect = document.getElementById("questionSelect");
const customQuestionWrap = document.getElementById("customQuestionWrap");
const customQuestion = document.getElementById("customQuestion");
const yesMessage = document.getElementById("yesMessage");

const previewQuestion = document.getElementById("previewQuestion");
const previewFrom = document.getElementById("previewFrom");
const successMessage = document.getElementById("successMessage");
const successBox = document.getElementById("successBox");

const previewBtn = document.getElementById("previewBtn");
const resetBtn = document.getElementById("resetBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const shareBtn = document.getElementById("shareBtn");

const shareModal = document.getElementById("shareModal");
const closeModal = document.getElementById("closeModal");
const shareLink = document.getElementById("shareLink");
const copyBtn = document.getElementById("copyBtn");
const whatsappBtn = document.getElementById("whatsappBtn");

function getQuestion() {
  if (questionSelect.value === "custom") {
    return customQuestion.value.trim() || "Will you be mine forever?";
  }
  return questionSelect.value;
}

function getData() {
  return {
    to: theirName.value.trim() || "Aastha",
    from: yourName.value.trim() || "Someone special",
    q: getQuestion(),
    msg: yesMessage.value.trim() || "You're the best thing that's ever happened to me."
  };
}

function updatePreview() {
  const data = getData();
  previewQuestion.textContent = `${data.q} ${data.to}`;
  previewFrom.textContent = data.from;
  successMessage.textContent = data.msg;
}

function loadFromUrl() {
  const params = new URLSearchParams(window.location.search);
  if (!params.size) return;

  theirName.value = params.get("to") || "";
  yourName.value = params.get("from") || "";
  yesMessage.value = params.get("msg") || "";

  const urlQuestion = params.get("q");
  if (urlQuestion) {
    questionSelect.value = "custom";
    customQuestionWrap.classList.remove("hidden");
    customQuestion.value = urlQuestion;
  }

  updatePreview();
  document.getElementById("builder").scrollIntoView({ behavior: "smooth", block: "center" });
}

function buildShareUrl() {
  const data = getData();
  const url = new URL(window.location.href);
  url.search = "";
  url.searchParams.set("to", data.to);
  url.searchParams.set("from", data.from);
  url.searchParams.set("q", data.q);
  url.searchParams.set("msg", data.msg);
  return url.toString();
}

function moveNoButton() {
  const area = document.querySelector(".yes-no-area");
  const areaRect = area.getBoundingClientRect();
  const maxX = Math.max(areaRect.width - noBtn.offsetWidth - 10, 20);
  const maxY = Math.max(areaRect.height - noBtn.offsetHeight - 10, 20);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${Math.random() * maxX}px`;
  noBtn.style.top = `${Math.random() * maxY}px`;
}

function showSuccess() {
  successBox.classList.remove("hidden");
  yesBtn.textContent = "Yes, of course! ❤️";
  noBtn.classList.add("hidden");
}

questionSelect.addEventListener("change", () => {
  customQuestionWrap.classList.toggle("hidden", questionSelect.value !== "custom");
  updatePreview();
});

[theirName, yourName, customQuestion, yesMessage].forEach((input) => {
  input.addEventListener("input", updatePreview);
});

previewBtn.addEventListener("click", updatePreview);

resetBtn.addEventListener("click", () => {
  theirName.value = "";
  yourName.value = "";
  yesMessage.value = "";
  customQuestion.value = "";
  questionSelect.value = "Will you be my girlfriend?";
  customQuestionWrap.classList.add("hidden");
  successBox.classList.add("hidden");
  noBtn.classList.remove("hidden");
  noBtn.removeAttribute("style");
  yesBtn.textContent = "Yes ❤️";
  updatePreview();
});

yesBtn.addEventListener("click", showSuccess);
noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

shareBtn.addEventListener("click", () => {
  const url = buildShareUrl();
  shareLink.value = url;
  whatsappBtn.href = `https://wa.me/?text=${encodeURIComponent("I made this for you 💕 " + url)}`;
  shareModal.classList.remove("hidden");
});

closeModal.addEventListener("click", () => shareModal.classList.add("hidden"));

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(shareLink.value);
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = "Copy Link"), 1400);
  } catch (error) {
    shareLink.select();
    document.execCommand("copy");
  }
});

loadFromUrl();
updatePreview();
