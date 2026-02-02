console.log("download-payment.js loaded");

function handleDownloadPDF() {
  const iframe = document.querySelector("iframe");
  if (!iframe) {
    alert("Resume not ready");
    return;
  }
  iframe.contentWindow.focus();
  iframe.contentWindow.print();
}

