document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());

document.querySelectorAll('.lead-form form').forEach((form) => {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = form.querySelector('.lead-status');
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    payload.source = form.dataset.source || 'website';
    status.textContent = '提交中...';
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || '提交失败');
      status.textContent = '已提交，我们会尽快通过 WhatsApp / Telegram 联系你。';
      form.reset();
    } catch (error) {
      status.textContent = error.message || '提交失败，请稍后重试。';
    }
  });
});
