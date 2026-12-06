const contentCache = new Map<string, Promise<string>>();

export function getMarkdown(filepath: string): Promise<string> {
  let promise = contentCache.get(filepath);
  if (!promise) {
    promise = fetch(filepath)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response?.status}`);
        }
        return response.text();
      })
      .catch((error) => {
        console.error('something went wrong!', error);
        return '';
      });
    contentCache.set(filepath, promise);
  }
  return promise;
}
