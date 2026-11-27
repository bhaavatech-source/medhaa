import { Browser } from '@capacitor/browser';

const approvedHosts = new Set(['medhaa.net', 'www.medhaa.net']);
const externalLinks = document.querySelectorAll('[data-external-link]');

if (externalLinks.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'link-gate';
  dialog.setAttribute('aria-labelledby', 'link-gate-title');
  dialog.innerHTML = `
    <form id="link-gate-form">
      <h2 id="link-gate-title">Ask an adult to continue</h2>
      <p id="link-gate-description">This will open the Bhāva Tech website or feedback form outside Smṛti. The feedback form asks for a name and email.</p>
      <label id="link-gate-question" for="link-gate-answer"></label>
      <input id="link-gate-answer" type="number" inputmode="numeric" autocomplete="off" required>
      <p id="link-gate-error" class="link-gate__error" role="alert"></p>
      <div class="link-gate__actions">
        <button class="link-gate__cancel" id="link-gate-cancel" type="button">Cancel</button>
        <button class="link-gate__continue" type="submit">Continue</button>
      </div>
    </form>`;
  document.body.appendChild(dialog);

  const form = dialog.querySelector('#link-gate-form');
  const answerInput = dialog.querySelector('#link-gate-answer');
  const question = dialog.querySelector('#link-gate-question');
  const error = dialog.querySelector('#link-gate-error');
  let expectedAnswer = 0;
  let pendingUrl = '';

  function requestAdultApproval(url) {
    const destination = new URL(url, window.location.href);
    if (destination.protocol !== 'https:' || !approvedHosts.has(destination.hostname)) return;

    pendingUrl = destination.href;
    const left = 8 + Math.floor(Math.random() * 8);
    const right = 7 + Math.floor(Math.random() * 8);
    expectedAnswer = left + right;
    question.textContent = `Adult check: what is ${left} + ${right}?`;
    answerInput.value = '';
    answerInput.removeAttribute('aria-invalid');
    error.textContent = '';
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    answerInput.focus();
  }

  externalLinks.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      requestAdultApproval(link.href);
    });
  });

  dialog.querySelector('#link-gate-cancel').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (Number(answerInput.value) !== expectedAnswer || !pendingUrl) {
      answerInput.value = '';
      answerInput.setAttribute('aria-invalid', 'true');
      error.textContent = 'That answer is not right. Please ask an adult to help.';
      answerInput.focus();
      return;
    }

    const url = pendingUrl;
    pendingUrl = '';
    dialog.close();
    try {
      if (window.Capacitor?.isNativePlatform?.()) {
        await Browser.open({ url, toolbarColor: '#123b50' });
      } else {
        const opened = window.open(url, '_blank', 'noopener,noreferrer');
        if (!opened) window.location.assign(url);
      }
    } catch {
      error.textContent = 'Could not open the link. Please try again.';
    }
  });
}