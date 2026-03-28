import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Tooth, Star, WhatsappLogo, InstagramLogo, Phone, Heart, ShieldCheck, Users, Syringe, FirstAid, Clock } from '@phosphor-icons/react'
import './App.css'

const WA = 'https://wa.me/5548999721329?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20Cassiane%20Meira%20Odontologia!'
const IG = 'https://www.instagram.com/dracassianeingleses/'
const TEL = 'tel:+554832666180'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] } }),
}
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

function Stars({ n = 5, size = 14 }) {
  return <div className="stars">{Array.from({ length: n }, (_, i) => <Star key={i} size={size} weight="fill" color="#E8A0BF" />)}</div>
}

function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-logo"><Tooth size={20} weight="duotone" color="#E8A0BF" /> Cassiane Meira</div>
      <a href={WA} target="_blank" rel="noopener noreferrer" className="nb">
        <WhatsappLogo size={16} weight="duotone" /> Agendar
      </a>
    </nav>
  )
}

const depoimentos = [
  { text: 'A Dra. Cassiane é uma profissional incrível. Me senti acolhida desde a primeira consulta. Meu sorriso nunca esteve tão bonito!', author: 'Maria C.', rating: 5 },
  { text: 'Minha família inteira se trata aqui há mais de 10 anos. Confiança total na equipe. Super recomendo!', author: 'Roberto S.', rating: 5 },
  { text: 'Fiz meus implantes com a Dra. Cassiane e não tenho palavras. Profissionalismo e carinho em cada etapa.', author: 'Ana Paula M.', rating: 5 },
  { text: 'Atendimento humanizado de verdade. A equipe toda é muito atenciosa e o consultório é lindo.', author: 'Lucas F.', rating: 5 },
  { text: 'Melhor dentista dos Ingleses! Sempre indico para amigos e todos voltam agradecendo.', author: 'Juliana R.', rating: 5 },
  { text: 'A Dra. Carolina fez minha ortodontia e ficou perfeito. Equipe multidisciplinar que funciona de verdade.', author: 'Pedro H.', rating: 5 },
]

function Hero() {
  return (
    <section className="hero">
      <div className="mx hero-inner">
        <motion.div className="hero-testimonial-card" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
          <Stars />
          <p className="hero-quote">&ldquo;A Dra. Cassiane transformou meu sorriso e minha autoestima. Mais de 20 anos de experiência que fazem toda diferença.&rdquo;</p>
          <span className="hero-author">Fernanda L. — Paciente há 8 anos</span>
        </motion.div>
        <motion.div className="hero-text" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}>
          <div className="hero-badge"><Heart size={14} weight="fill" /> 4.7 ★ no Google • 35 avaliações</div>
          <h1>Seu sorriso merece cuidado de <span className="c">quem entende</span></h1>
          <p className="hero-sub">Odontologia multidisciplinar nos Ingleses, Florianópolis. Mais de 20 anos transformando sorrisos com confiança e carinho.</p>
          <div className="hero-btns">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="big">
              <WhatsappLogo size={20} weight="duotone" /> Agendar Consulta
            </a>
            <a href={TEL} className="big-sec">
              <Phone size={20} weight="duotone" /> (48) 3266-6180
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const servicos = [
  { icon: <Syringe size={28} weight="duotone" />, title: 'Implantes Dentários', desc: 'Especialidade da Dra. Cassiane. Implantes 3i com tecnologia avançada e mais de 10 anos de experiência.' },
  { icon: <Tooth size={28} weight="duotone" />, title: 'Próteses', desc: 'Próteses fixas e removíveis com materiais de última geração. Naturalidade e conforto.' },
  { icon: <ShieldCheck size={28} weight="duotone" />, title: 'Ortodontia', desc: 'Alinhamento dental com Dra. Carolina Macedo, especialista em ortodontia e DTM.' },
  { icon: <FirstAid size={28} weight="duotone" />, title: 'Endodontia', desc: 'Tratamento de canal com Dra. Carla Pelzer. Técnica precisa e indolor.' },
  { icon: <Heart size={28} weight="duotone" />, title: 'Dentística', desc: 'Restaurações estéticas e clareamento dental com Cátia Hackbarth.' },
  { icon: <Clock size={28} weight="duotone" />, title: 'Cirurgia Oral', desc: 'Extrações, enxertos e cirurgias menores com segurança e experiência.' },
]

function Servicos() {
  return (
    <section className="sp" id="servicos">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Especialidades</span>
          <h2>Cuidado completo para o seu sorriso</h2>
          <p>Equipe multidisciplinar com 5 profissionais especializados</p>
        </motion.div>
        <motion.div className="sg" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {servicos.map((s, i) => (
            <motion.div key={i} className="sc" variants={fadeUp} custom={i}>
              <div className="si">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Equipe() {
  return (
    <section className="sp equipe-section" id="equipe">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Nossa Equipe</span>
          <h2>Profissionais que você confia</h2>
        </motion.div>
        <motion.div className="eq-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {[
            { name: 'Dra. Cassiane Meira', cro: 'CRO/SC 7592', spec: 'Implantodontia e Cirurgia Oral', exp: '+20 anos' },
            { name: 'Dra. Carolina Macedo', cro: 'CRO/SC 5373', spec: 'Ortodontia e DTM', exp: 'Especialista' },
            { name: 'Dra. Carla Pelzer', cro: 'CRO/SC 9730', spec: 'Endodontia', exp: 'Especialista' },
            { name: 'Dra. Cátia Hackbarth', cro: 'CRO/SC 18529', spec: 'Prótese e Dentística', exp: 'Especialista' },
            { name: 'Dra. Karolyne Urizzi', cro: 'CRO/SC 22809', spec: 'Endodontia', exp: 'Aperfeiçoamento' },
          ].map((d, i) => (
            <motion.div key={i} className="eq-card" variants={fadeUp} custom={i}>
              <div className="eq-avatar"><Users size={28} weight="duotone" /></div>
              <h3>{d.name}</h3>
              <span className="eq-cro">{d.cro}</span>
              <p>{d.spec}</p>
              <span className="eq-exp">{d.exp}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Depoimentos() {
  return (
    <section className="sp" id="depoimentos">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Depoimentos</span>
          <h2>Quem cuida aqui, indica</h2>
          <p>4.7 estrelas no Google com 35 avaliações reais</p>
        </motion.div>
        <motion.div className="dep-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {depoimentos.map((d, i) => (
            <motion.div key={i} className="dep-card" variants={fadeUp} custom={i}>
              <Stars n={d.rating} />
              <p>&ldquo;{d.text}&rdquo;</p>
              <span className="dep-author">{d.author}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta sp">
      <div className="mx">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2>Agende sua consulta<br /><span className="c">nos Ingleses</span></h2>
          <p>Mais de 20 anos cuidando de sorrisos na região. Venha conhecer nossa equipe.</p>
          <div className="cta-btns">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="big">
              <WhatsappLogo size={20} weight="duotone" /> Agendar pelo WhatsApp
            </a>
            <a href={TEL} className="big-sec">
              <Phone size={20} weight="duotone" /> Ligar Agora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="mx">
        <div className="footer-brand"><Tooth size={18} weight="duotone" /> Cassiane Meira Odontologia</div>
        <div className="footer-info">Ingleses do Rio Vermelho — Florianópolis, SC<br />(48) 3266-6180 • (48) 99972-1329</div>
        <div className="footer-info">contato@cassianemeira.com.br</div>
        <div className="footer-links">
          <a href={IG} target="_blank" rel="noopener noreferrer" className="fl"><InstagramLogo size={14} weight="duotone" /> @dracassianeingleses</a>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="fl"><WhatsappLogo size={14} weight="duotone" /> WhatsApp</a>
          <a href={TEL} className="fl"><Phone size={14} weight="duotone" /> Telefone</a>
        </div>
        <div className="footer-copy">&copy; 2026 Cassiane Meira Odontologia. CRO/SC 7592. Todos os direitos reservados.</div>
      </div>
    </footer>
  )
}

function FloatingCta() {
  return (
    <motion.a href={WA} target="_blank" rel="noopener noreferrer" className="fbtn" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} whileHover={{ scale: 1.05 }}>
      <WhatsappLogo size={18} weight="duotone" /> Agendar
    </motion.a>
  )
}

function App() {
  return (
    <>
      <Helmet>
        <title>Cassiane Meira Odontologia | Ingleses, Florianópolis</title>
        <meta name="description" content="Dra. Cassiane Meira - Odontologia nos Ingleses. 20+ anos de experiência. Implantes, ortodontia, endodontia. Nota 4.7 no Google." />
      </Helmet>
      <Navbar />
      <Hero />
      <Servicos />
      <Equipe />
      <Depoimentos />
      <Cta />
      <Footer />
      <FloatingCta />
    </>
  )
}

export default App
