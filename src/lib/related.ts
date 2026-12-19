import type { RelatedItem } from "@/components/playbook/RelatedPages";
import { LEARN_LINKS } from "@/lib/learn-links";

/** Related-page cards for the given learn pages, in the order given. */
export function relatedLinks(hrefs: readonly string[]): RelatedItem[] {
    return hrefs.flatMap((href) => {
        const item = LEARN_LINKS.find((link) => link.href === href);
        return item ? [{ href: item.href, title: item.title, text: item.desc }] : [];
    });
}
