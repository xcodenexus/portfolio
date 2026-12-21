import type { MetadataRoute } from "next";
import { SERVICES, servicePath } from "@/content/services";
import { LEAD_RESPONSE_PATH } from "@/content/lead-response";
import { SECURITY_SAMPLE_REPORT_PATH } from "@/content/security";
import { CASE_STUDY_PROJECTS, projectPath } from "@/data/project-pages";
import {
    AI_GUIDE_URL,
    BUILD_WEBSITES_URL,
    LAST_UPDATED,
    PLAYBOOK_URL,
    PROMPT_LESSON_URL,
    SELL_PDF_URL,
    SITE_LAST_MODIFIED,
    pageUrl,
} from "@/lib/playbook-config";

interface Entry {
    path: string;
    lastModified: string;
    priority: number;
}

const ENTRIES: readonly Entry[] = [
    { path: "/", lastModified: SITE_LAST_MODIFIED, priority: 1 },
    { path: "/about", lastModified: SITE_LAST_MODIFIED, priority: 0.6 },
    ...SERVICES.map((service) => ({ path: servicePath(service.slug), lastModified: SITE_LAST_MODIFIED, priority: 0.9 })),
    { path: LEAD_RESPONSE_PATH, lastModified: SITE_LAST_MODIFIED, priority: 0.9 },
    { path: SECURITY_SAMPLE_REPORT_PATH, lastModified: SITE_LAST_MODIFIED, priority: 0.7 },
    ...CASE_STUDY_PROJECTS.map((project) => ({ path: projectPath(project), lastModified: SITE_LAST_MODIFIED, priority: 0.6 })),
    { path: AI_GUIDE_URL, lastModified: LAST_UPDATED, priority: 0.7 },
    { path: PROMPT_LESSON_URL, lastModified: LAST_UPDATED, priority: 0.7 },
    { path: PLAYBOOK_URL, lastModified: LAST_UPDATED, priority: 0.7 },
    { path: SELL_PDF_URL, lastModified: LAST_UPDATED, priority: 0.7 },
    { path: BUILD_WEBSITES_URL, lastModified: SITE_LAST_MODIFIED, priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
    return ENTRIES.map(({ path, lastModified, priority }) => ({
        url: pageUrl(path === "/" ? "" : path),
        lastModified,
        priority,
    }));
}
