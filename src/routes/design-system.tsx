import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Download,
  Github,
  Inbox,
  Search,
  Settings2,
  Sparkles,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Chip, Tag } from "@/components/ui/chip";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Spinner, SkeletonCard } from "@/components/ui/spinner";
import { EmptyState } from "@/components/ui/empty-state";
import { TextLink } from "@/components/ui/text-link";
import { Magnetic } from "@/components/motion/magnetic";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

export const Route = createFileRoute("/design-system")({
  head: () => ({
    meta: [
      { title: "Design System — Tokens, Components & Motion" },
      {
        name: "description",
        content:
          "The visual language behind the portfolio: typography scale, color tokens, elevation, components, states and motion presets.",
      },
      { property: "og:title", content: "Design System — Tokens, Components & Motion" },
      {
        property: "og:description",
        content:
          "Typography, color, elevation, buttons, cards, forms, badges, states and motion presets.",
      },
      { name: "robots", content: "noindex, nofollow" },

    ],
  }),
  component: DesignSystem,
});

const swatches = [
  { name: "background", cls: "bg-background" },
  { name: "surface", cls: "bg-surface" },
  { name: "surface-elevated", cls: "bg-surface-elevated" },
  { name: "muted", cls: "bg-muted" },
  { name: "accent", cls: "bg-accent" },
  { name: "primary", cls: "bg-primary" },
  { name: "brand", cls: "bg-brand" },
  { name: "destructive", cls: "bg-destructive" },
];

const type = [
  { cls: "text-display", label: "Display", sample: "Handcrafted" },
  { cls: "text-headline", label: "Headline", sample: "Section headline" },
  { cls: "text-title", label: "Title", sample: "Card title" },
  { cls: "text-body-lg", label: "Body large", sample: "Comfortable reading measure for lede copy." },
  { cls: "text-sm text-muted-foreground", label: "Body small", sample: "Supporting detail text." },
  { cls: "text-eyebrow", label: "Eyebrow", sample: "Overline label" },
];

const radii = ["rounded-sm", "rounded-md", "rounded-lg", "rounded-xl", "rounded-2xl", "rounded-full"];
const elevations = ["elevation-1", "elevation-2", "elevation-3", "elevation-4"];

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-b border-hairline py-6 last:border-0 sm:flex-row sm:items-center">
      <p className="w-40 shrink-0 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

function DesignSystem() {
  const [filters, setFilters] = useState<string[]>(["React"]);
  const toggle = (v: string) =>
    setFilters((f) => (f.includes(v) ? f.filter((x) => x !== v) : [...f, v]));

  return (
    <>
      <div className="bg-hero border-b border-hairline">
        <Container className="py-24 sm:py-32">
          <StatusBadge>Design language v1</StatusBadge>
          <h1 className="text-display mt-6 max-w-3xl">
            <span className="text-gradient">The system</span> every section inherits.
          </h1>
          <p className="text-body-lg mt-6 max-w-xl">
            Tokens, components, states and motion presets — tuned separately for light and dark so
            each theme reads as its own designed experience.
          </p>
        </Container>
      </div>

      <Section eyebrow="Foundations" title="Typography scale" description="Geist for display, Inter for text, Geist Mono for labels. Fluid clamps keep every step responsive.">
        <div className="divide-y divide-hairline">
          {type.map((t) => (
            <div key={t.label} className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-8">
              <p className="w-40 shrink-0 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {t.label}
              </p>
              <p className={t.cls}>{t.sample}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Foundations" title="Color, elevation & radius" description="Semantic tokens only — the same class names resolve to different, hand-tuned values per theme.">
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {swatches.map((s) => (
            <RevealItem key={s.name} className="surface-card overflow-hidden">
              <div className={`h-20 w-full ${s.cls}`} />
              <p className="border-t border-hairline px-4 py-3 font-mono text-xs text-muted-foreground">
                {s.name}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-title mb-5">Elevation</h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {elevations.map((e) => (
                <div
                  key={e}
                  className={`flex h-24 items-end rounded-xl border border-hairline bg-card p-3 ${e}`}
                >
                  <span className="font-mono text-[0.6875rem] text-muted-foreground">{e}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-title mb-5">Radius</h3>
            <div className="flex flex-wrap gap-4">
              {radii.map((r) => (
                <div key={r} className="text-center">
                  <div className={`size-16 border border-hairline bg-surface ${r}`} />
                  <span className="mt-2 block font-mono text-[0.6875rem] text-muted-foreground">
                    {r.replace("rounded-", "")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section eyebrow="Components" title="Buttons" description="Five intents, four sizes, all states. Hover lifts elevation, press scales, focus draws a 2px offset ring.">
        <div className="divide-y divide-hairline">
          <Row label="Primary">
            <Button>Get in touch</Button>
            <Button variant="brand">
              <Sparkles /> Brand
            </Button>
            <Button size="lg">
              Large <ArrowRight />
            </Button>
          </Row>
          <Row label="Secondary / Ghost">
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Read the case study</Button>
          </Row>
          <Row label="Icon">
            <Button variant="secondary" size="icon" aria-label="Open settings">
              <Settings2 />
            </Button>
            <Button variant="ghost" size="icon" aria-label="View on GitHub">
              <Github />
            </Button>
            <Button variant="outline" size="icon-sm" aria-label="Download résumé">
              <Download />
            </Button>
          </Row>
          <Row label="States">
            <Button loading>Sending</Button>
            <Button disabled>Disabled</Button>
            <Button variant="secondary" disabled>
              Disabled
            </Button>
            <Button variant="destructive">Delete</Button>
          </Row>
          <Row label="Magnetic">
            <Magnetic>
              <Button variant="brand" size="lg">
                Hover me <ArrowRight />
              </Button>
            </Magnetic>
            <p className="text-sm text-muted-foreground">
              Springs toward the cursor, disabled under reduced motion.
            </p>
          </Row>
        </div>
      </Section>

      <Section eyebrow="Components" title="Cards" description="Four surfaces sharing one geometry. Interactive cards lift 4px with a strengthened hairline.">
        <RevealGroup className="grid gap-6 md:grid-cols-3">
          <RevealItem>
            <Card interactive className="h-full">
              <CardHeader>
                <CardTitle>Interactive</CardTitle>
                <CardDescription>
                  Default surface with the card-lift hover preset applied.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex gap-2">
                <Tag>TypeScript</Tag>
                <Tag>Motion</Tag>
              </CardContent>
            </Card>
          </RevealItem>
          <RevealItem>
            <Card variant="elevated" className="h-full edge-highlight">
              <CardHeader>
                <CardTitle>Elevated</CardTitle>
                <CardDescription>
                  Gradient surface plus a 1px inner top highlight for depth.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant="brand">Featured</Badge>
              </CardContent>
            </Card>
          </RevealItem>
          <RevealItem>
            <Card variant="glass" className="h-full">
              <CardHeader>
                <CardTitle>Glass</CardTitle>
                <CardDescription>
                  Reserved for overlays on imagery or gradients — never over flat backgrounds.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TextLink href="/">Animated underline link</TextLink>
              </CardContent>
            </Card>
          </RevealItem>
        </RevealGroup>
      </Section>

      <Section eyebrow="Components" title="Badges, chips & tags">
        <div className="divide-y divide-hairline">
          <Row label="Badges">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="brand">Brand</Badge>
            <Badge variant="success">Shipped</Badge>
            <Badge variant="destructive">Deprecated</Badge>
          </Row>
          <Row label="Chips">
            {["React", "TypeScript", "Motion", "Design"].map((c) => (
              <Chip key={c} selected={filters.includes(c)} onClick={() => toggle(c)}>
                {c}
              </Chip>
            ))}
          </Row>
          <Row label="Tags">
            <Tag>vite</Tag>
            <Tag>tailwind v4</Tag>
            <Tag>framer-motion</Tag>
          </Row>
          <Row label="Status">
            <StatusBadge>Available for work</StatusBadge>
            <StatusBadge tone="warning">In progress</StatusBadge>
            <StatusBadge tone="neutral">Archived</StatusBadge>
          </Row>
        </div>
      </Section>

      <Section eyebrow="Components" title="Form controls" description="40px control height, 3px focus ring, explicit invalid and disabled treatments.">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card padding="lg" className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="ds-name">Name</Label>
              <Input id="ds-name" placeholder="Ada Lovelace" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ds-search">With icon</Label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input id="ds-search" className="pl-9" placeholder="Search components" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ds-email">Invalid</Label>
              <Input id="ds-email" invalid aria-describedby="ds-email-error" defaultValue="not-an-email" />
              <p id="ds-email-error" className="text-xs text-destructive">
                Enter a valid email address.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ds-disabled">Disabled</Label>
              <Input id="ds-disabled" disabled placeholder="Unavailable" />
            </div>
          </Card>

          <Card padding="lg" className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="ds-message">Message</Label>
              <Textarea id="ds-message" placeholder="Tell me about the project…" />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-hairline p-4">
              <Label htmlFor="ds-switch" className="cursor-pointer">
                Email me a copy
              </Label>
              <Switch id="ds-switch" />
            </div>
            <div className="flex items-center gap-3">
              <Checkbox id="ds-check" defaultChecked />
              <Label htmlFor="ds-check" className="cursor-pointer">
                I agree to be contacted
              </Label>
            </div>
            <Button className="w-full" variant="brand">
              Send message
            </Button>
          </Card>
        </div>
      </Section>

      <Section eyebrow="States" title="Loading & empty" description="Skeletons mirror real component metrics so layouts never shift on load.">
        <div className="grid gap-6 lg:grid-cols-3">
          <SkeletonCard />
          <Card padding="lg" className="flex items-center justify-center">
            <Spinner size="lg" label="Loading projects" />
          </Card>
          <EmptyState
            icon={Inbox}
            title="Nothing here yet"
            description="Sections will populate this space once content is added."
            action={<Button variant="secondary" size="sm">Add content</Button>}
          />
        </div>
      </Section>
    </>
  );
}
