import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { MarkdownReader, extractToc, parseMarkdown } from "./markdown.jsx";
import {
  EXERCISE_LEVELS,
  ExerciseWorkspace,
  FeedbackCard,
  ItemRail,
  KnowledgeCheckWorkspace,
  ReviewSkeleton,
  SegmentReviewCard,
  getItemStatus,
  sortExercisesByLevel,
} from "./modes.jsx";
import "./styles.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";

const MODULE_PARTS = [
  { id: "material", label: "Materiał" },
  { id: "exercises", label: "Ćwiczenia" },
  { id: "mini_project", label: "Mini-projekt" },
  { id: "knowledge_check", label: "Sprawdzenie wiedzy" },
  { id: "summary", label: "Podsumowanie" },
];

const READER_PARTS = new Set(["material", "mini_project", "summary"]);

const EMPTY_PROGRESS = { modules: {} };
const EMPTY_MODULE_PROGRESS = {
  completed_parts: [],
  completed_sections: [],
  current_exercise: null,
  current_knowledge_check: null,
  completed_exercises: [],
  exercise_statuses: {},
  knowledge_check_statuses: {},
  notes: "",
  part_answers: {},
  mini_checks: {},
  mini_project_submission: "",
  answers: {},
  knowledge_check_answers: {},
  part_feedback: {},
  mini_project_feedback: {},
  exercise_feedback: {},
  knowledge_check_feedback: {},
};

function App() {
  const [modules, setModules] = useState([]);
  const [selectedModuleId, setSelectedModuleId] = useState("");
  const [selectedPart, setSelectedPart] = useState("material");
  const [content, setContent] = useState(null);
  const [exercises, setExercises] = useState([]);
  const [knowledgeCheckItems, setKnowledgeCheckItems] = useState([]);
  const [exercisesModuleId, setExercisesModuleId] = useState("");
  const [knowledgeModuleId, setKnowledgeModuleId] = useState("");
  const [progress, setProgress] = useState(EMPTY_PROGRESS);
  const [notesDraft, setNotesDraft] = useState("");
  const [modulesError, setModulesError] = useState("");
  const [contentError, setContentError] = useState("");
  const [exercisesError, setExercisesError] = useState("");
  const [knowledgeCheckError, setKnowledgeCheckError] = useState("");
  const [progressError, setProgressError] = useState("");
  const [progressStatus, setProgressStatus] = useState("Wczytywanie postępu");
  const [reviewStatus, setReviewStatus] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [isLoadingModules, setIsLoadingModules] = useState(true);
  const [isLoadingContent, setIsLoadingContent] = useState(false);
  const [isLoadingExercises, setIsLoadingExercises] = useState(false);
  const [isLoadingKnowledgeCheck, setIsLoadingKnowledgeCheck] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);
  const [rightTab, setRightTab] = useState("context");
  const [isLeftOpen, setIsLeftOpen] = useState(false);
  const [isRightOpen, setIsRightOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState("");
  const readerScrollRef = useRef(null);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    let isActive = true;

    async function loadModules() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/modules`);

        if (!response.ok) {
          throw new Error(`Backend odpowiedział statusem ${response.status}`);
        }

        const payload = await response.json();

        if (isActive) {
          setModules(payload);
          setModulesError("");
          setSelectedModuleId((currentModuleId) => currentModuleId || payload[0]?.id || "");
        }
      } catch (caughtError) {
        if (isActive) {
          setModulesError(caughtError instanceof Error ? caughtError.message : "Nie udało się pobrać modułów.");
        }
      } finally {
        if (isActive) {
          setIsLoadingModules(false);
        }
      }
    }

    loadModules();

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    let isActive = true;

    async function loadProgress() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/progress`);

        if (!response.ok) {
          throw new Error(`Backend odpowiedział statusem ${response.status}`);
        }

        const payload = await response.json();

        if (isActive) {
          setProgress(payload);
          setProgressError("");
          setProgressStatus("Postęp wczytany");
        }
      } catch (caughtError) {
        if (isActive) {
          setProgressError(caughtError instanceof Error ? caughtError.message : "Nie udało się pobrać postępu.");
          setProgressStatus("Postęp niedostępny");
        }
      }
    }

    loadProgress();

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedModuleId) {
      return;
    }

    let isActive = true;

    async function loadContent() {
      if (selectedPart === "exercises" || selectedPart === "knowledge_check") {
        setContent(null);
        setContentError("");
        setIsLoadingContent(false);
        return;
      }

      setIsLoadingContent(true);

      try {
        const response = await fetch(`${API_BASE_URL}/api/modules/${selectedModuleId}/content/${selectedPart}`);

        if (!response.ok) {
          throw new Error(`Backend odpowiedział statusem ${response.status}`);
        }

        const payload = await response.json();

        if (isActive) {
          setContent(payload);
          setContentError("");
        }
      } catch (caughtError) {
        if (isActive) {
          setContent(null);
          setContentError(caughtError instanceof Error ? caughtError.message : "Nie udało się pobrać treści.");
        }
      } finally {
        if (isActive) {
          setIsLoadingContent(false);
        }
      }
    }

    loadContent();

    return () => {
      isActive = false;
    };
  }, [selectedModuleId, selectedPart]);

  useEffect(() => {
    if (!selectedModuleId) {
      setKnowledgeCheckError("");
      setIsLoadingKnowledgeCheck(false);
      return;
    }

    let isActive = true;

    async function loadKnowledgeCheck() {
      setIsLoadingKnowledgeCheck(true);

      try {
        const response = await fetch(`${API_BASE_URL}/api/modules/${selectedModuleId}/knowledge-check`);

        if (!response.ok) {
          throw new Error(`Backend odpowiedział statusem ${response.status}`);
        }

        const payload = await response.json();

        if (isActive) {
          setKnowledgeCheckItems(payload.items ?? []);
          setKnowledgeModuleId(selectedModuleId);
          setKnowledgeCheckError("");
        }
      } catch (caughtError) {
        if (isActive) {
          setKnowledgeCheckItems([]);
          setKnowledgeCheckError(
            caughtError instanceof Error ? caughtError.message : "Nie udało się pobrać sprawdzenia wiedzy.",
          );
        }
      } finally {
        if (isActive) {
          setIsLoadingKnowledgeCheck(false);
        }
      }
    }

    loadKnowledgeCheck();

    return () => {
      isActive = false;
    };
  }, [selectedModuleId]);

  useEffect(() => {
    if (!selectedModuleId) {
      setExercisesError("");
      setIsLoadingExercises(false);
      return;
    }

    let isActive = true;

    async function loadExercises() {
      setIsLoadingExercises(true);

      try {
        const response = await fetch(`${API_BASE_URL}/api/modules/${selectedModuleId}/exercises`);

        if (!response.ok) {
          throw new Error(`Backend odpowiedział statusem ${response.status}`);
        }

        const payload = await response.json();

        if (isActive) {
          setExercises(sortExercisesByLevel(payload.exercises ?? []));
          setExercisesModuleId(selectedModuleId);
          setExercisesError("");
        }
      } catch (caughtError) {
        if (isActive) {
          setExercises([]);
          setExercisesError(caughtError instanceof Error ? caughtError.message : "Nie udało się pobrać ćwiczeń.");
        }
      } finally {
        if (isActive) {
          setIsLoadingExercises(false);
        }
      }
    }

    loadExercises();

    return () => {
      isActive = false;
    };
  }, [selectedModuleId]);

  const selectedModule = modules.find((module) => module.id === selectedModuleId);
  const availableParts = selectedModule?.parts ?? [];
  const partMeta = MODULE_PARTS.find((part) => part.id === selectedPart);
  const selectedModuleProgress = getModuleProgress(progress, selectedModuleId);
  const currentExerciseIndex = getCurrentExerciseIndex(exercises, selectedModuleProgress.current_exercise);
  const currentExercise = exercises[currentExerciseIndex] ?? null;
  const currentKnowledgeCheckIndex = getCurrentKnowledgeCheckIndex(
    knowledgeCheckItems,
    selectedModuleProgress.current_knowledge_check,
  );
  const currentKnowledgeCheckItem = knowledgeCheckItems[currentKnowledgeCheckIndex] ?? null;
  const currentExerciseAnswer = currentExercise ? selectedModuleProgress.answers[currentExercise.id] ?? "" : "";
  const currentKnowledgeCheckAnswer = currentKnowledgeCheckItem
    ? selectedModuleProgress.knowledge_check_answers[currentKnowledgeCheckItem.id] ?? ""
    : "";
  const currentPartAnswer = selectedModuleProgress.part_answers[selectedPart] ?? "";
  const currentMiniProjectSubmission = selectedModuleProgress.mini_project_submission ?? "";
  const currentPartFeedback = selectedModuleProgress.part_feedback[selectedPart] ?? null;
  const currentMiniProjectFeedback = selectedModuleProgress.mini_project_feedback.submission ?? null;
  const currentExerciseFeedback = currentExercise
    ? selectedModuleProgress.exercise_feedback[currentExercise.id] ?? null
    : null;
  const currentKnowledgeCheckFeedback = currentKnowledgeCheckItem
    ? selectedModuleProgress.knowledge_check_feedback[currentKnowledgeCheckItem.id] ?? null
    : null;
  const currentExerciseStatus = currentExercise
    ? selectedModuleProgress.exercise_statuses[currentExercise.id] ?? "draft"
    : "draft";
  const currentKnowledgeCheckStatus = currentKnowledgeCheckItem
    ? selectedModuleProgress.knowledge_check_statuses[currentKnowledgeCheckItem.id] ?? "draft"
    : "draft";
  const completedKnowledgeCheckCount = knowledgeCheckItems.filter(
    (item) => selectedModuleProgress.knowledge_check_statuses[item.id] === "solved",
  ).length;
  const completedAvailableParts = availableParts.filter((part) =>
    selectedModuleProgress.completed_parts.includes(part),
  );
  const progressPercent =
    availableParts.length > 0 ? Math.round((completedAvailableParts.length / availableParts.length) * 100) : 0;
  const isSelectedPartCompleted = selectedModuleProgress.completed_parts.includes(selectedPart);

  useEffect(() => {
    setNotesDraft(selectedModuleProgress.notes);
  }, [selectedModuleId, selectedModuleProgress.notes]);

  useEffect(() => {
    setReviewStatus("");
    setReviewError("");
  }, [selectedModuleId, selectedPart, currentExercise?.id, currentKnowledgeCheckItem?.id]);

  function selectModule(moduleId) {
    setSelectedModuleId(moduleId);
    setSelectedPart("material");
  }

  async function saveProgress(nextProgress) {
    setProgressStatus("Zapisywanie…");

    try {
      const response = await fetch(`${API_BASE_URL}/api/progress`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(nextProgress),
      });

      if (!response.ok) {
        throw new Error(`Backend odpowiedział statusem ${response.status}`);
      }

      const payload = await response.json();
      setProgress(payload);
      setProgressError("");
      setProgressStatus("Zapisano");
      return payload;
    } catch (caughtError) {
      setProgressError(caughtError instanceof Error ? caughtError.message : "Nie udało się zapisać postępu.");
      setProgressStatus("Błąd zapisu");
      return null;
    }
  }

  function buildNextProgress(moduleId, updater) {
    const currentModuleProgress = getModuleProgress(progress, moduleId);
    const nextModuleProgress = updater(currentModuleProgress);

    return {
      ...progress,
      modules: {
        ...(progress.modules ?? {}),
        [moduleId]: nextModuleProgress,
      },
    };
  }

  function toggleSelectedPartCompleted() {
    if (!selectedModuleId) {
      return;
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => {
      const completedParts = new Set(currentModuleProgress.completed_parts);

      if (completedParts.has(selectedPart)) {
        completedParts.delete(selectedPart);
      } else {
        completedParts.add(selectedPart);
      }

      return {
        ...currentModuleProgress,
        completed_parts: Array.from(completedParts),
      };
    });

    setProgress(nextProgress);
    saveProgress(nextProgress);
  }

  function saveNotes() {
    if (!selectedModuleId) {
      return;
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => ({
      ...currentModuleProgress,
      notes: notesDraft,
    }));

    setProgress(nextProgress);
    saveProgress(nextProgress);
  }

  function selectExercise(index) {
    const exercise = exercises[index];

    if (!selectedModuleId || !exercise) {
      return;
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => ({
      ...currentModuleProgress,
      current_exercise: exercise.id,
    }));

    setProgress(nextProgress);
    saveProgress(nextProgress);
  }

  function saveExerciseAnswer(answer) {
    if (!selectedModuleId || !currentExercise) {
      return Promise.resolve(null);
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => {
      const nextFeedback = { ...currentModuleProgress.exercise_feedback };
      delete nextFeedback[currentExercise.id];

      return {
        ...currentModuleProgress,
        current_exercise: currentExercise.id,
        answers: {
          ...currentModuleProgress.answers,
          [currentExercise.id]: answer,
        },
        exercise_feedback: nextFeedback,
        exercise_statuses: {
          ...currentModuleProgress.exercise_statuses,
          [currentExercise.id]: "draft",
        },
      };
    });

    setProgress(nextProgress);
    return saveProgress(nextProgress);
  }

  function setExerciseStatus(status) {
    if (!selectedModuleId || !currentExercise) {
      return;
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => {
      const completedExercises = new Set(currentModuleProgress.completed_exercises);

      if (status === "solved") {
        completedExercises.add(currentExercise.id);
      } else {
        completedExercises.delete(currentExercise.id);
      }

      return {
        ...currentModuleProgress,
        current_exercise: currentExercise.id,
        completed_exercises: Array.from(completedExercises),
        exercise_statuses: {
          ...currentModuleProgress.exercise_statuses,
          [currentExercise.id]: status,
        },
      };
    });

    setProgress(nextProgress);
    saveProgress(nextProgress);
  }

  function selectKnowledgeCheckItem(index) {
    const item = knowledgeCheckItems[index];

    if (!selectedModuleId || !item) {
      return;
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => ({
      ...currentModuleProgress,
      current_knowledge_check: item.id,
    }));

    setProgress(nextProgress);
    saveProgress(nextProgress);
  }

  function saveKnowledgeCheckAnswer(answer) {
    if (!selectedModuleId || !currentKnowledgeCheckItem) {
      return Promise.resolve(null);
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => {
      const nextFeedback = { ...currentModuleProgress.knowledge_check_feedback };
      delete nextFeedback[currentKnowledgeCheckItem.id];

      return {
        ...currentModuleProgress,
        current_knowledge_check: currentKnowledgeCheckItem.id,
        knowledge_check_answers: {
          ...currentModuleProgress.knowledge_check_answers,
          [currentKnowledgeCheckItem.id]: answer,
        },
        knowledge_check_feedback: nextFeedback,
        knowledge_check_statuses: {
          ...currentModuleProgress.knowledge_check_statuses,
          [currentKnowledgeCheckItem.id]: "draft",
        },
      };
    });

    setProgress(nextProgress);
    return saveProgress(nextProgress);
  }

  function savePartAnswer(partId, answer) {
    if (!selectedModuleId) {
      return Promise.resolve(null);
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => {
      const nextFeedback = { ...currentModuleProgress.part_feedback };
      delete nextFeedback[partId];

      return {
        ...currentModuleProgress,
        part_answers: {
          ...currentModuleProgress.part_answers,
          [partId]: answer,
        },
        part_feedback: nextFeedback,
      };
    });

    setProgress(nextProgress);
    return saveProgress(nextProgress);
  }

  function saveMiniProjectSubmission(submission) {
    if (!selectedModuleId) {
      return Promise.resolve(null);
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => {
      const nextFeedback = { ...currentModuleProgress.mini_project_feedback };
      delete nextFeedback.submission;

      return {
        ...currentModuleProgress,
        mini_project_submission: submission,
        mini_project_feedback: nextFeedback,
      };
    });

    setProgress(nextProgress);
    return saveProgress(nextProgress);
  }

  function setKnowledgeCheckStatus(status) {
    if (!selectedModuleId || !currentKnowledgeCheckItem) {
      return;
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => ({
      ...currentModuleProgress,
      current_knowledge_check: currentKnowledgeCheckItem.id,
      knowledge_check_statuses: {
        ...currentModuleProgress.knowledge_check_statuses,
        [currentKnowledgeCheckItem.id]: status,
      },
    }));

    setProgress(nextProgress);
    saveProgress(nextProgress);
  }

  async function reviewMaterial(answer) {
    if (!selectedModuleId) {
      return;
    }

    await savePartAnswer("material", answer);
    await postSegmentReview(`modules/${selectedModuleId}/review/material`);
  }

  async function reviewMiniProject(submission, answer) {
    if (!selectedModuleId) {
      return;
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => {
      const nextPartFeedback = { ...currentModuleProgress.part_feedback };
      const nextMiniProjectFeedback = { ...currentModuleProgress.mini_project_feedback };
      delete nextPartFeedback.mini_project;
      delete nextMiniProjectFeedback.submission;

      return {
        ...currentModuleProgress,
        mini_project_submission: submission,
        part_answers: {
          ...currentModuleProgress.part_answers,
          mini_project: answer,
        },
        part_feedback: nextPartFeedback,
        mini_project_feedback: nextMiniProjectFeedback,
      };
    });

    setProgress(nextProgress);
    await saveProgress(nextProgress);
    await postSegmentReview(`modules/${selectedModuleId}/review/mini-project`);
  }

  async function reviewExercises(answer) {
    if (!selectedModuleId || !currentExercise) {
      return;
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => {
      const nextFeedback = { ...currentModuleProgress.exercise_feedback };
      delete nextFeedback[currentExercise.id];

      return {
        ...currentModuleProgress,
        current_exercise: currentExercise.id,
        answers: {
          ...currentModuleProgress.answers,
          [currentExercise.id]: answer,
        },
        exercise_feedback: nextFeedback,
        exercise_statuses: {
          ...currentModuleProgress.exercise_statuses,
          [currentExercise.id]: "review",
        },
      };
    });

    setProgress(nextProgress);
    await saveProgress(nextProgress);
    await postSegmentReview(`modules/${selectedModuleId}/review/exercises`);
  }

  async function reviewKnowledgeCheck(answer) {
    if (!selectedModuleId || !currentKnowledgeCheckItem) {
      return;
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => {
      const nextFeedback = { ...currentModuleProgress.knowledge_check_feedback };
      delete nextFeedback[currentKnowledgeCheckItem.id];

      return {
        ...currentModuleProgress,
        current_knowledge_check: currentKnowledgeCheckItem.id,
        knowledge_check_answers: {
          ...currentModuleProgress.knowledge_check_answers,
          [currentKnowledgeCheckItem.id]: answer,
        },
        knowledge_check_feedback: nextFeedback,
        knowledge_check_statuses: {
          ...currentModuleProgress.knowledge_check_statuses,
          [currentKnowledgeCheckItem.id]: "review",
        },
      };
    });

    setProgress(nextProgress);
    await saveProgress(nextProgress);
    await postSegmentReview(`modules/${selectedModuleId}/review/knowledge-check`);
  }

  async function postSegmentReview(path) {
    setIsReviewing(true);
    setReviewStatus("Sprawdzam odpowiedzi…");
    setReviewError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/${path}`, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error(`Backend odpowiedział statusem ${response.status}`);
      }

      const payload = await response.json();
      setProgress(payload);
      setReviewStatus("Sprawdzone");
    } catch (caughtError) {
      setReviewError(caughtError instanceof Error ? caughtError.message : "Nie udało się sprawdzić odpowiedzi.");
      setReviewStatus("Błąd sprawdzania");
    } finally {
      setIsReviewing(false);
    }
  }

  // -------------------------------------------------------------------------
  // Dodatki nowego layoutu
  // -------------------------------------------------------------------------

  const isReaderPart = READER_PARTS.has(selectedPart);
  const isItemPart = selectedPart === "exercises" || selectedPart === "knowledge_check";
  const exercisesReady = exercisesModuleId === selectedModuleId;
  const knowledgeReady = knowledgeModuleId === selectedModuleId;
  const itemsReady = selectedPart === "knowledge_check" ? knowledgeReady : exercisesReady;
  const readerBlocks = useMemo(
    () => (isReaderPart && content?.markdown ? parseMarkdown(content.markdown) : []),
    [content?.markdown, isReaderPart],
  );
  const toc = useMemo(() => extractToc(readerBlocks), [readerBlocks]);
  const readingMinutes = useMemo(() => {
    const words = content?.markdown ? content.markdown.split(/\s+/).length : 0;
    return Math.max(1, Math.round(words / 180));
  }, [content?.markdown]);
  const sectionKeyPrefix = `${selectedPart}:`;
  const readSections = useMemo(
    () => new Set(selectedModuleProgress.completed_sections ?? []),
    [selectedModuleProgress.completed_sections],
  );

  const exerciseSolvedCount = exercises.filter((exercise) => selectedModuleProgress.exercise_statuses[exercise.id] === "solved").length;
  const courseTotals = modules.reduce(
    (totals, module) => {
      const moduleProgress = getModuleProgress(progress, module.id);
      totals.total += module.parts.length;
      totals.done += module.parts.filter((part) => moduleProgress.completed_parts.includes(part)).length;
      return totals;
    },
    { done: 0, total: 0 },
  );
  const coursePercent = courseTotals.total ? Math.round((courseTotals.done / courseTotals.total) * 100) : 0;
  const hasError = Boolean(modulesError || contentError || exercisesError || knowledgeCheckError || progressError);

  // Śledzenie aktywnej sekcji materiału i automatyczne oznaczanie przeczytanych.
  useEffect(() => {
    const root = readerScrollRef.current;

    if (!isReaderPart || !root || toc.length === 0) {
      setActiveSectionId("");
      return undefined;
    }

    const headings = toc.map((entry) => document.getElementById(entry.id)).filter(Boolean);

    function updateActive() {
      const rootTop = root.getBoundingClientRect().top;
      let current = headings[0]?.id ?? "";

      headings.forEach((heading) => {
        if (heading.getBoundingClientRect().top - rootTop < 140) {
          current = heading.id;
        }
      });

      if (root.scrollTop + root.clientHeight >= root.scrollHeight - 8) {
        current = headings[headings.length - 1]?.id ?? current;
      }

      setActiveSectionId(current);
    }

    updateActive();
    root.addEventListener("scroll", updateActive, { passive: true });
    return () => root.removeEventListener("scroll", updateActive);
  }, [isReaderPart, toc]);

  const saveTimer = useRef(null);

  useEffect(() => {
    if (!activeSectionId || !selectedModuleId || !isReaderPart) {
      return;
    }

    const activeIndex = toc.findIndex((entry) => entry.id === activeSectionId);
    const root = readerScrollRef.current;
    const atBottom = root ? root.scrollTop + root.clientHeight >= root.scrollHeight - 8 : false;
    const readUntil = atBottom ? toc.length : activeIndex;
    const newlyRead = toc
      .slice(0, Math.max(readUntil, 0))
      .map((entry) => `${sectionKeyPrefix}${entry.id}`)
      .filter((key) => !readSections.has(key));

    if (newlyRead.length === 0) {
      return;
    }

    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      const current = progressRef.current;
      const moduleProgress = getModuleProgress(current, selectedModuleId);
      const nextProgress = {
        ...current,
        modules: {
          ...(current.modules ?? {}),
          [selectedModuleId]: {
            ...moduleProgress,
            completed_sections: Array.from(new Set([...(moduleProgress.completed_sections ?? []), ...newlyRead])),
          },
        },
      };
      setProgress(nextProgress);
      saveProgress(nextProgress);
    }, 900);
  }, [activeSectionId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => window.clearTimeout(saveTimer.current), []);

  useEffect(() => {
    readerScrollRef.current?.scrollTo({ top: 0 });
    setIsLeftOpen(false);
  }, [selectedModuleId, selectedPart]);

  useEffect(() => {
    setRightTab("context");
  }, [selectedPart]);

  useEffect(() => {
    if (!isLeftOpen && !isRightOpen) {
      return undefined;
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsLeftOpen(false);
        setIsRightOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isLeftOpen, isRightOpen]);

  // Skróty klawiszowe J/K w ćwiczeniach i sprawdzeniu wiedzy.
  useEffect(() => {
    if (!isItemPart) {
      return undefined;
    }

    function handleKey(event) {
      const tag = event.target?.tagName;
      if (tag === "TEXTAREA" || tag === "INPUT" || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const delta = event.key === "j" ? 1 : event.key === "k" ? -1 : 0;
      if (!delta) return;

      if (selectedPart === "exercises") {
        selectExercise(currentExerciseIndex + delta);
      } else {
        selectKnowledgeCheckItem(currentKnowledgeCheckIndex + delta);
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  function saveMiniCheck(blockId, answer, question) {
    if (!selectedModuleId) {
      return;
    }

    const nextProgress = buildNextProgress(selectedModuleId, (currentModuleProgress) => {
      const miniChecks = { ...(currentModuleProgress.mini_checks ?? {}) };

      if (answer.trim()) {
        miniChecks[blockId] = { answer, question };
      } else {
        delete miniChecks[blockId];
      }

      return { ...currentModuleProgress, mini_checks: miniChecks };
    });

    setProgress(nextProgress);
    saveProgress(nextProgress);
  }

  function scrollToSection(id) {
    const root = readerScrollRef.current;
    const target = document.getElementById(id);

    if (root && target) {
      root.scrollTo({ top: target.offsetTop - 24, behavior: "smooth" });
    }

    setIsRightOpen(false);
  }

  function goToPart(partId) {
    setSelectedPart(partId);
  }

  function openNotes() {
    setRightTab("notes");
    setIsRightOpen(true);
  }

  const nextPart = MODULE_PARTS.slice(MODULE_PARTS.findIndex((part) => part.id === selectedPart) + 1).find((part) =>
    availableParts.includes(part.id),
  );

  // -------------------------------------------------------------------------
  // Grupy elementów do lewej szyny
  // -------------------------------------------------------------------------

  const exerciseGroups = useMemo(
    () =>
      EXERCISE_LEVELS.map((level) => ({
        label: level.label,
        items: exercises
          .map((item, index) => ({ item, index, number: item.number ?? index + 1, label: item.title }))
          .filter(({ item }) => item.level === level.id),
      })).filter((group) => group.items.length > 0),
    [exercises],
  );

  const knowledgeGroups = useMemo(() => {
    const groups = [];
    knowledgeCheckItems.forEach((item, index) => {
      const label = item.category_label;
      let group = groups[groups.length - 1];
      if (!group || group.label !== label) {
        group = { label, items: [] };
        groups.push(group);
      }
      group.items.push({ item, index, number: index + 1, label: firstLine(item.prompt_markdown) });
    });
    return groups;
  }, [knowledgeCheckItems]);

  // -------------------------------------------------------------------------
  // Widok
  // -------------------------------------------------------------------------

  const leftRail =
    isItemPart && itemsReady && (selectedPart === "exercises" ? exercises.length : knowledgeCheckItems.length) ? (
      selectedPart === "exercises" ? (
        <ItemRail
          answers={selectedModuleProgress.answers}
          backLabel={`Moduł ${selectedModule?.number ?? ""} · materiał`}
          currentId={currentExercise?.id}
          groups={exerciseGroups}
          onBack={() => goToPart("material")}
          onSelect={selectExercise}
          solvedCount={exerciseSolvedCount}
          statuses={selectedModuleProgress.exercise_statuses}
          title="Ćwiczenia"
          total={exercises.length}
        />
      ) : (
        <ItemRail
          answers={selectedModuleProgress.knowledge_check_answers}
          backLabel={`Moduł ${selectedModule?.number ?? ""} · materiał`}
          currentId={currentKnowledgeCheckItem?.id}
          groups={knowledgeGroups}
          onBack={() => goToPart("material")}
          onSelect={selectKnowledgeCheckItem}
          solvedCount={completedKnowledgeCheckCount}
          statuses={selectedModuleProgress.knowledge_check_statuses}
          title="Sprawdzenie wiedzy"
          total={knowledgeCheckItems.length}
        />
      )
    ) : (
      <CourseRail
        coursePercent={coursePercent}
        isLoading={isLoadingModules}
        modules={modules}
        modulesError={modulesError}
        onResume={() => goToPart("exercises")}
        onSelect={selectModule}
        progress={progress}
        resumeExerciseId={selectedModuleProgress.current_exercise}
        selectedModuleId={selectedModuleId}
      />
    );

  let rightContent = null;

  if (rightTab === "notes") {
    rightContent = (
      <NotesPanel
        error={progressError}
        moduleNumber={selectedModule?.number}
        notes={notesDraft}
        onChange={setNotesDraft}
        onSave={saveNotes}
        saved={notesDraft === selectedModuleProgress.notes}
      />
    );
  } else if (isReaderPart) {
    rightContent = (
      <TableOfContents
        activeId={activeSectionId}
        onSelect={scrollToSection}
        prefix={sectionKeyPrefix}
        readSections={readSections}
        toc={toc}
      />
    );
  } else if (selectedPart === "exercises") {
    rightContent = (
      <div className="panel-stack">
        <p className="rail-label">Ocena bieżącego ćwiczenia</p>
        {isReviewing ? (
          <ReviewSkeleton />
        ) : (
          <FeedbackCard
            emptyText="Brak oceny. Oznacz odpowiedź jako „Do sprawdzenia” albo użyj „Sprawdź z AI”."
            feedback={currentExerciseFeedback}
          />
        )}
        <SegmentReviewCard
          answers={selectedModuleProgress.answers}
          isReviewing={isReviewing}
          itemCount={exercises.length}
          itemLabel="Ćwiczenia"
          onReview={() => postSegmentReview(`modules/${selectedModuleId}/review/exercises`)}
          reviewError={reviewError}
          reviewStatus={reviewStatus}
          statuses={selectedModuleProgress.exercise_statuses}
        />
      </div>
    );
  } else if (selectedPart === "knowledge_check") {
    rightContent = (
      <div className="panel-stack">
        <p className="rail-label">Ocena bieżącego pytania</p>
        {isReviewing ? (
          <ReviewSkeleton />
        ) : (
          <FeedbackCard
            emptyText="Brak oceny. Oznacz odpowiedź jako „Do sprawdzenia” albo użyj „Sprawdź z AI”."
            feedback={currentKnowledgeCheckFeedback}
          />
        )}
        <SegmentReviewCard
          answers={selectedModuleProgress.knowledge_check_answers}
          isReviewing={isReviewing}
          itemCount={knowledgeCheckItems.length}
          itemLabel="Pytania"
          onReview={() => postSegmentReview(`modules/${selectedModuleId}/review/knowledge-check`)}
          reviewError={reviewError}
          reviewStatus={reviewStatus}
          statuses={selectedModuleProgress.knowledge_check_statuses}
        />
      </div>
    );
  }

  const contextTabLabel = isReaderPart ? "Spis treści" : "Informacja zwrotna";

  return (
    <div className={`app ${isLeftOpen ? "left-open" : ""} ${isRightOpen ? "right-open" : ""}`}>
      <aside className="rail rail-left" aria-label="Nawigacja kursu">
        {leftRail}
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="topbar-row">
            <button className="icon-button only-narrow" onClick={() => setIsLeftOpen(true)} type="button" aria-label="Pokaż listę modułów">
              ☰
            </button>
            <nav className="breadcrumbs" aria-label="Okruszki">
              {selectedModule ? (
                <>
                  <span>Moduł {selectedModule.number}</span>
                  <span aria-hidden="true">/</span>
                  <strong>{selectedModule.title}</strong>
                </>
              ) : (
                <strong>Python ADK Learning</strong>
              )}
            </nav>
            <div className="topbar-actions">
              <span className={hasError ? "save-indicator error" : "save-indicator"} role="status">
                <span className="save-dot" aria-hidden="true" />
                {hasError ? "Wymaga uwagi" : progressStatus}
              </span>
              <button
                className="ghost-button only-medium"
                onClick={() => {
                  setRightTab("context");
                  setIsRightOpen(true);
                }}
                type="button"
              >
                {contextTabLabel}
              </button>
              <button
                aria-pressed={rightTab === "notes"}
                className={rightTab === "notes" ? "toggle-button active" : "toggle-button"}
                onClick={() => (rightTab === "notes" ? setRightTab("context") : openNotes())}
                type="button"
              >
                Notatki
              </button>
            </div>
          </div>

          {selectedModule ? (
            <div className="part-tabs" role="tablist" aria-label="Części modułu">
              {MODULE_PARTS.map((part) => {
                const isAvailable = availableParts.includes(part.id);
                const isDone = selectedModuleProgress.completed_parts.includes(part.id);
                const count =
                  part.id === "exercises" && exercisesReady && exercises.length
                    ? `${exerciseSolvedCount}/${exercises.length}`
                    : part.id === "knowledge_check" && knowledgeReady && knowledgeCheckItems.length
                      ? `${completedKnowledgeCheckCount}/${knowledgeCheckItems.length}`
                      : null;

                return (
                  <button
                    aria-selected={part.id === selectedPart}
                    className={part.id === selectedPart ? "part-tab active" : "part-tab"}
                    disabled={!isAvailable}
                    key={part.id}
                    onClick={() => goToPart(part.id)}
                    role="tab"
                    type="button"
                  >
                    <span className={isDone ? "tab-check done" : "tab-check"} aria-label={isDone ? "ukończone" : undefined}>
                      {isDone ? "✓" : ""}
                    </span>
                    {part.label}
                    {count ? <span className="tab-count">{count}</span> : null}
                  </button>
                );
              })}
            </div>
          ) : null}
        </header>

        <div className="workspace">
          <main className="center" aria-busy={isLoadingContent || isLoadingExercises || isLoadingKnowledgeCheck}>
            {!selectedModule && !isLoadingModules ? (
              <div className="empty-panel">
                <h1>Brak modułów</h1>
                <p>
                  Dodaj folder zgodny ze schematem <code>modules/module-XX-short-name</code>.
                </p>
                {modulesError ? <p className="error-text">{modulesError}</p> : null}
              </div>
            ) : null}

            {selectedModule && isReaderPart ? (
              <div className="reader-scroll" ref={readerScrollRef}>
                <article className="reader">
                  {isLoadingContent ? <ReaderSkeleton /> : null}
                  {contentError ? <p className="error-text">{contentError}</p> : null}
                  {!isLoadingContent && content?.markdown ? (
                    <>
                      <p className="reader-meta">
                        {MODULE_PARTS.find((part) => part.id === selectedPart)?.label} · <code>{content.filename}</code> · ok.{" "}
                        {readingMinutes} min czytania
                      </p>
                      <MarkdownReader
                        blocks={readerBlocks}
                        className="markdown-reader"
                        miniCheck={selectedPart === "material" ? { entries: selectedModuleProgress.mini_checks, onSave: saveMiniCheck } : null}
                      />
                      {selectedPart === "material" || selectedPart === "mini_project" ? (
                        <PartWorkspacePanel
                          answer={currentPartAnswer}
                          answerFeedback={currentPartFeedback}
                          isReviewing={isReviewing}
                          miniProjectFeedback={currentMiniProjectFeedback}
                          miniProjectSubmission={currentMiniProjectSubmission}
                          onAnswerBlur={savePartAnswer}
                          onReviewMaterial={reviewMaterial}
                          onReviewMiniProject={reviewMiniProject}
                          onSubmissionBlur={saveMiniProjectSubmission}
                          partId={selectedPart}
                          reviewError={reviewError}
                          reviewStatus={reviewStatus}
                        />
                      ) : null}
                      <footer className="reader-footer">
                        <label className={isSelectedPartCompleted ? "complete-toggle checked" : "complete-toggle"}>
                          <input checked={isSelectedPartCompleted} onChange={toggleSelectedPartCompleted} type="checkbox" />
                          {isSelectedPartCompleted ? "Część ukończona" : "Oznacz część jako ukończoną"}
                        </label>
                        {nextPart ? (
                          <button className="primary-button" onClick={() => goToPart(nextPart.id)} type="button">
                            {nextPart.label} →
                          </button>
                        ) : null}
                      </footer>
                    </>
                  ) : null}
                </article>
              </div>
            ) : null}

            {selectedModule && selectedPart === "exercises" ? (
              <>
                {isLoadingExercises && !itemsReady ? <ReaderSkeleton /> : null}
                {exercisesError ? <p className="error-text pad">{exercisesError}</p> : null}
                {itemsReady && currentExercise ? (
                  <ExerciseWorkspace
                    answer={currentExerciseAnswer}
                    currentIndex={currentExerciseIndex}
                    exercise={currentExercise}
                    exerciseCount={exercises.length}
                    isReviewing={isReviewing}
                    onAnswerSave={saveExerciseAnswer}
                    onNavigate={selectExercise}
                    onReview={reviewExercises}
                    onStatusChange={setExerciseStatus}
                    status={getItemStatus(selectedModuleProgress.exercise_statuses, selectedModuleProgress.answers, currentExercise.id)}
                  />
                ) : null}
                {itemsReady && !currentExercise && !exercisesError ? (
                  <p className="empty-panel">Ten moduł nie ma jeszcze sparsowanych ćwiczeń.</p>
                ) : null}
              </>
            ) : null}

            {selectedModule && selectedPart === "knowledge_check" ? (
              <>
                {isLoadingKnowledgeCheck && !itemsReady ? <ReaderSkeleton /> : null}
                {knowledgeCheckError ? <p className="error-text pad">{knowledgeCheckError}</p> : null}
                {itemsReady && currentKnowledgeCheckItem ? (
                  <KnowledgeCheckWorkspace
                    answer={currentKnowledgeCheckAnswer}
                    currentIndex={currentKnowledgeCheckIndex}
                    isReviewing={isReviewing}
                    item={currentKnowledgeCheckItem}
                    itemCount={knowledgeCheckItems.length}
                    onAnswerSave={saveKnowledgeCheckAnswer}
                    onNavigate={selectKnowledgeCheckItem}
                    onReview={reviewKnowledgeCheck}
                    onStatusChange={setKnowledgeCheckStatus}
                    status={getItemStatus(
                      selectedModuleProgress.knowledge_check_statuses,
                      selectedModuleProgress.knowledge_check_answers,
                      currentKnowledgeCheckItem.id,
                    )}
                  />
                ) : null}
                {itemsReady && !currentKnowledgeCheckItem && !knowledgeCheckError ? (
                  <p className="empty-panel">Ten moduł nie ma jeszcze sparsowanych pytań sprawdzenia wiedzy.</p>
                ) : null}
              </>
            ) : null}
          </main>

          <aside className="rail rail-right" aria-label="Panel pomocniczy">
            <div className="rail-tabs" role="tablist">
              {[
                ["context", contextTabLabel],
                ["notes", "Notatki"],
              ].map(([id, label]) => (
                <button
                  aria-selected={rightTab === id}
                  className={rightTab === id ? "rail-tab active" : "rail-tab"}
                  key={id}
                  onClick={() => setRightTab(id)}
                  role="tab"
                  type="button"
                >
                  {label}
                </button>
              ))}
              <button className="icon-button only-medium close-drawer" onClick={() => setIsRightOpen(false)} type="button" aria-label="Zamknij panel">
                ✕
              </button>
            </div>
            <div className="rail-body">{rightContent}</div>
          </aside>
        </div>
      </div>

      <button
        aria-hidden={!(isLeftOpen || isRightOpen)}
        className="scrim"
        onClick={() => {
          setIsLeftOpen(false);
          setIsRightOpen(false);
        }}
        tabIndex={-1}
        type="button"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Komponenty pomocnicze
// ---------------------------------------------------------------------------

function CourseRail({ coursePercent, isLoading, modules, modulesError, onResume, onSelect, progress, resumeExerciseId, selectedModuleId }) {
  const resumeNumber = resumeExerciseId?.match(/\d+/)?.[0];

  return (
    <div className="course-rail">
      <div className="brand">
        <span className="brand-mark">Py</span>
        <div>
          <p className="brand-title">Python ADK</p>
          <p className="brand-subtitle">Ścieżka nauki · {formatModuleCount(modules.length)}</p>
        </div>
      </div>

      <div className="course-card">
        <div className="meter-row">
          <span className="muted small strong">Postęp kursu</span>
          <strong>{isLoading ? "…" : `${coursePercent}%`}</strong>
        </div>
        <div className="meter" aria-hidden="true">
          <span className="meter-fill" style={{ width: `${coursePercent}%` }} />
        </div>
        {resumeNumber ? (
          <button className="resume-button" onClick={onResume} type="button">
            <span>Wróć do: Ćwiczenie {resumeNumber}</span>
            <span aria-hidden="true">→</span>
          </button>
        ) : null}
      </div>

      {modulesError ? <p className="error-text small">{modulesError}</p> : null}

      <nav className="module-nav" aria-label="Moduły">
        <p className="rail-label">Moduły</p>
        {modules.map((module) => {
          const moduleProgress = getModuleProgress(progress, module.id);
          const done = module.parts.filter((part) => moduleProgress.completed_parts.includes(part)).length;
          const isActive = module.id === selectedModuleId;

          return (
            <button
              aria-current={isActive ? "page" : undefined}
              className={isActive ? "module-row active" : "module-row"}
              key={module.id}
              onClick={() => onSelect(module.id)}
              type="button"
            >
              <span className="module-number">{module.number}</span>
              <span className="module-text">
                <span className="module-title">{module.title}</span>
                <span className="module-meta">
                  {done}/{module.parts.length} części
                </span>
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function TableOfContents({ activeId, onSelect, prefix, readSections, toc }) {
  if (toc.length === 0) {
    return <p className="panel-empty">Ta część nie ma nagłówków sekcji.</p>;
  }

  const readCount = toc.filter((entry) => readSections.has(`${prefix}${entry.id}`)).length;

  return (
    <nav className="toc" aria-label="Spis treści">
      <div className="toc-header">
        <p className="rail-label">Na tej stronie</p>
        <span className="muted small">
          {readCount}/{toc.length}
        </span>
      </div>
      <ol>
        {toc.map((entry) => {
          const isRead = readSections.has(`${prefix}${entry.id}`);
          const isActive = entry.id === activeId;

          return (
            <li key={entry.id}>
              <button
                aria-current={isActive ? "location" : undefined}
                className={`toc-link level-${entry.level} ${isActive ? "active" : ""}`}
                onClick={() => onSelect(entry.id)}
                type="button"
              >
                <span className="toc-text">{entry.text}</span>
                {isRead ? (
                  <span className="toc-read" aria-label="przeczytane">
                    ✓
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function NotesPanel({ error, moduleNumber, notes, onChange, onSave, saved }) {
  return (
    <div className="notes">
      <p className="rail-label">Notatki prywatne</p>
      <p className="muted small">
        Moduł {moduleNumber} · {saved ? "zapisane" : "zapis po opuszczeniu pola"}
      </p>
      <textarea
        aria-label="Notatki do modułu"
        onBlur={onSave}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Pytania, skojarzenia, fragmenty do powrotu…"
        value={notes}
      />
      {error ? <p className="error-text small">{error}</p> : null}
    </div>
  );
}

function ReaderSkeleton() {
  return (
    <div className="skeleton reader-skeleton" aria-label="Wczytywanie treści">
      <span style={{ width: "40%", height: 28 }} />
      <span style={{ width: "92%" }} />
      <span style={{ width: "86%" }} />
      <span style={{ width: "70%" }} />
    </div>
  );
}

function PartWorkspacePanel({
  answer,
  answerFeedback,
  isReviewing,
  miniProjectSubmission,
  miniProjectFeedback,
  onAnswerBlur,
  onReviewMaterial,
  onReviewMiniProject,
  onSubmissionBlur,
  partId,
  reviewError,
  reviewStatus,
}) {
  const [answerDraft, setAnswerDraft] = useState(answer);
  const [submissionDraft, setSubmissionDraft] = useState(miniProjectSubmission);
  const isMiniProject = partId === "mini_project";

  useEffect(() => {
    setAnswerDraft(answer);
  }, [answer, partId]);

  useEffect(() => {
    setSubmissionDraft(miniProjectSubmission);
  }, [miniProjectSubmission, partId]);

  const canReviewAnswer = answerDraft.trim().length >= 4;
  const canReviewMiniProject = submissionDraft.trim().length >= 4 && canReviewAnswer;

  return (
    <section className="practice-panel" aria-label="Miejsce na odpowiedź">
      <div className="practice-header">
        <span className="practice-icon" aria-hidden="true">✎</span>
        <div>
          <p className="eyebrow">Aktywna praca</p>
          <h2>{isMiniProject ? "Rozwiązanie mini-projektu" : "Pytanie sprawdzające"}</h2>
        </div>
      </div>

      {isMiniProject ? (
        <label className="field">
          <span>Rozwiązanie do sprawdzenia</span>
          <textarea
            className="mono"
            onBlur={() => onSubmissionBlur(submissionDraft)}
            onChange={(event) => setSubmissionDraft(event.target.value)}
            placeholder="Wklej kod, opis decyzji albo ścieżkę do pliku z rozwiązaniem. Zapis po opuszczeniu pola."
            rows={12}
            spellCheck="false"
            value={submissionDraft}
          />
          <FeedbackCard feedback={miniProjectFeedback} title="Ocena mini-projektu" />
        </label>
      ) : null}

      <label className="field">
        <span>Odpowiedź na pytanie sprawdzające</span>
        <textarea
          onBlur={() => onAnswerBlur(partId, answerDraft)}
          onChange={(event) => setAnswerDraft(event.target.value)}
          placeholder="Zapisz swoją odpowiedź. Platforma przechowa ją lokalnie w postępie modułu."
          rows={6}
          value={answerDraft}
        />
        <FeedbackCard feedback={answerFeedback} title="Ocena odpowiedzi" />
      </label>

      <div className="practice-actions">
        <button
          className="primary-button"
          disabled={isReviewing || (isMiniProject ? !canReviewMiniProject : !canReviewAnswer)}
          onClick={() => (isMiniProject ? onReviewMiniProject(submissionDraft, answerDraft) : onReviewMaterial(answerDraft))}
          onMouseDown={(event) => event.preventDefault()}
          type="button"
        >
          {isReviewing ? "Sprawdzam…" : "Sprawdź z AI"}
        </button>
        {reviewStatus ? <span className="muted small">{reviewStatus}</span> : null}
      </div>
      {reviewError ? <p className="error-text small">{reviewError}</p> : null}
    </section>
  );
}

function formatModuleCount(count) {
  const lastDigit = count % 10;
  const lastTwo = count % 100;

  if (count === 1) return "1 moduł";
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwo < 12 || lastTwo > 14)) return `${count} moduły`;
  return `${count} modułów`;
}

function firstLine(markdown) {
  const line = (markdown ?? "").split("\n").find((value) => value.trim() && !value.startsWith("```")) ?? "";
  return line.replace(/[`*]/g, "").trim();
}

function getModuleProgress(progress, moduleId) {
  if (!moduleId) {
    return EMPTY_MODULE_PROGRESS;
  }

  return {
    ...EMPTY_MODULE_PROGRESS,
    ...(progress.modules?.[moduleId] ?? {}),
  };
}

function getCurrentExerciseIndex(exercises, currentExerciseId) {
  if (exercises.length === 0) {
    return -1;
  }

  const currentIndex = exercises.findIndex((exercise) => exercise.id === currentExerciseId);
  return currentIndex >= 0 ? currentIndex : 0;
}

function getCurrentKnowledgeCheckIndex(items, currentItemId) {
  if (items.length === 0) {
    return -1;
  }

  const currentIndex = items.findIndex((item) => item.id === currentItemId);
  return currentIndex >= 0 ? currentIndex : 0;
}

createRoot(document.getElementById("root")).render(<App />);
