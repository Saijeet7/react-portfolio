import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { DocumentHead } from "@/components/seo/DocumentHead";
import { IntroText } from "@/components/content/IntroText";
import { SectionTitle } from "@/components/content/SectionTitle";
import { BodyCopy } from "@/components/content/BodyCopy";
import { EducationBlock } from "@/components/resume/EducationBlock";
import { ExperienceTimeline } from "@/components/resume/ExperienceTimeline";
import { SkillsGrid } from "@/components/resume/SkillsGrid";
import { CertificationsList } from "@/components/resume/CertificationsList";
import {
  certifications,
  education,
  experience,
  profile,
  skills,
} from "@/content";
import { RESUME_PDF_PATH, socialLinks } from "@/constants";

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: -12px 0 40px;
`;

const ResumeLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #fff;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.accent},
    #ff8f3c
  );
  text-decoration: none;
  font-family: "Manrope", sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.85rem;
  padding: 12px 20px;
  border-radius: 12px;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-1px);
  }
`;

const SecondaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.fontColor};
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surface};
  text-decoration: none;
  font-family: "Manrope", sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.85rem;
  padding: 12px 20px;
  border-radius: 12px;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.accent};
    color: ${({ theme }) => theme.accent};
    background: ${({ theme }) => theme.accentSoft};
  }
`;

const linkedIn = socialLinks.find((link) => link.icon === "linkedin");

export const ResumePage = () => (
  <>
    <DocumentHead
      title="Resume"
      description="Experience, skills, education, and certifications for Saijeet Upadhyay — frontend developer, UI, and project lead."
      path="/resume"
    />
    <IntroText text={profile.tagline} />
    <SectionTitle title={profile.resumeTitle} />
    <BodyCopy description={profile.resumeBriefDescription} />
    <Actions>
      <ResumeLink
        href={RESUME_PDF_PATH}
        download="Saijeet-Upadhyay-Resume.pdf"
        aria-label="Download resume PDF"
      >
        <FontAwesomeIcon icon={faDownload} />
        Download PDF CV
      </ResumeLink>
      {linkedIn ? (
        <SecondaryLink
          href={linkedIn.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          View LinkedIn
        </SecondaryLink>
      ) : null}
    </Actions>
    <EducationBlock items={education} />
    <ExperienceTimeline items={experience} />
    <SkillsGrid items={skills} />
    <CertificationsList items={certifications} />
  </>
);
