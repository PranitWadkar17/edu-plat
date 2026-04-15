import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase, Course, Lesson } from '../lib/supabase';
import { useAuth } from '../lib/AuthContext';
import { motion } from 'motion/react';
import { Play, CheckCircle2, Lock, ChevronRight, BookOpen, Clock, BarChart, Youtube, Gamepad2 } from 'lucide-react';
import { coursesData, YouTubeRecommendation, MiniGame } from '../data/courses';

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState<YouTubeRecommendation[]>([]);
  const [miniGame, setMiniGame] = useState<MiniGame | null>(null);

  useEffect(() => {
    if (id) {
      fetchCourseDetails();
    }
  }, [id, user]);

  async function fetchCourseDetails() {
    setLoading(true);
    
    const staticCourse = coursesData.find(c => c.id === id);
    if (staticCourse) {
      setRecommendations(staticCourse.youtube_recommendations || []);
      // Find first module with a mini-game
      const game = staticCourse.modules.find(m => m.mini_game)?.mini_game;
      setMiniGame(game || null);
    }

    // Fetch course
    const { data: courseDataFromDb } = await supabase.from('courses').select('*').eq('id', id).single();
    
    if (courseDataFromDb) {
      setCourse(courseDataFromDb);
    } else {
      // Fallback to static data
      const staticCourse = coursesData.find(c => c.id === id);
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

    // Fetch lessons
    const { data: lessonsDataFromDb } = await supabase
      .from('lessons')
      .select('*')
      .eq('course_id', id)
      .order('order_index', { ascending: true });
    
    if (lessonsDataFromDb && lessonsDataFromDb.length > 0) {
      setLessons(lessonsDataFromDb);
    } else {
      // Fallback to static lessons
      const staticCourse = coursesData.find(c => c.id === id);
      if (staticCourse) {
        const mappedLessons: Lesson[] = staticCourse.modules.map((m, i) => ({
          id: `${id}-lesson-${i}`,
          course_id: id!,
          title: m.title,
          content: m.content,
          video_url: null,
          order_index: i
        }));
        setLessons(mappedLessons);
      }
    }

    if (user) {
      // Check enrollment
      const { data: enrollment } = await supabase
        .from('enrollments')
        .select('*')
        .eq('user_id', user.id)
        .eq('course_id', id)
        .single();
      
      if (enrollment) {
        setIsEnrolled(true);
      } else {
        // For demo, if it's one of our demo courses, mark as enrolled
        if (id === 'ml-mastery' || id === 'data-science-fundamentals') {
          setIsEnrolled(true);
        }
      }

      // Fetch progress
      const { data: progress } = await supabase
        .from('progress')
        .select('lesson_id')
        .eq('user_id', user.id);
      if (progress) setCompletedLessons(progress.map(p => p.lesson_id));
    }
    setLoading(false);
  }

  async function handleEnroll() {
    if (!user) {
      navigate('/login');
      return;
    }

    const { error } = await supabase
      .from('enrollments')
      .insert([{ user_id: user.id, course_id: id }]);

    if (!error) {
      setIsEnrolled(true);
    }
  }

  if (loading) return <div className="p-20 text-center text-gray-500">Loading course...</div>;
  if (!course) return <div className="p-20 text-center text-gray-500">Course not found.</div>;

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Header */}
      <div className="relative h-[400px] overflow-hidden rounded-2xl border border-border mb-12">
        <img
          src={course.thumbnail_url || `https://picsum.photos/seed/${course.id}/1920/1080`}
          alt={course.title}
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="px-2.5 py-1 bg-accent/20 text-accent text-[10px] font-bold uppercase tracking-widest rounded border border-accent/30">
                  {course.level}
                </span>
                <div className="flex items-center gap-4 text-[10px] text-text-muted font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {lessons.length} Lessons</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 4.5h Total</span>
                </div>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-6 max-w-3xl leading-tight">{course.title}</h1>
              <p className="text-text-muted text-base max-w-2xl mb-8 leading-relaxed">
                {course.description}
              </p>
              
              {!isEnrolled ? (
                <button
                  onClick={handleEnroll}
                  className="px-8 py-3 bg-accent text-white rounded-lg font-bold hover:bg-accent/90 transition-all flex items-center gap-2 shadow-lg shadow-accent/20"
                >
                  Enroll Now <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex items-center gap-4">
                  <div className="px-5 py-2.5 bg-white/5 border border-border rounded-lg text-text-muted text-sm font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" /> Enrolled
                  </div>
                  <Link
                    to={`/lesson/${lessons[0]?.id}`}
                    className="px-6 py-2.5 bg-accent text-white rounded-lg font-bold hover:bg-accent/90 transition-all flex items-center gap-2"
                  >
                    Resume Learning <Play className="w-3 h-3 fill-current" />
                  </Link>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Lesson List */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-lg font-semibold mb-6">Course Curriculum</h2>
            {lessons.map((lesson, index) => {
              const isCompleted = completedLessons.includes(lesson.id);
              const isLocked = !isEnrolled && index > 0;

              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`group p-4 rounded-xl border transition-all flex items-center gap-5 ${
                    isLocked 
                      ? 'bg-white/[0.01] border-border opacity-50 cursor-not-allowed' 
                      : 'bg-card border-border hover:border-accent/50 cursor-pointer'
                  }`}
                  onClick={() => !isLocked && navigate(`/lesson/${lesson.id}`)}
                >
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 font-mono text-text-muted text-sm group-hover:text-accent transition-colors">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold mb-0.5 flex items-center gap-2">
                      {lesson.title}
                      {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-success" />}
                    </h3>
                    <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold flex items-center gap-3">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 15 mins</span>
                      <span className="w-1 h-1 rounded-full bg-border" />
                      <span className="flex items-center gap-1"><BarChart className="w-3 h-3" /> Video + Reading</span>
                    </div>
                  </div>
                  <div>
                    {isLocked ? (
                      <Lock className="w-4 h-4 text-text-muted/50" />
                    ) : (
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-sm font-bold mb-6">What you'll learn</h3>
              <ul className="space-y-4">
                {[
                  "Core concepts of Artificial Intelligence",
                  "Understanding Neural Networks",
                  "Supervised vs Unsupervised Learning",
                  "Real-world AI applications",
                  "Ethical considerations in AI"
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-xs text-text-muted">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-sm font-bold mb-6">Instructor</h3>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-alt" />
                <div>
                  <div className="text-sm font-bold">Dr. Aura Intelligence</div>
                  <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold">AI Research Scientist</div>
                </div>
              </div>
            </div>

            {miniGame && (
              <div className="p-6 rounded-2xl bg-accent/10 border border-accent/20">
                <div className="flex items-center gap-2 mb-4">
                  <Gamepad2 className="w-4 h-4 text-accent" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-accent">Interactive Game</span>
                </div>
                <h3 className="text-sm font-bold mb-2">{miniGame.title}</h3>
                <p className="text-[10px] text-text-muted mb-4 leading-relaxed">{miniGame.description}</p>
                <Link
                  to="/game"
                  className="w-full py-2 bg-accent text-white rounded-lg text-[10px] font-bold text-center block hover:bg-accent/90 transition-colors"
                >
                  Play Game
                </Link>
              </div>
            )}

            {recommendations.length > 0 && (
              <div className="p-6 rounded-2xl bg-card border border-border">
                <div className="flex items-center gap-2 mb-6">
                  <Youtube className="w-4 h-4 text-red-500" />
                  <h3 className="text-sm font-bold">Recommended Videos</h3>
                </div>
                <div className="space-y-4">
                  {recommendations.map((video, i) => (
                    <a
                      key={i}
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 group"
                    >
                      <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-red-500/10 transition-colors">
                        <Play className="w-3 h-3 text-text-muted group-hover:text-red-500" />
                      </div>
                      <div className="text-[11px] font-medium leading-tight group-hover:text-accent transition-colors">
                        {video.title}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
  );
}
