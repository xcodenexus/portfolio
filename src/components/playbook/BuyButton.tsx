import { SELAR_URL } from "@/lib/playbook-config";
import CtaLink from "./CtaLink";

type Variant = "onOrange" | "onWhite";

interface BuyButtonProps {
    /** Where the button sits, sent with the click event (e.g. "hero"). */
    location: string;
    variant?: Variant;
    large?: boolean;
    className?: string;
    children: React.ReactNode;
}

/** Link to The AI Side Hustle Playbook on Selar. Opens in a new tab and carries the visitor's utm_* params. */
export default function BuyButton({ children, ...props }: BuyButtonProps) {
    return (
        <CtaLink href={SELAR_URL} newTab rel="noopener" {...props}>
            {children}
        </CtaLink>
    );
}
