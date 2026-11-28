import GalleryManager from "@/components/admin/GalleryManager";
import { getAllGalleryItems } from "../../../actions/gallery.actions";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const { data } = await getAllGalleryItems();

  return <GalleryManager initialImages={data || []} />;
}
