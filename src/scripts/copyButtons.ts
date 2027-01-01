for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-copy]')) {
  button.addEventListener('click', async () => {
    const text = button.parentElement?.querySelector('pre')?.textContent ?? '';
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Press Ctrl+C';
      const code = button.parentElement?.querySelector('pre');
      if (code) window.getSelection()?.selectAllChildren(code);
    }
    window.setTimeout(() => (button.textContent = 'Copy'), 1600);
  });
}
