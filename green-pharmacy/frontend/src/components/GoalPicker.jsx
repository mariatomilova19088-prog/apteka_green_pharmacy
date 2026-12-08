export default function GoalPicker({ tags, selected, onToggle, onClear }) {
  return (
    <div className="goals">
      {tags.map((t) => (
        <button
          key={t.id}
          className={selected.includes(t.slug) ? "chip active" : "chip"}
          onClick={() => onToggle(t.slug)}
          aria-pressed={selected.includes(t.slug)}
        >
          <span>{t.emoji}</span> {t.name}
        </button>
      ))}
      {selected.length > 0 && (
        <button className="chip clear" onClick={onClear}>
          ✕ Сбросить
        </button>
      )}
    </div>
  );
}
