import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../context/MotionContext';
import { Check, Mail } from 'lucide-react';
import { contact } from '../content';
import { Button } from './ui/Button';

type CopyStatus = 'idle' | 'copied' | 'error';

export function CopyEmailButton() {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const timeoutRef = useRef<number | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const scheduleReset = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setStatus('idle'), 2000);
  };

  const copyFallback = () => {
    const textarea = document.createElement('textarea');
    textarea.value = contact.email;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    if (!ok) throw new Error('Copy failed');
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email);
      } else {
        copyFallback();
      }
      setStatus('copied');
    } catch {
      try {
        copyFallback();
        setStatus('copied');
      } catch {
        setStatus('error');
      }
    }
    scheduleReset();
  };

  const label = status === 'copied' ? 'Copied' : status === 'error' ? 'Copy failed' : contact.email;

  return (
    <>
      <Button variant="secondary" onClick={handleCopy} aria-label={`Copy email ${contact.email}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={status === 'copied' ? 'check' : 'mail'}
            initial={{ opacity: 0, scale: reduced ? 1 : 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reduced ? 1 : 0.6 }}
            transition={{ duration: reduced ? 0.01 : 0.15 }}
            className="inline-flex"
            aria-hidden="true"
          >
            {status === 'copied' ? (
              <Check className="h-4 w-4 text-signal" />
            ) : (
              <Mail className="h-4 w-4" />
            )}
          </motion.span>
        </AnimatePresence>
        <span className="truncate">{label}</span>
      </Button>
      <span className="sr-only" role="status" aria-live="polite">
        {status === 'copied' ? 'Email copied to clipboard' : status === 'error' ? 'Could not copy email' : ''}
      </span>
    </>
  );
}
