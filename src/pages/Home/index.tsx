import { useNavigate } from 'react-router-dom'
import SplitText from '../../components/xiaoguo'
import Strands from '../../components/Strands'

const Home = () => {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-margin-mobile pt-24 overflow-hidden">

      {/* Strands background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Strands
          colors={['#c8b4e8', '#675684', '#d2bdf2', '#ebdcff']}
          count={4}
          speed={0.3}
          amplitude={0.8}
          waviness={0.8}
          thickness={0.6}
          glow={2.2}
          taper={4}
          spread={1.2}
          intensity={0.5}
          saturation={1.8}
          opacity={0.55}
          scale={1.6}
          glass={false}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Content — above strands */}
      <div className="relative z-10 max-w-container-text w-full flex flex-col items-center text-center">
        {/* Avatar */}
        <div className="mb-12">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-primary/30 transition-all duration-300 hover:border-primary hover:scale-105">
            <img
              src="/avatar.png"
              alt="Celine Yi"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Hero text */}
        <div className="space-y-4 w-full flex flex-col items-center">
          <p className="text-label-md tracking-[0.2em] text-secondary uppercase">
            Hi, Here is
          </p>

          <SplitText
            text="CELINE YI"
            tag="h1"
            className="text-headline-xl-mobile md:text-headline-xl text-on-surface tracking-tight"
            delay={60}
            duration={1.2}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 50 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0}
            rootMargin="0px"
            textAlign="center"
          />

          <SplitText
            text="懂用户增长的AI产品经理"
            tag="p"
            className="text-body-lg text-secondary max-w-[500px] mx-auto pt-2"
            delay={40}
            duration={0.9}
            ease="power2.out"
            splitType="chars"
            from={{ opacity: 0, y: 20 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0}
            rootMargin="0px"
            textAlign="center"
          />

          <SplitText
            text="AI-Driven Product Manager · User Growth Specialist"
            tag="p"
            className="text-label-md text-secondary/60 max-w-[480px] mx-auto"
            delay={30}
            duration={0.8}
            ease="power2.out"
            splitType="words"
            from={{ opacity: 0, y: 15 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0}
            rootMargin="0px"
            textAlign="center"
          />

          <div className="pt-8">
            <button
              onClick={() => navigate('/contact')}
              className="bg-primary-container text-on-primary-container px-10 py-4 rounded-full text-label-md font-semibold uppercase tracking-widest hover:opacity-90 transition-all duration-300 hover:-translate-y-0.5"
            >
              联系我 · Contact Me
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
