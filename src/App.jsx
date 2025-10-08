import React, { useEffect, useMemo, useRef, useState } from "react";
import SearchBar from "./components/SearchBar";
import TracksList from "./components/TracksList";
import useDebouncedValue from "./hooks/useDebouncedValue";
import { searchSongsXHR } from "./services/itunesApi";

export default function App() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 500);

  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const xhrRef = useRef(null);

  const canSearch = useMemo(() => debouncedQuery.trim().length > 0, [debouncedQuery]);

  useEffect(() => {
    if (!canSearch) {
      setTracks([]);
      setLoading(false);
      setError("");
      if (xhrRef.current) {
        try { xhrRef.current.abort(); } catch {}
        xhrRef.current = null;
      }
      return;
    }

    if (xhrRef.current) {
      try { xhrRef.current.abort(); } catch {}
    }

    setLoading(true);
    setError("");
    const { xhr, promise } = searchSongsXHR(debouncedQuery, 12);
    xhrRef.current = xhr;

    promise
      .then((results) => setTracks(results))
      .catch((e) => {
        if (e?.message === "network_error") {
          setError("Ошибка загрузки: сеть недоступна");
        } else {
          setError(`Ошибка загрузки${e?.message ? ` (${e.message})` : ""}`);
        }
        setTracks([]);
      })
      .finally(() => setLoading(false));

    return () => {
      if (xhrRef.current === xhr) {
        try { xhr.abort(); } catch {}
        xhrRef.current = null;
      }
    };
  }, [canSearch, debouncedQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (xhrRef.current) {
      try { xhrRef.current.abort(); } catch {}
    }
    const term = query.trim();
    if (!term) return;

    setTracks([]);
    setError("");
    setLoading(true);

    const { xhr, promise } = searchSongsXHR(term, 12);
    xhrRef.current = xhr;

    promise
      .then((results) => setTracks(results))
      .catch((e) => {
        if (e?.message === "network_error") {
          setError("Ошибка загрузки: сеть недоступна");
        } else {
          setError(`Ошибка загрузки${e?.message ? ` (${e.message})` : ""}`);
        }
        setTracks([]);
      })
      .finally(() => setLoading(false));
  };

  const clearInput = () => {
    setQuery("");
    setTracks([]);
    setError("");
  };

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <h1 className="title">🎵 iTunes Поиск (AJAX / XHR)</h1>
          <p className="subtitle">Ищем песни по имени артиста. Только XMLHttpRequest.</p>
        </header>

        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={handleSubmit}
          onClear={clearInput}
          loading={loading}
        />

        {loading && <div className="state">Загрузка…</div>}
        {!!error && <div className="state state--error">{error}</div>}
        {!loading && !error && canSearch && tracks.length === 0 && (
          <div className="state state--muted">Нет результатов</div>
        )}

        <TracksList tracks={tracks} />

       
      </div>
    </div>
  );
}
