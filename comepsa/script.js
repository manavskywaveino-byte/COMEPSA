const cookieBanner = document.getElementById("cookieBanner");
const acceptCookie = document.getElementById("acceptCookie");
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (cookieBanner && acceptCookie) {
  const accepted = localStorage.getItem("comepsa_cookie_ok") === "1";
  if (accepted) {
    cookieBanner.classList.add("hidden");
  }

  acceptCookie.addEventListener("click", () => {
    localStorage.setItem("comepsa_cookie_ok", "1");
    cookieBanner.classList.add("hidden");
  });
}