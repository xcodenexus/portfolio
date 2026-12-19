import { FEATURED_PROJECTS, MORE_PROJECTS, type Project } from "@/data/projects";

/** Projects that get a case-study page: everything in the homepage grid. */
export const CASE_STUDY_PROJECTS: readonly Project[] = [...FEATURED_PROJECTS, ...MORE_PROJECTS];

export function projectSlug(name: string): string {
    return name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export function projectPath(project: Project): string {
    return `/projects/${projectSlug(project.name)}`;
}

export function getProjectBySlug(slug: string): Project | undefined {
    return CASE_STUDY_PROJECTS.find((project) => projectSlug(project.name) === slug);
}

export function getProjectByName(name: string): Project | undefined {
    return CASE_STUDY_PROJECTS.find((project) => project.name === name);
}
