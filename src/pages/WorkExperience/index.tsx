import SplitText from '../../components/xiaoguo'

interface WorkEntry {
  period: string
  company: string
  titleZh: string
  titleEn: string
  responsibilities: { zh: string; en: string }[]
}

const WORK_ENTRIES: WorkEntry[] = [
  {
    period: '2022 — 至今',
    company: 'Company A',
    titleZh: '高级产品经理 · AI 方向负责人',
    titleEn: 'Senior PM: Lead AI Initiatives',
    responsibilities: [
      {
        zh: '主导大语言模型融入核心产品流程，用户操作效率提升 40%。',
        en: 'Spearheaded LLM integration into core product workflows, increasing user efficiency by 40%.',
      },
      {
        zh: '管理 12 人跨职能团队，6 个月内上线三个高影响力 AI 功能。',
        en: 'Managed cross-functional teams of 12 to launch three high-impact AI features in six months.',
      },
      {
        zh: '制定生成式 AI 产品策略与路线图，订阅续费率提升 15%。',
        en: 'Defined generative AI product roadmap, resulting in a 15% uptick in subscription renewals.',
      },
    ],
  },
  {
    period: '2020 — 2022',
    company: 'Company B',
    titleZh: '产品负责人 · 用户留存专项',
    titleEn: 'Product Owner: Retention Focus',
    responsibilities: [
      {
        zh: '设计并落地数据驱动的忠诚度计划，年流失率下降 22%。',
        en: 'Designed a data-driven loyalty program that reduced churn rate by 22% year-over-year.',
      },
      {
        zh: '通过 A/B 测试优化新用户引导流程，第 7 日留存提升 30%。',
        en: 'Optimized onboarding flows via A/B testing, improving Day-7 retention by 30%.',
      },
      {
        zh: '与数据科学团队合作构建流失预测模型，实现主动触达。',
        en: 'Collaborated with data science to build predictive churn models for proactive outreach.',
      },
    ],
  },
  {
    period: '2018 — 2020',
    company: 'Company C',
    titleZh: '增长运营专家 · 用户规模扩张',
    titleEn: 'Growth Specialist: Scale User Base',
    responsibilities: [
      {
        zh: '设计病毒式传播机制，月活用户从 1 万增长至 25 万。',
        en: 'Executed viral loop mechanics growing MAU from 10k to 250k.',
      },
      {
        zh: '管理 50 万美元年度效果营销预算，持续降低 CAC。',
        en: 'Oversaw $500k annual performance marketing budget with focus on lowering CAC.',
      },
      {
        zh: '开创 KOL 合作项目，建立可持续的顶层获客渠道。',
        en: 'Pioneered influencer partnership programs as a sustainable top-of-funnel channel.',
      },
    ],
  },
]

const WorkExperience = () => {
  return (
    <div className="pt-40 pb-section-gap px-margin-mobile">
      <div className="max-w-[800px] mx-auto">

        {/* Header */}
        <header className="mb-element-gap">
          <p className="text-label-md tracking-[0.2em] text-secondary uppercase mb-2">
            Professional Narrative
          </p>
          <SplitText
            text="工作经历"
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
            在不同规模的组织中推动产品增长、构建系统并引领 AI 方向。
          </p>
          <p className="text-body-md text-on-surface-variant/60 max-w-container-text mt-1 italic">
            A journey through building products, scaling systems, and leading AI initiatives.
          </p>
        </header>

        {/* Timeline */}
        <div className="relative border-l-2 border-outline-variant/50 ml-4 mt-16">
          {WORK_ENTRIES.map((entry, idx) => (
            <div
              key={idx}
              className={`relative pl-10 ${idx < WORK_ENTRIES.length - 1 ? 'mb-16' : ''}`}
            >
              <div className="absolute -left-[7px] top-[10px] w-3.5 h-3.5 rounded-full bg-primary border-2 border-background" />
              <div className="flex flex-col gap-2">
                <span className="text-label-md text-primary tracking-widest uppercase">
                  {entry.period}
                </span>
                <h2 className="text-headline-md text-on-surface">{entry.company}</h2>
                <div>
                  <h3 className="text-body-lg font-semibold text-on-surface">{entry.titleZh}</h3>
                  <p className="text-[13px] text-secondary/70 italic">{entry.titleEn}</p>
                </div>
                <div className="mt-4 space-y-4 max-w-container-text">
                  {entry.responsibilities.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-outline mt-2.5 shrink-0" />
                      <div>
                        <p className="text-body-md text-on-surface">{item.zh}</p>
                        <p className="text-[13px] text-on-surface-variant/60 italic mt-0.5">{item.en}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Skills */}
        <section className="mt-32 pt-16 border-t border-outline-variant/30">
          <div className="mb-8">
            <p className="text-label-md text-secondary uppercase tracking-[0.2em]">Technical Proficiencies</p>
            <p className="text-[13px] text-secondary/60 mt-1">技能专长</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { zh: 'AI/ML 策略', en: 'AI/ML Strategy' },
              { zh: '产品增长', en: 'Product Growth' },
              { zh: '留存建模', en: 'Retention Modeling' },
              { zh: '敏捷管理', en: 'Agile Leadership' },
              { zh: 'SQL & 数据分析', en: 'SQL & Analytics' },
              { zh: '系统设计', en: 'System Design' },
            ].map(skill => (
              <span key={skill.zh} className="skill-badge">
                {skill.zh}
                <span className="opacity-40 ml-1 text-[11px]">{skill.en}</span>
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default WorkExperience
