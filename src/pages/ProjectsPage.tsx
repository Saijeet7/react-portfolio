import { DocumentHead } from "@/components/seo/DocumentHead";
import { ProjectList } from "@/components/projects/ProjectList";
import { ConfidentialWorkNote } from "@/components/projects/ConfidentialWorkNote";
import { PageHeader, Section, SectionHeading } from "@/components/ui/Primitives";
import { archiveProjects, featuredProjects, productProjects } from "@/content";
import { breadcrumbJsonLd, projectListJsonLd } from "@/utils/seo";

export const ProjectsPage = () => (
  <>
    <DocumentHead
      title="Work"
      description="Client websites by Saijeet Upadhyay for travel, education and agency brands in Nepal and abroad: custom WordPress themes, React builds and project leadership."
      path="/project"
      jsonLd={[
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/project" },
        ]),
        projectListJsonLd([...featuredProjects, ...productProjects]),
      ]}
    />
    <PageHeader
      title="Client projects"
      lead="Websites I've built or led at Last Door since 2022, mostly for travel companies in Nepal, plus schools and agencies."
    />

    <h2 className="screen-reader-text">Client websites</h2>
    <ProjectList projects={featuredProjects} first lead />

    <Section aria-labelledby="products-heading" style={{ marginTop: 48 }}>
      <SectionHeading id="products-heading" title="My own products" />
      <ProjectList projects={productProjects} />
    </Section>

    <Section aria-labelledby="more-heading">
      <SectionHeading id="more-heading" title="Not listed here" />
      <ConfidentialWorkNote />
    </Section>

    <Section aria-labelledby="side-heading">
      <SectionHeading id="side-heading" title="Side projects" />
      <ProjectList projects={archiveProjects} columns={3} />
    </Section>
  </>
);
