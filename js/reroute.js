var home = document.getElementById('homeButton');
var services = document.getElementById('servicesButton');
var pests = document.getElementById('pestButton');
var testimonials = document.getElementById('testimonialButton');
var contact = document.getElementById('contactButton');

home.addEventListener('click', () => {
  window.location.href = 'index.html';
});

services.addEventListener('click', () => {
  window.location.href = 'services.html';
});

pests.addEventListener('click', () => {
  window.location.href = 'pests.html';
});

testimonials.addEventListener('click', () => {
  window.location.href = 'testimonials.html';
});

contact.addEventListener('click', () => {
  window.location.href = 'contact.html';
});