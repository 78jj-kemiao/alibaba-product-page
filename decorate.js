const storeNameInput = document.querySelector("#storeNameInput");
const storeSloganInput = document.querySelector("#storeSloganInput");
const storeCategoryInput = document.querySelector("#storeCategoryInput");
const storeNameError = document.querySelector("#storeNameError");
const previewStoreName = document.querySelector("#previewStoreName");
const previewHeroTitle = document.querySelector("#previewHeroTitle");
const previewSlogan = document.querySelector("#previewSlogan");
const previewCategory = document.querySelector("#previewCategory");
const storePreview = document.querySelector("#storePreview");
const decorateStatus = document.querySelector("#decorateStatus");
const moduleCount = document.querySelector("#moduleCount");
const deviceText = document.querySelector("#deviceText");
const decorScore = document.querySelector("#decorScore");
const decorMessage = document.querySelector("#decorMessage");
const bannerStyleInput = document.querySelector("#bannerStyleInput");

const defaults = {
  name: "Global Smart Tech Store",
  slogan: "Factory direct smart wearables with OEM service",
  category: "Smart Watches / Fitness Trackers / Accessories",
  theme: "#0b67d1",
  bannerStyle: "factory",
};

function setMessage(text, success = true) {
  decorMessage.textContent = text;
  decorMessage.hidden = false;
  decorMessage.classList.toggle("error", !success);
}

function validateStoreName() {
  const valid = storeNameInput.value.trim().length > 0;
  storeNameError.textContent = valid ? "" : "店铺名称不能为空。";
  return valid;
}

function visibleModules() {
  return [...document.querySelectorAll("[data-module]")].filter((input) => input.checked);
}

function updateScore() {
  const visibleCount = visibleModules().length;
  const hasName = storeNameInput.value.trim().length > 0;
  const hasSlogan = storeSloganInput.value.trim().length > 12;
  const score = 50 + visibleCount * 8 + (hasName ? 5 : 0) + (hasSlogan ? 5 : 0);

  moduleCount.textContent = `${visibleCount} 个`;
  decorScore.textContent = Math.min(score, 100);
}

function updatePreview() {
  const name = storeNameInput.value.trim() || "未命名店铺";
  const slogan = storeSloganInput.value.trim() || "Add your store slogan";
  const category = storeCategoryInput.value.trim() || "Main Categories";

  previewStoreName.textContent = name;
  previewHeroTitle.textContent = name;
  previewSlogan.textContent = slogan;
  previewCategory.textContent = category;
  storePreview.dataset.bannerStyle = bannerStyleInput.value;

  document.querySelectorAll("[data-module]").forEach((input) => {
    const module = document.querySelector(`[data-preview-module="${input.dataset.module}"]`);
    if (module) {
      module.hidden = !input.checked;
    }
  });

  validateStoreName();
  updateScore();
  decorateStatus.textContent = "有未保存修改";
}

function applyTheme(color) {
  storePreview.style.setProperty("--shop-theme", color);
  document.querySelectorAll(".theme-dot").forEach((button) => {
    button.classList.toggle("active", button.dataset.theme === color);
  });
  updatePreview();
}

function setDevice(device) {
  storePreview.classList.toggle("mobile-preview", device === "mobile");
  deviceText.textContent = device === "mobile" ? "手机端" : "桌面端";
  document.querySelectorAll("[data-device]").forEach((button) => {
    button.classList.toggle("active", button.dataset.device === device);
  });
}

function resetDecor() {
  storeNameInput.value = defaults.name;
  storeSloganInput.value = defaults.slogan;
  storeCategoryInput.value = defaults.category;
  bannerStyleInput.value = defaults.bannerStyle;
  document.querySelectorAll("[data-module]").forEach((input) => {
    input.checked = true;
  });
  applyTheme(defaults.theme);
  setDevice("desktop");
  decorateStatus.textContent = "已重置";
  setMessage("已恢复默认店铺装修内容。");
}

[storeNameInput, storeSloganInput, storeCategoryInput, bannerStyleInput].forEach((field) => {
  field.addEventListener("input", updatePreview);
});

document.querySelectorAll("[data-module]").forEach((input) => {
  input.addEventListener("change", updatePreview);
});

document.querySelectorAll("[data-add-module]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.querySelector(`[data-module="${button.dataset.addModule}"]`);
    if (input) {
      input.checked = true;
      updatePreview();
      setMessage(`已添加「${button.querySelector("strong").textContent}」模块。`);
    }
  });
});

document.querySelectorAll(".theme-dot").forEach((button) => {
  button.addEventListener("click", () => applyTheme(button.dataset.theme));
});

document.querySelectorAll("[data-device]").forEach((button) => {
  button.addEventListener("click", () => setDevice(button.dataset.device));
});

document.querySelector("#saveDecorBtn").addEventListener("click", () => {
  if (!validateStoreName()) {
    setMessage("请先填写店铺名称，再保存草稿。", false);
    return;
  }
  decorateStatus.textContent = "草稿已保存";
  setMessage("保存成功：店铺装修草稿已更新。");
});

document.querySelector("#publishDecorBtn").addEventListener("click", () => {
  if (!validateStoreName()) {
    setMessage("请先填写店铺名称，再发布装修。", false);
    return;
  }
  decorateStatus.textContent = "已发布";
  setMessage("发布成功：店铺首页装修已模拟上线。");
});

document.querySelector("#resetDecorBtn").addEventListener("click", resetDecor);

applyTheme(defaults.theme);
setDevice("desktop");
decorateStatus.textContent = "未保存";
decorMessage.hidden = true;
