import {
  artwork as fallbackArtwork,
  contact as fallbackContact,
  experiences as fallbackExperiences,
  heroArtwork as fallbackHeroArtwork,
  projects as fallbackProjects,
  site as fallbackSite,
  skills as fallbackSkills,
} from '../data/portfolio';
import type {
  ArchitectureNode,
  ArchitectureNodeType,
  ArtworkCategory,
  ArtworkItem,
  Contact,
  Experience,
  HeadlineSegment,
  HeroArtwork,
  HeroSticker,
  Project,
  SectionVisibility,
  SiteContent,
  Skill,
  SkillIcon,
} from '../types/portfolio';

type UnknownRecord = Record<string, unknown>;

const ARCHITECTURE_TYPES: readonly ArchitectureNodeType[] = ['client', 'server', 'db', 'service'];
const SKILL_ICONS: readonly SkillIcon[] = ['code', 'cpu', 'palette'];
const ARTWORK_CATEGORIES: readonly ArtworkCategory[] = [
  'CHARACTER_ART',
  'FAN_ART',
  'SKETCH',
  'CONCEPT',
];
const HEX_COLOR = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const DEFAULT_PALETTE = fallbackHeroArtwork.palette;

const siteModules = import.meta.glob('./site.json', {
  eager: true,
  import: 'default',
}) as unknown as Record<string, unknown>;

const heroModules = import.meta.glob('./hero.json', {
  eager: true,
  import: 'default',
}) as unknown as Record<string, unknown>;

const stackModules = import.meta.glob('./stack.json', {
  eager: true,
  import: 'default',
}) as unknown as Record<string, unknown>;

const projectModules = import.meta.glob('./projects/*.json', {
  eager: true,
  import: 'default',
}) as unknown as Record<string, unknown>;

const artworkModules = import.meta.glob('./artwork/*.json', {
  eager: true,
  import: 'default',
}) as unknown as Record<string, unknown>;

function firstModule(modules: Record<string, unknown>): unknown {
  return Object.values(modules)[0];
}

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asRecord(value: unknown): UnknownRecord {
  return isRecord(value) ? value : {};
}

function asText(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim().length > 0 ? value : fallback;
}

function asOptionalText(value: unknown, fallback?: string): string | undefined {
  if (typeof value === 'string') return value.trim().length > 0 ? value : undefined;
  return fallback;
}

function asNumber(value: unknown, fallback: number, min = Number.NEGATIVE_INFINITY): number {
  const parsed =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim().length > 0
        ? Number(value)
        : Number.NaN;
  return Number.isFinite(parsed) && parsed >= min ? parsed : fallback;
}

function asBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

function asStringList(value: unknown, fallback: string[], allowEmpty = false): string[] {
  if (!Array.isArray(value)) return fallback;
  const items = value.filter(
    (entry): entry is string => typeof entry === 'string' && entry.trim().length > 0,
  );
  return items.length === 0 && !allowEmpty ? fallback : items;
}

function asOptionalStringList(value: unknown, fallback?: string[]): string[] | undefined {
  if (!Array.isArray(value)) return fallback;
  return value.filter(
    (entry): entry is string => typeof entry === 'string' && entry.trim().length > 0,
  );
}

function asHexColor(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const color = value.trim();
  return HEX_COLOR.test(color) ? color : undefined;
}

function asPalette(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return fallback;
  const colors = value.flatMap((entry) => {
    const color = asHexColor(entry);
    return color ? [color] : [];
  });
  return colors.length > 0 ? colors : fallback;
}

function asHeadline(value: unknown, fallback: HeadlineSegment[]): HeadlineSegment[] {
  if (!Array.isArray(value)) return fallback;
  const segments = value.flatMap((entry): HeadlineSegment[] => {
    if (!isRecord(entry) || typeof entry.text !== 'string' || entry.text.trim().length === 0) {
      return [];
    }
    if (entry.accent === 'accent' || entry.accent === 'hydro') {
      return [{ text: entry.text, accent: entry.accent }];
    }
    return [{ text: entry.text }];
  });
  return segments.length > 0 ? segments : fallback;
}

function asVisibility(value: unknown): SectionVisibility {
  const raw = asRecord(value);
  return {
    hero: asBoolean(raw.hero, true),
    projects: asBoolean(raw.projects, true),
    stack: asBoolean(raw.stack, true),
    zoneTransition: asBoolean(raw.zoneTransition, true),
    studio: asBoolean(raw.studio, true),
    footer: asBoolean(raw.footer, true),
  };
}

function buildSite(): SiteContent {
  const raw = asRecord(firstModule(siteModules));
  const rawHero = asRecord(raw.hero);
  const rawStudio = asRecord(raw.studio);
  const rawProjects = asRecord(raw.projects);
  const rawStack = asRecord(raw.stack);
  const rawSketchbook = asRecord(raw.sketchbook);
  const rawFooter = asRecord(raw.footer);

  return {
    name: asText(raw.name, fallbackSite.name),
    role: asText(raw.role, fallbackSite.role),
    statusArt: asText(raw.statusArt, fallbackSite.statusArt),
    statusSystem: asText(raw.statusSystem, fallbackSite.statusSystem),
    accentColor: asHexColor(raw.accentColor),
    visibility: asVisibility(raw.visibility),
    hero: {
      eyebrow: asText(rawHero.eyebrow, fallbackSite.hero.eyebrow),
      headline: asHeadline(rawHero.headline, fallbackSite.hero.headline),
      lead: asText(rawHero.lead, fallbackSite.hero.lead),
    },
    studio: {
      eyebrow: asText(rawStudio.eyebrow, fallbackSite.studio.eyebrow),
      title: asText(rawStudio.title, fallbackSite.studio.title),
      commissionLabel: asText(rawStudio.commissionLabel, fallbackSite.studio.commissionLabel),
      cta: asText(rawStudio.cta, fallbackSite.studio.cta),
    },
    projects: {
      eyebrow: asText(rawProjects.eyebrow, fallbackSite.projects.eyebrow),
      title: asText(rawProjects.title, fallbackSite.projects.title),
      description: asText(rawProjects.description, fallbackSite.projects.description),
    },
    stack: {
      eyebrow: asText(rawStack.eyebrow, fallbackSite.stack.eyebrow),
      title: asText(rawStack.title, fallbackSite.stack.title),
    },
    marquee: asStringList(raw.marquee, fallbackSite.marquee),
    marqueeSecondary: asStringList(raw.marqueeSecondary, fallbackSite.marqueeSecondary),
    sketchbook: {
      title: asText(rawSketchbook.title, fallbackSite.sketchbook.title),
      subtitle: asText(rawSketchbook.subtitle, fallbackSite.sketchbook.subtitle),
      empty: asText(rawSketchbook.empty, fallbackSite.sketchbook.empty),
      trigger: asText(rawSketchbook.trigger, fallbackSite.sketchbook.trigger),
    },
    footer: {
      bio: asText(rawFooter.bio, fallbackSite.footer.bio),
      connectLabel: asText(rawFooter.connectLabel, fallbackSite.footer.connectLabel),
      colophonLabel: asText(rawFooter.colophonLabel, fallbackSite.footer.colophonLabel),
      colophon: asStringList(rawFooter.colophon, fallbackSite.footer.colophon),
      rights: asText(rawFooter.rights, fallbackSite.footer.rights),
      crafted: asText(rawFooter.crafted, fallbackSite.footer.crafted),
    },
  };
}

function buildContact(): Contact {
  const raw = asRecord(asRecord(firstModule(siteModules)).contact);
  return {
    email: asText(raw.email, fallbackContact.email),
    github: asText(raw.github, fallbackContact.github),
    githubUrl: asText(raw.githubUrl, fallbackContact.githubUrl),
    linkedin: asOptionalText(raw.linkedin, fallbackContact.linkedin),
    linkedinUrl: asOptionalText(raw.linkedinUrl, fallbackContact.linkedinUrl),
    twitter: asOptionalText(raw.twitter, fallbackContact.twitter),
  };
}

function normalizeSticker(
  value: unknown,
  index: number,
  fallback: HeroSticker | undefined,
): HeroSticker | undefined {
  if (!isRecord(value)) return fallback;
  return {
    id: asText(value.id, fallback?.id ?? `sticker-${index + 1}`),
    imageUrl: asText(value.imageUrl, fallback?.imageUrl ?? fallbackHeroArtwork.imageUrl),
    imageAlt: asText(value.imageAlt, fallback?.imageAlt ?? fallbackHeroArtwork.imageAlt),
    caption: asText(value.caption, fallback?.caption ?? `STICKER ${index + 1}`),
  };
}

function buildHeroArtwork(): HeroArtwork {
  const raw = asRecord(firstModule(heroModules));
  const stickers = Array.isArray(raw.stickers)
    ? raw.stickers.flatMap((entry, index): HeroSticker[] => {
        const sticker = normalizeSticker(entry, index, fallbackHeroArtwork.stickers[index]);
        return sticker ? [sticker] : [];
      })
    : fallbackHeroArtwork.stickers;

  return {
    imageUrl: asText(raw.imageUrl, fallbackHeroArtwork.imageUrl),
    imageAlt: asText(raw.imageAlt, fallbackHeroArtwork.imageAlt),
    width: asNumber(raw.width, fallbackHeroArtwork.width, 1),
    height: asNumber(raw.height, fallbackHeroArtwork.height, 1),
    palette: asPalette(raw.palette, fallbackHeroArtwork.palette),
    stickers,
  };
}

function idFromPath(path: string): string {
  const file = path.slice(path.lastIndexOf('/') + 1);
  return file.replace(/\.json$/i, '');
}

function asArchitectureType(
  value: unknown,
  fallback: ArchitectureNodeType,
): ArchitectureNodeType {
  return ARCHITECTURE_TYPES.includes(value as ArchitectureNodeType)
    ? (value as ArchitectureNodeType)
    : fallback;
}

function asArchitecture(
  value: unknown,
  fallback: ArchitectureNode[] | undefined,
): ArchitectureNode[] | undefined {
  if (!Array.isArray(value)) return fallback;
  return value.flatMap((entry, index): ArchitectureNode[] => {
    if (!isRecord(entry)) return [];
    const base = fallback?.[index];
    const id = asText(entry.id, base?.id ?? `node-${index + 1}`);
    return [
      {
        id,
        label: asText(entry.label, base?.label ?? id),
        x: asNumber(entry.x, base?.x ?? 40 + index * 180, 0),
        y: asNumber(entry.y, base?.y ?? 60, 0),
        type: asArchitectureType(entry.type, base?.type ?? 'service'),
      },
    ];
  });
}

function normalizeProject(value: unknown, id: string, fallback?: Project): Project {
  const raw = asRecord(value);
  return {
    id,
    title: asText(raw.title, fallback?.title ?? id),
    category: asOptionalText(raw.category, fallback?.category),
    tagline: asText(raw.tagline, fallback?.tagline ?? ''),
    description: asText(raw.description, fallback?.description ?? ''),
    techStack: asStringList(raw.techStack, fallback?.techStack ?? [], true),
    imageUrl: asOptionalText(raw.imageUrl, fallback?.imageUrl),
    imageAlt: asOptionalText(raw.imageAlt, fallback?.imageAlt),
    demoUrl: asOptionalText(raw.demoUrl, fallback?.demoUrl),
    repoUrl: asOptionalText(raw.repoUrl, fallback?.repoUrl),
    architecture: asArchitecture(raw.architecture, fallback?.architecture),
    metrics: asOptionalStringList(raw.metrics, fallback?.metrics),
  };
}

function loadProjects(): Project[] {
  const entries = Object.entries(projectModules).map(([path, value], index) => {
    const id = idFromPath(path);
    const fallbackIndex = fallbackProjects.findIndex((project) => project.id === id);
    const fallback = fallbackIndex >= 0 ? fallbackProjects[fallbackIndex] : undefined;
    const raw = asRecord(value);
    const order = asNumber(raw.order, fallbackIndex >= 0 ? fallbackIndex + 1 : index + 100);
    return { order, project: normalizeProject(value, id, fallback) };
  });

  if (entries.length === 0) return fallbackProjects;

  entries.sort((a, b) => a.order - b.order);
  return entries.map((entry) => entry.project);
}

function asSkillIcon(value: unknown, fallback: SkillIcon): SkillIcon {
  return SKILL_ICONS.includes(value as SkillIcon) ? (value as SkillIcon) : fallback;
}

function loadSkills(): Skill[] {
  const raw = asRecord(firstModule(stackModules));
  if (!Array.isArray(raw.skills)) return fallbackSkills;

  const skills = raw.skills.flatMap((entry, index): Skill[] => {
    if (!isRecord(entry)) return [];
    const base = fallbackSkills[index];
    const id = asText(entry.id, base?.id ?? `skill-${index + 1}`);
    return [
      {
        id,
        category: asText(entry.category, base?.category ?? `Category ${index + 1}`),
        icon: asSkillIcon(entry.icon, base?.icon ?? 'code'),
        items: asStringList(entry.items, base?.items ?? []),
      },
    ];
  });

  return skills.length > 0 ? skills : fallbackSkills;
}

function asArtworkCategory(value: unknown, fallback: ArtworkCategory): ArtworkCategory {
  return ARTWORK_CATEGORIES.includes(value as ArtworkCategory)
    ? (value as ArtworkCategory)
    : fallback;
}

function normalizeArtwork(value: unknown, id: string, fallback?: ArtworkItem): ArtworkItem {
  const raw = asRecord(value);
  const title = asText(raw.title, fallback?.title ?? id);
  const width = asNumber(raw.width, fallback?.width ?? 1200, 1);
  const height = asNumber(raw.height, fallback?.height ?? 1500, 1);
  const item: ArtworkItem = {
    id,
    title,
    category: asArtworkCategory(raw.category, fallback?.category ?? 'CHARACTER_ART'),
    imageUrl: asText(raw.imageUrl, fallback?.imageUrl ?? fallbackHeroArtwork.imageUrl),
    imageAlt: asText(raw.imageAlt, fallback?.imageAlt ?? title),
    width,
    height,
    dimensions: asText(raw.dimensions, fallback?.dimensions ?? `${width} × ${height} px`),
    year: asNumber(raw.year, fallback?.year ?? new Date().getFullYear(), 0),
    palette: asPalette(raw.palette, fallback?.palette ?? DEFAULT_PALETTE),
  };
  const note = asOptionalText(raw.note, fallback?.note);
  if (note) item.note = note;
  return item;
}

function loadArtwork(): ArtworkItem[] {
  const entries = Object.entries(artworkModules).map(([path, value], index) => {
    const id = idFromPath(path);
    const fallbackIndex = fallbackArtwork.findIndex((item) => item.id === id);
    const fallback = fallbackIndex >= 0 ? fallbackArtwork[fallbackIndex] : undefined;
    const raw = asRecord(value);
    const order = asNumber(raw.order, fallbackIndex >= 0 ? fallbackIndex + 1 : index + 100);
    return { order, item: normalizeArtwork(value, id, fallback) };
  });

  if (entries.length === 0) return fallbackArtwork;

  entries.sort((a, b) => a.order - b.order);
  return entries.map((entry) => entry.item);
}

export const site: SiteContent = buildSite();
export const contact: Contact = buildContact();
export const heroArtwork: HeroArtwork = buildHeroArtwork();
export const projects: Project[] = loadProjects();
export const skills: Skill[] = loadSkills();
export const artwork: ArtworkItem[] = loadArtwork();
export const experiences: Experience[] = fallbackExperiences;

const CATEGORY_LABELS: { id: ArtworkCategory; label: string }[] = [
  { id: 'CHARACTER_ART', label: 'CHARACTER ART' },
  { id: 'FAN_ART', label: 'FAN ART' },
  { id: 'SKETCH', label: 'SKETCH' },
  { id: 'CONCEPT', label: 'CONCEPT' },
];

export const artworkCategories: { id: 'ALL' | ArtworkCategory; label: string }[] = [
  { id: 'ALL', label: 'ALL' },
  ...CATEGORY_LABELS.filter((category) =>
    artwork.some((item) => item.category === category.id),
  ),
];
