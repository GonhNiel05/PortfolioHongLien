import { Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl mb-4 text-gray-900 dark:text-white">
            {t("contact.title")}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t("contact.subtitle")}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl mb-6 text-gray-900 dark:text-white">
              {t("contact.info")}
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-100 to-purple-100 dark:from-cyan-900 dark:to-purple-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                </div>
                <div>
                  <h4 className="mb-1 text-gray-900 dark:text-white">{t("contact.email")}</h4>
                  <a
                    href="mailto:gonhniel@gmail.com"
                    className="text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400"
                  >
                    gonhniel@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h4 className="mb-1 text-gray-900 dark:text-white">{t("contact.phone")}</h4>
                  <a
                    href="tel:+84706508460"
                    className="text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400"
                  >
                    0706 508 460
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h4 className="mb-1 text-gray-900 dark:text-white">{t("contact.address")}</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    {t("contact.location")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-purple-50 dark:from-cyan-950 dark:to-purple-950 p-8 rounded-2xl">
            <h3 className="text-2xl mb-4 text-gray-900 dark:text-white">
              {t("contact.ready")}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm leading-relaxed">
              {t("contact.readyDesc")}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:gonhniel@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/80 dark:bg-gray-900/60 text-gray-800 dark:text-gray-200 border border-white/60 dark:border-gray-700 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
              >
                <Mail className="w-5 h-5" />
                {t("contact.email")}
              </a>
              <a
                href="tel:+84706508460"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/80 dark:bg-gray-900/60 text-gray-800 dark:text-gray-200 border border-white/60 dark:border-gray-700 hover:border-purple-400 hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
              >
                <Phone className="w-5 h-5" />
                {t("contact.phone")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
