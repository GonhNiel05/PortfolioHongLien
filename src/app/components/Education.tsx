import { Award, BookOpen, Calendar } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function Education() {
  const { t } = useLanguage();
  
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl mb-4 text-gray-900 dark:text-white">
            {t("education.title")}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t("education.subtitle")}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Education */}
          <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-100 to-purple-100 dark:from-cyan-900 dark:to-purple-900 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              </div>
              <h3 className="text-2xl text-gray-900 dark:text-white">{t("education.education")}</h3>
            </div>

            <div className="space-y-6">
              <div className="border-l-4 border-cyan-600 dark:border-cyan-400 pl-6 py-2">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-gray-500 dark:text-gray-400">2023 - 2027</span>
                </div>
                <h4 className="text-lg mb-2 text-gray-900 dark:text-white">
                  {t("education.university")}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  {t("education.major")}
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  {t("education.gpa")}
                </p>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-2xl text-gray-900 dark:text-white">{t("education.achievements")}</h3>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 p-4 bg-gradient-to-r from-cyan-50 to-purple-100 dark:from-cyan-950 dark:to-purple-900 rounded-lg">
                <div className="text-2xl">🎓</div>
                <div>
                  <h4 className="mb-1 text-gray-900 dark:text-white">
                    {t("education.a2.title")}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {t("education.a2.desc")}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded-lg">
                <div className="text-2xl">💻</div>
                <div>
                  <h4 className="mb-1 text-gray-900 dark:text-white">
                    {t("education.a3.title")}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {t("education.a3.desc")}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 rounded-lg">
                <div className="text-2xl">🌟</div>
                <div>
                  <h4 className="mb-1 text-gray-900 dark:text-white">
                    {t("education.a4.title")}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {t("education.a4.desc")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}