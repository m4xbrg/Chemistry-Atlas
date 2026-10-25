import { useMemo, useState } from "react";
import { Dashboard } from "./components/Dashboard";
import { FormulaSheet } from "./components/FormulaSheet";
import { Glossary } from "./components/Glossary";
import { InteractiveTools } from "./components/InteractiveTools";
import { Layout } from "./components/Layout";
import { LessonViewer } from "./components/LessonViewer";
import { PracticeCenter } from "./components/PracticeCenter";
import { Roadmap } from "./components/Roadmap";
import { availableLessons, courseUnits } from "./data/courseData";
import { useProgress } from "./hooks/useProgress";

export type AppView = "dashboard" | "roadmap" | "lesson" | "practice" | "tools" | "formulas" | "glossary";

export default function App() {
  const [activeView, setActiveView] = useState<AppView>("dashboard");
  const {
    progress,
    markLessonComplete,
    recordProblemAttempt,
    setCurrentLesson,
  } = useProgress();

  const selectedLesson = useMemo(
    () =>
      availableLessons.find((lesson) => lesson.id === progress.currentLessonId) ??
      availableLessons[0],
    [progress.currentLessonId],
  );

  const openLesson = (lessonId: string) => {
    const lesson = availableLessons.find((item) => item.id === lessonId);
    if (!lesson) {
      return;
    }

    setCurrentLesson(lesson.id, lesson.unitId);
    setActiveView("lesson");
  };

  return (
    <Layout activeView={activeView} onNavigate={setActiveView} progress={progress}>
      {activeView === "dashboard" && (
        <Dashboard
          units={courseUnits}
          progress={progress}
          onNavigate={setActiveView}
          onContinue={() => openLesson(selectedLesson.id)}
        />
      )}
      {activeView === "roadmap" && <Roadmap units={courseUnits} onOpenLesson={openLesson} />}
      {activeView === "lesson" && (
        <LessonViewer
          lesson={selectedLesson}
          lessons={availableLessons}
          progress={progress}
          onBack={() => setActiveView("roadmap")}
          onMarkComplete={markLessonComplete}
          onOpenLesson={openLesson}
        />
      )}
      {activeView === "practice" && (
        <PracticeCenter
          units={courseUnits}
          progress={progress}
          onRecordAttempt={recordProblemAttempt}
        />
      )}
      {activeView === "tools" && <InteractiveTools />}
      {activeView === "formulas" && <FormulaSheet />}
      {activeView === "glossary" && <Glossary />}
    </Layout>
  );
}
