import Artist from "@/components/beta/artist";
export default async function ArtistPage({ params }: PageProps<"/beta/artist/[id]">) {
  const { id } = await params;
  return <Artist key={id} id={id} />;
}
