/**
 * Placeholder imagery. Files live in /public/renders and are Unsplash stock
 * (see public/renders/CREDITS.md) standing in for photographs of Cyber Render's
 * own machine room. When the client delivers real photos or project renders,
 * swap the files and update `author`/`project`.
 */
export type GalleryItem = {
  src: string;
  /** Artist or studio credit shown under the frame; null while unattributed. */
  author: string | null;
  /** Short project descriptor, translated via messages when omitted. */
  project?: string;
  width: number;
  height: number;
};

export const gallery: GalleryItem[] = [
  { src: "/renders/work-1.webp", author: null, width: 1920, height: 1200 },
  { src: "/renders/work-2.webp", author: null, width: 1920, height: 1200 },
  { src: "/renders/work-3.webp", author: null, width: 1600, height: 1200 },
  { src: "/renders/work-4.webp", author: null, width: 1600, height: 1200 },
  { src: "/renders/work-5.webp", author: null, width: 1600, height: 1200 },
  { src: "/renders/work-6.webp", author: null, width: 2400, height: 900 },
];

/** True while the gallery is still showing stock placeholders. */
export const galleryIsPlaceholder = true;
