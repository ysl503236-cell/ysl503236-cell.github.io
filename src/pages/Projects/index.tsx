import SplitText from '../../components/xiaoguo'

interface Project {
  period: string
  name: string
  nameEn: string
  metric: string
  tag: string
  backgroundZh: string
  backgroundEn: string
  insightsZh: string
  insightsEn: string
}

const PROJECTS: Project[] = [
  {
    period: '2023 — 至今',
    name: '心境健康平台',
    nameEn: 'Aura Wellness Platform',
    metric: '+30% 留存率',
    tag: 'Vibe Coding',
    backgroundZh: '构建综合心理健康生态系统，运用氛围设计原则降低用户认知负荷，集成实时生物反馈与生成式环境音景。',
    backgroundEn: 'Developed a mental health ecosystem leveraging atmospheric design to reduce cognitive load, integrating real-time biofeedback and generative ambient soundscapes.',
    insightsZh: '通过优先考虑留白和色调分层而非复杂导航层级，用户跳出率在初始引导阶段显著降低。',
    insightsEn: 'Prioritizing whitespace and tonal layering over complex hierarchies significantly decreased bounce rates during onboarding.',
  },
  {
    period: '2022 — 2023',
    name: '以太商业套件',
    nameEn: 'Ether Commerce Suite',
    metric: '+15% 转化率',
    tag: 'FinTech',
    backgroundZh: '重新设计 B2B 采购体验，去除传统仪表盘冗余信息，以聚焦的流式交互模型替代，突出紧急任务优先级。',
    backgroundEn: 'Re-imagined B2B procurement by replacing dashboard noise with a focused, stream-based interaction model highlighting urgent tasks.',
    insightsZh: '用色调分层取代传统阴影，提升了低分辨率移动设备的视觉清晰度，远程仓库管理员任务完成率显著提升。',
    insightsEn: 'Tonal layering instead of drop shadows improved visual clarity on low-resolution mobile displays, raising task completion rates.',
  },
  {
    period: '2021 — 2022',
    name: '极简作品集引擎',
    nameEn: 'Mono Portfolio Engine',
    metric: '-40% 延迟',
    tag: 'Architecture',
    backgroundZh: '为建筑师和极简主义艺术家构建 Headless CMS 与前端框架，在承载大型图片资产的同时不牺牲"数字呼吸感"。',
    backgroundEn: 'Built a headless CMS and frontend framework for architects and minimalist artists, optimizing massive image assets without sacrificing breathing room.',
    insightsZh: '固定网格模型与 120px+ 的垂直节奏造就了更精心策划的浏览体验，用户平均访问时长与艺术家简介互动率明显提升。',
    insightsEn: 'Fixed grid and vertical rhythm of 120px+ gaps created a curated experience, boosting session duration and artist bio engagement.',
  },
]

const Projects = () => {
  return (
    <div className="pt-[160px] pb-section-gap px-margin-mobile">
      <div className="max-w-container-grid mx-auto">

        {/* Header */}
        <header className="mb-16">
          <p className="text-label-md tracking-[0.2em] text-secondary uppercase mb-2">
            Selected Projects
          </p>
          <SplitText
            text="项目案例"
            tag="h1"
            className="text-headline-xl text-on-surface mb-4"
            delay={60}
            duration={1.2}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-50px"
            textAlign="left"
          />
          <p className="text-body-lg text-on-surface-variant max-w-container-text">
            以用户为核心，专注极简体验、产品性能与关键数据提升的精选项目。
          </p>
          <p className="text-body-md text-on-surface-variant/60 max-w-container-text mt-1 italic">
            A curated collection focusing on minimalism, performance, and user-centric metrics.
          </p>
        </header>

        {/* Project list */}
        <div className="space-y-element-gap">
          {PROJECTS.map((project, idx) => (
            <article
              key={idx}
              className="project-card group relative border border-outline-variant/30 bg-surface-container-low p-8 rounded-lg flex flex-col md:flex-row gap-8"
            >
              <div className="absolute -left-2 top-8 w-4 h-4 rounded-full bg-primary border-4 border-background z-10 group-hover:scale-110 transition-transform" />

              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="text-label-md text-primary uppercase tracking-widest">
                    {project.period}
                  </span>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 rounded-full border border-primary text-[10px] font-bold text-primary uppercase tracking-tighter bg-primary-container/10">
                      {project.metric}
                    </span>
                    <span className="px-3 py-1 rounded-full border border-outline text-[10px] font-bold text-secondary uppercase tracking-tighter">
                      {project.tag}
                    </span>
                  </div>
                </div>

                <h2 className="text-headline-md text-on-surface">
                  <a href="#" className="hover:text-primary transition-colors inline-flex items-center gap-2">
                    {project.name}
                    <span className="text-[13px] font-normal text-secondary/60">{project.nameEn}</span>
                    <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      arrow_outward
                    </span>
                  </a>
                </h2>

                <div className="space-y-1">
                  <h3 className="text-label-md text-secondary uppercase">
                    背景 <span className="opacity-50 normal-case">· Background</span>
                  </h3>
                  <p className="text-body-md text-on-surface">{project.backgroundZh}</p>
                  <p className="text-[13px] text-on-surface-variant/60 italic">{project.backgroundEn}</p>
                </div>
                <div className="space-y-1">
                  <h3 className="text-label-md text-secondary uppercase">
                    洞察 <span className="opacity-50 normal-case">· Insights</span>
                  </h3>
                  <p className="text-body-md text-on-surface">{project.insightsZh}</p>
                  <p className="text-[13px] text-on-surface-variant/60 italic">{project.insightsEn}</p>
                </div>
              </div>

              <div className="w-full md:w-[320px] aspect-video bg-surface-dim border border-dashed border-outline-variant flex items-center justify-center rounded overflow-hidden shrink-0">
                <span className="text-label-md text-secondary">[项目截图]</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects
