export default function StudioLink() {
  const studioUrl = process.env.NEXT_PUBLIC_STUDIO_URL;
  if (!studioUrl) return null;
  return <a className="studio-link" href={studioUrl}>OWNER STUDIO ↗</a>;
}
