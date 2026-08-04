import { Navigate, useParams } from "react-router-dom";
import { DocumentHead } from "@/components/seo/DocumentHead";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import { getProjectBySlug } from "@/content";
import { breadcrumbJsonLd } from "@/utils/seo";

export const ProjectDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <Navigate to="/project" replace />;
  }

  return (
    <>
      <DocumentHead
        title={project.title}
        description={project.summary}
        path={`/project/${project.slug}`}
        jsonLd={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/project" },
          { name: project.title, path: `/project/${project.slug}` },
        ])}
      />
      <ProjectDetailView project={project} />
    </>
  );
};
