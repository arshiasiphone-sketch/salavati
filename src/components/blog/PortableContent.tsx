import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Image from "next/image";

const components: PortableTextComponents = {
  types: { image: ({ value }) => {
    const src = value?.asset?.url;
    if (!src) return null;
    return <figure className="blog-inline-image"><Image src={src} alt={value.alt || ""} width={1200} height={800} sizes="(max-width: 760px) 100vw, 760px" /><figcaption>{value.caption}</figcaption></figure>;
  } },
  marks: { link: ({ children, value }) => <a href={value?.href} target={value?.blank ? "_blank" : undefined} rel={value?.blank ? "noopener noreferrer" : undefined}>{children}</a> },
};

export default function PortableContent({ value }: { value: Parameters<typeof PortableText>[0]["value"] }) {
  return <div className="blog-rich-content" dir="rtl"><PortableText value={value} components={components} /></div>;
}
