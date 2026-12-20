interface StatProps {
    value: string;
    caption: string;
    children?: React.ReactNode;
}

/** One figure in a stat row: mono readout over a short caption. */
export default function Stat({ value, caption, children }: StatProps) {
    return (
        <div className="flex h-full flex-col">
            <p className="font-mono text-2xl font-medium text-white md:text-[1.75rem]">{value}</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-300">{caption}</p>
            {children}
        </div>
    );
}
