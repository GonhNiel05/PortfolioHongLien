import { X, Calendar, Users, Code, Target, TrendingUp, Award } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

interface ProjectDetailModalProps {
  project: {
    title: string;
    period: string;
    role: string;
    team?: string;
    tech: string[];
    description: string;
    result: string;
    benefits: string;
    image: string;
  } | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { t } = useLanguage();
  
  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Image */}
        <div className="relative h-64 overflow-hidden rounded-t-2xl">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <h2 className="absolute bottom-6 left-6 right-6 text-3xl text-white">
            {project.title}
          </h2>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Meta Information */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-cyan-50 to-purple-50 dark:from-cyan-950 dark:to-purple-950 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-purple-600 dark:from-cyan-500 dark:to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{t("projectDetail.period")}</p>
                <p className="text-sm text-gray-900 dark:text-white">{project.period}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 rounded-xl">
              <div className="w-10 h-10 bg-purple-600 dark:bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{t("projectDetail.role")}</p>
                <p className="text-sm text-gray-900 dark:text-white">{project.role}</p>
              </div>
            </div>

            {project.team && (
              <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-950 dark:to-teal-950 rounded-xl">
                <div className="w-10 h-10 bg-green-600 dark:bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{t("projectDetail.team")}</p>
                  <p className="text-sm text-gray-900 dark:text-white">{project.team}</p>
                </div>
              </div>
            )}
          </div>

          {/* Technologies */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Code className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              <h3 className="text-lg text-gray-900 dark:text-white">{t("projectDetail.tech")}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-100 to-purple-100 dark:from-cyan-900 dark:to-purple-900 text-cyan-700 dark:text-cyan-300 rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <h3 className="text-lg text-gray-900 dark:text-white">{t("projectDetail.description")}</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Results */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
              <h3 className="text-lg text-gray-900 dark:text-white">{t("projectDetail.result")}</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {project.result}
            </p>
          </div>

          {/* Benefits */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
              <h3 className="text-lg text-gray-900 dark:text-white">{t("projectDetail.benefits")}</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {project.benefits}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
