let qrCodeContainer = document.getElementById('qr-code');
let generateBtn = document.getElementById('generateBtn');
let shareBtn = document.getElementById('shareBtn');

// let inputURL = document.getElementById('qr-text').value.trim();

let qrcode;


generateBtn.addEventListener('click', (e) => {
  e.preventDefault();
  generateQRCode();
  // isEmptyinput()
});

// function isEmptyinput() {
//   inputURL.value.length > 0 ? generateQRCode() : alert("Please enter some text or URL!");
// }

function generateQRCode() {
  let qrSize = document.getElementById( 'qr-size').value;
  let inputURL = document.getElementById('qr-text').value.trim();

  if (!inputURL) {
    alert("Please enter some text or URL!");
    return;
  }

  qrCodeContainer.innerHTML = "";           // Clear old QR code


  qrcode = new QRCode(qrCodeContainer, {
    text: inputURL,
    width: qrSize,
    height: qrSize,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });
}

shareBtn.addEventListener('click', (e) => {
  e.preventDefault();
  let img = qrCodeContainer.querySelector('.qr-body img')
  if (img) {
    let link = document.createElement('a');
    link.href = img.src || img.toDataURL('image/png')
    link.download = "qr-code.png"
    link.click();
  } else {
    alert("Please generate QR code first!")
  }
})