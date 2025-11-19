  // Image list change advertise portion
  const images = [
    "assest/img/advertise-photo-1.png",
    "assest/img/advertise-photo-2.png",
    "assest/img/advertise-photo-3.png"
  ];

  let current = 0;

  // Function to change image
  function changeImage() {
    current = (current + 1) % images.length; // loop back to 0 after last image
    document.getElementById("ad-img").src = images[current];
  }

  // Change every 3 seconds
  setInterval(changeImage, 3000);

  // tooltip

     document.addEventListener('DOMContentLoaded', function () {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
      return new bootstrap.Tooltip(tooltipTriggerEl);
    });
  });


  // Get the button
const scrollToTopBtn = document.getElementById("scrollToTopBtn");

// Show/hide button on scroll
window.onscroll = function () {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    scrollToTopBtn.style.display = "block";
  } else {
    scrollToTopBtn.style.display = "none";
  }
};

// Scroll to top smoothly on click
scrollToTopBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


