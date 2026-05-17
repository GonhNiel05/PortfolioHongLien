import { Github, Linkedin, Mail, Database, Brain, Code2, MapPin, Phone, X } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";
import { useEffect, useState, type PointerEventHandler } from "react";
import avatarUrl from "../../pic/HongLien.jpg";

export function Hero() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleHeroMove: PointerEventHandler<HTMLElement> = (event) => {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    target.style.setProperty("--spot-x", `${x}px`);
    target.style.setProperty("--spot-y", `${y}px`);
  };

  const handleHeroLeave: PointerEventHandler<HTMLElement> = (event) => {
    const target = event.currentTarget;
    target.style.setProperty("--spot-x", "50%");
    target.style.setProperty("--spot-y", "50%");
  };

  const handleAvatarMove: PointerEventHandler<HTMLDivElement> = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const xPercent = x / rect.width - 0.5;
    const yPercent = y / rect.height - 0.5;
    const rotateX = yPercent * -12;
    const rotateY = xPercent * 12;
    card.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
    card.style.setProperty("--glow-x", `${x}px`);
    card.style.setProperty("--glow-y", `${y}px`);
  };

  const handleAvatarLeave: PointerEventHandler<HTMLDivElement> = (event) => {
    const card = event.currentTarget;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--glow-x", "50%");
    card.style.setProperty("--glow-y", "50%");
  };

  return (
    <section
      className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white dark:bg-gray-900 transition-colors hero-spotlight"
      onPointerMove={handleHeroMove}
      onPointerLeave={handleHeroLeave}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 dark:from-cyan-600/10 dark:to-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-purple-400/20 to-cyan-400/20 dark:from-purple-600/10 dark:to-cyan-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-cyan-300/10 to-purple-300/10 dark:from-cyan-500/5 dark:to-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute top-20 left-10 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <div className="w-16 h-16 bg-gradient-to-br from-cyan-100 to-cyan-200 dark:from-cyan-900/50 dark:to-cyan-800/50 rounded-2xl flex items-center justify-center shadow-lg animate-bounce" style={{ animationDuration: '3s' }}>
            <Database className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
          </div>
        </div>
        <div className={`absolute top-40 right-20 transition-all duration-1000 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/50 dark:to-purple-800/50 rounded-2xl flex items-center justify-center shadow-lg animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>
            <Brain className="w-7 h-7 text-purple-600 dark:text-purple-400" />
          </div>
        </div>
        <div className={`absolute bottom-32 left-20 transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-pink-200 dark:from-pink-900/50 dark:to-pink-800/50 rounded-2xl flex items-center justify-center shadow-lg animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
            <Code2 className="w-6 h-6 text-pink-600 dark:text-pink-400" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className={`flex-1 text-center lg:text-left transition-all duration-1000 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-6 text-gray-900 dark:text-white leading-tight">
              {t("hero.greeting")} <br />
              <span className="relative inline-block mt-2">
                <span className="bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 dark:from-cyan-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                  Hồng Liên
                </span>
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600/20 to-purple-600/20 dark:from-cyan-400/20 dark:to-purple-400/20 blur-lg -z-10"></div>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t("hero.description")}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href="#contact"
                className="group px-8 py-4 bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-cyan-500 dark:to-purple-500 text-white rounded-xl hover:from-cyan-700 hover:to-purple-700 dark:hover:from-cyan-600 dark:hover:to-purple-600 transition-all inline-flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105 duration-300"
              >
                <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                {t("hero.contact")}
              </a>
              <a
                href="https://github.com/GonhNiel05"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-cyan-400 dark:hover:border-cyan-500 hover:shadow-lg transition-all inline-flex items-center gap-2 hover:scale-105 duration-300"
              >
                <Github className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/lien-tran-8596933bb"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-purple-400 dark:hover:border-purple-500 hover:shadow-lg transition-all inline-flex items-center gap-2 hover:scale-105 duration-300"
              >
                <Linkedin className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Hero Avatar */}
          <div className={`flex-1 max-w-lg transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-500 via-sky-500 to-amber-400 dark:from-teal-400 dark:via-sky-400 dark:to-amber-300 rounded-3xl opacity-30 group-hover:opacity-60 blur-2xl transition-opacity duration-500 animate-gradient bg-[length:200%_auto]"></div>

              <button
                type="button"
                className="relative avatar-tilt rounded-3xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-white/60 dark:border-gray-700 p-6 shadow-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                onPointerMove={handleAvatarMove}
                onPointerLeave={handleAvatarLeave}
                onClick={() => setIsProfileOpen(true)}
                aria-label={t("profile.open")}
              >
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-teal-400 to-amber-300 opacity-70 blur-md"></div>
                    <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-white/80 dark:border-gray-800">
                      <ImageWithFallback
                        src={avatarUrl}
                        alt={t("hero.avatarAlt")}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-gray-500 dark:text-gray-400">
                      {t("hero.role")}
                    </p>
                    <h3 className="text-2xl mt-2 text-gray-900 dark:text-white">Hồng Liên</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                      {t("hero.location")}
                    </p>
                  </div>
                </div>

                <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-sm font-medium">{t("hero.status")}</span>
                </div>
              </button>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-sky-400 to-teal-500 dark:from-sky-500 dark:to-teal-600 rounded-full opacity-20 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-tr from-amber-300 to-rose-300 dark:from-amber-400 dark:to-rose-400 rounded-full opacity-20 group-hover:scale-110 transition-transform duration-500"></div>
            </div>
          </div>
        </div>
      </div>

      {isProfileOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setIsProfileOpen(false)}
        >
          <div
            className="w-full max-w-3xl rounded-3xl bg-white dark:bg-gray-900 border border-white/70 dark:border-gray-700 shadow-2xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-title"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-gray-500 dark:text-gray-400">
                  {t("profile.subtitle")}
                </p>
                <h3 id="profile-title" className="text-2xl text-gray-900 dark:text-white">
                  {t("profile.title")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsProfileOpen(false)}
                className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label={t("profile.close")}
              >
                <X className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
            </div>

            <div className="p-6 grid md:grid-cols-[200px_1fr] gap-6">
              <div className="relative">
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-teal-400/40 to-amber-300/40 blur-xl"></div>
                <div className="relative w-full aspect-square rounded-3xl overflow-hidden border-2 border-white/80 dark:border-gray-800">
                  <ImageWithFallback
                    src={avatarUrl}
                    alt={t("hero.avatarAlt")}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-gray-500 dark:text-gray-400">
                    {t("hero.role")}
                  </p>
                  <h4 className="text-2xl text-gray-900 dark:text-white mt-2">Hồng Liên</h4>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 mt-2">
                    <MapPin className="w-4 h-4" />
                    {t("hero.location")}
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {t("profile.about")}
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800">
                    <Mail className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{t("profile.email")}</p>
                      <p className="text-sm text-gray-900 dark:text-white">gonhniel@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800">
                    <Phone className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{t("profile.phone")}</p>
                      <p className="text-sm text-gray-900 dark:text-white">0706 508 460</p>
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-sm font-medium">{t("hero.status")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}