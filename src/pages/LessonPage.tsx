import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase, Lesson, Course } from '../lib/supabase';
import { useAuth } from '../lib/AuthContext';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, CheckCircle2, PlayCircle, BookOpen, ArrowLeft, Code2 } from 'lucide-react';
import { coursesData, CodingTask } from '../data/courses';

export default function LessonPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [course, setCourse] = useState<Course | null>(null);
  const [nextLesson, setNextLesson] = useState<string | null>(null);
  const [prevLesson, setPrevLesson] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [codingTask, setCodingTask] = useState<CodingTask | null>(null);

  useEffect(() => {
    if (id) {
      fetchLessonDetails();
    }
  }, [id, user]);

  async function fetchLessonDetails() {
    setLoading(true);
    // Fetch lesson
    const { data: lessonDataFromDb } = await supabase.from('lessons').select('*').eq('id', id).single();
    
    let currentLesson: Lesson | null = null;
    
    if (lessonDataFromDb) {
      currentLesson = lessonDataFromDb;
      setLesson(lessonDataFromDb);
    } else {
      // Fallback to static data
      const parts = id?.split('-lesson-');
      if (parts && parts.length === 2) {
        const courseId = parts[0];
        const lessonIndex = parseInt(parts[1]);
        const staticCourse = coursesData.find(c => c.id === courseId);
        if (staticCourse && staticCourse.modules[lessonIndex]) {
          const module = staticCourse.modules[lessonIndex];
          setCodingTask(module.coding || null);
          currentLesson = {
            id: id!,
            course_id: courseId,
            title: module.title,
            content: `${module.content}\n\n### Key Concepts\n${module.concepts.map(c => `- ${c}`).join('\n')}\n\n### Real-world Example\n${module.example}`,
            video_url: null,
            order_index: lessonIndex
          };
          setLesson(currentLesson);
        }
      }
    }

    if (currentLesson) {
      // Fetch course
      const { data: courseDataFromDb } = await supabase.from('courses').select('*').eq('id', currentLesson.course_id).single();
      if (courseDataFromDb) {
        setCourse(courseDataFromDb);
      } else {
        const staticCourse = coursesData.find(c => c.id === currentLesson?.course_id);
        if (staticCourse) {
          setCourse({
            id: staticCourse.id,
            title: staticCourse.title,
            description: staticCourse.description,
            thumbnail_url: staticCourse.thumbnail_url,
            level: staticCourse.level
          });
        }
      }

      // Fetch all lessons in course to find next/prev
      const { data: allLessonsFromDb } = await supabase
        .from('lessons')
        .select('id, order_index')
        .eq('course_id', currentLesson.course_id)
        .order('order_index', { ascending: true });
      
      if (allLessonsFromDb && allLessonsFromDb.length > 0) {
        const currentIndex = allLessonsFromDb.findIndex(l => l.id === id);
        setNextLesson(allLessonsFromDb[currentIndex + 1]?.id || null);
        setPrevLesson(allLessonsFromDb[currentIndex - 1]?.id || null);
      } else {
        // Fallback next/prev
        const staticCourse = coursesData.find(c => c.id === currentLesson?.course_id);
        if (staticCourse) {
          const currentIndex = currentLesson.order_index;
          if (currentIndex < staticCourse.modules.length - 1) {
            setNextLesson(`${currentLesson.course_id}-lesson-${currentIndex + 1}`);
          }
          if (currentIndex > 0) {
            setPrevLesson(`${currentLesson.course_id}-lesson-${currentIndex - 1}`);
          }
        }
      }
    }

    if (user && id) {
      // Check progress
      const { data: progress } = await supabase
        .from('progress')
        .select('*')
        .eq('user_id', user.id)
        .eq('lesson_id', id)
        .single();
      setIsCompleted(!!progress);
    }
    setLoading(false);
  }

  async function handleMarkComplete() {
    if (!user || !id || isCompleted) return;

    const { error } = await supabase
      .from('progress')
      .insert([{ user_id: user.id, lesson_id: id }]);

    if (!error) {
      setIsCompleted(true);
      // Update XP in profile
      await supabase.rpc('increment_xp', { user_id: user.id, amount: 10 });
    }
  }

  if (loading) return <div className="p-20 text-center text-gray-500">Loading lesson...</div>;
  if (!lesson) return <div className="p-20 text-center text-gray-500">Lesson not found.</div>;

  return (
    <div className="max-w-7xl mx-auto">
      {/* Navigation Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link
            to={`/course/${lesson.course_id}`}
            className="w-10 h-10 rounded-lg bg-white/5 border border-border flex items-center justify-center text-text-muted hover:text-white transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold">{lesson.title}</h1>
            <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold">Module 01 • Lesson {lesson.order_index + 1}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isCompleted && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-success/10 border border-success/20 text-success text-[10px] font-bold uppercase tracking-widest">
              <CheckCircle2 className="w-3.5 h-3.5" /> Completed
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Video Placeholder / Embed */}
          <div className="aspect-video rounded-2xl bg-card border border-border overflow-hidden relative group">
            {lesson.video_url ? (
              <iframe
                src={lesson.video_url}
                className="w-full h-full"
                allowFullScreen
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-text-muted">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-accent-alt/5" />
                <PlayCircle className="w-16 h-16 mb-4 text-accent fill-current group-hover:scale-110 transition-transform cursor-pointer relative z-10" />
                <span className="text-sm font-medium relative z-10">Watch Lesson Video</span>
              </div>
            )}
          </div>

          {/* Text Content */}
          <div className="p-8 rounded-2xl bg-card border border-border">
            <div className="prose prose-invert max-w-none">
              <h2 className="text-xl font-bold mb-6">Overview</h2>
              <div className="text-text-muted leading-relaxed space-y-6">
                {lesson.content.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>

          {codingTask && (
            <div className="p-8 rounded-2xl bg-[#0f0f0f] border border-accent/30">
              <div className="flex items-center gap-3 mb-6">
                <Code2 className="w-5 h-5 text-accent" />
                <h3 className="text-lg font-bold">Hands-on Coding Task</h3>
              </div>
              <p className="text-sm text-text-muted mb-8">{codingTask.question}</p>
              <div className="rounded-xl bg-black/50 p-6 font-mono text-xs text-accent mb-8 border border-border">
                {codingTask.starter_code.split('\n').map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
              <Link
                to="/playground"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-accent text-white rounded-lg font-bold text-sm hover:bg-accent/90 transition-all"
              >
                Open in Playground <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Action Card */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-sm font-bold mb-6">Lesson Progress</h3>
            <div className="space-y-6">
              {!isCompleted ? (
                <button
                  onClick={handleMarkComplete}
                  className="w-full py-3 bg-accent text-white rounded-xl font-bold text-sm hover:bg-accent/90 transition-all shadow-lg shadow-accent/20 flex items-center justify-center gap-2"
                >
                  Mark as Complete <CheckCircle2 className="w-4 h-4" />
                </button>
              ) : (
                <div className="w-full py-3 bg-success/10 border border-success/20 text-success rounded-xl font-bold text-sm flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Lesson Completed
                </div>
              )}

              <div className="flex items-center justify-between gap-4 pt-6 border-t border-border">
                {prevLesson && (
                  <Link
                    to={`/lesson/${prevLesson}`}
                    className="flex-1 py-2.5 rounded-lg bg-white/5 border border-border text-text-muted hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2 text-xs font-bold"
                  >
                    <ChevronLeft className="w-4 h-4" /> Prev
                  </Link>
                )}
                {nextLesson && (
                  <Link
                    to={`/lesson/${nextLesson}`}
                    className="flex-1 py-2.5 rounded-lg bg-white/5 border border-border text-text-muted hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2 text-xs font-bold"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Next Step */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-sm font-bold mb-6">Next Step</h3>
            {nextLesson ? (
              <Link
                to={`/lesson/${nextLesson}`}
                className="group block"
              >
                <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold mb-2">Up Next</div>
                <div className="text-sm font-bold group-hover:text-accent transition-colors mb-4">Neural Networks Fundamentals</div>
                <div className="flex items-center gap-2 text-accent text-[10px] font-bold uppercase tracking-widest">
                  Start Lesson <ChevronRight className="w-3 h-3" />
                </div>
              </Link>
            ) : (
              <Link
                to={`/quiz/${course?.id}`}
                className="w-full py-3 bg-white text-black rounded-xl font-bold text-sm hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
              >
                Take Final Quiz <ArrowLeft className="w-4 h-4 rotate-180" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
