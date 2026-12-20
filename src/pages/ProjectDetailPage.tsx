import { useParams } from "react-router-dom";
import { DocumentHead } from "@/components/seo/DocumentHead";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import { getNextProject, getProjectBySlug } from "@/content";
import { breadcrumbJsonLd, projectJsonLd, truncate } from "@/utils/seo";
import { NotFoundPage } from "@/pages/NotFoundPage";

export const ProjectDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <NotFoundPage />;
  }

  const path = `/project/${project.slug}`;

  return (
    <>
      <DocumentHead
        title={`${project.title}: ${project.role}`}
        description={truncate(`${project.summary} ${project.overview}`, 158)}
        path={path}
        type="article"
        jsonLd={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/project" },
            { name: project.title, path },
          ]),
          projectJsonLd(project),
        ]}
      />
      <ProjectDetailView project={project} next={getNextProject(project)} />
    </>
  );
};
