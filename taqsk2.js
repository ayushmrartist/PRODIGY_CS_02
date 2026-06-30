alert("JavaScript Loaded Successfully!");
const imageInput = document.getElementById("imageInput");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let imageLoaded = false;

imageInput.addEventListener("change", function (e) {
  const file = e.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = function (event) {
    const img = new Image();

    img.onload = function () {
      canvas.width = img.width;
      canvas.height = img.height;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);

      imageLoaded = true;
    };

    img.src = event.target.result;
  };

  reader.readAsDataURL(file);
});

function processImage(encrypt = true) {
  if (!imageLoaded) {
    alert("Please upload an image first.");
    return;
  }

  const key = parseInt(document.getElementById("key").value);

  if (isNaN(key)) {
    alert("Please enter a valid key.");
    return;
  }

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

  const pixels = imageData.data;

  for (let i = 0; i < pixels.length; i += 4) {
    if (encrypt) {
      pixels[i] = (pixels[i] + key) % 256;
      pixels[i + 1] = (pixels[i + 1] + key) % 256;
      pixels[i + 2] = (pixels[i + 2] + key) % 256;
    } else {
      pixels[i] = (pixels[i] - key + 256) % 256;
      pixels[i + 1] = (pixels[i + 1] - key + 256) % 256;
      pixels[i + 2] = (pixels[i + 2] - key + 256) % 256;
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

function encryptImage() {
  processImage(true);
}

function decryptImage() {
  processImage(false);
}

function downloadImage() {
  const link = document.createElement("a");

  link.download = "encrypted-image.png";
  link.href = canvas.toDataURL("image/png");

  link.click();
}
