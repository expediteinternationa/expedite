import type { HTMLAttributes, ReactNode } from "react";

type ContainerTag = "section" | "div";

type AnimatedSectionContainerProps = HTMLAttributes<HTMLElement> & {
  as?: ContainerTag;
  children: ReactNode;
};

export default function AnimatedSectionContainer({
  as = "section",
  className,
  children,
  ...rest
}: AnimatedSectionContainerProps) {
  const Tag = as;
  return (
    <Tag className={["inspire-section-container", className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </Tag>
  );
}
