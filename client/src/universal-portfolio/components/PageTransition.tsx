import { AnimatePresence, motion } from "framer-motion";
import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import LoadingPage from "./LoadingPage";
import { useMotionSettings } from "./MotionProvider";

const HomePage = lazy(() => import("../pages/HomePage"));
const AboutPage = lazy(() => import("../pages/AboutPage"));
const SkillsPage = lazy(() => import("../pages/SkillsPage"));
const ExperiencePage = lazy(() => import("../pages/ExperiencePage"));
const ExperienceDetailPage = lazy(() => import("../pages/ExperienceDetailPage"));
const ProjectsPage = lazy(() => import("../pages/ProjectsPage"));
const ProjectDetailPage = lazy(() => import("../pages/ProjectDetailPage"));
const CertificationsPage = lazy(() => import("../pages/CertificationsPage"));
const CertificationDetailPage = lazy(() => import("../pages/CertificationDetailPage"));
const AdminEdit = lazy(() => import("../../pages/AdminEdit"));
const AchievementsPage = lazy(() => import("../pages/AchievementsPage"));
const ContactPage = lazy(() => import("../pages/ContactPage"));
const EducationPage = lazy(() => import("../pages/EducationPage"));
const ResumePage = lazy(() => import("../pages/ResumePage"));
const SearchPage = lazy(() => import("../pages/SearchPage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));
const AdminLogin = lazy(() => import("../../pages/AdminLogin"));
const AdminDashboard = lazy(() => import("../../pages/AdminDashboard"));

export default function PageTransition() {
  const location = useLocation();
  const { enabled } = useMotionSettings();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={enabled ? { opacity: 0, y: 12, scale: 1.015, filter: "blur(5px)" } : false}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        exit={enabled ? { opacity: 0, y: -10, scale: 0.985, filter: "blur(5px)" } : { opacity: 1 }}
        transition={{ duration: enabled ? 0.17 : 0, ease: "easeOut" }}
      >
        <Suspense fallback={<LoadingPage />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/internships" element={<ExperiencePage />} />
            <Route path="/experience/:slug" element={<ExperienceDetailPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
            <Route path="/certifications/:slug" element={<CertificationDetailPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/edit/:section/:id" element={<AdminEdit />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}
