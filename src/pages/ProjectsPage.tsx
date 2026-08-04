import { DocumentHead } from "@/components/seo/DocumentHead";
import { IntroText } from "@/components/content/IntroText";
import { SectionTitle } from "@/components/content/SectionTitle";
import { ProjectList } from "@/components/projects/ProjectList";
import { ConfidentialWorkNote } from "@/components/projects/ConfidentialWorkNote";
import { archiveProjects, featuredProjects, profile } from "@/content";

export const ProjectsPage = () => (
  <>
    <DocumentHead
      title="Projects"
      description="Featured client work, UI builds, and selected projects by Saijeet Upadhyay — frontend developer, UI, and project lead."
      path="/project"
    />
    <IntroText text={profile.tagline} />
    <SectionTitle title={profile.projectsTitle} />
    <ProjectList title="Featured" projects={featuredProjects} />
    <ConfidentialWorkNote />
    <ProjectList title="More work" projects={archiveProjects} />
  </>
);
