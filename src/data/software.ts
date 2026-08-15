export const softwareCategoryIds = [
  "3d",
  "cad",
  "realtime",
  "post",
  "tools",
] as const;

export type SoftwareCategory = (typeof softwareCategoryIds)[number];

export type SoftwareItem = {
  name: string;
  /** null where the desktop inventory does not pin a version. */
  version: string | null;
  category: SoftwareCategory;
  /** Only renderer pairings that are verified on the render machines. */
  renderers?: string[];
  featured?: boolean;
  /**
   * Brand mark in /public/software, extracted from the current
   * cyber-render.com build. Items without one fall back to a monogram.
   */
  icon?: string;
};

/**
 * Source: render PC desktop inventory. Only software that is actually
 * installed on the machines is listed here.
 */
export const software: SoftwareItem[] = [
  { name: "3ds Max", version: "2025", category: "3d", renderers: ["Corona 12", "V-Ray 7"], featured: true, icon: "/software/3ds-max.svg" },
  { name: "Maya", version: "2025", category: "3d", featured: true, icon: "/software/maya.svg" },
  { name: "Cinema 4D", version: "2025", category: "3d", icon: "/software/cinema-4d.svg" },
  { name: "Blender", version: "4.4", category: "3d", featured: true, icon: "/software/blender.svg" },
  { name: "ZBrush", version: "2025.1", category: "3d", icon: "/software/zbrush.svg" },

  { name: "AutoCAD", version: "2025", category: "cad", icon: "/software/autocad.svg" },
  { name: "Revit", version: "2025", category: "cad", icon: "/software/revit.svg" },
  { name: "Archicad", version: "28", category: "cad", icon: "/software/archicad.svg" },
  { name: "SketchUp", version: "2024", category: "cad", icon: "/software/sketchup.svg" },
  { name: "SOLIDWORKS", version: "2025", category: "cad", icon: "/software/solidworks.svg" },

  { name: "Lumion", version: "2024", category: "realtime", featured: true, icon: "/software/lumion.svg" },
  { name: "Twinmotion", version: "2025.1", category: "realtime", icon: "/software/twinmotion.svg" },
  { name: "D5 Render", version: null, category: "realtime" },
  { name: "Unreal Engine", version: null, category: "realtime", featured: true, icon: "/software/unreal-engine.svg" },

  { name: "Adobe", version: "2025", category: "post", featured: true, icon: "/software/adobe-creative-cloud.svg" },
  { name: "CorelDRAW", version: "2025", category: "post", icon: "/software/coreldraw.svg" },
  { name: "DaVinci Resolve", version: null, category: "post", icon: "/software/davinci-resolve.svg" },

  { name: "Topaz Gigapixel AI", version: null, category: "tools", icon: "/software/topaz-gigapixel-ai.svg" },
  { name: "Topaz Video AI", version: null, category: "tools", icon: "/software/topaz-video-ai.svg" },
  { name: "CLO Standalone", version: null, category: "tools", icon: "/software/clo.svg" },
  { name: "Movavi", version: null, category: "tools", icon: "/software/movavi.svg" },
  { name: "OBS Studio", version: null, category: "tools", icon: "/software/obs-studio.svg" },
  { name: "Visual Studio Code", version: null, category: "tools" },
];

export const featuredSoftware = software.filter((item) => item.featured);
