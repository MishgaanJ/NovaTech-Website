import { ArrowRight, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { heroStats, trustedBy } from '../../data/content.js';
import './Hero.css';

const chartBars = [38, 52, 44, 66, 58, 74, 70, 88, 80, 96];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--one" />
        <div className="hero__glow hero__glow--two" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__badge hero-anim" style={{ '--d': '0ms' }}>
            <Sparkles size={14} aria-hidden="true" />
            Now offering AI integration sprints
          </span>

          <h1 className="hero__title hero-anim" style={{ '--d': '100ms' }}>
            Engineering the <span className="text-gradient">future</span> of your business
          </h1>

          <p className="hero__lead hero-anim" style={{ '--d': '200ms' }}>
            NovaTech Solutions builds secure, scalable software, cloud infrastructure and AI
            products that help ambitious companies move faster and grow with confidence.
          </p>

          <div className="hero__actions hero-anim" style={{ '--d': '300ms' }}>
            <Button href="#contact" size="lg" icon={ArrowRight}>
              Start your project
            </Button>
            <Button href="#portfolio" size="lg" variant="secondary">
              View our work
            </Button>
          </div>

          <dl className="hero__stats hero-anim" style={{ '--d': '400ms' }}>
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__visual hero-anim" style={{ '--d': '250ms' }} aria-hidden="true">
          <div className="mockup">
            <div className="mockup__bar">
              <span />
              <span />
              <span />
              <div className="mockup__url">app.novatech.io/dashboard</div>
            </div>
            <div className="mockup__body">
              <div className="mockup__row">
                <div className="mockup__kpi">
                  <small>Monthly revenue</small>
                  <strong>$284.6k</strong>
                  <em>+24.8%</em>
                </div>
                <div className="mockup__kpi">
                  <small>Active users</small>
                  <strong>48,210</strong>
                  <em>+12.3%</em>
                </div>
              </div>
              <div className="mockup__chart">
                {chartBars.map((h, i) => (
                  <span key={i} style={{ '--h': `${h}%`, '--i': i }} />
                ))}
              </div>
              <div className="mockup__lines">
                <span style={{ width: '82%' }} />
                <span style={{ width: '64%' }} />
                <span style={{ width: '73%' }} />
              </div>
            </div>
          </div>

          <div className="float-card float-card--top">
            <div className="float-card__icon">
              <TrendingUp size={18} />
            </div>
            <div>
              <strong>+38% growth</strong>
              <small>after cloud migration</small>
            </div>
          </div>

          <div className="float-card float-card--bottom">
            <div className="float-card__icon float-card__icon--alt">
              <ShieldCheck size={18} />
            </div>
            <div>
              <strong>SOC 2 ready</strong>
              <small>security by default</small>
            </div>
          </div>
        </div>
      </div>

      <div className="container hero__trusted">
        <p>Trusted by fast-growing teams worldwide</p>
        <ul>
          {trustedBy.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
