export type ServiceId =
  | "render"
  | "workstation"
  | "farm"
  | "build"
  | "upgrade"
  | "software";

export type Service = {
  id: ServiceId;
  number: string;
  icon: string;
  href: string;
  /** Short, language-neutral chips (product names, component names). */
  tags: string[];
};

export const services: Service[] = [
  {
    id: "render",
    number: "01",
    icon: "/brand/icons/design.png",
    href: "/pricing",
    tags: ["Still", "Animation", "Interior", "Exterior", "Batch"],
  },
  {
    id: "workstation",
    number: "02",
    icon: "/brand/icons/workstation.png",
    href: "/#systems",
    tags: ["Solo", "Turbo", "Prime", "Studio", "Cluster"],
  },
  {
    id: "farm",
    number: "03",
    icon: "/brand/icons/performance.png",
    href: "/contact",
    tags: ["40 PC", "Parallel", "Frame split"],
  },
  {
    id: "build",
    number: "04",
    icon: "/brand/icons/partnership.png",
    href: "/contact",
    tags: ["Workstation", "Render PC", "3D / Animation", "Gaming"],
  },
  {
    id: "upgrade",
    number: "05",
    icon: "/brand/icons/support.png",
    href: "/contact",
    tags: ["RAM", "GPU", "CPU", "SSD", "Cooling", "PSU"],
  },
  {
    id: "software",
    number: "06",
    icon: "/brand/icons/software.png",
    href: "/software",
    tags: ["3ds Max", "Blender", "Lumion", "Unreal", "Adobe 2025"],
  },
];

export const otherServiceIds = [
  "upgrade",
  "build",
  "setup",
  "consulting",
] as const;

export const otherServiceIcons: Record<
  (typeof otherServiceIds)[number],
  string
> = {
  upgrade: "/brand/icons/support.png",
  build: "/brand/icons/partnership.png",
  setup: "/brand/icons/design.png",
  consulting: "/brand/icons/partnership.png",
};

export const advantageIds = [
  "faster",
  "resources",
  "cheaper",
  "workflow",
  "deadline",
] as const;

export const stepIds = ["send", "select", "render"] as const;
