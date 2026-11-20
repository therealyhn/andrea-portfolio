import { pad2 } from "../../lib/utils/format";

/*
  One section of a legal document in the drawer: .dr__content h3, its paragraphs, then the list of items.
  Item marker: the numbering of .skills li::before, in the drawer's ink (owner's choice, PP.05, 2026-11-20).
*/
export default function LegalSection({ section, paragraphClassName }) {
    return (
        <section>
            <h3 className="mb-2.5 mt-8 font-sans text-13 font-semibold uppercase leading-[1.3] tracking-14 text-ink">
                {section.heading}
            </h3>
            {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className={paragraphClassName}>
                    {paragraph}
                </p>
            ))}
            {section.items.length > 0 && (
                <ul className="mb-[18px]">
                    {section.items.map((item, i) => (
                        <li key={item} className="flex items-baseline gap-4 py-1.5 text-17 leading-175 text-ink-story">
                            <span
                                aria-hidden="true"
                                className="min-w-5 font-sans text-11 font-medium leading-100 tracking-12 text-ink-soft"
                            >
                                {pad2(i + 1)}
                            </span>
                            {item}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
