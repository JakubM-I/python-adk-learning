import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { MarkdownReader } from "./markdown.jsx";

export const STATUS_LABELS = {
  todo: "Nie rozpoczęte",
  draft: "W trakcie",
  review: "Do sprawdzenia",
  solved: "Rozwiązane",
  needs_revision: "Do powtórki",
};

const SWITCH_STATUSES = ["draft", "review", "solved", "needs_revision"];

export const EXERCISE_LEVELS = [
  { id: "warmup", label: "Rozgrzewka" },
  { id: "medium", label: "Średnie" },
  { id: "practical", label: "Praktyczne" },
  { id: "general", label: "Pozostałe" },
];

export function sortExercisesByLevel(exercises) {
  const order = EXERCISE_LEVELS.map((level) => level.id);
  return [...exercises].sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level));
}

export function getItemStatus(statuses, answers, id) {
  if (statuses[id]) {
    return statuses[id];
  }

  return answers[id]?.trim() ? "draft" : "todo";
}

// ---------------------------------------------------------------------------
// Lewa szyna: lista ćwiczeń / pytań
// ---------------------------------------------------------------------------

export function ItemRail({ title, groups, currentId, statuses, answers, onSelect, onBack, backLabel, solvedCount, total }) {
  const percent = total > 0 ? Math.round((solvedCount / total) * 100) : 0;

  return (
    <div className="item-rail">
      <div className="item-rail-header">
        <button className="link-button muted" onClick={onBack} type="button">
          ← {backLabel}
        </button>
        <h2>{title}</h2>
        <div className="meter-row">
          <div className="meter" aria-hidden="true">
            <span className="meter-fill meter-fill-success" style={{ width: `${percent}%` }} />
          </div>
          <span>
            {solvedCount}/{total}
          </span>
        </div>
      </div>

      <nav className="item-rail-list" aria-label={title}>
        {groups.map((group) => (
          <div className="item-group" key={group.label}>
            <p className="rail-label">{group.label}</p>
            {group.items.map(({ item, index, number, label }) => {
              const status = getItemStatus(statuses, answers, item.id);
              const isActive = item.id === currentId;

              return (
                <button
                  aria-current={isActive ? "true" : undefined}
                  className={isActive ? "item-row active" : "item-row"}
                  key={item.id}
                  onClick={() => onSelect(index)}
                  title={`${label} — ${STATUS_LABELS[status]}`}
                  type="button"
                >
                  <span className={`status-dot status-dot-${status}`} aria-label={STATUS_LABELS[status]} />
                  <span className="item-number">{number}</span>
                  <span className="item-label">{label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <p className="rail-footnote">
        <kbd>J</kbd> / <kbd>K</kbd> następne / poprzednie
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Edytor odpowiedzi
// ---------------------------------------------------------------------------

function CodeEditor({ value, onChange, onSave, fileName, savedValue, monospace = true, placeholder, label }) {
  const textareaRef = useRef(null);
  const pendingSelection = useRef(null);
  const lineCount = Math.max(value.split("\n").length, 1);
  const saveState = !value.trim() ? "Puste" : value === savedValue ? "Zapisano" : "Niezapisane zmiany";

  useLayoutEffect(() => {
    if (pendingSelection.current && textareaRef.current) {
      const [start, end] = pendingSelection.current;
      textareaRef.current.setSelectionRange(start, end);
      pendingSelection.current = null;
    }
  });

  function handleKeyDown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
      event.preventDefault();
      onSave();
      return;
    }

    if (event.key !== "Tab" || !monospace) {
      return;
    }

    event.preventDefault();
    const textarea = event.currentTarget;
    const { selectionStart, selectionEnd } = textarea;
    const lineStart = value.lastIndexOf("\n", selectionStart - 1) + 1;

    if (event.shiftKey) {
      const leading = value.slice(lineStart).match(/^ {1,4}/)?.[0].length ?? 0;
      if (leading === 0) return;
      const next = value.slice(0, lineStart) + value.slice(lineStart + leading);
      pendingSelection.current = [Math.max(lineStart, selectionStart - leading), Math.max(lineStart, selectionEnd - leading)];
      onChange(next);
      return;
    }

    const next = `${value.slice(0, selectionStart)}    ${value.slice(selectionEnd)}`;
    pendingSelection.current = [selectionStart + 4, selectionStart + 4];
    onChange(next);
  }

  return (
    <section className={monospace ? "editor" : "editor editor-prose"} aria-label={label}>
      <div className="editor-bar">
        <span className="editor-file">
          {monospace ? <span className="code-lang code-lang-python" /> : null}
          {fileName}
        </span>
        <span className={`save-state save-state-${saveState === "Zapisano" ? "saved" : saveState === "Puste" ? "empty" : "dirty"}`}>
          {saveState}
        </span>
      </div>
      <div className="editor-body">
        {monospace ? (
          <div className="editor-gutter" aria-hidden="true">
            {Array.from({ length: Math.max(lineCount, 10) }, (_, index) => (
              <span key={index}>{index + 1}</span>
            ))}
          </div>
        ) : null}
        <textarea
          aria-label={label}
          onBlur={onSave}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          ref={textareaRef}
          rows={monospace ? Math.max(lineCount, 10) : Math.max(lineCount + 1, 6)}
          spellCheck="false"
          value={value}
          wrap={monospace ? "off" : "soft"}
        />
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Przełącznik statusu i pasek akcji
// ---------------------------------------------------------------------------

function StatusSwitch({ status, onChange, label }) {
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {SWITCH_STATUSES.map((value) => (
        <button
          aria-checked={status === value}
          className={status === value ? `segment active segment-${value}` : "segment"}
          key={value}
          onClick={() => onChange(value)}
          role="radio"
          type="button"
        >
          {STATUS_LABELS[value]}
        </button>
      ))}
    </div>
  );
}

function ActionBar({ canGoPrevious, canGoNext, onNavigate, currentIndex, status, onStatusChange, onReview, isReviewing, statusLabel }) {
  return (
    <footer className="action-bar">
      <button className="ghost-button" disabled={!canGoPrevious} onClick={() => onNavigate(currentIndex - 1)} type="button">
        ← Poprzednie
      </button>
      <StatusSwitch label={statusLabel} onChange={onStatusChange} status={status} />
      <div className="action-bar-end">
        <button
          className="secondary-button"
          disabled={isReviewing}
          onClick={onReview}
          onMouseDown={(event) => event.preventDefault()}
          type="button"
        >
          {isReviewing ? "Sprawdzam…" : "Sprawdź z AI"}
        </button>
        <button className="primary-button" disabled={!canGoNext} onClick={() => onNavigate(currentIndex + 1)} type="button">
          Następne →
        </button>
      </div>
    </footer>
  );
}

function LockedReveal({ unlocked, lockedText, unlockedText, summary, markdown }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!unlocked) {
    return (
      <div className="reveal reveal-locked">
        <span aria-hidden="true">🔒</span>
        <span>{lockedText}</span>
      </div>
    );
  }

  return (
    <div className={isOpen ? "reveal reveal-open" : "reveal"}>
      <div className="reveal-row">
        <span aria-hidden="true">🔓</span>
        <span className="reveal-text">{unlockedText}</span>
        <button aria-expanded={isOpen} className="link-button" onClick={() => setIsOpen((value) => !value)} type="button">
          {isOpen ? "Ukryj" : summary}
        </button>
      </div>
      {isOpen ? <MarkdownReader className="reveal-content" markdown={markdown} /> : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Ćwiczenie
// ---------------------------------------------------------------------------

export function ExerciseWorkspace({
  answer,
  currentIndex,
  exercise,
  exerciseCount,
  isReviewing,
  onAnswerSave,
  onNavigate,
  onReview,
  onStatusChange,
  status,
}) {
  const [draft, setDraft] = useState(answer);
  const [hintsOpen, setHintsOpen] = useState(false);

  useEffect(() => {
    setDraft(answer);
    setHintsOpen(false);
  }, [answer, exercise.id]);

  function save() {
    if (draft !== answer) {
      onAnswerSave(draft);
    }
  }

  return (
    <div className="mode-layout">
      <div className="mode-scroll">
        <article className="mode-content">
          <div className="mode-eyebrow">
            <span className="eyebrow">
              Ćwiczenie {exercise.number ?? currentIndex + 1} ·{" "}
              {EXERCISE_LEVELS.find((level) => level.id === exercise.level)?.label ?? exercise.level_label}
            </span>
            <span className={`chip chip-${status}`}>{STATUS_LABELS[status]}</span>
          </div>
          <h1 className="mode-title">{exercise.title}</h1>

          <dl className="definition-grid">
            {exercise.goal ? (
              <>
                <dt>Cel</dt>
                <dd>
                  <MarkdownReader markdown={exercise.goal} />
                </dd>
              </>
            ) : null}
            <dt>Zadanie</dt>
            <dd>
              <MarkdownReader markdown={exercise.description_markdown} />
            </dd>
          </dl>

          {exercise.constraints_markdown ? (
            <div className={hintsOpen ? "disclosure open" : "disclosure"}>
              <button aria-expanded={hintsOpen} className="disclosure-toggle" onClick={() => setHintsOpen((value) => !value)} type="button">
                <span>
                  <span aria-hidden="true">💡</span> Ograniczenia i wskazówki
                </span>
                <span className="muted">{hintsOpen ? "Zwiń" : "Pokaż"}</span>
              </button>
              {hintsOpen ? <MarkdownReader className="disclosure-content" markdown={exercise.constraints_markdown} /> : null}
            </div>
          ) : null}

          <CodeEditor
            fileName="solution.py"
            label="Twoje rozwiązanie"
            onChange={setDraft}
            onSave={save}
            placeholder={"# Wpisz rozwiązanie — kod, opis rozumowania albo oba.\n# Tab wstawia 4 spacje, ⌘S zapisuje."}
            savedValue={answer}
            value={draft}
          />

          <LockedReveal
            lockedText="Oczekiwany efekt odblokuje się po zapisaniu pierwszej odpowiedzi."
            markdown={exercise.expected_effect_markdown || "Brak osobnej sekcji oczekiwanego efektu."}
            summary="Pokaż oczekiwany efekt"
            unlocked={Boolean(answer.trim())}
            unlockedText="Porównaj z oczekiwanym efektem dopiero po własnej próbie."
          />
        </article>
      </div>

      <ActionBar
        canGoNext={currentIndex < exerciseCount - 1}
        canGoPrevious={currentIndex > 0}
        currentIndex={currentIndex}
        isReviewing={isReviewing}
        onNavigate={(index) => {
          save();
          onNavigate(index);
        }}
        onReview={() => onReview(draft)}
        onStatusChange={onStatusChange}
        status={status}
        statusLabel="Status ćwiczenia"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sprawdzenie wiedzy
// ---------------------------------------------------------------------------

export function KnowledgeCheckWorkspace({
  answer,
  currentIndex,
  isReviewing,
  item,
  itemCount,
  onAnswerSave,
  onNavigate,
  onReview,
  onStatusChange,
  status,
}) {
  const [draft, setDraft] = useState(answer);
  const isPredict = item.category === "predict_output";

  useEffect(() => {
    setDraft(answer);
  }, [answer, item.id]);

  function save() {
    if (draft !== answer) {
      onAnswerSave(draft);
    }
  }

  return (
    <div className="mode-layout">
      <div className="mode-scroll">
        <article className="mode-content">
          <div className="mode-eyebrow">
            <span className="eyebrow">
              Pytanie {currentIndex + 1} z {itemCount} · {item.category_label}
            </span>
            <span className={`chip chip-${status}`}>{STATUS_LABELS[status]}</span>
          </div>

          <MarkdownReader className="prompt" markdown={item.prompt_markdown} />

          <CodeEditor
            fileName={isPredict ? "przewidywanie.txt" : "Twoja odpowiedź"}
            label="Odpowiedź do pytania"
            monospace={isPredict}
            onChange={setDraft}
            onSave={save}
            placeholder={
              isPredict
                ? "Zapisz przewidywany wynik i uzasadnij go krok po kroku."
                : "Odpowiedz tak, jakbyś tłumaczył ten temat drugiej osobie."
            }
            savedValue={answer}
            value={draft}
          />

          {item.criteria_markdown ? (
            <LockedReveal
              lockedText="Kryteria dobrej odpowiedzi odblokują się po zapisaniu odpowiedzi."
              markdown={item.criteria_markdown}
              summary="Pokaż kryteria"
              unlocked={Boolean(answer.trim())}
              unlockedText="Sprawdź swoją odpowiedź z kryteriami dobrej odpowiedzi."
            />
          ) : null}
        </article>
      </div>

      <ActionBar
        canGoNext={currentIndex < itemCount - 1}
        canGoPrevious={currentIndex > 0}
        currentIndex={currentIndex}
        isReviewing={isReviewing}
        onNavigate={(index) => {
          save();
          onNavigate(index);
        }}
        onReview={() => onReview(draft)}
        onStatusChange={onStatusChange}
        status={status}
        statusLabel="Status pytania"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Prawa szyna: informacja zwrotna
// ---------------------------------------------------------------------------

export function FeedbackCard({ feedback, title, emptyText }) {
  if (!feedback) {
    return <p className="panel-empty">{emptyText}</p>;
  }

  return (
    <section className={`feedback feedback-${feedback.status}`}>
      <div className="feedback-header">
        <span className={`chip chip-${feedback.status}`}>{STATUS_LABELS[feedback.status] ?? feedback.status}</span>
        {title ? <span className="muted small">{title}</span> : null}
      </div>
      <p>{feedback.summary}</p>
      {feedback.comments?.length ? (
        <ul>
          {feedback.comments.map((comment, index) => (
            <li key={index}>{comment}</li>
          ))}
        </ul>
      ) : null}
      {feedback.next_step ? (
        <p className="feedback-next">
          <strong>Następny krok:</strong> {feedback.next_step}
        </p>
      ) : null}
    </section>
  );
}

export function SegmentReviewCard({ answers, isReviewing, itemCount, itemLabel, onReview, reviewError, reviewStatus, statuses }) {
  const answerCount = Object.values(answers).filter((answer) => answer.trim().length > 0).length;
  const counts = Object.values(statuses).reduce((acc, status) => ({ ...acc, [status]: (acc[status] ?? 0) + 1 }), {});
  const readyCount = counts.review ?? 0;

  return (
    <section className="segment-card">
      <p className="rail-label">Postęp części</p>
      <dl className="stat-grid">
        <div>
          <dt>{itemLabel}</dt>
          <dd>{itemCount}</dd>
        </div>
        <div>
          <dt>Odpowiedzi</dt>
          <dd>{answerCount}</dd>
        </div>
        <div>
          <dt>Do sprawdzenia</dt>
          <dd>{readyCount}</dd>
        </div>
        <div>
          <dt>Rozwiązane</dt>
          <dd>{counts.solved ?? 0}</dd>
        </div>
      </dl>
      <button
        className="secondary-button full"
        disabled={isReviewing || readyCount === 0}
        onClick={onReview}
        onMouseDown={(event) => event.preventDefault()}
        type="button"
      >
        {isReviewing ? "Sprawdzam…" : `Sprawdź oznaczone (${readyCount})`}
      </button>
      {readyCount === 0 ? <p className="muted small">Oznacz odpowiedzi jako „Do sprawdzenia”, aby wysłać je do recenzenta.</p> : null}
      {reviewStatus ? <p className="muted small">{reviewStatus}</p> : null}
      {reviewError ? <p className="error-text small">{reviewError}</p> : null}
    </section>
  );
}

export function ReviewSkeleton() {
  return (
    <div className="skeleton" aria-busy="true">
      <p className="muted small">Recenzent analizuje odpowiedzi…</p>
      <span style={{ width: "82%" }} />
      <span style={{ width: "95%" }} />
      <span style={{ width: "64%" }} />
    </div>
  );
}
