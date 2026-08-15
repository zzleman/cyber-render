export type PlanSlug =
  | "solo"
  | "turbo"
  | "prime"
  | "studio"
  | "cluster"
  | "render-farm";

export type Plan = {
  slug: PlanSlug;
  name: string;
  machines: number;
  /** null for the farm, whose mix is confirmed per project. */
  cpu: string | null;
  cores: number;
  threads: number;
  coresLabel: string | null;
  ramGb: number | null;
  /** null means custom pricing / on request */
  priceAzn: number | null;
  /**
   * Only "new" is confirmed (the "YENİ" tag on the official price poster).
   * "popular" is supported but unset until the client confirms a top seller.
   */
  badge?: "new" | "popular";
  /** relative bar length used by the pricing table, 0-100 */
  power: number;
  /**
   * Throughput index relative to a 6-core baseline desktop, used by the render
   * time estimator. Derived from thread count with a conservative scaling
   * factor for multi-machine setups.
   */
  speedIndex: number;
};

/** Source: official Cyber Render price poster (/public/brand/pricing-poster.png). */
export const plans: Plan[] = [
  {
    slug: "solo",
    name: "Solo",
    machines: 1,
    cpu: "Intel 14600K",
    cores: 14,
    threads: 20,
    coresLabel: "14 / 20",
    ramGb: null,
    priceAzn: 3,
    power: 18,
    speedIndex: 2.1,
  },
  {
    slug: "turbo",
    name: "Turbo",
    machines: 1,
    cpu: "Ryzen 9950X",
    cores: 16,
    threads: 32,
    coresLabel: "16 / 32",
    ramGb: null,
    priceAzn: 5,
    power: 30,
    speedIndex: 3.2,
  },
  {
    slug: "prime",
    name: "Prime",
    machines: 1,
    cpu: "Threadripper 9970X",
    cores: 32,
    threads: 64,
    coresLabel: "32 / 64",
    ramGb: 32,
    priceAzn: 7,
    badge: "new",
    power: 52,
    speedIndex: 6.0,
  },
  {
    slug: "studio",
    name: "Studio",
    machines: 1,
    cpu: "Threadripper 9980X",
    cores: 64,
    threads: 128,
    coresLabel: "64 / 128",
    ramGb: 128,
    priceAzn: 10,
    power: 74,
    speedIndex: 11.0,
  },
  {
    slug: "cluster",
    name: "Cluster",
    machines: 5,
    cpu: "5× Ryzen 9950X",
    cores: 80,
    threads: 160,
    coresLabel: "80 / 160",
    ramGb: null,
    priceAzn: 30,
    power: 88,
    speedIndex: 14.5,
  },
  {
    slug: "render-farm",
    name: "Render Farm",
    machines: 40,
    cpu: null,
    cores: 0,
    threads: 0,
    coresLabel: null,
    ramGb: null,
    priceAzn: null,
    power: 100,
    speedIndex: 100,
  },
];

export const planBySlug = (slug: string) =>
  plans.find((plan) => plan.slug === slug);

/** Plans that can be priced automatically by the estimator. */
export const quotablePlans = plans.filter((plan) => plan.priceAzn !== null);
