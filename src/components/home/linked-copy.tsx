/** Preserve a source paragraph while retaining its verified inline links. */
export function LinkedCopy({ text, links }: { text: string; links: readonly { text: string; href: string }[] }) {
  const link = links.find(item => text.includes(item.text));
  if (!link) return <>{text}</>;
  const index = text.indexOf(link.text);
  return <>{text.slice(0, index)}<a className="underline decoration-gold underline-offset-4" href={link.href}>{link.text}</a><LinkedCopy text={text.slice(index + link.text.length)} links={links.filter(item => item !== link)} /></>;
}