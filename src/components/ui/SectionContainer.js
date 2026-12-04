import { forwardRef } from "react";

const BG_MAP = {
  sand: "bg-sand",
  "sand-alt": "bg-sand-alt",
  white: "bg-white",
  navy: "bg-navy text-white",
};

/**
 * Standardized architectural section + container wrapper.
 */
const SectionContainer = forwardRef(function SectionContainer(
  {
    id,
    bg = "sand",
    className = "",
    containerClassName = "",
    as: Tag = "section",
    children,
  },
  ref
) {
  const bgClass = BG_MAP[bg] || bg;

  return (
    <Tag id={id} ref={ref} className={`section-pad ${bgClass} ${className}`.trim()}>
      <div className={`container-arch ${containerClassName}`.trim()}>{children}</div>
    </Tag>
  );
});

export default SectionContainer;
