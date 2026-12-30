export const INBOX = 'youthandfamilyonamission@gmail.com';

export type MailLine = [label: string, value: string];

/** Opens the visitor's own email app with the message ready to send to YAFOAM. Nothing is reported as sent. */
export function openEmail(subject: string, lines: MailLine[]): void {
  const body = lines.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`).join('\n');
  window.location.href = `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Reads every filled field of a form together with the label shown above it. */
export function readForm(form: HTMLFormElement): MailLine[] {
  const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea'));
  return fields.flatMap((field): MailLine[] => {
    const label = (field.closest('label') ?? field.parentElement?.querySelector('label'))?.textContent?.replace('*', '').trim() || field.name || 'Details';
    if (field instanceof HTMLInputElement && (field.type === 'checkbox' || field.type === 'radio')) return field.checked ? [[label, 'Yes']] : [];
    const value = field instanceof HTMLSelectElement ? (field.value ? field.options[field.selectedIndex].text : '') : field.value;
    return [[label, value]];
  });
}
