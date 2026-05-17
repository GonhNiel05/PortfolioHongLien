import { useLanguage } from "../contexts/LanguageContext";

export function Skills() {
  const { t } = useLanguage();
  
  const skillCategories = [
    {
      title: t("skills.data"),
      skills: [
        { name: "Python", level: 90 },
        { name: "Pandas/NumPy", level: 85 },
        { name: "Scikit-learn", level: 85 },
        { name: "PyTorch/TensorFlow", level: 80 },
        { name: "Feature Engineering", level: 80 },
        { name: "Data Analysis", level: 85 },
      ],
      color: "blue",
    },
    {
      title: t("skills.programming"),
      skills: [
        { name: "SQL", level: 85 },
        { name: "C#", level: 75 },
        { name: "Flask/REST API", level: 80 },
        { name: "MySQL/PostgreSQL", level: 80 },
        { name: "MongoDB", level: 75 },
        { name: "SQL Server", level: 80 },
      ],
      color: "green",
    },
    {
      title: t("skills.visualization"),
      skills: [
        { name: "Git/GitHub", level: 90 },
        { name: "Power BI", level: 75 },
        { name: "Docker", level: 70 },
        { name: "VS Code/PyCharm", level: 90 },
        { name: "Cursor", level: 85 },
        { name: "HTML/CSS/JS", level: 75 },
      ],
      color: "purple",
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "blue":
        return { bg: "bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-cyan-500 dark:to-purple-500", light: "bg-gradient-to-r from-cyan-100 to-purple-100 dark:from-cyan-900 dark:to-purple-900" };
      case "green":
        return { bg: "bg-green-600 dark:bg-green-500", light: "bg-green-100 dark:bg-green-900" };
      case "purple":
        return { bg: "bg-purple-600 dark:bg-purple-500", light: "bg-purple-100 dark:bg-purple-900" };
      default:
        return { bg: "bg-gray-600", light: "bg-gray-100 dark:bg-gray-900" };
    }
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl mb-4 text-gray-900 dark:text-white">
            {t("skills.title")}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t("skills.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category) => {
            const colors = getColorClasses(category.color);
            return (
              <div key={category.title} className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm">
                <h3 className="text-xl mb-6 text-gray-900 dark:text-white">
                  {category.title}
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-700 dark:text-gray-300">{skill.name}</span>
                        <span className="text-gray-500 dark:text-gray-400">{skill.level}%</span>
                      </div>
                      <div className={`w-full h-2 ${colors.light} rounded-full overflow-hidden`}>
                        <div
                          className={`h-full ${colors.bg} rounded-full transition-all duration-1000`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}