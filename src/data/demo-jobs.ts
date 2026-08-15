export type JobStatus = "running" | "queued" | "done" | "failed";

export type DemoJob = {
  id: string;
  project: string;
  plan: string;
  frames: number;
  progress: number;
  status: JobStatus;
  costAzn: number;
};

/** Illustrative data for the demo dashboard only — not real customer jobs. */
export const demoJobs: DemoJob[] = [
  {
    id: "CR-2481",
    project: "Nizami Residence / Interior",
    plan: "Studio",
    frames: 12,
    progress: 64,
    status: "running",
    costAzn: 38,
  },
  {
    id: "CR-2480",
    project: "Port Baku Tower / Exterior",
    plan: "Prime",
    frames: 4,
    progress: 100,
    status: "done",
    costAzn: 21,
  },
  {
    id: "CR-2479",
    project: "Showreel walkthrough",
    plan: "Cluster",
    frames: 240,
    progress: 0,
    status: "queued",
    costAzn: 0,
  },
  {
    id: "CR-2477",
    project: "Kitchen visual / V-Ray",
    plan: "Turbo",
    frames: 2,
    progress: 100,
    status: "done",
    costAzn: 9,
  },
  {
    id: "CR-2474",
    project: "Facade study",
    plan: "Solo",
    frames: 1,
    progress: 32,
    status: "failed",
    costAzn: 0,
  },
];

export const demoStats = {
  activeJobs: 1,
  completed: 34,
  hoursUsed: 128,
  balanceAzn: 240,
};
