import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../api";
import PageTransition from "../components/PageTransition";
import AnimatedSection from "../components/AnimatedSection";
import type { ApiResponse, SkillRecord } from "../api-types";

const API_URL = import.meta.env.VITE_API_URL || "";
const getImageUrl = (path: string) => {
  if (!path) return undefined;
  if (path.startsWith("http")) return path;
  if (path.startsWith("/uploads")) return `${API_URL}${path}`;
  return path;
};

export default function Skills() {
  const [skills, setSkills] = useState<SkillRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<ApiResponse<SkillRecord[]>>("/api/skills").then(res => setSkills(res.data.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex justify-center py-20">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-10 h-10 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full" />
    </div>
  );

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <AnimatedSection variant="fadeUp" className="text-center mb-12">
          <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-3">Skills</h2>
          <p className="text-gray-500 text-sm">Technologies and tools I work with</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((cat, idx) => (
            <AnimatedSection key={cat.id} variant="scaleUp" delay={idx * 0.08}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group h-full bg-[#001428]/80 border border-cyan-500/15 rounded-2xl p-6 text-center hover:shadow-xl hover:shadow-cyan-500/10 hover:border-cyan-500/40 transition-colors duration-500 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 transition-all duration-500"></div>
                <div className="relative">
                  {cat.icon && (
                    <motion.div className="relative inline-block mb-4" whileHover={{ rotate: [0, -5, 5, 0] }} transition={{ duration: 0.4 }}>
                      <div className="absolute inset-0 bg-cyan-400/10 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <img src={getImageUrl(cat.icon)} alt={cat.category} className="relative w-16 h-16 mx-auto rounded-xl object-cover group-hover:scale-110 transition-transform duration-300" />
                    </motion.div>
                  )}
                  <h3 className="text-lg font-semibold text-cyan-400 mb-4 group-hover:text-cyan-300 transition-colors">{cat.category}</h3>
                  <div className="flex flex-wrap justify-center gap-2">
                    {cat.items?.map((item, j) => (
                      <motion.span
                        key={j}
                        whileHover={{ scale: 1.15, boxShadow: "0 0 15px rgba(0,200,255,0.3)" }}
                        className="bg-cyan-400/10 text-cyan-300 text-xs px-3 py-1.5 rounded-full border border-cyan-500/20 hover:bg-cyan-400/25 transition-colors duration-200 cursor-default"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
