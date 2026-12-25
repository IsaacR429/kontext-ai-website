import { useState } from "react";

import Container from "../../components/ui/Container.jsx";
import SectionHeading from "../../components/ui/SectionHeading.jsx";

import {
  TEAM_MEMBERS,
  isTeamProfilePublished,
} from "../../data/about.js";

const teamImages = import.meta.glob(
  "../../assets/images/team/*.webp",
  { eager: true, query: "?url", import: "default" },
);

function TeamPortrait({ member, t, draft }) {
  const [failed, setFailed] = useState(false);

  const source =
    teamImages["../../assets/images/team/" + member.imageName];

  if ((!source || failed) && !draft) {
    return null;
  }

  return (
    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[var(--bmc-surface)]">
      {source && !failed ? (
        <img
          src={source}
          alt={member.name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex flex-col items-center gap-3 text-[var(--bmc-muted)]">
          <svg
            aria-hidden="true"
            viewBox="0 0 96 96"
            fill="none"
            className="h-16 w-16 text-[#94a3b8]"
          >
            <circle
              cx="48"
              cy="31"
              r="16"
              stroke="currentColor"
              strokeWidth="2"
            />

            <path
              d="M17 80c0-17 13-29 31-29s31 12 31 29"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          {draft && (
            <span className="text-xs">
              {t("team.photoPlaceholder")}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

function TeamCard({ member, language, t }) {
  const content = member[language] || member.fr;
  const draft = !isTeamProfilePublished(member);

  return (
    <li className="flex min-w-0 flex-col overflow-hidden rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] bg-white">
      <TeamPortrait member={member} t={t} draft={draft} />

      <div className="flex flex-1 flex-col p-5">
        <span
          aria-hidden="true"
          className="mb-3 block h-0.5 w-8 bg-[var(--bmc-africa-gold)]"
        />

        <h3 className="break-words text-lg font-semibold tracking-tight text-[var(--bmc-dark)]">
          {member.name || t("team.namePlaceholder")}
        </h3>

        <p className="mt-1 text-sm font-medium leading-6 text-[var(--bmc-blue)]">
          {content.role || t("team.rolePlaceholder")}
        </p>

        <dl className="mt-4 space-y-4 border-t border-[var(--bmc-border)] pt-4">
          <div>
            <dt className="text-sm font-semibold text-[var(--bmc-dark)]">
              {t("team.experienceLabel")}
            </dt>

            <dd className="mt-2 text-sm leading-6 text-[var(--bmc-muted)]">
              {content.experience || t("team.experiencePlaceholder")}
            </dd>
          </div>

          <div>
            <dt className="text-sm font-semibold text-[var(--bmc-dark)]">
              {t("team.expertiseLabel")}
            </dt>

            <dd className="mt-2 text-sm leading-6 text-[var(--bmc-muted)]">
              {content.expertise || t("team.expertisePlaceholder")}
            </dd>
          </div>
        </dl>
      </div>
    </li>
  );
}

export default function AboutTeam({ language, t }) {
  const members = import.meta.env.DEV
    ? TEAM_MEMBERS
    : TEAM_MEMBERS.filter(isTeamProfilePublished);

  if (members.length === 0) {
    return null;
  }

  return (
    <section
      id="our-team"
      aria-labelledby="about-team-heading"
      className="border-t border-[var(--bmc-border)] bg-white py-10 lg:py-14"
    >
      <Container>
        <SectionHeading
          id="about-team-heading"
          eyebrow={t("team.eyebrow")}
          title={t("team.title")}
          description={t("team.description")}
          className="[&_h2]:text-[clamp(1.8rem,3vw,2.6rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
        />

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:gap-6">
          {members.map((member) => (
            <TeamCard
              key={member.id}
              member={member}
              language={language}
              t={t}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}
