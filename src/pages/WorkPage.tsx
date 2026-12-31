import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useLanguage, type Locale } from "../i18n/LanguageProvider";
import { STRINGS } from "../i18n/strings";
import { projectDescription, projectName } from "../i18n/projectLocale";
import { WORK_PAGE_PROJECTS, GATED_PROJECTS, type Project } from "../data/projects";
import { useUnlock } from "../state/UnlockProvider";

function ProjectCard({
  p,
  locale,
  t,
}: {
  p: Project;
  locale: Locale;
  t: (typeof STRINGS)["en"];
}) {
  return (
    <li>
      <article className="project-card">
        <Link
          className={`project-media project-media--${p.mediaTone}${
            p.coverSrc ? " project-media--cover-only" : ""
          }`}
          to={`/work/${p.slug}`}
          aria-label={`${projectName(p, locale)} — ${t.openProjectAria}`}
        >
          {p.coverSrc ? (
            <img
              className="project-cover-img"
              src={p.coverSrc}
              alt=""
              loading={
                p.coverSrc.split("?")[0].split("#")[0].toLowerCase().endsWith(".gif")
                  ? "eager"
                  : "lazy"
              }
              decoding="async"
            />
          ) : (
            <div className="device-frame" role="presentation">
              <div className="device-screen">
                <span className="placeholder-label">{t.placeholderVisual}</span>
              </div>
            </div>
          )}
        </Link>
        <div className="project-body">
          <h3 className="project-name">
            <Link to={`/work/${p.slug}`}>{projectName(p, locale)}</Link>
          </h3>
          <p className="project-desc">{projectDescription(p, locale)}</p>
        </div>
      </article>
    </li>
  );
}

function UnlockGate({ t }: { t: (typeof STRINGS)["en"] }) {
  const { unlock } = useUnlock();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  if (!open) {
    return (
      <button type="button" className="see-more-button" onClick={() => setOpen(true)}>
        {t.seeMoreWork}
      </button>
    );
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!unlock(value)) {
      setError(true);
      setValue("");
    }
  };

  return (
    <form className="unlock-form" onSubmit={onSubmit}>
      <input
        type="password"
        className="unlock-input"
        placeholder={t.unlockPasswordPlaceholder}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setError(false);
        }}
        autoFocus
      />
      <button type="submit" className="unlock-submit">
        {t.unlockSubmit}
      </button>
      {error ? (
        <p className="unlock-error" role="alert">
          {t.unlockError}
        </p>
      ) : null}
    </form>
  );
}

export default function WorkPage() {
  const { locale } = useLanguage();
  const { unlocked } = useUnlock();
  const t = STRINGS[locale];

  useEffect(() => {
    document.title = t.workDocTitle;
  }, [t.workDocTitle]);

  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <h1 id="hero-heading" className="visually-hidden">
          {t.heroIntroVisuallyHidden}
        </h1>
        <p className="hero-text">
          {t.heroTextLead} <span className="hero-line">{t.heroLine}</span>
          {t.heroTextTail}
        </p>
        <p className="hero-hint">{t.heroHint}</p>
      </section>

      <section id="work" className="work" aria-labelledby="work-heading">
        <h2 id="work-heading" className="work-title">
          {t.workHeading}
        </h2>
        <p className="work-dates">{t.workDates}</p>

        <ul className="project-list">
          {WORK_PAGE_PROJECTS.map((p) => (
            <ProjectCard key={p.slug} p={p} locale={locale} t={t} />
          ))}
        </ul>

        <div className="work-more">
          {unlocked ? (
            <ul className="project-list">
              {GATED_PROJECTS.map((p) => (
                <ProjectCard key={p.slug} p={p} locale={locale} t={t} />
              ))}
            </ul>
          ) : (
            <UnlockGate t={t} />
          )}
        </div>
      </section>
    </>
  );
}
