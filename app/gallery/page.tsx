import React from "react";

import { getAllGalleryItems } from "../actions/gallery.actions";
import GalleryPage from "@/components/pages/GalleryPage";

export const dynamic = "force-dynamic";

const page = async () => {
  const { data: galleryItems } = await getAllGalleryItems();

  return <GalleryPage galleryItems={galleryItems || []} />;
};

export default page;
