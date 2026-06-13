import { useState, useRef, type FormEvent } from 'react'
import SplitText from '../../components/xiaoguo'
import Lightfall from '../../components/lightfall'

interface FormState {
  name: string
  email: string
  message: string
}

const Contact = () => {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (e.target.tagName === 'TEXTAREA' && textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    // TODO: integrate with backend / email service
    console.log('Form submitted:', form)
  }

  return (
    <div>
      {/* ── Dark Hero with Lightfall ── */}
      <section className="relative overflow-hidden bg-[#0f0a1e]" style={{ minHeight: '70vh' }}>
        {/* Lightfall background */}
        <div className="absolute inset-0 z-0">
          <Lightfall
            colors={['#d2bdf2', '#c8b4e8', '#ebdcff', '#a78bba']}
            backgroundColor="#0f0a1e"
            speed={0.5}
            streakCount={2}
            streakWidth={0.8}
            streakLength={1.2}
            glow={1.2}
            density={0.5}
            twinkle={0.8}
            zoom={2.5}
            backgroundGlow={0.3}
            opacity={0.9}
            mouseInteraction
            mouseStrength={0.4}
            mouseRadius={1}
          />
        </div>

        {/* Hero content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-margin-mobile py-32 pt-48">
          {/* Avatar */}
          <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-primary-container/60 mb-10 transition-transform duration-500 hover:scale-105">
            <img src="/avatar.png" alt="Celine Yi" className="w-full h-full object-cover" />
          </div>

          <SplitText
            text="欢迎联系我"
            tag="h1"
            className="text-headline-xl text-white mb-2"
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
          <p className="text-[13px] tracking-[0.1em] text-white/40 italic mb-6">
            Feel free to reach out!
          </p>
          <p className="text-body-lg text-white/70 mb-10 max-w-[460px]">
            随时欢迎聊聊新机会、合作项目，或关于产品设计与 AI 的一切。
          </p>

          {/* Contact links */}
          <div className="flex flex-col items-center gap-6">
            <a
              href="mailto:celine@example.com"
              className="group flex items-center gap-3 text-primary-container transition-all duration-300 hover:text-white"
            >
              <span className="material-symbols-outlined text-[20px]">mail</span>
              <span className="text-body-md border-b border-primary-container/50 group-hover:border-white group-hover:pb-1 transition-all">
                celine@example.com
              </span>
            </a>

            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-3 rounded-full border border-primary-container/60 text-primary-container text-label-md hover:bg-primary-container/20 transition-all duration-300 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">chat_bubble</span>
                <span>微信 · WeChat</span>
              </button>
              <a
                href="https://github.com/celine"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 rounded-full bg-primary-container text-on-primary-container text-label-md hover:opacity-90 transition-all duration-300 flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">code</span>
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── White Form Section ── */}
      <section className="bg-background px-margin-mobile py-24">
        <form
          onSubmit={handleSubmit}
          className="max-w-[600px] mx-auto"
        >
          <div className="mb-10">
            <p className="text-label-md tracking-[0.2em] text-secondary uppercase">Send a Message</p>
            <p className="text-[13px] text-secondary/60 mt-1">发送留言</p>
          </div>
          <div className="grid grid-cols-1 gap-8">
            <input
              type="text"
              name="name"
              placeholder="您的姓名 · Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full bg-transparent border-0 border-b border-outline py-4 focus:outline-none focus:border-primary transition-colors placeholder:text-secondary/50 text-body-md"
            />
            <input
              type="email"
              name="email"
              placeholder="邮箱地址 · Email Address"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-transparent border-0 border-b border-outline py-4 focus:outline-none focus:border-primary transition-colors placeholder:text-secondary/50 text-body-md"
            />
            <textarea
              ref={textareaRef}
              name="message"
              placeholder="留言内容 · Your Message"
              rows={1}
              value={form.message}
              onChange={handleChange}
              className="w-full bg-transparent border-0 border-b border-outline py-4 focus:outline-none focus:border-primary transition-colors placeholder:text-secondary/50 text-body-md resize-none"
            />
            <button
              type="submit"
              className="mt-4 self-start bg-primary text-on-primary px-10 py-4 text-label-md hover:opacity-90 transition-opacity tracking-widest uppercase"
            >
              发送 · Send Message
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default Contact
