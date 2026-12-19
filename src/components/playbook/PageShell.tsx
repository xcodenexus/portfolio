import "./pb.css";

interface PageShellProps {
    jsonLd: Record<string, unknown>;
    /** Educational pages carry the "no income promises" notice above the site footer. */
    children: React.ReactNode;
}

/**
 * Frame for the guide and ebook pages. The navbar and footer come from the root
 * layout, so this only adds the page background, structured data and the notice.
 */
export default function PageShell({ jsonLd, children }: PageShellProps) {
    return (
        <div className="bg-[#F8F7F2] font-sans text-black">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
                }}
            />
            <main className="min-h-screen">{children}</main>
            <aside aria-label="Notice" className="border-t border-gray-100 bg-white px-6 py-10 lg:px-20">
                <p className="mx-auto max-w-[1400px] text-sm font-medium leading-relaxed text-gray-500">
                    This is educational content. It makes no income promises. It is not legal,
                    tax or financial advice. AI tools change often and can be wrong, so always
                    check the results. Your results depend on your effort, skills and market.
                </p>
            </aside>
        </div>
    );
}
