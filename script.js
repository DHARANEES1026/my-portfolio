function runProject(url) {
  const iframe = document.getElementById('project-frame');
  iframe.src = url;
}

    emailjs.init("KIiRi6qtizfysSoQS"); 
    document.getElementById('contact-form').addEventListener('submit', function(event) {
      event.preventDefault();

      emailjs.sendForm('service_qux7bh1', 'template_xx53365', this)
        .then(() => {
          alert('✅ Message sent successfully!');
          this.reset();
        }, (error) => {
          alert('❌ Failed to send message. Please try again.');
          console.error('EmailJS Error:', error);
        });
    });

    function showSection(sectionId, btn) {
      // Hide all sections
      document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active-section'));

      // Remove highlight from all nav buttons
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));

      // Show the clicked section
      document.getElementById(sectionId).classList.add('active-section');

      // Highlight the active button
      btn.classList.add('active');
    }