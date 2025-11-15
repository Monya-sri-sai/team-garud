// Smooth scrolling for navigation links
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Optional: simple contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
  this.reset();
});
