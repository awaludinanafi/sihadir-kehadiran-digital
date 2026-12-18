import { StarDivider } from "@/components/brand/Ornament";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <StarDivider className="justify-center" />
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-accent-foreground">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold text-primary-deep sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
