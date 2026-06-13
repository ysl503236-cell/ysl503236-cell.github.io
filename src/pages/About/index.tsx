import SplitText from '../../components/xiaoguo'

const SKILLS = [
  { zh: '用户洞察', en: 'User Insight' },
  { zh: '用户增长运营', en: 'User Growth Operations' },
  { zh: '产品运营', en: 'Product Operations' },
  { zh: 'Vibe Coding', en: 'Vibe Coding' },
]

const JOB_TARGETS = [
  { zh: 'AI 产品经理', en: 'AI Product Manager' },
  { zh: 'AI 产品运营', en: 'AI Product Operations' },
  { zh: '用户增长运营', en: 'User Growth Operations' },
]

const About = () => {
  return (
    <div className="pt-40 pb-section-gap px-margin-mobile">
      <div className="max-w-container-text mx-auto flex flex-col items-center">

        {/* Page title */}
        <div className="text-center mb-section-gap">
          <p className="text-label-md tracking-[0.2em] text-secondary uppercase mb-2">About Me</p>
          <SplitText
            text="关于我"
            tag="h1"
            className="text-headline-xl text-on-surface"
            delay={60}
            duration={1.2}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-50px"
            textAlign="center"
          />
        </div>

        {/* Profile Block */}
        <section className="flex flex-col items-center text-center mb-section-gap w-full">
          <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-primary/30 mb-8 transition-transform hover:scale-105 duration-500">
            <img src="/avatar.png" alt="Celine Yi" className="w-full h-full object-cover" />
          </div>

          <h2 className="text-headline-lg text-on-surface mb-1">Celine</h2>

          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {[
              { zh: '年龄', en: '28' },
              { zh: '狮子座 ♌', en: 'Leo' },
              { zh: 'MBTI', en: 'INFJ' },
            ].map(tag => (
              <span key={tag.zh} className="bg-surface-container-high px-4 py-1.5 rounded-full text-label-md text-secondary">
                <span>{tag.zh}</span>
                <span className="opacity-40 ml-1">· {tag.en}</span>
              </span>
            ))}
          </div>

          <div className="space-y-1.5 text-secondary text-body-md">
            <p>📍 广州 · Based in Guangzhou</p>
            <p>🎓 市场营销本科 · Marketing Graduate</p>
          </div>
        </section>

        {/* Skills */}
        <section className="w-full mb-section-gap">
          <div className="mb-10 text-center">
            <p className="text-label-md tracking-[0.2em] text-outline uppercase">Skills & Expertise</p>
            <p className="text-[13px] text-secondary mt-1">技能专长</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {SKILLS.map(skill => (
              <span key={skill.zh} className="skill-badge">
                {skill.zh}
                <span className="opacity-50 ml-1 text-[11px]">{skill.en}</span>
              </span>
            ))}
          </div>
        </section>

        {/* Job Target */}
        <section className="w-full mb-section-gap">
          <div className="mb-10 text-center">
            <p className="text-label-md tracking-[0.2em] text-outline uppercase">Job Target</p>
            <p className="text-[13px] text-secondary mt-1">求职方向</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {JOB_TARGETS.map(target => (
              <span
                key={target.zh}
                className="bg-primary-container/30 border border-primary/30 text-primary px-5 py-2 rounded-full text-label-md"
              >
                {target.zh}
                <span className="opacity-50 ml-1 text-[11px]">{target.en}</span>
              </span>
            ))}
          </div>
        </section>

        {/* Interests */}
        <section className="w-full text-center">
          <div className="mb-10">
            <p className="text-label-md tracking-[0.2em] text-outline uppercase">Interests</p>
            <p className="text-[13px] text-secondary mt-1">兴趣爱好</p>
          </div>
          <div className="flex flex-wrap justify-center gap-12">
            {[
              { emoji: '🎾', zh: '网球', en: 'Tennis' },
              { emoji: '🎭', zh: '音乐剧', en: 'Musical Theatre' },
              { emoji: '🤖', zh: '探索AI', en: 'Exploring AI' },
            ].map(item => (
              <div key={item.zh} className="flex flex-col items-center group">
                <span className="text-3xl mb-3 transition-transform group-hover:scale-110 duration-300">
                  {item.emoji}
                </span>
                <span className="text-body-md text-on-surface font-medium">{item.zh}</span>
                <span className="text-[11px] text-secondary/60 mt-0.5">{item.en}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Quote */}
        <section className="w-full mt-section-gap border-t border-outline-variant/30 pt-section-gap">
          <p className="text-body-lg text-on-surface leading-relaxed text-center mb-3">
            "连接创意营销策略与新兴AI技术，让产品既有技术深度，也有人文温度。"
          </p>
          <p className="text-body-md text-on-surface-variant/60 leading-relaxed text-center italic">
            "Bridging creative marketing strategy and emerging AI technologies — where products have both technical depth and human warmth."
          </p>
        </section>
      </div>
    </div>
  )
}

export default About
