 window.addEventListener('pageshow', (event) => {
    const form = document.getElementById('form');
    if (form) {
      form.reset();
    }
  });