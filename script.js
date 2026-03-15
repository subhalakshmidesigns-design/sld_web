const intakeForm = document.querySelector('.intake-form');

if (intakeForm) {
  intakeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const service = intakeForm.elements.service.value;
    const note = service
      ? `Request captured for: ${service}`
      : 'Request captured.';
    alert(`${note}\nOur production team will respond shortly.`);
    intakeForm.reset();
  });
}
