// Ndryshon ngjyrën e linkut aktiv gjatë scroll-it
window.addEventListener("scroll", () => {
    const seksionet = document.querySelectorAll("section");
    const lidhjet = document.querySelectorAll("header nav ul li a");
  
    let indexAktiv = seksionet.length;
  
    while (--indexAktiv && window.scrollY + 200 < seksionet[indexAktiv].offsetTop) {}
  
    lidhjet.forEach((link) => link.classList.remove("aktiv"));
    lidhjet[indexAktiv].classList.add("aktiv");
  });
  
  // Forma e kontaktit – mesazh falënderimi
  document.getElementById("forma-kontaktit").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("faleminderit").textContent =
      "Faleminderit që na kontaktuat! Do t’ju përgjigjemi së shpejti.";
    e.target.reset();
  });
  
  