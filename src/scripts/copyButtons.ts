for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-copy]')) {
  const code = button.parentElement?.querySelector('pre');
  const status = button.parentElement?.querySelector('[role="status"]');
  let reset = 0;
  button.addEventListener('click', async () => {
    let message = 'Copied';
    try {
      await navigator.clipboard.writeText(code?.textContent ?? '');
    } catch {
      message = 'Press Ctrl+C';
      if (code) window.getSelection()?.selectAllChildren(code);
    }
    button.textContent = message;
    // The name of the button does not change, so say the result here.
    if (status) status.textContent = message;
    window.clearTimeout(reset);
    reset = window.setTimeout(() => {
      button.textContent = 'Copy';
      if (status) status.textContent = '';
    }, 1600);
  });
}
