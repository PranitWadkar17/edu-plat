import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, Course } from '../lib/supabase';
import { useAuth } from '../lib/AuthContext';
import { motion } from 'motion/react';
import { BookOpen, Trophy, Clock, ChevronRight, Star, BarChart3, PlayCircle, Zap, Brain, Code2 } from 'lucide-react';
import { coursesData } from '../data/courses';

export default function Dashboard() {
  const { user, profile } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  async function fetchDashboardData() {
    setLoading(true);
    // Fetch all courses
    const { data: coursesDataFromDb } = await supabase.from('courses').select('*');
    
    if (coursesDataFromDb && coursesDataFromDb.length > 0) {
      setCourses(coursesDataFromDb);
    } else {
      // Fallback to static data if DB is empty
      const mappedCourses: Course[] = coursesData.map(c => ({
        id: c.id,
        title: c.title,
        description: c.description,
        thumbnail_url: c.thumbnail_url,
        level: c.level
      }));
      setCourses(mappedCourses);
    }

    // Fetch user enrollments
    const { data: enrollmentsData } = await supabase
      .from('enrollments')
      .select('course_id')
      .eq('user_id', user?.id);
    
    if (enrollmentsData && enrollmentsData.length > 0) {
      setEnrolledCourses(enrollmentsData.map(e => e.course_id));
    } else {
      // For demo purposes, if no enrollments, show some as enrolled from static data
      setEnrolledCourses(['ml-mastery', 'data-science-fundamentals']);
    }
    setLoading(false);
  }

  const stats = [
    { label: 'Courses Enrolled', value: enrolledCourses.length, icon: BookOpen, color: 'text-accent' },
    { label: 'Total XP', value: profile?.xp || 0, icon: Trophy, color: 'text-accent-alt' },
    { label: 'Learning Hours', value: '12.4', icon: Clock, color: 'text-success' },
    { label: 'Skill Level', value: 'Beginner', icon: BarChart3, color: 'text-accent' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-card border border-border"
          >
            <stat.icon className={`w-5 h-5 ${stat.color} mb-4`} />
            <div className="text-2xl font-bold mb-1">{stat.value}</div>
            <div className="text-text-muted text-[10px] uppercase tracking-wider font-bold">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Continue Learning Banner */}
      {enrolledCourses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 p-8 rounded-2xl bg-gradient-to-r from-accent/10 to-accent-alt/10 border border-accent/20 relative overflow-hidden group"
        >
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-accent" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-accent">Continue Learning</span>
              </div>
              <h2 className="text-2xl font-bold mb-3">Machine Learning Mastery</h2>
              <p className="text-text-muted text-sm max-w-xl mb-6">
                You were learning about <span className="text-white font-medium">Decision Trees</span>. You're 50% through the course!
              </p>
              <div className="flex items-center gap-4">
                <Link
                  to="/lesson/ml-mastery-lesson-1"
                  className="px-6 py-2.5 bg-accent text-white rounded-lg font-bold text-sm hover:bg-accent/90 transition-all flex items-center gap-2"
                >
                  Resume Lesson <PlayCircle className="w-4 h-4" />
                </Link>
                <div className="text-[10px] text-text-muted font-bold uppercase tracking-widest">
                  Next: Supervised vs Unsupervised
                </div>
              </div>
            </div>
            <div className="w-full md:w-64 h-2 bg-white/5 rounded-full overflow-hidden border border-border relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '50%' }}
                className="h-full bg-accent"
              />
              <div className="absolute top-4 right-0 text-[10px] font-bold text-accent">50% COMPLETE</div>
            </div>
          </div>
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-accent/5 blur-3xl rounded-full group-hover:bg-accent/10 transition-colors" />
        </motion.div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Course List */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Your Courses</h2>
            <Link to="/courses" className="text-accent text-xs font-bold hover:underline flex items-center gap-1">
              Browse All <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map(i => (
                <div key={i} className="h-64 bg-card rounded-2xl animate-pulse border border-border" />
              ))}
            </div>
          ) : enrolledCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {courses.filter(c => enrolledCourses.includes(c.id)).map((course) => (
                <div key={course.id}>
                  <CourseCard course={course} isEnrolled />
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 rounded-2xl bg-card border border-dashed border-border text-center">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-6 h-6 text-text-muted" />
              </div>
              <h3 className="text-lg font-bold mb-2">No courses yet</h3>
              <p className="text-text-muted text-sm mb-8 max-w-xs mx-auto">
                You haven't enrolled in any courses. Start your learning journey today!
              </p>
              <Link
                to="/courses"
                className="px-8 py-3 bg-accent text-white rounded-lg font-bold hover:bg-accent/90 transition-colors inline-block"
              >
                Explore Courses
              </Link>
            </div>
          )}

          {/* Recommended Courses */}
          <div className="pt-4">
            <h2 className="text-lg font-semibold mb-6">Recommended for You</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {courses.filter(c => !enrolledCourses.includes(c.id)).slice(0, 2).map((course) => (
                <div key={course.id}>
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Daily Challenge */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-accent/20 to-accent-alt/20 border border-accent/30 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-4 h-4 text-accent fill-current" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-accent">Daily Challenge</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Spam Classifier Master</h3>
              <p className="text-text-muted text-xs mb-6 leading-relaxed">
                Correctly classify 10 messages in a row to earn a "Sharp Eye" badge and 50 XP.
              </p>
              <Link
                to="/game"
                className="w-full py-2.5 bg-white text-black rounded-lg font-bold text-sm text-center block hover:bg-gray-100 transition-colors"
              >
                Start Challenge
              </Link>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-accent/10 blur-2xl rounded-full" />
          </div>

          {/* Recent Activity */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-sm font-bold mb-6">Recent Activity</h3>
            <div className="space-y-6">
              {[
                { action: 'Completed Lesson', target: 'What is AI?', time: '2 hours ago' },
                { action: 'Passed Quiz', target: 'AI Fundamentals', time: 'Yesterday' },
                { action: 'Joined Course', target: 'Intro to ML', time: '2 days ago' },
              ].map((activity, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">{activity.action}</div>
                    <div className="text-[10px] text-text-muted mb-1">{activity.target}</div>
                    <div className="text-[9px] text-text-muted/50 uppercase font-bold">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-sm font-bold mb-6">Your Badges</h3>
            <div className="grid grid-cols-4 gap-4">
              {[
                { name: 'Fast Learner', icon: Zap, color: 'text-yellow-500' },
                { name: 'Quiz Master', icon: Brain, color: 'text-accent' },
                { name: 'Early Bird', icon: Clock, color: 'text-success' },
                { name: 'Top Scorer', icon: Trophy, color: 'text-accent-alt' },
              ].map((badge, i) => (
                <div key={i} className="group relative">
                  <div className="aspect-square rounded-xl bg-white/5 border border-border flex items-center justify-center hover:bg-white/10 transition-all cursor-help">
                    <badge.icon className={`w-6 h-6 ${badge.color}`} />
                  </div>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-bg border border-border rounded text-[8px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20">
                    {badge.name}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Coding Playground Link */}
          <Link
            to="/playground"
            className="p-6 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-between group hover:bg-accent/20 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Code2 className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="text-sm font-bold">Coding Playground</div>
                <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold">Run Python in Browser</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-accent" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function CourseCard({ course, isEnrolled = false }: { course: Course, isEnrolled?: boolean }) {
  const staticCourse = coursesData.find(c => c.id === course.id);
  const lessonCount = staticCourse?.modules.length || 12;
  const progress = staticCourse?.progress || 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group rounded-2xl bg-card border border-border overflow-hidden hover:border-accent/50 transition-all"
    >
      <div className="aspect-video relative overflow-hidden">
        <img
          src={course.thumbnail_url || `https://picsum.photos/seed/${course.id}/800/450`}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 px-2 py-0.5 bg-bg/80 backdrop-blur-md rounded text-[9px] font-bold uppercase tracking-wider border border-border">
          {course.level}
        </div>
        {isEnrolled && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-accent"
            />
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-base font-bold mb-1.5 group-hover:text-accent transition-colors">{course.title}</h3>
        <p className="text-text-muted text-xs mb-5 line-clamp-2 leading-relaxed">{course.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-[10px] text-text-muted font-bold uppercase tracking-wider">
            <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {lessonCount} Lessons</span>
            {isEnrolled && <span className="text-accent">{progress}% Complete</span>}
          </div>
          <Link
            to={`/course/${course.id}`}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              isEnrolled 
                ? 'bg-accent text-white hover:bg-accent/90' 
                : 'bg-white/5 text-white hover:bg-white/10 border border-border'
            }`}
          >
            {isEnrolled ? 'Resume' : 'Details'}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
