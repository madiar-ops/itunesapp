export function searchSongsXHR(term, limit = 12) {
  const encoded = encodeURIComponent(term.trim());
  const url = `https://itunes.apple.com/search?term=${encoded}&entity=song&limit=${limit}`;

  const xhr = new XMLHttpRequest();
  xhr.responseType = "json";

  const promise = new Promise((resolve, reject) => {
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        const data = xhr.response || {};
        resolve(Array.isArray(data.results) ? data.results : []);
      } else {
        reject(new Error(`HTTP ${xhr.status}`));
      }
    };
    xhr.onerror = () => reject(new Error("network_error"));
  });

  xhr.open("GET", url, true);
  xhr.send();

  return { xhr, promise };
}
