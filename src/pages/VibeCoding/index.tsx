import SplitText from '../../components/xiaoguo'

interface VibeWork {
  tag: 'Vibe Coding' | 'AI Coding'
  period: string
  titleZh: string
  titleEn: string
  descZh: string
  descEn: string
}

const VIBE_WORKS: VibeWork[] = [
  {
    tag: 'Vibe Coding',
    period: '2024年1月 — 至今',
    titleZh: '语义网络重构实验',
    titleEn: 'The Semantic Web Redux',
    descZh: '基于现代大语言模型抽象重构数据连接方式，构建能实时适应用户意图的自组织知识图谱。',
    descEn: 'Reimagining data connectivity using LLM abstractions — a self-organizing knowledge graph that adapts to user intent in real-time.',
  },
  {
    tag: 'AI Coding',
    period: '2023年11月 — 12月',
    titleZh: '用 GPT-4 构建流体界面',
    titleEn: 'Fluid Interfaces with GPT-4',
    descZh: '纯通过自然语言提示生成响应式布局的探索，研究开发者控制权与机器自主性之间的边界。',
    descEn: 'A study on generating responsive layouts purely through natural language prompts — exploring the balance between developer control and machine autonomy.',
  },
  {
    tag: 'Vibe Coding',
    period: '2023年8月 — 10月',
    titleZh: '氛围驱动的设计系统',
    titleEn: 'Atmospheric Design Systems',
    descZh: '构建一套根据内容情感分析和用户上下文动态调整颜色与间距的 UI 组件库。',
    descEn: 'Building a library of emotive UI components that shift color and spacing based on sentiment analysis and user context.',
  },
  {
    tag: 'AI Coding',
    period: '2023年5月 — 7月',
    titleZh: '神经导航模式研究',
    titleEn: 'Neural Navigation Patterns',
    descZh: '在复杂企业级 Dashboard 中预测用户工作流的导航系统，将操作摩擦降低 40%。',
    descEn: 'A predictive navigation system anticipating user workflows in enterprise dashboards, reducing friction by 40%.',
  },
]

const VibeCoding = () => {
  return (
    <div className="pt-40 pb-section-gap">
      <div className="max-w-container-grid mx-auto px-margin-mobile md:px-gutter">

        {/* Header */}
        <header className="mb-16">
          <p className="text-label-md tracking-[0.2em] text-secondary uppercase mb-2">
            AI-Assisted Creation
          </p>
          <SplitText
            text="Vibe Coding 作品集"
            tag="h1"
            className="text-headline-xl text-on-surface mb-4"
            delay={50}
            duration={1.1}
            ease="power3.out"
            splitType="words"
            from={{ opacity: 0, y: 30 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-50px"
            textAlign="left"
          />
          <p className="text-body-lg text-on-surface-variant max-w-container-text">
            探索高层意图与 AI 辅助创作的交汇处，记录用流式迭代工作流构建数字体验的旅程。
          </p>
          <p className="text-body-md text-on-surface-variant/60 max-w-container-text mt-1 italic">
            Exploring the intersection of intentionality and AI-assisted creation through fluid, iterative workflows.
          </p>
        </header>

        {/* Work grid */}
        <div className="grid grid-cols-1 gap-12">
          {VIBE_WORKS.map((work, idx) => (
            <article
              key={idx}
              className="vibe-card bg-surface-container-low p-8 border border-outline-variant/30"
            >
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="border border-primary-container text-primary-container px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold">
                      {work.tag}
                    </span>
                    <span className="text-label-md text-secondary">{work.period}</span>
                  </div>
                  <h2 className="text-headline-md text-on-surface mb-1">{work.titleZh}</h2>
                  <p className="text-[13px] text-secondary/60 italic mb-4">{work.titleEn}</p>
                  <p className="text-body-md text-on-surface mb-2">{work.descZh}</p>
                  <p className="text-[13px] text-on-surface-variant/60 italic">{work.descEn}</p>
                </div>

                <div className="w-full md:w-[300px] h-[180px] bg-surface-dim border border-dashed border-outline flex items-center justify-center shrink-0">
                  <span className="text-label-md text-secondary uppercase tracking-widest">预览 · Preview</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default VibeCoding
