// script.js
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Prevent default jump behavior

        const targetId = this.getAttribute('href').substring(1); // Get target ID
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            // Smooth scrolling animation
            window.scrollTo({
                top: targetElement.offsetTop,
                behavior: 'smooth'
            });

            // Update URL hash (optional, but good practice)
            if (window.history.pushState) {
                window.history.pushState(null, null, this.getAttribute('href'));
            } else {
                window.location.hash = this.getAttribute('href');
            }
        }
    });
});
document.querySelector('form').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent form from submitting

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  console.log(`Message received from ${name} (${email}): ${message}`);
  alert("Thank you for reaching out! I will get back to you soon.");
});


/*
// Handle initial hash link on page load (if any)
window.addEventListener('DOMContentLoaded', () => {
    const hash = window.location.hash;
    if (hash) {
      const targetId = hash.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop,
          behavior: 'smooth'
        });
      }
    }
  });*/