import React from "react";
import { Link, useLocation } from "react-router";
import { Sun, Moon } from "lucide-react";

export default function Header({
  isDark,
  setIsDark,
}: {
  isDark: boolean;
  setIsDark: (isDark: boolean) => void;
}) {
  const location = useLocation();
  const tabs = ["Home", "Blog", "Music"];
  const paths = ["/", "/blog", "/music"];

  const activeTab = paths.indexOf(location.pathname);

  return (
    <header
      className={`sticky top-0 z-50 border-b ${
        isDark
          ? "bg-surface-dark border-white/10"
          : "bg-white/95 border-black/10"
      } shadow-sm backdrop-blur`}
    >
      <div className="max-w-3xl mx-auto px-5">
        <div className="flex items-center justify-between h-14">
          <nav aria-label="Main navigation" className="flex gap-1">
            {tabs.map((tab, index) => (
              <Link
                key={tab}
                to={paths[index]}
                aria-current={activeTab === index ? "page" : undefined}
                className={`px-3 py-2 text-sm font-medium transition-colors rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  activeTab === index
                    ? `${
                        isDark
                          ? "text-primary-dark bg-white/5"
                          : "text-primary bg-black/5"
                      }`
                    : `${
                        isDark
                          ? "text-text-secondary-dark hover:text-primary-dark hover:bg-white/5"
                          : "text-text-secondary hover:text-primary hover:bg-black/5"
                      }`
                }`}
              >
                {tab}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsDark(!isDark)}
              type="button"
              aria-label={
                isDark ? "Switch to light theme" : "Switch to dark theme"
              }
              className={`p-2 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isDark
                  ? "text-text-primary-dark hover:bg-white/10"
                  : "text-text-primary hover:bg-black/5"
              }`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
