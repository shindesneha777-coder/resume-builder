console.log("download-payment.js loaded");

let paymentInProgress = false;

async function handleDownloadPDF() {
  if (paymentInProgress) return;
  paymentInProgress = true;

  try {
    // 1️⃣ Get Razorpay key from backend
    const keyRes = await fetch("http://localhost:5000/config");
    const { key } = await keyRes.json();

    // 2️⃣ Create order
    const orderRes = await fetch("http://localhost:5000/create-order", {
      method: "POST",
    });
    const order = await orderRes.json();

    if (!order.id) {
      alert("Order creation failed");
      paymentInProgress = false;
      return;
    }

    // 3️⃣ Open Razorpay
    const options = {
      key, // ✅ SAME key used by backend
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      name: "Resume Builder",
      description: "Resume PDF Download",

      handler: async function (response) {
        const verifyRes = await fetch("http://localhost:5000/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response),
        });

        const result = await verifyRes.json();

        if (result.success) {
          const iframe = document.querySelector("iframe");
          iframe.contentWindow.focus();
          iframe.contentWindow.print();
        } else {
          alert("Payment verification failed");
        }

        paymentInProgress = false;
      },

      modal: {
        ondismiss: () => (paymentInProgress = false),
      },
    };

    new Razorpay(options).open();
  } catch (err) {
    console.error(err);
    alert("Payment failed");
    paymentInProgress = false;
  }
}
