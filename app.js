const form = document.querySelector("#listingForm");
const stepButtons = [...document.querySelectorAll(".step-pill")];
const panels = [...document.querySelectorAll(".step-panel")];
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const publishBtn = document.querySelector("#publishBtn");
const completionText = document.querySelector("#completionText");
const qualityScore = document.querySelector("#qualityScore");
const requiredStatus = document.querySelector("#requiredStatus");
const categoryPath = document.querySelector("#categoryPath");
const titleInput = document.querySelector("#titleInput");
const titleError = document.querySelector("#titleError");
const titleCount = document.querySelector("#titleCount");
const keywordInput = document.querySelector("#keywordInput");
const keywordHint = document.querySelector("#keywordHint");
const brandInput = document.querySelector("#brandInput");
const modelInput = document.querySelector("#modelInput");
const descriptionInput = document.querySelector("#descriptionInput");
const imageInput = document.querySelector("#imageInput");
const imageList = document.querySelector("#imageList");
const imageSlotCount = document.querySelector("#imageSlotCount");
const moqInput = document.querySelector("#moqInput");
const unitInput = document.querySelector("#unitInput");
const basePriceInput = document.querySelector("#basePriceInput");
const portInput = document.querySelector("#portInput");
const paymentInput = document.querySelector("#paymentInput");
const publishAgree = document.querySelector("#publishAgree");
const publishMessage = document.querySelector("#publishMessage");
const summaryCategory = document.querySelector("#summaryCategory");
const summaryTitle = document.querySelector("#summaryTitle");
const summaryKeywords = document.querySelector("#summaryKeywords");
const summaryImages = document.querySelector("#summaryImages");
const summaryPrice = document.querySelector("#summaryPrice");
const summaryTrade = document.querySelector("#summaryTrade");
const checks = {
  title: document.querySelector("#checkTitle"),
  keywords: document.querySelector("#checkKeywords"),
  images: document.querySelector("#checkImages"),
  price: document.querySelector("#checkPrice"),
};

let currentStep = 0;
let imageCount = 0;

function setStep(index) {
  currentStep = Math.max(0, Math.min(index, panels.length - 1));

  panels.forEach((panel, panelIndex) => {
    panel.classList.toggle("active", panelIndex === currentStep);
  });

  stepButtons.forEach((button, buttonIndex) => {
    button.classList.toggle("active", buttonIndex === currentStep);
    button.classList.toggle("done", buttonIndex < currentStep);
  });

  prevBtn.disabled = currentStep === 0;
  nextBtn.hidden = currentStep === panels.length - 1;
  publishBtn.hidden = currentStep !== panels.length - 1;
  completionText.textContent = `完成度 ${Math.round(((currentStep + 1) / panels.length) * 100)}%`;
  publishMessage.hidden = true;
  updateSummary();
}

function getKeywords() {
  return keywordInput.value.split(",").map((item) => item.trim()).filter(Boolean);
}

function validateTitle(showError = true) {
  const valid = titleInput.value.trim().length > 0;
  titleError.textContent = valid || !showError ? "" : "产品标题不能为空。";
  return valid;
}

function validateKeywords() {
  const value = keywordInput.value.trim();

  if (!value) {
    keywordHint.textContent = "建议使用英文逗号分隔，最多 5 个关键词。";
    keywordHint.className = "field-hint";
    return true;
  }

  const keywords = getKeywords();
  const hasChineseComma = value.includes("，");
  const tooMany = keywords.length > 5;
  const hasEmptyPart = value.split(",").some((item) => item.trim() === "");

  if (hasChineseComma || tooMany || hasEmptyPart) {
    keywordHint.textContent = "关键词格式提醒：请用英文逗号分隔，避免空关键词，最多填写 5 个。";
    keywordHint.className = "field-hint error";
    return false;
  }

  keywordHint.textContent = `格式良好，已填写 ${keywords.length} 个关键词。`;
  keywordHint.className = "field-hint ok";
  return true;
}

function canLeaveCurrentStep() {
  if (currentStep === 1) {
    return validateTitle(true) && validateKeywords();
  }
  return true;
}

function markCheck(element, isDone) {
  element.classList.toggle("done", isDone);
}

function updateQuality() {
  const hasTitle = titleInput.value.trim().length > 0;
  const hasKeywords = keywordInput.value.trim().length > 0 && validateKeywords();
  const hasBrand = brandInput.value.trim().length > 0;
  const hasModel = modelInput.value.trim().length > 0;
  const hasDescription = descriptionInput.value.trim().length > 20;
  const hasImage = imageCount > 0;
  const hasPrice = Number(moqInput.value) > 0 && Number(basePriceInput.value) > 0;

  const score =
    40 +
    (hasTitle ? 15 : 0) +
    (hasKeywords ? 10 : 0) +
    (hasBrand ? 7 : 0) +
    (hasModel ? 6 : 0) +
    (hasDescription ? 8 : 0) +
    (hasImage ? 8 : 0) +
    (hasPrice ? 6 : 0);

  qualityScore.textContent = Math.min(score, 100);
  requiredStatus.textContent = hasTitle && hasPrice ? "可发布" : "待完善";
  markCheck(checks.title, hasTitle);
  markCheck(checks.keywords, !keywordInput.value.trim() || hasKeywords);
  markCheck(checks.images, hasImage);
  markCheck(checks.price, hasPrice);
}

function updateSummary() {
  const selectedCategory = document.querySelector("input[name='category']:checked");
  const category = selectedCategory ? selectedCategory.value : "未选择";
  const moq = moqInput.value || "未设置";
  const unit = unitInput.value || "pieces";
  const price = basePriceInput.value || "未设置";

  categoryPath.textContent = category;
  summaryCategory.textContent = category;
  summaryTitle.textContent = titleInput.value.trim() || "未填写";
  summaryKeywords.textContent = keywordInput.value.trim() || "未填写";
  summaryImages.textContent = `${imageCount} 张`;
  summaryPrice.textContent = `MOQ ${moq} ${unit} / USD ${price} 起`;
  summaryTrade.textContent = `${portInput.value || "未设置港口"} / ${paymentInput.value}`;
  titleCount.textContent = `${titleInput.value.length}/120`;
  imageSlotCount.textContent = `${Math.min(imageCount, 6)}/6 已上传`;
  updateQuality();
}

stepButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetStep = Number(button.dataset.step);
    if (targetStep <= currentStep || canLeaveCurrentStep()) {
      setStep(targetStep);
    }
  });
});

document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".category-card").forEach((item) => item.classList.remove("selected"));
    card.classList.add("selected");
    updateSummary();
  });
});

document.querySelectorAll("[data-category]").forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;
    categoryPath.textContent = category;
    summaryCategory.textContent = category;
  });
});

document.querySelector("#categorySearchBtn").addEventListener("click", () => {
  const search = document.querySelector("#categorySearch").value.trim();
  categoryPath.textContent = search ? `系统推荐：消费电子 > 智能穿戴 > ${search}` : categoryPath.textContent;
  summaryCategory.textContent = categoryPath.textContent;
});

document.querySelectorAll("[data-point]").forEach((button) => {
  button.addEventListener("click", () => {
    const point = button.dataset.point;
    const prefix = descriptionInput.value.trim() ? "\n- " : "- ";
    descriptionInput.value += `${prefix}${point}`;
    updateSummary();
  });
});

prevBtn.addEventListener("click", () => setStep(currentStep - 1));

nextBtn.addEventListener("click", () => {
  if (canLeaveCurrentStep()) {
    setStep(currentStep + 1);
  }
});

[titleInput, keywordInput, brandInput, modelInput, descriptionInput, moqInput, unitInput, basePriceInput, portInput, paymentInput].forEach((field) => {
  field.addEventListener("input", () => {
    validateTitle(false);
    validateKeywords();
    updateSummary();
  });
});

imageInput.addEventListener("change", () => {
  const files = [...imageInput.files];
  imageCount = files.length;
  imageList.replaceChildren();
  files.forEach((file, index) => {
    const item = document.createElement("div");
    const icon = document.createElement("span");
    const name = document.createElement("strong");

    item.className = "image-chip";
    icon.textContent = index === 0 ? "主" : "图";
    name.textContent = file.name;
    name.title = file.name;
    item.append(icon, name);
    imageList.append(item);
  });
  updateSummary();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateTitle(true) || !validateKeywords()) {
    setStep(1);
    return;
  }

  if (!publishAgree.checked) {
    publishMessage.textContent = "请先勾选发布确认，再提交模拟发布。";
    publishMessage.hidden = false;
    return;
  }

  publishMessage.textContent = "提交成功：产品已进入模拟审核流程。";
  publishMessage.hidden = false;
});

setStep(0);
