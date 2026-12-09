import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import TerminalReveal from "@/components/kit/TerminalReveal";
import TerminalNotch from "@/components/kit/TerminalNotch";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Case = {
  title: string;
  tag?: string;
  meta?: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
  href?: string;
};

type GalleryNotchCasesProps = {
  label?: string;
  title: string;
  items: Case[];
  ariaLabel?: string;
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

const GalleryNotchCases = ({ label, title, items, ariaLabel, className }: GalleryNotchCasesProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const card = ({ item, index }: { item: Case; index: number }) => {
    const tall = items.length > 1 && index % 2 === 0;
    const Tag = item.href ? "a" : "div";
    return (
      <motion.li
        key={`${index}-${item.title}`}
        initial={reduce ? false : { opacity: 0, y: kit.distance }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: kit.slow, ease: kit.ease, delay: (index % 2) * 0.1 }}
        className={cn("min-w-0", index % 2 === 1 && "lg:mt-[clamp(4rem,10vw,8rem)]")}
      >
        <Tag {...(item.href ? { href: item.href } : {})} className="group flex flex-col">
          <TerminalReveal className="w-full">
            <TerminalNotch
              top={index % 2 === 0 ? { size: 0.5, position: 0.35 } : undefined}
              bottom={index % 2 === 1 ? { size: 0.5, position: 0.65 } : undefined}
              cornerRadius={12}
              className={cn("w-full aspect-[4/3]", tall ? "lg:aspect-[4/5]" : items.length > 1 && "lg:aspect-square")}
            >
              <Media src={item.imageSrc} alt={item.imageAlt ?? ""} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
            </TerminalNotch>
          </TerminalReveal>
          <div className="mt-[clamp(1.25rem,2vw,1.75rem)] flex items-baseline justify-between gap-4 border-t border-foreground/15 pt-[clamp(1rem,1.6vw,1.25rem)]">
            <div className="min-w-0 font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground [overflow-wrap:anywhere]">
              <div aria-hidden="true" className="inline">{`${pad(index + 1)}${item.tag ? " " : ""}`}</div>
              {item.tag && <p className="inline">{item.tag}</p>}
            </div>
            {item.meta && (
              <p className="shrink-0 whitespace-nowrap font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground">
                {item.meta}
              </p>
            )}
          </div>
          <div className="mt-[clamp(0.75rem,1.2vw,1rem)] max-w-[22em]">
            <h3 className="inline bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[0.1em] text-[length:var(--text-h3)] leading-[1.15] tracking-[-0.02em] transition-[background-size] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere] group-hover:bg-[length:100%_1px]">
              {item.title}
            </h3>
          </div>
          {item.description && (
            <p className="mt-[clamp(0.75rem,1.2vw,1rem)] max-w-[34rem] text-pretty text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em] text-muted-foreground">{item.description}</p>
          )}
        </Tag>
      </motion.li>
    );
  };

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto mb-[clamp(3rem,6vw,5rem)] flex max-w-[60rem] flex-col items-center gap-[clamp(0.75rem,1.4vw,1.25rem)] text-center">
          {label && <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">{label}</p>}
          <TerminalTitleSweep
            text={title}
            className="max-w-[16em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
        </div>
        <ul className={cn("flex flex-col gap-[clamp(2.5rem,5vw,4rem)] lg:grid lg:items-start lg:gap-x-[clamp(1.5rem,3vw,3rem)] lg:gap-y-[clamp(3rem,6vw,5rem)]", items.length > 1 ? "lg:grid-cols-2" : "lg:mx-auto lg:max-w-[48rem]")}>
          {items.map((item, index) => card({ item, index }))}
        </ul>
      </div>
    </section>
  );
};

export default GalleryNotchCases;
