// HEADER ICON
document.addEventListener("DOMContentLoaded", function() {
  const header_icon = document.getElementById("header-icon");
  const header_container = document.getElementById("header-icon-container");
  const header_closeBtn = document.getElementById("header-icon-container-close-btn");
  header_icon.addEventListener("click", function() {
    header_container.style.display = "block";
  });
  header_closeBtn.addEventListener("click", function() {
    header_container.style.display = "none";
  });
});

// HEADER IMAGE POPUP
const header_image = document.getElementById("header-img");
const header_image_popup_container = document.getElementById("header-image-popup");
header_image.addEventListener("click", function() {
  if(header_image_popup_container.style.display === "none" || header_image_popup_container.style.display === "") {
    header_image_popup_container.style.display = "flex";
    const rect = header_image.getBoundingClientRect();
    header_image_popup_container.style.top = rect.bottom + "px";
    header_image_popup_container.style.left = rect.left + "px";
  } else {
    header_image_popup_container.style.display = "none";
  }
});

// HEADER PLACEHOLDER CHANGE
document.addEventListener("DOMContentLoaded", function () {
  const searchBox = document.querySelector("#section-1-placeholder-change input");
  if (searchBox) {
    const container = document.querySelector("#section-1-placeholder-change");
    container.addEventListener("click", function () {
      setTimeout(() => {
        searchBox.placeholder = "Events Information";
      }, 1000);
    });
  }
});

// SECTION 1 IMAGE CHANGE
if (document.getElementById("section-1-image-change")) {
  const section_1_image = document.getElementById("section-1-image-change");
  const section_1_images = [
    "assets/Student Management website  image link-images-0.jpg",
    "assets/section_1_change_image.jpg"
  ];
  let section_1_index = 0;
  setInterval(function () {
    section_1_index = (section_1_index + 1) % section_1_images.length;
    section_1_image.src = section_1_images[section_1_index];
  }, 1000);
}

// SECTION 9
if (document.querySelectorAll(".section_9_question").length > 0) {
  const section_9_questions = document.querySelectorAll(".section_9_question");
  section_9_questions.forEach(function (question) {
    question.addEventListener("click", function () {
      const section_9_item = question.parentElement;
      document.querySelectorAll(".section_9_item")
        .forEach(item => {
          if (item !== section_9_item) {
            item.classList.remove("active");
          }
        });
      section_9_item.classList.toggle("active");
    });
  });
}

// =================== INPUTS CHANGE ================
if (document.querySelectorAll(".input_placeholder_change").length > 0) {
  const inputs = document.querySelectorAll(".input_placeholder_change");
  inputs.forEach(function (input) {
    input.addEventListener("focus", function () {
      const newPlaceholder = input.getAttribute("data-input");
      setTimeout(function () {
        input.setAttribute("placeholder", newPlaceholder);
      }, 1000);
    });
  });
}

// ABOUT IMAGE CHANGE
if (document.getElementById("about-section-image-change")) {
  const section_1_image = document.getElementById("about-section-image-change");
  const section_1_images = [
    "assets/Student Management website  image link-images-9.jpg",
    "assets/Student Management website  image link-images-4.jpg"
  ];
  let section_1_index = 0;
  setInterval(function () {
    section_1_index = (section_1_index + 1) % section_1_images.length;
    section_1_image.src = section_1_images[section_1_index];
  }, 1000);
}

// INNER HTML CHANGE
const contact_btn = document.getElementById("inner-html-change");
if (contact_btn) {
  contact_btn.addEventListener("click", function () {
    if (contact_btn.innerHTML === "Submit") {
      contact_btn.innerHTML = "Submittes Success";
      setTimeout(function () {
        contact_btn.innerHTML = "Submit";
      }, 1000);
    }
  });
}