function showPreview(photo, imageElement) {
  imageElement.src = URL.createObjectURL(photo);
  imageElement.hidden = false;
}