"use client";

import { useTranslations } from "next-intl";
import {
  Activity,
  CheckCircle2,
  Clock,
  Info,
  LogOut,
  Plus,
  Wallet,
} from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { demoJobs, demoStats, type JobStatus } from "@/data/demo-jobs";
import { Button, ButtonLink } from "@/components/ui/button";
import { clearDemoUser, useDemoUser } from "@/lib/demo-session";
import { cn } from "@/lib/utils";

const statusTone: Record<JobStatus, string> = {
  running: "bg-mint-700/15 text-mint-700 dark:bg-mint-300/15 dark:text-mint-300",
  queued: "bg-surface-2 text-muted",
  done: "border border-line text-body",
  failed: "bg-flame-500 text-white",
};

export function DashboardView() {
  const t = useTranslations("dashboard");
  const ta = useTranslations("auth");
  const router = useRouter();
  const name = useDemoUser()?.name ?? "Artist";

  const stats = [
    {
      key: "activeJobs",
      value: demoStats.activeJobs,
      icon: Activity,
    },
    {
      key: "completed",
      value: demoStats.completed,
      icon: CheckCircle2,
    },
    {
      key: "hoursUsed",
      value: demoStats.hoursUsed,
      icon: Clock,
    },
    {
      key: "balance",
      value: `${demoStats.balanceAzn} AZN`,
      icon: Wallet,
    },
  ] as const;

  return (
    <div className="container-page py-12 md:py-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="section-title">{t("title")}</h1>
          <p className="mt-3 text-sm text-muted">{t("welcome", { name })}</p>
        </div>

        <div className="flex items-center gap-2">
          <ButtonLink href="/contact" size="sm">
            <Plus className="size-4" />
            {t("newJob")}
          </ButtonLink>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              clearDemoUser();
              router.push("/");
            }}
          >
            <LogOut className="size-4" />
            {ta("signOut")}
          </Button>
        </div>
      </div>

      <p className="mt-7 flex items-center gap-2 border-l-2 border-l-accent bg-(--hover) py-2.5 pl-3 pr-2 text-xs text-muted">
        <Info className="size-3.5 shrink-0 text-accent" />
        {t("demoNotice")}
      </p>

      <dl className="mt-9 grid border-t border-line-strong sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.key}
            className={
              "border-b border-line py-6 pr-8" +
              (index % 4 !== 0 ? " lg:border-l lg:border-line lg:pl-8" : "") +
              (index % 2 !== 0 ? " sm:max-lg:border-l sm:max-lg:pl-8" : "")
            }
          >
            <stat.icon className="size-4 text-accent" />
            <dd className="figure-lg mt-5">{stat.value}</dd>
            <dt className="label mt-2">{t(`stats.${stat.key}`)}</dt>
          </div>
        ))}
      </dl>

      <section className="mt-12">
        <h2 className="label border-b border-line-strong pb-3">
          {t("jobs.title")}
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full min-w-3xl border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                {(
                  ["project", "plan", "frames", "progress", "status", "cost"] as const
                ).map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="label px-6 py-3 text-[0.625rem] first:pl-0"
                  >
                    {t(`jobs.columns.${column}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {demoJobs.map((job) => (
                <tr
                  key={job.id}
                  className="border-b border-line transition-colors last:border-0 hover:bg-(--hover)"
                >
                  <th scope="row" className="py-4 pr-6 text-left font-normal">
                    <span className="block text-heading">{job.project}</span>
                    <span className="mt-0.5 block font-mono text-[0.6875rem] text-muted">
                      {job.id}
                    </span>
                  </th>
                  <td className="px-6 py-4 font-mono text-xs text-body">
                    {job.plan}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-body">
                    {job.frames}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-0.5 w-24 overflow-hidden bg-surface-2">
                        <div
                          className="h-full bg-accent"
                          style={{ width: `${job.progress}%` }}
                        />
                      </div>
                      <span className="font-mono text-[0.6875rem] text-muted">
                        {job.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        "inline-flex rounded-[3px] px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.08em]",
                        statusTone[job.status],
                      )}
                    >
                      {t(`jobs.status.${job.status}`)}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-heading">
                    {job.costAzn.toFixed(2)} AZN
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="mt-8 text-sm text-muted">
        <Link href="/pricing" className="text-accent underline underline-offset-4">
          {t("nav.billing")}
        </Link>
      </p>
    </div>
  );
}
