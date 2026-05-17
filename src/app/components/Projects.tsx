import { ExternalLink, Github } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";
import { useState, type PointerEventHandler } from "react";
import { ProjectDetailModal } from "./ProjectDetailModal";

type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  demo: string;
  period: string;
  role: string;
  team?: string;
  tech: string[];
  fullDescription: string;
  result: string;
  benefits: string;
};

export function Projects() {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleCardMove: PointerEventHandler<HTMLDivElement> = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.setProperty("--card-x", `${x}px`);
    card.style.setProperty("--card-y", `${y}px`);
  };

  const handleCardLeave: PointerEventHandler<HTMLDivElement> = (event) => {
    const card = event.currentTarget;
    card.style.setProperty("--card-x", "50%");
    card.style.setProperty("--card-y", "50%");
  };
  
  const projects: Project[] = [
    {
      title: t("projects.p1.title"),
      description: t("projects.p1.desc"),
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      tags: ["Flask", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
      github: "https://github.com/GonhNiel05",
      demo: "#",
      period: t("projects.p1.period"),
      role: t("projects.p1.role"),
      tech: ["Flask", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
      fullDescription: t("projects.p1.fullDesc"),
      result: t("projects.p1.result"),
      benefits: t("projects.p1.benefits"),
    },
    {
      title: t("projects.p2.title"),
      description: t("projects.p2.desc"),
      image: "https://images.unsplash.com/photo-1555421689-d68471e189f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      tags: ["OpenCV", "ArcFace", "PyTorch", "NumPy"],
      github: "https://github.com/GonhNiel05",
      demo: "#",
      period: t("projects.p2.period"),
      role: t("projects.p2.role"),
      team: t("projects.p2.team"),
      tech: ["OpenCV", "ArcFace", "PyTorch", "NumPy"],
      fullDescription: t("projects.p2.fullDesc"),
      result: t("projects.p2.result"),
      benefits: t("projects.p2.benefits"),
    },
    {
      title: t("projects.p3.title"),
      description: t("projects.p3.desc"),
      image: "https://images.unsplash.com/photo-1586165368502-1bad197a6461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      tags: ["pygame", "tkinter", "PyTorch", "transformers"],
      github: "https://github.com/GonhNiel05",
      demo: "#",
      period: t("projects.p3.period"),
      role: t("projects.p3.role"),
      team: t("projects.p3.team"),
      tech: ["pygame", "tkinter (tk)", "Pillow", "torch", "transformers"],
      fullDescription: t("projects.p3.fullDesc"),
      result: t("projects.p3.result"),
      benefits: t("projects.p3.benefits"),
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl mb-4 text-gray-900 dark:text-white">
            {t("projects.title")}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t("projects.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedProject(project)}
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                    {t("projects.viewDetails")}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl mb-2 text-gray-900 dark:text-white line-clamp-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 3).map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-gradient-to-r from-cyan-100 to-purple-100 dark:from-cyan-900 dark:to-purple-900 text-cyan-700 dark:text-cyan-300 rounded-full text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-xs">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    <span className="text-sm">{t("projects.code")}</span>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span className="text-sm">{t("projects.demo")}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}