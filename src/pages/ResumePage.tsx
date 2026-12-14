import { DocumentHead } from "@/components/seo/DocumentHead";
import { EducationBlock } from "@/components/resume/EducationBlock";
import { ExperienceTimeline } from "@/components/resume/ExperienceTimeline";
import { SkillsGrid } from "@/components/resume/SkillsGrid";
import { CertificationsList } from "@/components/resume/CertificationsList";
import {
  ButtonRow,
  PageHeader,
  PrimaryAnchor,
  SecondaryAnchor,
  Section,
  SectionHeading,
} from "@/components/ui/Primitives";
import {
  certifications,
  education,
  experience,
  profile,
  skills,
} from "@/content";
import { RESUME_PDF_PATH, socialLinks } from "@/constants";
import { breadcrumbJsonLd } from "@/utils/seo";

const linkedIn = socialLinks.find((link) => link.icon === "linkedin");

export const ResumePage = () => (
  <>
    <DocumentHead
      title="Resume"
      description="Resume of Saijeet Upadhyay: senior frontend developer and project lead at Last Door, Kathmandu. Experience, skills, education and certifications."
      path="/resume"
      jsonLd={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Resume", path: "/resume" },
      ])}
    />
    <PageHeader kicker="Resume" title={profile.fullName} lead={profile.resumeIntro}>
      <ButtonRow style={{ marginTop: 28 }}>
        <PrimaryAnchor
          href={RESUME_PDF_PATH}
          download="Saijeet-Upadhyay-Resume.pdf"
        >
          Download PDF
        </PrimaryAnchor>
        {linkedIn ? (
          <SecondaryAnchor
            href={linkedIn.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn profile
          </SecondaryAnchor>
        ) : null}
      </ButtonRow>
    </PageHeader>

    <Section aria-labelledby="exp-heading">
      <SectionHeading id="exp-heading" title="Experience" />
      <ExperienceTimeline items={experience} />
    </Section>

    <Section aria-labelledby="skills-heading">
      <SectionHeading id="skills-heading" title="Skills" />
      <SkillsGrid items={skills} />
    </Section>

    <Section aria-labelledby="edu-heading">
      <SectionHeading id="edu-heading" title="Education" />
      <EducationBlock items={education} />
    </Section>

    <Section aria-labelledby="cert-heading">
      <SectionHeading id="cert-heading" title="Certifications" />
      <CertificationsList items={certifications} />
    </Section>
  </>
);
