import React from "react";

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  onClear,
  loading,
}) {
  return (
    <form className="form" onSubmit={onSubmit}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Введите артиста: eminem, queen, rihanna…"
        className="input"
        aria-label="Поиск по артисту"
      />
      {value ? (
        <button
          type="button"
          className="btn btn--secondary"
          onClick={onClear}
          aria-label="Очистить поиск"
        >
          Очистить
        </button>
      ) : null}
      <button type="submit" className="btn btn--primary" disabled={loading}>
        {loading ? "Ищу…" : "Искать"}
      </button>
    </form>
  );
}
