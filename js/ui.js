// js/ui.js
const cameraInput = document.getElementById("camera-input");
const uploadInput = document.getElementById("upload-input");
const preview = document.getElementById("preview");
const identifyButton = document.getElementById("identify-button");

let currentPhoto = null;

function handlePhoto(event) {
  const photo = event.target.files[0];
  if (!photo) {
    return;
  }
  currentPhoto = photo;
  showPreview(photo, preview);
  identifyButton.disabled = false;
}

cameraInput.addEventListener("change", handlePhoto);
uploadInput.addEventListener("change", handlePhoto);