const feedbackForm = document.querySelector('#feedback-form');
const feedbackStatus = document.querySelector('#feedback-status');
const submitButton = feedbackForm?.querySelector('button[type="submit"]');

feedbackForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  feedbackStatus.textContent = 'Отправляем заявку…';
  feedbackStatus.classList.remove('is-error');
  submitButton.disabled = true;

  try {
    const response = await fetch(feedbackForm.action, {
      method: 'POST',
      body: new FormData(feedbackForm),
      headers: { Accept: 'application/json' }
    });
    const contentType = response.headers.get('content-type') || '';
    const result = contentType.includes('application/json') ? await response.json() : null;
    if (!response.ok || !result?.success) throw new Error(result?.message || 'Не удалось отправить заявку');
    feedbackForm.reset();
    feedbackStatus.textContent = result.message || 'Заявка отправлена. Скоро свяжемся с тобой.';
  } catch (error) {
    feedbackStatus.textContent = error.message || 'Не удалось отправить заявку. Попробуй ещё раз.';
    feedbackStatus.classList.add('is-error');
  } finally {
    submitButton.disabled = false;
  }
});
