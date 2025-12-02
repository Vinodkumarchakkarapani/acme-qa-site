document.getElementById('load-data')?.addEventListener('click', async () => {
  const out = document.getElementById('data');
  out.textContent = 'Loading...';
  try {
    const res = await fetch('/api/telemetry');
    const json = await res.json();
    out.textContent = JSON.stringify(json, null, 2);
  } catch (err) {
    out.textContent = `Error: ${err.message}`;
  }
});

document.getElementById('contact-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = document.getElementById('status');
  status.textContent = 'Sending...';

  const form = e.target;
  const payload = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim(),
  };

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    status.textContent = json.message || 'Sent!';
    form.reset();
  } catch (err) {
    status.textContent = `Error: ${err.message}`;
  }
});