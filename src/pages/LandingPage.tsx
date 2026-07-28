import { Link } from 'react-router-dom';

export const LandingPage = () => {
  return (
    <div className="landing-stack">
      <section className="page-card hero-card">
        <div className="hero-copy">
          <p className="page-label">Landing page</p>
          <h2>Experiment with colours and styles.</h2>
          <p>
            This page turns the design tokens into visible samples so you can see the palette, spacing, radius,
            shadows, and type choices in one place.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="#">
              Primary Button
            </Link>
            <Link className="button button-secondary" to="#">
              Secondary Button
            </Link>
          </div>
        </div>
      </section>

      <section className="page-card token-section">

        <div className="token-section-header">
          <p className="page-label">Colours and surfaces</p>
          <h1>Header 1</h1>
          <h2>Header 2</h2>
          <h3>Header 3</h3>
        </div>

        <div className="token-grid token-grid-colors">
          <article className="token-card token-card-wide token-card--page-bg">
            <span className="token-name">page-bg</span>
          </article>
          <article className="token-card token-card--bg"><span className="token-name">bg</span></article>
          <article className="token-card token-card--bg-elevated">
            <span className="token-name">bg-elevated</span>
          </article>
          <article className="token-card token-card--bg-subtle"><span className="token-name">bg-subtle</span></article>
          <article className="token-card token-card--surface"><span className="token-name">surface</span></article>
          <article className="token-card token-card--surface-strong">
            <span className="token-name">surface-strong</span>
          </article>
          <article className="token-card token-card--text"><span className="token-name">text</span></article>
          <article className="token-card token-card--text-muted"><span className="token-name">text-muted</span></article>
          <article className="token-card token-card--border"><span className="token-name">border</span></article>
          <article className="token-card token-card--border-strong">
            <span className="token-name">border-strong</span>
          </article>
          <article className="token-card token-card--primary"><span className="token-name">primary</span></article>
          <article className="token-card token-card--primary-hover">
            <span className="token-name">primary-hover</span>
          </article>
          <article className="token-card token-card--primary-contrast">
            <span className="token-name">primary-contrast</span>
          </article>
          <article className="token-card token-card--secondary"><span className="token-name">secondary</span></article>
          <article className="token-card token-card--secondary-hover">
            <span className="token-name">secondary-hover</span>
          </article>
          <article className="token-card token-card--secondary-text">
            <span className="token-name">secondary-text</span>
          </article>
          <article className="token-card token-card--label"><span className="token-name">label</span></article>
          <article className="token-card token-card--nav-bg"><span className="token-name">nav-bg</span></article>
          <article className="token-card token-card--nav-active-bg">
            <span className="token-name">nav-active-bg</span>
          </article>
        </div>
      </section>

      <section className="token-split">
        <article className="page-card token-section">
          <div className="token-section-header">
            <p className="page-label">Spacing</p>
            <h3>Rhythm scale</h3>
          </div>
          <div className="token-list">
            <div className="token-row token-row--space-1">
              <span className="token-name">space-1</span>
              <div className="token-meter">
                <span />
              </div>
            </div>
            <div className="token-row token-row--space-2">
              <span className="token-name">space-2</span>
              <div className="token-meter">
                <span />
              </div>
            </div>
            <div className="token-row token-row--space-3">
              <span className="token-name">space-3</span>
              <div className="token-meter">
                <span />
              </div>
            </div>
            <div className="token-row token-row--space-4">
              <span className="token-name">space-4</span>
              <div className="token-meter">
                <span />
              </div>
            </div>
            <div className="token-row token-row--space-5">
              <span className="token-name">space-5</span>
              <div className="token-meter">
                <span />
              </div>
            </div>
            <div className="token-row token-row--space-6">
              <span className="token-name">space-6</span>
              <div className="token-meter">
                <span />
              </div>
            </div>
            <div className="token-row token-row--space-8">
              <span className="token-name">space-8</span>
              <div className="token-meter">
                <span />
              </div>
            </div>
            <div className="token-row token-row--space-10">
              <span className="token-name">space-10</span>
              <div className="token-meter">
                <span />
              </div>
            </div>
            <div className="token-row token-row--space-12">
              <span className="token-name">space-12</span>
              <div className="token-meter">
                <span />
              </div>
            </div>
          </div>
        </article>

        <article className="page-card token-section">
          <div className="token-section-header">
            <p className="page-label">Shape and depth</p>
            <h3>Radius, shadows, and type</h3>
          </div>

          <div className="token-stack">
            <div>
              <p className="token-group-label">Radius</p>
              <div className="token-row token-row-wrap">
                <span className="token-pill token-pill--radius-sm">radius-sm</span>
                <span className="token-pill token-pill--radius-md">radius-md</span>
                <span className="token-pill token-pill--radius-lg">radius-lg</span>
                <span className="token-pill token-pill--radius-pill">radius-pill</span>
              </div>
            </div>

            <div>
              <p className="token-group-label">Shadow</p>
              <div className="token-shadow-grid">
                <div className="token-shadow-card token-shadow-card--soft">
                  <span className="token-name">shadow-soft</span>
                </div>
                <div className="token-shadow-card token-shadow-card--strong">
                  <span className="token-name">shadow-strong</span>
                </div>
              </div>
            </div>

            <div>
              <p className="token-group-label">Typography</p>
              <div className="token-type-grid">
                <div className="token-type-card token-type-card--heading">
                  <span className="token-name">font-heading</span>
                  <p>The quick brown fox jumps over the lazy dog.</p>
                </div>
                <div className="token-type-card token-type-card--body">
                  <span className="token-name">font-body</span>
                  <p>The quick brown fox jumps over the lazy dog.</p>
                </div>
              </div>
            </div>

            <div>
              <p className="token-group-label">Focus ring</p>
              <button className="token-focus-sample" type="button">
                Focus me
              </button>
            </div>
          </div>
        </article>
      </section>

      <section className="page-card token-section">
        <div className="token-section-header">
          <p className="page-label">Form styles</p>
          <h3>Inputs, labels, and states</h3>
        </div>

        <form className="form" onSubmit={(event) => event.preventDefault()}>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="showcase-name">Name</label>
              <input id="showcase-name" name="name" placeholder="Jane Doe" type="text" />
            </div>

            <div className="form-field">
              <label htmlFor="showcase-email">Email</label>
              <input id="showcase-email" name="email" placeholder="jane@example.com" type="email" />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="showcase-topic">Topic</label>
            <select id="showcase-topic" name="topic" defaultValue="">
              <option value="" disabled>
                Choose a topic
              </option>
              <option value="branding">Branding</option>
              <option value="web-design">Web design</option>
              <option value="development">Development</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="showcase-message">Message</label>
            <textarea id="showcase-message" name="message" placeholder="Tell us about your project goals." />
            <p className="form-help">Hover and focus each field to preview border and focus-ring states.</p>
          </div>

          <div className="hero-actions">
            <button className="button button-primary" type="submit">
              Send Message
            </button>
            <button className="button button-secondary" type="button" disabled>
              Disabled state
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};