import React from "react";
import { Link } from "react-router-dom";
import {
  Github,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Download,
  Database,
  Signal,
  Wifi,
  BatteryFull,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { usePortfolioSound } from "@/lib/portfolioSounds";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  SiTypescript,
  SiReact,
  SiExpo,
  SiNodedotjs,
  SiJavascript,
  SiNextdotjs,
  SiSqlite,
  SiPostgresql,
  SiSupabase,
} from "react-icons/si";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const getTechIcon = (tag: string) => {
  switch (tag) {
    case "TypeScript":
      return <SiTypescript className="w-5 h-5 text-[#3178C6]" />;
    case "React Native":
    case "React":
      return <SiReact className="w-5 h-5 text-[#61DAFB]" />;
    case "Expo":
      return <SiExpo className="w-5 h-5" />;
    case "Node.js":
      return <SiNodedotjs className="w-5 h-5 text-[#339933]" />;
    case "JavaScript":
      return <SiJavascript className="w-5 h-5 text-[#F7DF1E]" />;
    case "Next.js":
      return <SiNextdotjs className="w-5 h-5" />;
    case "SQLite":
      return <SiSqlite className="w-5 h-5 text-[#44A6DA]" />;
    case "PostgreSQL":
      return <SiPostgresql className="w-5 h-5 text-[#4169E1]" />;
    case "Supabase":
      return <SiSupabase className="w-5 h-5 text-[#3FCF8E]" />;
    case "IndexedDB":
      return <Database className="w-5 h-5" />;
    default:
      return null;
  }
};

interface Project {
  title: string;
  category: "Side project" | "School project";
  initials: string;
  accentChar: string;
  role?: string;
  roleHighlight?: boolean;
  description: string;
  tags: string[];
  github?: string;
  link?: string;
  linkLabel?: string;
  download?: string;
  downloadLabel?: string;
  livePreview?: string;
  image?: string;
  imageAlt?: string;
  coverImage?: string;
  previewFrame?: "iphone";
  previewScreens?: {
    mobile: string;
    desktop?: string;
  };
  landscapeCover?: boolean;
  status: string;
  imageFit?: "cover" | "contain";
  bgImage?: string;
  bgColor?: string;
  projectType?: "School project" | "Team capstone";
  projectStatus?: "In progress";
}

const projects: Project[] = [
  {
    title: "Nokma",
    category: "Side project",
    initials: "NK",
    accentChar: "ノ",
    role: "Independent Developer",
    roleHighlight: true,
    status: "Expo build and brand site available",
    description:
      "A mobile nutrition and macro-tracking app built with React Native and SQLite. The linked website is a brand overview; the app build is linked separately.",
    tags: ["TypeScript", "React Native", "Expo", "SQLite"],
    github: "https://github.com/JosephLopezzzz/Nokma",
    link: "https://nokma-branding.vercel.app/",
    linkLabel: "Brand Site",
    livePreview: "https://nokma-branding.vercel.app/",
    download:
      "https://expo.dev/accounts/josephlopezzzz/projects/coach-hoo/builds/67f93af1-f37d-47a7-bfbe-9cd45b51fcad",
    image: "/nokma logo.png",
    imageAlt: "Nokma brand mark",
    bgImage: "/bgg.jpeg",
  },
  {
    title: "Bangwit",
    category: "Side project",
    initials: "BW",
    accentChar: "",
    role: "Independent Developer",
    roleHighlight: true,
    status: "In progress · source repository available",
    projectStatus: "In progress",
    description:
      "A Philippines-wide waterbody explorer and private catch journal in progress. The current prototype is a Cavite pilot while nationwide species coverage and verified fishing guidance are being expanded.",
    tags: ["TypeScript", "Next.js", "React", "IndexedDB"],
    github: "https://github.com/JosephLopezzzz/Bangwit",
    coverImage: "/bangwit-iphone-cover.png",
    previewFrame: "iphone",
    previewScreens: {
      mobile: "/bangwit-mobile-screen.webp",
      desktop: "/bangwit-desktop-screen.webp",
    },
    landscapeCover: true,
  },
  {
    title: "Navo",
    category: "Side project",
    initials: "NV",
    accentChar: "",
    role: "Independent Developer",
    roleHighlight: true,
    status: "Android APK and source repository available",
    description:
      "A destination alarm for Philippine commuters. Riders can save a station or bus stop and choose how far in advance they want an alert.",
    tags: ["TypeScript", "React Native", "Expo", "SQLite"],
    github: "https://github.com/JosephLopezzzz/Navo",
    download:
      "https://github.com/JosephLopezzzz/Navo/releases/download/navo-preview-20261119-c949250/navo.apk",
    downloadLabel: "Download APK",
    coverImage: "/navo-iphone-cover.png",
    previewFrame: "iphone",
    previewScreens: {
      mobile: "/navo-saved-alarms-screen.png",
    },
    landscapeCover: true,
  },
  {
    title: "MatchBite",
    category: "Side project",
    initials: "MB",
    accentChar: "🍴",
    role: "Independent Developer",
    roleHighlight: true,
    status: "Responsive mobile and desktop previews available",
    description:
      "A food-finding web app that matches cravings with pantry ingredients and budget, with mobile and desktop experiences.",
    tags: ["JavaScript", "PWA", "Supabase"],
    github: "https://github.com/JosephLopezzzz/BiteMatch",
    coverImage: "/matchbite-desktop-screen.png",
    previewFrame: "iphone",
    previewScreens: {
      mobile: "/matchbite-mobile-screen.png",
      desktop: "/matchbite-desktop-screen.png",
    },
    landscapeCover: true,
  },
  {
    title: "Fraud Detection in Microfinance",
    category: "School project",
    initials: "FD",
    accentChar: "∑",
    role: "Full-stack development",
    status: "School project · source repository available",
    description:
      "A microfinance management dashboard with rule-based alerts for transaction patterns such as duplicates, rapid activity, large amounts, and after-hours activity.",
    tags: ["TypeScript", "React", "Node.js", "PostgreSQL", "Supabase"],
    github:
      "https://github.com/JosephLopezzzz/Fraud-Detection-System-in-Microfinance",
    image: "/fraud detection.png",
    imageAlt: "Microfinance loan management product page with a sign-in screen",
    imageFit: "contain",
    projectType: "School project",
  },
  {
    title: "HR Management System",
    category: "School project",
    initials: "HR",
    accentChar: "///",
    role: "Full Stack Developer",
    status: "School project · source repository available",
    description:
      "A role-based HR system covering employee records, departments, attendance, leave, performance, payroll, and audit logs. No public interactive demo is linked.",
    tags: ["TypeScript", "React", "PostgreSQL", "Supabase"],
    github:
      "https://github.com/JosephLopezzzz/Human-Resources-Management-System-G1",
    image: "/hrms.png",
    imageAlt: "HR management product page with a sign-in screen",
    imageFit: "contain",
    projectType: "School project",
  },
  {
    title: "FleetOps",
    category: "School project",
    initials: "FT",
    accentChar: "F",
    projectType: "Team capstone",
    status: "Team capstone · source repository available",
    description:
      "A fleet and hotel guest transportation management system covering booking requests, approvals, driver and vehicle scheduling, GPS-tracked trips, and odometer, fuel, and maintenance follow-up.",
    tags: ["Next.js", "React", "Expo", "React Native", "PostgreSQL", "Supabase"],
    github: "https://github.com/ro-mee/fleet-transpo",
    image: "/image copy.png",
    imageFit: "contain",
    imageAlt: "FleetOps fleet and transportation management system",
  },
];

const projectCategoryLabels: Record<Project["category"], string> = {
  "Side project": "Side Projects",
  "School project": "School Projects",
};

const ProjectDeviceCover = ({ project }: { project: Project }) => {
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-md"
    >
      <img
        src={project.coverImage ?? project.previewScreens?.mobile ?? ""}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
      />
    </div>
  );
};

const IphoneScreenPreview = ({
  src,
  alt,
  hideAndroidChrome = false,
}: {
  src: string;
  alt: string;
  hideAndroidChrome?: boolean;
}) => (
  <div className="relative h-full w-auto max-h-full max-w-full shrink-0 aspect-[0.47] rounded-[2.8rem] border-[3px] border-[#737983] bg-gradient-to-br from-[#e4e8ed] via-[#293039] to-[#07090c] p-[7px] shadow-[0_28px_80px_rgba(0,0,0,0.5)]">
    <div className="relative h-full w-full overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#f7faff]">
      <img
        src={src}
        alt={alt}
        className={`absolute object-contain object-center ${hideAndroidChrome ? "inset-0 h-full w-full" : "left-1/2 top-[5%] h-[92%] w-auto max-w-full -translate-x-1/2"}`}
        decoding="async"
      />
      {hideAndroidChrome && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-[5.5%] bg-[#f7faff]"
        />
      )}
      <span className="absolute left-[8%] top-[1.4%] z-20 text-[11px] font-semibold tracking-tight text-[#101827]">
        9:41
      </span>
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[1.1%] z-20 h-[2.8%] w-[34%] -translate-x-1/2 rounded-full bg-black shadow-sm"
      />
      <div
        aria-hidden="true"
        className="absolute right-[7%] top-[1.5%] z-20 flex items-center gap-[3px] text-[#101827]"
      >
        <Signal className="h-3 w-3" strokeWidth={2.5} />
        <Wifi className="h-3 w-3" strokeWidth={2.5} />
        <BatteryFull className="h-[13px] w-[15px]" strokeWidth={2.5} />
      </div>
      {hideAndroidChrome && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-10 h-[4%] bg-[#f7faff]"
        />
      )}
      <span
        aria-hidden="true"
        className="absolute bottom-[2.2%] left-1/2 z-20 h-1 w-[34%] -translate-x-1/2 rounded-full bg-[#152031]"
      />
    </div>
  </div>
);

const ProjectStandardCover = ({ project }: { project: Project }) => (
  <div
    className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-md ${project.bgImage || project.bgColor ? "" : "bg-white"}`}
    style={{
      ...(project.bgImage
        ? {
            backgroundImage: `url('${project.bgImage}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }
        : {}),
      ...(project.bgColor ? { backgroundColor: project.bgColor } : {}),
    }}
  >
    {project.livePreview ? (
      <>
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.05]">
          <iframe
            src={project.livePreview}
            title={`${project.title} live preview`}
            aria-hidden="true"
            tabIndex={-1}
            loading="lazy"
            referrerPolicy="no-referrer"
            sandbox="allow-scripts"
            className="pointer-events-none absolute left-0 top-0 h-[300%] w-[300%] origin-top-left border-0"
            style={{ transform: "scale(0.3333)" }}
          />
        </div>
        <span className="absolute right-2 top-2 z-20 rounded-full border border-white/30 bg-black/60 px-2 py-1 text-[0.6rem] font-mono uppercase tracking-wider text-white backdrop-blur-sm">
          Brand site preview
        </span>
      </>
    ) : project.image ? (
      <img
        src={project.image}
        alt={project.imageAlt ?? project.title}
        loading="lazy"
        decoding="async"
        className={`relative z-10 h-full w-full ${project.imageFit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-500 group-hover:scale-[1.05]`}
      />
    ) : (
      <>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <span
          className="pointer-events-none absolute select-none font-mono text-8xl font-bold"
          style={{
            color: "hsl(var(--foreground)/0.1)",
            letterSpacing: "-0.05em",
          }}
        >
          {project.accentChar}
        </span>
        <span className="relative z-10 font-mono text-5xl font-bold tracking-tighter text-foreground/80">
          {project.initials}
        </span>
      </>
    )}
  </div>
);

type ProjectsSectionProps = {
  mode?: "featured" | "all";
};

const ProjectsSection = ({ mode = "featured" }: ProjectsSectionProps) => {
  const { ref, isVisible } = useScrollAnimation();
  const { playCue } = usePortfolioSound();
  const isAllProjectsPage = mode === "all";
  const visibleProjects = isAllProjectsPage ? projects : projects.slice(0, 3);
  const ProjectTitle = isAllProjectsPage ? "h4" : "h3";

  return (
    <section
      id={isAllProjectsPage ? undefined : "projects"}
      className="w-full relative py-2"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div
        className={`section-container transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="mx-auto w-full max-w-[45rem]">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="mb-0 font-display text-[1.75rem] font-normal leading-tight tracking-tight text-foreground">
              Projects
            </h2>
            {isAllProjectsPage && (
              <Link
                data-sound="click"
                data-sound-hover
                to="/"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Back to Portfolio
              </Link>
            )}
          </div>

          <div id="project-grid" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, index) => (
            <React.Fragment key={project.title}>
            {isAllProjectsPage && (index === 0 || visibleProjects[index - 1].category !== project.category) && (
              <h3 className="col-span-full mb-[-0.5rem] pt-3 font-display text-xl font-medium leading-tight text-foreground">
                {projectCategoryLabels[project.category]}
              </h3>
            )}
            <SpotlightCard
              data-sound-hover
              className="group flex h-full flex-col !rounded-xl !border-dotted !border-border/60 !bg-transparent !p-2.5"
            >
              {project.previewScreens ? (
                <Dialog onOpenChange={(open) => playCue(open ? "open" : "close")}>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      aria-label={`Open ${project.title} screen preview`}
                      className="block w-full shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <div className={`w-full rounded-lg border border-border/30 bg-white p-1.5 ${project.landscapeCover ? "aspect-[3/2] lg:h-40 lg:aspect-auto" : "h-40"}`}>
                        <ProjectDeviceCover project={project} />
                      </div>
                    </button>
                  </DialogTrigger>

                  <DialogContent className="flex h-[100dvh] max-h-[100dvh] w-[100vw] max-w-none flex-col gap-3 overflow-hidden rounded-none border-0 bg-background p-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:h-[calc(100dvh-2rem)] sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100vw-2rem)] sm:max-w-6xl sm:rounded-lg sm:border sm:p-5">
                    <DialogHeader className="shrink-0 pr-10 text-left">
                      <DialogTitle>{project.title} interface</DialogTitle>
                      <DialogDescription>
                        {project.previewScreens.desktop
                          ? "Switch between desktop and iPhone-framed mobile views."
                          : "This mobile screen is shown in an iPhone frame."}
                      </DialogDescription>
                    </DialogHeader>

                    {project.previewScreens.desktop ? (
                      <Tabs
                        defaultValue="mobile"
                        onValueChange={() => playCue("select")}
                        className="flex min-h-0 flex-1 flex-col gap-3"
                      >
                        <TabsList
                          aria-label={`${project.title} screen sizes`}
                          className="grid h-11 w-full shrink-0 grid-cols-2 sm:w-64"
                        >
                          <TabsTrigger data-sound-hover value="mobile" className="min-h-11">
                            Mobile
                          </TabsTrigger>
                          <TabsTrigger data-sound-hover value="desktop" className="min-h-11">
                            Desktop
                          </TabsTrigger>
                        </TabsList>

                        <TabsContent
                          value="mobile"
                          className="mt-0 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-[#e7f5f1] p-2 data-[state=inactive]:hidden"
                        >
                          {project.previewFrame === "iphone" ? (
                            <IphoneScreenPreview
                              src={project.previewScreens.mobile}
                              alt={`${project.title} mobile experience shown in an iPhone frame`}
                            />
                          ) : (
                            <img
                              src={project.previewScreens.mobile}
                              alt={`${project.title} mobile experience`}
                              className="h-full w-full object-contain"
                              decoding="async"
                            />
                          )}
                        </TabsContent>

                        <TabsContent
                          value="desktop"
                          className="mt-0 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-muted/50 p-2 data-[state=inactive]:hidden"
                        >
                          <img
                            src={project.previewScreens.desktop}
                            alt={`${project.title} desktop experience`}
                            className="h-full w-full object-contain"
                            decoding="async"
                          />
                        </TabsContent>
                      </Tabs>
                    ) : project.previewFrame === "iphone" ? (
                      <div
                        className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl p-2 sm:p-4"
                        style={{
                          background:
                            "radial-gradient(ellipse at 50% 20%, rgba(20, 190, 205, 0.22), transparent 40%), linear-gradient(145deg, #071629, #0c3140 55%, #071725)",
                        }}
                      >
                        <IphoneScreenPreview
                          src={project.previewScreens.mobile}
                          alt="Navo Saved alarms screen showing a monitored Blumentritt Station alarm and a PITX Station alarm"
                          hideAndroidChrome
                        />
                      </div>
                    ) : (
                      <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-muted/50 p-2">
                        <img
                          src={project.previewScreens.mobile}
                          alt="Navo Saved alarms screen showing its route reminder interface"
                          className="h-full w-full object-contain"
                          decoding="async"
                        />
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              ) : (
                <a
                  data-sound={!project.link && project.download ? "download" : "click"}
                  href={project.link || project.download || project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title}${project.livePreview ? " live site" : ""}`}
                  className="block w-full shrink-0"
                >
                  <div className={`w-full rounded-lg border border-border/30 bg-white p-1.5 ${project.landscapeCover ? "aspect-[3/2] lg:h-40 lg:aspect-auto" : "h-40"}`}>
                    <ProjectStandardCover project={project} />
                  </div>
                </a>
              )}

              <div className="mt-3 flex flex-grow flex-col">
                <div className="mb-2 flex flex-col items-start gap-1.5">
                  <ProjectTitle className="text-lg font-semibold leading-tight text-foreground transition-colors group-hover:text-primary">
                    {project.title}
                  </ProjectTitle>
                  {(project.projectStatus || (!isAllProjectsPage && project.projectType) || project.projectType === "Team capstone") && (
                    <div className="flex max-w-full flex-wrap gap-1.5">
                      {(!isAllProjectsPage || project.projectType === "Team capstone") && project.projectType && (
                        <span className={`max-w-full whitespace-nowrap rounded-sm border px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider ${project.projectType === "Team capstone" ? "border-primary/35 bg-primary/10 text-primary" : "border-foreground/30 text-muted-foreground"}`}>
                          {project.projectType}
                        </span>
                      )}
                      {project.projectStatus && (
                        <span className="whitespace-nowrap rounded-sm border border-primary/35 bg-primary/10 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider text-primary">
                          {project.projectStatus}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {project.role && (
                  project.roleHighlight ? (
                    <p className="mb-2 inline-flex w-fit items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                      {project.role}
                    </p>
                  ) : (
                    <p className="mb-2 text-xs font-medium text-muted-foreground">
                      {project.role}
                    </p>
                  )
                )}

                <p className="mb-4 flex-grow text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-2">
                  <TooltipProvider delayDuration={100}>
                    {project.tags.map((tag) => {
                      const icon = getTechIcon(tag);
                      return (
                        <Tooltip key={tag}>
                          <TooltipTrigger asChild>
                            <span data-sound-hover role="img" aria-label={tag} tabIndex={0} className="inline-flex h-5 w-5 shrink-0 items-center justify-center text-muted-foreground transition-opacity hover:opacity-70">
                              {icon ? (
                                icon
                              ) : (
                                <span className="text-xs font-mono">
                                  {tag.slice(0, 2)}
                                </span>
                              )}
                            </span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{tag}</p>
                          </TooltipContent>
                        </Tooltip>
                      );
                    })}
                  </TooltipProvider>
                </div>

                <div
                  className={`mt-auto flex items-center border-t border-border/60 pt-3 ${project.download || project.link ? "justify-between gap-2" : "justify-end"}`}
                >
                  {project.github && (
                    <a
                      data-sound="softClick"
                      data-sound-hover
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="relative z-20 flex items-center gap-1 text-[0.65rem] font-mono uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground group/link"
                    >
                      <Github size={14} />
                      <span>
                        {project.download || project.link
                          ? "Code"
                          : "View Github"}
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform"
                      />
                    </a>
                  )}

                  <div className="flex items-center gap-2.5">
                    {project.download && (
                      <a
                        data-sound="download"
                        data-sound-hover
                        href={project.download}
                        target="_blank"
                        rel="noreferrer"
                        className="relative z-20 flex items-center gap-1 text-[0.65rem] font-mono font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground group/link"
                      >
                        <Download size={14} />
                        <span>{project.downloadLabel || "Download"}</span>
                        <ArrowUpRight
                          size={14}
                          className="group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform"
                        />
                      </a>
                    )}

                    {project.link && (
                      <a
                        data-sound="click"
                        data-sound-hover
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="relative z-20 flex items-center gap-1 text-[0.65rem] font-mono uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground group/link"
                      >
                        <span>{project.linkLabel || "Visit Site"}</span>
                        <ArrowUpRight
                          size={14}
                          className="group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform"
                        />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </SpotlightCard>
            </React.Fragment>
          ))}
          </div>

          {!isAllProjectsPage && (
            <div className="mt-7 flex justify-center">
              <Link
                data-sound="click"
                data-sound-hover
                to="/projects"
                className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Explore All Projects
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
