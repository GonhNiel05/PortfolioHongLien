import { Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Hồng Liên</h3>
            <p className="text-gray-400">
              {t("footer.description")}
            </p>
          </div>

          <div>
            <h4 className="mb-4">{t("footer.quicklinks")}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {t("nav.about")}
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-white transition-colors">
                  {t("nav.skills")}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  {t("nav.projects")}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  {t("nav.contact")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4">{t("footer.connect")}</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/GonhNiel05"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-cyan-700 hover:to-purple-700 transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/lien-tran-8596933bb"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-cyan-700 hover:to-purple-700 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:gonhniel@gmail.com"
                className="w-10 h-10 bg-gradient-to-br from-cyan-800 to-purple-800 dark:from-cyan-900 dark:to-purple-900 rounded-lg flex items-center justify-center hover:from-cyan-700 hover:to-purple-700 transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Hồng Liên. {t("footer.rights")}</p>
        </div>
      </div>
    </footer>
  );
}