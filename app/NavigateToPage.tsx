'use client';

import { useId, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NavigateToPage() {
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const inputId = useId();
  const errorId = useId();
  const router = useRouter();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = value.trim();

    if (!trimmed) {
      setError('Enter a bill number to continue.');
      return;
    }

    if (!/^\d+$/.test(trimmed)) {
      setError('Bill numbers only contain digits.');
      return;
    }

    setError(null);
    setIsNavigating(true);
    router.push(`/${trimmed}`);
  };

  return (
    <form onSubmit={handleSubmit} className="ticket p-6" noValidate>
      <label htmlFor={inputId} className="field-label">
        Bill number
      </label>
      <input
        id={inputId}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          if (error) setError(null);
        }}
        placeholder="e.g. 1042"
        className="field-input mt-2"
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-sm text-[var(--stamp)]">
          {error}
        </p>
      )}

      <button type="submit" className="btn-stamp mt-5" disabled={isNavigating}>
        {isNavigating && <span className="spinner" aria-hidden="true" />}
        {isNavigating ? 'Opening bill…' : 'View bill'}
      </button>
    </form>
  );
}
