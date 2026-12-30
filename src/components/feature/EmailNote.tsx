import { INBOX } from '../../lib/mail';

/** Shown once the visitor's email app has been opened. */
export default function EmailNote() {
  return (
    <p role="status" className="p-4 bg-peach/20 text-midnight dark:text-cream rounded-xl text-sm leading-relaxed">
      <strong>One last step:</strong> your email app should now be open with your message ready. Press Send there to reach us. If it did not open, write to{' '}
      <a href={`mailto:${INBOX}`} className="underline font-semibold break-all">{INBOX}</a>.
    </p>
  );
}
