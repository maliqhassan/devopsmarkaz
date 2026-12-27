import type { Metadata } from "next";
import {
  ArrowRight,
  BellRing,
  Briefcase,
  CalendarCheck,
  Check,
  ClipboardList,
  Clock,
  FileText,
  Hammer,
  HeartHandshake,
  Mail,
  MessageSquareText,
  MessagesSquare,
  Moon,
  PhoneCall,
  PhoneForwarded,
  Rocket,
  Scale,
  Scissors,
  Settings2,
  Smile,
  Sparkles,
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
  title: "AI Receptionist Services for US Businesses",
  description:
    "AI receptionists for US small businesses: answer every call 24/7, book appointments, answer common questions, take messages and send call summaries. Built and set up for you by DevOps Markaz Tech.",
  alternates: { canonical: "/ai-receptionist" },
};

type Item = { icon: LucideIcon; title: string; text: string };

const capabilities: Item[] = [
  {
    icon: PhoneCall,
    title: "Answers every call, 24/7",
    text: "Your phone is picked up on the first ring, nights, weekends and holidays included, so callers never hit voicemail.",
  },
  {
    icon: CalendarCheck,
    title: "Books appointments",
    text: "Checks your availability and books, moves or cancels appointments in your calendar or booking system while the caller is on the line.",
  },
  {
    icon: MessageSquareText,
    title: "Answers common questions",
    text: "Hours, location, services, parking, what to bring — answered in your words, from information you approve.",
  },
  {
    icon: ClipboardList,
    title: "Takes detailed messages",
    text: "Captures the caller's name, number and reason for calling, so your team can call back with the full picture.",
  },
  {
    icon: PhoneForwarded,
    title: "Hands over to your team",
    text: "Transfers urgent or complex calls to the right person, and follows the rules you set for when a human should take over.",
  },
  {
    icon: Moon,
    title: "After-hours & overflow cover",
    text: "Covers the phones when the office is closed, at lunch, or when every line is busy during your peak hours.",
  },
  {
    icon: FileText,
    title: "Call summaries & transcripts",
    text: "Every call is logged with a short summary, so you can see who called, what they needed and what was done.",
  },
  {
    icon: MessagesSquare,
    title: "Website chat, too",
    text: "Optionally, the same assistant can answer visitors on your website chat using the same approved information.",
  },
];

const industries: Item[] = [
  { icon: Smile, title: "Dental offices", text: "New-patient enquiries, appointment requests and reminders." },
  { icon: Sparkles, title: "Med spas & aesthetic clinics", text: "Consultation bookings and treatment questions." },
  { icon: HeartHandshake, title: "Therapists & counseling practices", text: "First-contact calls and scheduling, handled calmly." },
  { icon: Hammer, title: "Home services", text: "HVAC, plumbing, roofing and electrical job requests." },
  { icon: Scale, title: "Law firms", text: "New-client intake and callback scheduling." },
  { icon: Scissors, title: "Salons & spas", text: "Bookings, changes and service questions." },
  { icon: Building2, title: "Property management", text: "Tenant calls, maintenance requests and viewings." },
  { icon: Briefcase, title: "Any appointment-based business", text: "If your phone books your work, we can cover it." },
];

const steps: Item[] = [
  {
    icon: MessagesSquare,
    title: "Free consultation",
    text: "We learn how your calls work today: what callers ask, how you book, and when a call should go to a person.",
  },
  {
    icon: Settings2,
    title: "We build and train it",
    text: "We set up your receptionist with your services, hours, policies and greeting, in the tone that fits your business.",
  },
  {
    icon: CalendarCheck,
    title: "Connect your number & calendar",
    text: "You keep your existing phone number and forward calls to it. We connect your calendar or booking system where it supports it.",
  },
  {
    icon: Rocket,
    title: "Test, go live, improve",
    text: "We test it with you before launch, then review calls and fine-tune the answers as your business changes.",
  },
];

const control = [
  "Keep your existing business phone number",
  "Your own greeting, script and tone of voice",
  "Clear rules for when calls go to a person",
  "Set to your business hours and US time zone",
  "Callers are told they're speaking with a virtual assistant",
  "Change answers and hours any time",
];

const receptionistFaqs = [
  {
    q: "Will callers know they're talking to an AI?",
    a: "Yes. We set up the receptionist to introduce itself as a virtual assistant, and callers can always ask to speak to a person or leave a message.",
  },
  {
    q: "Do I need a new phone number?",
    a: "No. You keep your current number and forward calls to the receptionist, all the time or only after hours and when your lines are busy.",
  },
  {
    q: "What happens when it doesn't know the answer?",
    a: "It doesn't guess. It takes a message or transfers the call to your team, following the rules you choose.",
  },
  {
    q: "Can it book into the system I already use?",
    a: "In many cases, yes. We connect to your calendar or booking software where it offers an integration, and we confirm this during the free consultation.",
  },
  {
    q: "How long does setup take, and what does it cost?",
    a: "It depends on how many services you offer and which systems we connect. After a free consultation we give you a clear plan, timeline and quote.",
  },
];

function CardGrid({ items, cols = "lg:grid-cols-4" }: { items: Item[]; cols?: string }) {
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

export default function AiReceptionistPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Receptionist for US businesses"
        title={
          <>
            Never miss a call. <span className="text-gradient">Never miss a booking.</span>
          </>
        }
        text="We build AI receptionists for US small businesses. They answer your phone 24/7, book appointments, answer common questions and take messages, so your team can focus on the customers in front of them."
      />

      <div className="container-x -mt-6 flex flex-wrap items-center justify-center gap-4 pb-8">
        <Button href="/contact">
          Book a Free Consultation <ArrowRight className="size-4" />
        </Button>
        <Button href="#how-it-works" variant="ghost">
          See how it works
        </Button>
      </div>

      <section className="container-x py-20">
        <SectionHeading
          eyebrow="What it does"
          title={
            <>
              A front desk that <span className="text-gradient">never clocks out</span>
            </>
          }
          text="Everything a good receptionist does on the phone, available around the clock."
        />
        <CardGrid items={capabilities} />
      </section>

      <section className="container-x py-20">
        <SectionHeading
          eyebrow="Who it's for"
          title={
            <>
              Built for <span className="text-gradient">appointment-based</span> businesses
            </>
          }
          text="If missed calls mean missed customers, an AI receptionist pays attention to every one of them."
        />
        <CardGrid items={industries} />
      </section>

      <section id="how-it-works" className="container-x scroll-mt-28 py-20">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              Live in <span className="text-gradient">four simple steps</span>
            </>
          }
          text="We do the setup. You tell us how you want your calls handled."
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

      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16">
        <SectionHeading
          align="left"
          eyebrow="You stay in control"
          title={
            <>
              Your business, <span className="text-gradient">your rules</span>
            </>
          }
          text="The receptionist works the way you do. You decide what it says, what it books and when a person steps in."
        />
        <Reveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {control.map((c) => (
              <li
                key={c}
                className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-5 py-4 text-sm text-zinc-200 transition-colors duration-300 hover:border-brand-2/30 hover:bg-brand-2/[0.04]"
              >
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-2/15 text-brand-2">
                  <Check className="size-3.5" />
                </span>
                {c}
              </li>
            ))}
          </ul>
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
          <FAQ items={receptionistFaqs} />
        </Reveal>
      </section>

      <section className="container-x py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface px-6 py-16 text-center md:px-16 md:py-24">
            <div aria-hidden className="absolute inset-0 bg-grid mask-radial opacity-60" />
            <div aria-hidden className="absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand/25 blur-[100px]" />
            <div className="relative">
              <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-zinc-300">
                <Clock className="size-3.5 text-brand-2" />
                <BellRing className="size-3.5 text-brand-2" />
                Covering calls around the clock
              </div>
              <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
                Ready to stop missing <span className="text-gradient">calls?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-muted md:text-lg">
                Tell us about your business and how you handle calls today. We&apos;ll show you how an AI receptionist would work for you.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Button href="/contact">
                  Book a Free Consultation <ArrowRight className="size-4" />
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
