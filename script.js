// Put your email between the quotes so the contact form can use it.
const EMAIL = "";

// Close the Portfolio menu when you click elsewhere or press Escape.
const menu = document.getElementById("menu");
document.addEventListener("click", e => { if (!menu.contains(e.target)) menu.open = false; });
document.addEventListener("keydown", e => { if (e.key === "Escape") menu.open = false; });

const send = document.getElementById("send");
if (send) send.addEventListener("click", () => {
  const f = document.getElementById("form"), out = document.getElementById("status"), v = f.elements;
  if (!f.reportValidity()) return;
  if (!EMAIL) { out.textContent = "This form isn’t connected to an email address yet, so nothing was sent."; return; }
  const body = encodeURIComponent(v.msg.value + "\n\nFrom: " + v.who.value + " (" + v.from.value + ")");
  out.innerHTML = `<a href="mailto:${Relyea.Aidan@gmail.com}?subject=Website%20message&body=${body}">Open in your email app to send</a>`;
});
