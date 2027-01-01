import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'upload-progress-retry',
  title: 'Upload progress for each file, with retry',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Every file has its own progress bar and its own button. One failure does not stop the others.',
  whenToUse: 'Attachments, photo uploads, document portals, and any form that takes more than one file.',
  prompt: 'Build an upload list with one row per file: the file name, a progress bar, a status, and one button. While uploading, show the percentage and a Cancel button. When done, show a check mark, the file size, and a Remove button. When failed, show a short reason ("Connection lost"), stop the bar where it was in the error color, and show a Retry button. A canceled file also gets Retry. Files upload independently, so a failure never stops or hides the others. Retry sends only that file again and continues from the last byte when the server supports it. Use the same button element for every state, so keyboard focus stays on the row, and name it with the file: "Retry interview.mov". After Remove, move focus to a control that is still there. Each bar has role="progressbar" with aria-valuenow and the file name as its label. Show a summary above the list in a role="status" element ("2 of 3 uploaded, 1 failed") and update it only when a file finishes or fails. Do not show a file as done at 100% sent. Wait for the server to confirm it.',
  timingSpec: '150ms linear bar · updates at most 10 times a second',
  interactionHint: 'Retry the failed file, cancel another',
  dos: [
    'Keep the chosen files in memory, so Retry never asks for the file again.',
    'Check type and size before the upload starts, and say the limit.',
    'Warn before the person leaves the page during an upload.',
  ],
  donts: [
    'Do not use one shared bar for the whole batch. It hides which file failed.',
    'Do not remove a failed file from the list.',
    'Do not announce every percent to screen readers.',
  ],
  codeSnippet: `import { useEffect, useRef, useState } from 'react';

type Upload = { id: string; file: File; sent: number; status: 'uploading' | 'done' | 'failed' | 'canceled' };

/** fetch() does not report upload progress, so this uses XMLHttpRequest. */
export function useUploads(url: string) {
  const [uploads, setUploads] = useState<Upload[]>([]);
  const requests = useRef(new Map<string, XMLHttpRequest>());
  const patch = (id: string, change: Partial<Upload>) =>
    setUploads((list) => list.map((u) => (u.id === id ? { ...u, ...change } : u)));

  const start = (id: string, file: File) => {
    const xhr = new XMLHttpRequest();
    requests.current.set(id, xhr);
    patch(id, { status: 'uploading', sent: 0 });
    xhr.upload.onprogress = (e) => { if (e.lengthComputable) patch(id, { sent: Math.floor((e.loaded / e.total) * 100) }); };
    // 100% sent is not done. Wait for the server to answer.
    xhr.onload = () => patch(id, xhr.status >= 200 && xhr.status < 300 ? { status: 'done', sent: 100 } : { status: 'failed' });
    xhr.onerror = xhr.ontimeout = () => patch(id, { status: 'failed' });
    xhr.onabort = () => patch(id, { status: 'canceled' });
    xhr.open('POST', url);
    xhr.setRequestHeader('Idempotency-Key', id); // a retry must not create a second file
    xhr.send(file);
  };

  const add = (files: Iterable<File>) => {
    const added = Array.from(files, (file): Upload => ({ id: crypto.randomUUID(), file, sent: 0, status: 'uploading' }));
    setUploads((list) => [...list, ...added]);
    for (const { id, file } of added) start(id, file);
  };

  useEffect(() => {
    const active = requests.current;
    return () => active.forEach((xhr) => xhr.abort());
  }, []);

  return {
    uploads, add,
    cancel: (id: string) => requests.current.get(id)?.abort(),
    retry: ({ id, file }: Upload) => start(id, file),
    remove: (id: string) => setUploads((list) => list.filter((u) => u.id !== id)),
  };
}

export function UploadRow({ upload, cancel, retry, remove }: { upload: Upload } & Omit<ReturnType<typeof useUploads>, 'uploads' | 'add'>) {
  const { id, file, sent, status } = upload;
  const stopped = status === 'failed' || status === 'canceled';
  const action = stopped ? 'Retry' : status === 'done' ? 'Remove' : 'Cancel';
  const act = () => (stopped ? retry(upload) : status === 'done' ? remove(id) : cancel(id));
  return (
    <li>
      {file.name} <span>{{ uploading: \`\${sent}%\`, done: 'Uploaded', failed: 'Upload failed', canceled: 'Canceled' }[status]}</span>
      <progress aria-label={file.name} max={100} value={sent} />
      {/* One button for the whole life of the row, so focus is never lost. */}
      <button type="button" aria-label={\`\${action} \${file.name}\`} onClick={act}>{action}</button>
    </li>
  );
}`,
  tags: ['upload', 'progress', 'files', 'retry', 'error', 'forms'],
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['saas-dashboard', 'forms-checkout', 'mobile-app', 'desktop-tool'],
  whyItWorks:
    'Uploads fail often on weak connections. When each file reports and recovers by itself, the person fixes one thing and keeps the rest, instead of starting the whole batch again.',
  implementationGuide:
    'Web: fetch does not report upload progress, so use XMLHttpRequest upload events or a resumable library such as tus-js-client. Run about three uploads at a time. iOS: a background URLSession continues when the app closes. Android: WorkManager with a progress notification.',
  accessibilityNotes:
    'The bar needs the file name as its label. Show failure with words as well as red. Put the live region on the summary and not on the bars. Buttons need a target of at least 24×24px, or 44×44px on touch screens.',
  realWorldExamples: ['Google Drive'],
};
