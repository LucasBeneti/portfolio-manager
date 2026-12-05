import { useEffect, useState } from 'react';

/**
 * Fetches a markdown file and exposes its text. Re-fetches whenever the
 * filepath changes — used to swap locale-specific content files when the
 * user switches language.
 */
export function useConvertMarkDownToText(filepath: string) {
  const [mdText, setMdText] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    setMdText('');

    fetch(filepath)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ERROR! Status: ${response?.status}`);
        }

        return response.text();
      })
      .then((text) => {
        if (!cancelled) {
          setMdText(text);
        }
      })
      .catch((error) => {
        console.error('something went wrong!', error);
      });

    return () => {
      cancelled = true;
    };
  }, [filepath]);

  return {
    text: mdText,
  };
}
