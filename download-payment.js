console.log("download-payment.js loaded");

function handleDownloadPDF() {
  const iframe = document.querySelector("iframe");
  iframe.contentWindow.focus();
  iframe.contentWindow.print();
}
