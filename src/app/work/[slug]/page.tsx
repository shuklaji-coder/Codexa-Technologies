import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, MessageSquare, Smartphone } from "lucide-react";
import { projectsData } from "@/data/projectsData";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.id,
  }));
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = projectsData.find((p) => p.id === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#030307] text-[#F5F3EE] py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A4A6BA] hover:text-[#F5F3EE] transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4 text-[#7C5CFF]" />
          <span>Back to Selected Works</span>
        </Link>

        {/* Header */}
        <div className="pb-8 border-b border-white/[0.08] mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#090912] border border-white/[0.08] text-[11px] font-mono text-[#00F0FF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
              {project.statusBadge}
            </span>
            <span className="text-xs font-mono text-[#6B6B82]">
              {project.category}
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F3EE] mb-4">
            {project.name}
          </h1>
          <p className="text-base sm:text-lg text-[#A4A6BA] leading-relaxed max-w-3xl">
            {project.subHeader}
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="violet-glow-btn px-5 py-3 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold text-white inline-flex items-center gap-2"
              >
                <span>Visit Live Platform</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <a
              href={`https://wa.me/919580849709?text=${encodeURIComponent(project.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-[#090912] hover:bg-[#10101D] border border-white/[0.1] font-heading text-xs uppercase tracking-wider font-semibold text-[#F5F3EE] inline-flex items-center gap-2 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>Discuss Similar Build</span>
            </a>
          </div>
        </div>

        {/* Video Frame */}
        <div className="rounded-3xl overflow-hidden bg-[#090912] border border-white/[0.08] mb-10 shadow-2xl">
          <div className="px-4 py-2.5 border-b border-white/[0.07] text-[11px] font-mono text-[#6B6B82]">
            {project.browserUrl}
          </div>
          <div className="aspect-video bg-black">
            <video
              src={project.videoSrc}
              controls
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {project.impactStats.map((stat) => (
            <div key={stat.label} className="glass-card rounded-2xl p-6">
              <div className="font-heading text-3xl font-bold text-[#E2C792] mb-1">
                {stat.stat}
              </div>
              <div className="text-sm font-semibold text-[#F5F3EE] mb-1">{stat.label}</div>
              <p className="text-xs text-[#A4A6BA] leading-relaxed">{stat.desc}</p>
            </div>
          ))}
        </div>

        {/* Capabilities & Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#F5F3EE] mb-5">
              Core Deliverables
            </h2>
            <div className="space-y-3">
              {project.capabilities.map((cap) => (
                <div key={cap} className="flex items-start gap-2.5 text-sm text-[#A4A6BA]">
                  <CheckCircle2 className="w-4 h-4 text-[#7C5CFF] shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>

            {project.appLinks && (
              <div className="mt-6 pt-5 border-t border-white/[0.07] flex flex-wrap gap-2">
                {project.appLinks.map((app) => (
                  <a
                    key={app.label}
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#030307] border border-white/[0.1] hover:border-[#00F0FF]/50 text-xs font-mono text-[#F5F3EE]"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-[#00F0FF]" />
                    <span>{app.badge}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#F5F3EE] mb-5">
              Engineering Architecture
            </h2>
            <div className="space-y-4">
              {project.architectureDetails.map((detail) => (
                <div key={detail.title}>
                  <div className="text-sm font-semibold text-[#F5F3EE] mb-1">
                    {detail.title}
                  </div>
                  <p className="text-xs text-[#A4A6BA] leading-relaxed">{detail.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stack */}
        <div className="studio-surface rounded-2xl p-6">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B6B82] mb-3">
            Technology Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg bg-[#030307] border border-white/[0.08] text-xs font-mono text-[#F5F3EE]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
