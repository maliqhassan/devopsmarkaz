import type { Metadata } from "next";
import {
  ArrowRight,
  Bell,
  Briefcase,
  Check,
  Cloud,
  CloudUpload,
  DatabaseBackup,
  Gauge,
  GitBranch,
  Globe,
  LayoutDashboard,
  Mail,
  PiggyBank,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  ShoppingCart,
  Wrench,
  ClipboardCheck,
  Building2,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FAQ } from "@/components/sections/FAQ";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cloud & AWS Services: Setup, Migration & Maintenance",
  description:
    "AWS and cloud services for businesses: cloud setup, migration, monitoring, backups, security, cost optimization and ongoing maintenance and support by DevOps Markaz Tech.",
  alternates: { canonical: "/cloud-services" },
};

type Item = { icon: LucideIcon; title: string; text: string };

const offerings: Item[] = [
  {
    icon: Cloud,
    title: "AWS setup & architecture",
    text: "A secure, well-organised AWS account built for your website, app or internal tools, sized for what you need today.",
  },
  {
    icon: CloudUpload,
    title: "Cloud migration",
    text: "Move from shared hosting, old servers or another provider to AWS, Azure or Google Cloud, planned step by step with a tested switch-over.",
  },
  {
    icon: Wrench,
    title: "Ongoing maintenance",
    text: "Regular updates, patches and health checks for your servers, databases and services, so small problems don't become outages.",
  },
  {
    icon: Bell,
    title: "Monitoring & alerts",
    text: "Uptime, performance and error monitoring with alerts, so issues are spotted and handled quickly.",
  },
  {
    icon: DatabaseBackup,
    title: "Backups & recovery",
    text: "Automatic backups of your data and systems, with restores tested so you know you can recover when it matters.",
  },
  {
    icon: ShieldCheck,
    title: "Security hardening",
    text: "Access controls, least-privilege permissions, SSL, firewalls and regular reviews of who can reach what.",
  },
  {
    icon: PiggyBank,
    title: "Cost optimization",
    text: "We review your cloud bill, right-size resources, remove waste and set budgets and alerts so spending stays predictable.",
  },
  {
    icon: GitBranch,
    title: "CI/CD & DevOps automation",
    text: "Automated build, test and deploy pipelines and infrastructure as code, so releases are fast, repeatable and safe.",
  },
  {
    icon: Globe,
    title: "Hosting, domains & email setup",
    text: "Domains, DNS, SSL certificates and business email records set up correctly and kept in order.",
  },
];

const maintenance = [
  "Operating system and software updates",
  "Security patches applied on a regular schedule",
  "Uptime and performance monitoring",
  "Backup checks and test restores",
  "SSL certificate and domain renewals tracked",
  "Monthly cost review and savings suggestions",
  "Access and permission reviews",
  "A clear monthly report of what was done",
];

const audiences: Item[] = [
  { icon: Building2, title: "Small & growing businesses", text: "Websites, booking systems and business apps that need to stay online." },
  { icon: Rocket, title: "Startups & SaaS products", text: "Infrastructure that scales with your users, without a full-time ops hire." },
  { icon: ShoppingCart, title: "E-commerce stores", text: "Fast, secure stores that hold up during sales and busy seasons." },
  { icon: Server, title: "Teams leaving old servers", text: "Move off ageing hardware or shared hosting to modern cloud." },
  { icon: LayoutDashboard, title: "Agencies & software teams", text: "Hand off hosting and maintenance so you can focus on building." },
  { icon: Briefcase, title: "Any business on the cloud", text: "If your business runs on a server, we can look after it." },
];

const steps: Item[] = [
  {
    icon: Search,
    title: "Free cloud review",
    text: "We look at what you run today, where it's hosted, what it costs and where the risks are.",
  },
  {
    icon: ClipboardCheck,
    title: "Clear plan & quote",
    text: "You get a written plan: what we'll set up, move or fix, the steps involved and a quote.",
  },
  {
    icon: CloudUpload,
    title: "Set up or migrate",
    text: "We build or move your infrastructure, test everything and switch over at a quiet time for your business.",
  },
  {
    icon: Gauge,
    title: "Maintain & report",
    text: "We keep it updated, monitored, backed up and cost-efficient, and send you a monthly report.",
  },
];

const platforms = [
  "AWS",
  "EC2",
  "S3",
  "RDS",
  "Lambda",
  "CloudFront",
  "Route 53",
  "Microsoft Azure",
  "Google Cloud",
  "Docker",
  "Kubernetes",
  "Terraform",
  "GitHub Actions",
  "Linux",
];

const cloudFaqs = [
  {
    q: "Do we need to be on AWS already?",
    a: "No. We can set up a new AWS account for you, move you from your current hosting, or take over looking after an AWS, Azure or Google Cloud setup you already have.",
  },
  {
    q: "Who owns the cloud account and pays the bill?",
    a: "You do. The account stays in your business's name and you pay your cloud provider directly. We work with our own login that has only the access we need.",
  },
  {
    q: "Will a migration take our website or app offline?",
    a: "We plan every migration to keep disruption as small as possible, test the new setup first and schedule the switch-over at a quiet time for your business.",
  },
  {
    q: "Can you only maintain what we already have?",
    a: "Yes. Many clients start with maintenance only. We review your current setup first, fix anything urgent, then look after it month to month.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on the size of your setup and what you need. After a free cloud review we give you a clear plan and quote, for a one-off project, ongoing maintenance or both.",
  },
];

function CardGrid({ items, cols }: { items: Item[]; cols: string }) {
  return (
    <Stagger className={`mt-14 grid gap-5 sm:grid-cols-2 ${cols}`}>
      {items.map(({ icon: Icon, title, text }) => (
        <StaggerItem key={title}>
          <SpotlightCard>
            <div className="flex h-full flex-col p-7">
              <div className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-brand/25 to-brand-2/10 text-brand-2 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-6 font-display text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          </SpotlightCard>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export default function CloudServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Cloud & AWS services"
        title={
          <>
            Cloud setup, migration & <span className="text-gradient">maintenance you can rely on</span>
          </>
        }
        text="We set up, move and look after cloud infrastructure for businesses on AWS, Azure and Google Cloud, so your website and apps stay fast, secure and online while you focus on running the business."
      />

      <div className="container-x -mt-6 flex flex-wrap items-center justify-center gap-4 pb-8">
        <Button href="/contact">
          Get a Free Cloud Review <ArrowRight className="size-4" />
        </Button>
        <Button href="#maintenance" variant="ghost">
          See maintenance services
        </Button>
      </div>

      <section className="container-x py-20">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Everything your cloud needs, <span className="text-gradient">in one place</span>
            </>
          }
          text="From a first AWS account to day-to-day care of a busy production system."
        />
        <CardGrid items={offerings} cols="lg:grid-cols-3" />
      </section>

      <section id="maintenance" className="container-x scroll-mt-28 py-20">
        <SpotlightCard>
          <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <SectionHeading
              align="left"
              eyebrow="Cloud maintenance & support"
              title={
                <>
                  We look after it, <span className="text-gradient">month after month</span>
                </>
              }
              text="Cloud systems need regular care. Our maintenance service keeps your servers, databases and websites updated, secure and backed up, with a clear report of what we did."
            />
            <Reveal>
              <ul className="grid gap-3 sm:grid-cols-2">
                {maintenance.map((m) => (
                  <li
                    key={m}
                    className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-5 py-4 text-sm text-zinc-200 transition-colors duration-300 hover:border-brand-2/30 hover:bg-brand-2/[0.04]"
                  >
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-2/15 text-brand-2">
                      <Check className="size-3.5" />
                    </span>
                    {m}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </SpotlightCard>
      </section>

      <section className="container-x py-20">
        <SectionHeading
          eyebrow="Who it's for"
          title={
            <>
              Built for businesses that <span className="text-gradient">can&apos;t afford downtime</span>
            </>
          }
          text="You don't need an in-house cloud team. We act as yours."
        />
        <CardGrid items={audiences} cols="lg:grid-cols-3" />
      </section>

      <section className="container-x py-20">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From review to <span className="text-gradient">peace of mind</span>
            </>
          }
          text="A simple process with a clear plan before any work starts."
        />
        <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <StaggerItem key={title}>
              <SpotlightCard>
                <div className="flex h-full flex-col p-7">
                  <div className="flex items-center justify-between">
                    <div className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-3 to-brand-2 text-ink">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-mono text-xs text-brand-2">STEP 0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-x py-16">
        <SectionHeading eyebrow="Platforms & tools" title={<>The cloud stack we work with</>} />
        <Reveal className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
          {platforms.map((p) => (
            <span key={p} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-zinc-300">
              {p}
            </span>
          ))}
        </Reveal>
      </section>

      <section className="container-x py-20">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Questions, <span className="text-gradient">answered</span>
            </>
          }
        />
        <Reveal className="mx-auto mt-12 max-w-3xl">
          <FAQ items={cloudFaqs} />
        </Reveal>
      </section>

      <section className="container-x py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface px-6 py-16 text-center md:px-16 md:py-24">
            <div aria-hidden className="absolute inset-0 bg-grid mask-radial opacity-60" />
            <div aria-hidden className="absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand/25 blur-[100px]" />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
                Let&apos;s make your cloud <span className="text-gradient">simple</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-muted md:text-lg">
                Tell us what you run today. We&apos;ll review it for free and show you how to make it faster, safer and cheaper to run.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Button href="/contact">
                  Get a Free Cloud Review <ArrowRight className="size-4" />
                </Button>
                <Button href={`mailto:${site.email}`} variant="ghost">
                  <Mail className="size-4" /> {site.email}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
