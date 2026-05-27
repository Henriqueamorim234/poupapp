const TAGS = {
  h1: "h1",
  h2: "h2",
  body: "p",
};

const Variant_Class = {
  h1: "m-0 text-neutral-text text-[31px] font-bold",
  h2: "m-0 text-neutral-text",
  body: "m-0 text-neutral-text text-base leading-[120%]",
};

export const Typograph = ({ children, variant }) => {
  const Components = TAGS[variant] || TAGS.body;
  const className = Variant_Class[variant] || Variant_Class.body;

  return <Components className={className}>{children}</Components>;
};
