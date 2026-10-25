import { ArrowLeft, ArrowRight, CheckCircle2, Clock, ListChecks } from "lucide-react";
import type { Lesson, ProgressState } from "../types/course";
import { practiceProblems } from "../data/practiceProblems";
import { LessonSection } from "./LessonSection";

interface LessonViewerProps {
  lesson: Lesson;
  lessons: Lesson[];
  progress: ProgressState;
  onBack: () => void;
  onMarkComplete: (lessonId: string) => void;
  onOpenLesson: (lessonId: string) => void;
}

export function LessonViewer({
  lesson,
  lessons,
  progress,
  onBack,
  onMarkComplete,
  onOpenLesson,
}: LessonViewerProps) {
  const currentIndex = lessons.findIndex((item) => item.id === lesson.id);
  const nextLesson = lessons[currentIndex + 1];
  const previousLesson = lessons[currentIndex - 1];
  const isComplete = progress.completedLessons.includes(lesson.id);
  const lessonProblems = practiceProblems.filter((problem) =>
    lesson.practiceProblemIds.includes(problem.id),
  );
  const attemptedLessonProblems = lessonProblems.filter((problem) =>
    progress.attemptedProblems.includes(problem.id),
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Roadmap
        </button>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={!previousLesson}
            onClick={() => previousLesson && onOpenLesson(previousLesson.id)}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Previous
          </button>
          <button
            type="button"
            onClick={() => onMarkComplete(lesson.id)}
            className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
              isComplete
                ? "bg-teal-50 text-teal-800 ring-1 ring-teal-100"
                : "bg-teal-700 text-white shadow-sm shadow-teal-900/20 hover:bg-teal-800"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {isComplete ? "Completed" : "Mark complete"}
          </button>
          <button
            type="button"
            disabled={!nextLesson}
            onClick={() => nextLesson && onOpenLesson(nextLesson.id)}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
          >
            Next
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
          Lesson {lesson.lessonNumber}
        </p>
        <div className="mt-2 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950">{lesson.title}</h1>
            <p className="mt-3 max-w-3xl text-base leading-8 text-slate-600">{lesson.summary}</p>
          </div>
          <div className="flex flex-wrap gap-2 lg:justify-end">
            <p className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-600">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {lesson.estimatedMinutes} minutes
            </p>
            <p className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-800">
              <ListChecks className="h-4 w-4" aria-hidden="true" />
              {attemptedLessonProblems}/{lessonProblems.length} practice
            </p>
          </div>
        </div>
      </header>

      <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">Learning Objectives</h2>
            <ul className="mt-4 space-y-2">
              {lesson.objectives.map((objective) => (
                <li key={objective} className="flex gap-2 text-sm leading-6 text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-teal-700" aria-hidden="true" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-lg font-semibold text-slate-950">Core Notes</h2>
            <div className="space-y-4">
              {lesson.sections.map((section, index) => (
                <LessonSection key={section.id} section={section} defaultOpen={index === 0} />
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">Worked Examples</h2>
            <div className="mt-4 space-y-4">
              {lesson.workedExamples.map((example) => (
                <article key={example.title} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <h3 className="font-semibold text-slate-900">{example.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{example.problem}</p>
                  <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm leading-6 text-slate-600">
                    {example.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <p className="mt-3 text-sm font-semibold text-teal-800">Answer: {example.answer}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">Lesson Summary</h2>
            <p className="mt-3 max-w-3xl leading-8 text-slate-600">{lesson.summary}</p>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-8 lg:self-start">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">Key Terms</h2>
            <dl className="mt-4 space-y-4">
              {lesson.keyTerms.map((term) => (
                <div key={term.term}>
                  <dt className="text-sm font-semibold text-slate-900">{term.term}</dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-600">{term.definition}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">What to Write Down</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
              {lesson.notebookSummary.map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckCircle2 className="mt-1 h-3.5 w-3.5 flex-none text-teal-700" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <ListChecks className="h-5 w-5 text-teal-700" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-slate-950">Practice Links</h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {lessonProblems.length} linked practice problems are ready in the Practice Center.
            </p>
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Attempted</span>
                <span>{attemptedLessonProblems}/{lessonProblems.length}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-teal-700"
                  style={{
                    width: `${lessonProblems.length === 0 ? 0 : Math.round((attemptedLessonProblems / lessonProblems.length) * 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
