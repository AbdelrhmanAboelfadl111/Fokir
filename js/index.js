let btnToOpenNav = document.querySelector(".lists button"); 
let list = document.querySelector(".lists .listcontainer");
let body = document.querySelector("body");
let links = document.querySelectorAll("nav ul li a");

// ..................................................
// فتح وإغلاق الليست
btnToOpenNav.addEventListener("click", function(e) {
    e.stopPropagation();
    list.classList.toggle("active");
});

body.addEventListener("click", function() {
    list.classList.remove("active");
});

// ..................................................
// تغيير حالة الـ active
links.forEach((link) => {
    link.addEventListener("click", () => {
        let activeLink = document.querySelector("nav ul li a.active");
        if (activeLink) activeLink.classList.remove("active");
        link.classList.add("active");
    });
});

// ..................................................
// إعداد لينس
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
});

// اللوب الأساسي
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// ..................................................
// تطبيق السموث على روابط التنقل
links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      const navHeight = document.querySelector("nav").clientHeight;
      const targetPosition = target.offsetTop - navHeight;
      lenis.scrollTo(targetPosition);
      list.classList.remove("active"); // يقفل الليست بعد الضغط
    }
  });
});

// ..................................................
// تحديد السيكشن الحالي أثناء السكروول
let sections = document.querySel
