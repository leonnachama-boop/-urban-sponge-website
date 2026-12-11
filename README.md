# -urban-sponge-website<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>The Urban Sponge — Turning cities into sponges.</title>
  <meta name="description" content="The Urban Sponge is a full-service climate adaptation company. We plan, implement and maintain sponge city solutions for municipalities, companies and property developers." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/styles.css" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💧</text></svg>" />
</head>
<body>

  <!-- ============ HEADER / NAV ============ -->
  <header class="site-header" id="top">
    <nav class="nav container" aria-label="Main navigation">
      <a href="#home" class="brand">
        <svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 4C24 4 8 22 8 32a16 16 0 0 0 32 0C40 22 24 4 24 4Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
          <path d="M16 32a8 8 0 0 0 8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        </svg>
        <span class="brand-name">The Urban <em>Sponge</em></span>
      </a>
      <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-links" id="navLinks">
        <li><a href="#sponge-city">The Sponge City</a></li>
        <li><a href="#solutions">Our Solutions</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#businesses">For Businesses</a></li>
        <li><a href="#municipalities">For Municipalities</a></li>
        <li><a href="#about">About Us</a></li>
        <li><a href="#contact" class="btn btn-primary btn-small">Free Climate Check</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <!-- ============ HERO ============ -->
    <section class="hero" id="home">
      <div class="hero-bg" aria-hidden="true">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
        <div class="rain" id="rain"></div>
      </div>
      <div class="container hero-inner">
        <p class="eyebrow reveal">Full-Service Climate Adaptation Company</p>
        <h1 class="reveal">Turning cities<br />into <span class="highlight">sponges.</span></h1>
        <p class="lead reveal">
          We transform conventional urban spaces into climate-resilient environments —
          by retaining, storing, infiltrating and reusing rainwater exactly where it falls.
        </p>
        <div class="hero-cta reveal">
          <a href="#contact" class="btn btn-primary">Transform your urban space</a>
          <a href="#contact" class="btn btn-ghost">Start with your free Climate Check</a>
        </div>
        <div class="hero-stats reveal">
          <div class="stat"><span class="stat-num" data-count="5">0</span><span class="stat-label">sponge principles</span></div>
          <div class="stat"><span class="stat-num" data-count="5">0</span><span class="stat-label">service categories</span></div>
          <div class="stat"><span class="stat-num" data-count="1">0</span><span class="stat-label">single provider</span></div>
          <div class="stat"><span class="stat-num" data-count="100" data-suffix="%">0</span><span class="stat-label">measured impact</span></div>
        </div>
      </div>
      <a href="#problem" class="scroll-hint" aria-label="Scroll down"><span></span></a>
    </section>

    <!-- ============ PROBLEM ============ -->
    <section class="section" id="problem">
      <div class="container">
        <p class="eyebrow reveal">The Problem</p>
        <h2 class="reveal">Cities are under pressure from climate change</h2>
        <p class="section-lead reveal">
          Conventional urban development drains rainwater away as fast as possible.
          Sealed surfaces, dense construction and aging drainage systems create five core challenges.
        </p>
        <div class="card-grid">
          <article class="card reveal">
            <div class="card-icon">🌡️</div>
            <h3>Urban Heat Islands</h3>
            <p>Dense construction, asphalt and concrete absorb and store heat. Missing vegetation means less shade and evaporative cooling.</p>
          </article>
          <article class="card reveal">
            <div class="card-icon">🌧️</div>
            <h3>Heavy Rainfall &amp; Urban Flooding</h3>
            <p>Heavy rainfall overwhelms conventional drainage. Sealed surfaces increase runoff and the risk of local flooding.</p>
          </article>
          <article class="card reveal">
            <div class="card-icon">🧱</div>
            <h3>Excessive Surface Sealing</h3>
            <p>Roads, parking lots and paved areas block natural infiltration, disrupt the water cycle and contribute to groundwater depletion.</p>
          </article>
          <article class="card reveal">
            <div class="card-icon">🚰</div>
            <h3>Inefficient Rainwater Management</h3>
            <p>Rainwater is transported away instead of being retained and reused locally — a valuable resource is wasted.</p>
          </article>
          <article class="card reveal">
            <div class="card-icon">🌿</div>
            <h3>Lack of Urban Green Infrastructure</h3>
            <p>Too little vegetation reduces shade, biodiversity, evaporation and the ability of urban ecosystems to regulate temperature.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- ============ SPONGE CITY PRINCIPLE ============ -->
    <section class="section section-alt" id="sponge-city">
      <div class="container">
        <p class="eyebrow reveal">Our Solution</p>
        <h2 class="reveal">The Sponge City Principle</h2>
        <p class="section-lead reveal">
          A sponge city works like a natural sponge: it absorbs, stores, filters, infiltrates
          and releases rainwater through natural and technical systems — instead of draining it away.
        </p>
        <div class="principles">
          <button class="principle reveal is-active" data-principle="retention">
            <span class="principle-num">1</span><span class="principle-name">Retention</span>
          </button>
          <button class="principle reveal" data-principle="infiltration">
            <span class="principle-num">2</span><span class="principle-name">Infiltration</span>
          </button>
          <button class="principle reveal" data-principle="storage">
            <span class="principle-num">3</span><span class="principle-name">Storage</span>
          </button>
          <button class="principle reveal" data-principle="evaporation">
            <span class="principle-num">4</span><span class="principle-name">Evaporation</span>
          </button>
          <button class="principle reveal" data-principle="reuse">
            <span class="principle-num">5</span><span class="principle-name">Reuse</span>
          </button>
        </div>
        <div class="principle-detail reveal" id="principleDetail">
          <h3 id="principleTitle">Retention</h3>
          <p id="principleText">Rainwater is temporarily retained on site instead of being drained away immediately — reducing peak loads on drainage systems.</p>
        </div>
      </div>
    </section>

    <!-- ============ SOLUTIONS / SERVICES ============ -->
    <section class="section" id="solutions">
      <div class="container">
        <p class="eyebrow reveal">Our Solutions</p>
        <h2 class="reveal">Five service categories, one provider</h2>
        <p class="section-lead reveal">
          We are a full-service company. We don't just sell products — we plan, coordinate,
          implement and maintain complete sponge city projects.
        </p>
        <div class="card-grid services">
          <article class="card service reveal">
            <div class="card-icon">🏠</div>
            <h3>Green Roofs</h3>
            <p>Planned and implemented on commercial, residential and public buildings.</p>
            <ul>
              <li>Rainwater retention</li>
              <li>Evaporative cooling</li>
              <li>Improved insulation</li>
              <li>New urban green space &amp; biodiversity</li>
            </ul>
          </article>
          <article class="card service reveal">
            <div class="card-icon">🌸</div>
            <h3>Rain Gardens &amp; Bioswales</h3>
            <p>Specially planted areas that collect and temporarily retain rainwater.</p>
            <ul>
              <li>Improved local infiltration</li>
              <li>Reduced surface runoff</li>
              <li>Natural filtration of runoff</li>
              <li>Better urban microclimate</li>
            </ul>
          </article>
          <article class="card service reveal">
            <div class="card-icon">🛢️</div>
            <h3>Rainwater Harvesting</h3>
            <p>Collection and storage systems that capture precipitation — mainly from roofs — for later use.</p>
            <ul>
              <li>Irrigation of green spaces</li>
              <li>Watering trees and plants</li>
              <li>Other non-potable applications</li>
              <li>Less drinking water demand</li>
            </ul>
          </article>
          <article class="card service reveal">
            <div class="card-icon">🧩</div>
            <h3>Permeable Surfaces &amp; Depaving</h3>
            <p>We transform sealed areas into surfaces that let water through.</p>
            <ul>
              <li>Permeable paving &amp; gravel surfaces</li>
              <li>Unsealed green areas</li>
              <li>Redesigned parking spaces</li>
              <li>More sustainable land use</li>
            </ul>
          </article>
          <article class="card service reveal">
            <div class="card-icon">🌳</div>
            <h3>Urban Green Infrastructure</h3>
            <p>Vegetation integrated into existing urban structures.</p>
            <ul>
              <li>Tree planting &amp; green courtyards</li>
              <li>Urban green corridors</li>
              <li>Shade and evaporative cooling</li>
              <li>Higher quality of life</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- ============ PROCESS ============ -->
    <section class="section section-alt" id="process">
      <div class="container">
        <p class="eyebrow reveal">How We Work</p>
        <h2 class="reveal">Full project lifecycle from one provider</h2>
        <ol class="timeline">
          <li class="reveal"><span class="phase">Phase 1</span><h3>Site Assessment</h3><p>We analyze surface sealing, vegetation, drainage, soil conditions, available space and flood/heat exposure.</p></li>
          <li class="reveal"><span class="phase">Phase 2</span><h3>Individual Planning</h3><p>A customized sponge city concept with a technical and economic implementation plan.</p></li>
          <li class="reveal"><span class="phase">Phase 3</span><h3>Project Coordination</h3><p>Budgeting, scheduling, procurement, subcontractor coordination and regulatory checks.</p></li>
          <li class="reveal"><span class="phase">Phase 4</span><h3>Implementation</h3><p>Construction with our qualified team and specialist partners — from green roofs to depaving.</p></li>
          <li class="reveal"><span class="phase">Phase 5</span><h3>Maintenance &amp; Monitoring</h3><p>Long-term care of green infrastructure and documented environmental performance.</p></li>
        </ol>
      </div>
    </section>

    <!-- ============ REFERENCE PROJECT ============ -->
    <section class="section" id="projects">
      <div class="container">
        <p class="eyebrow reveal">Reference Project</p>
        <h2 class="reveal">Corporate Sponge Campus</h2>
        <p class="section-lead reveal">
          A fictional example project demonstrating our business model: transforming a 10,000 m²
          corporate property with sealed parking areas and high summer temperatures into a climate-resilient campus.
        </p>
        <div class="project-grid">
          <div class="reveal">
            <h3>Planned measures</h3>
            <table class="data-table">
              <thead><tr><th>Measure</th><th>Scope</th></tr></thead>
              <tbody>
                <tr><td>Depaving &amp; permeable surfaces</td><td>2,000 m²</td></tr>
                <tr><td>Green roof installation</td><td>1,500 m²</td></tr>
                <tr><td>Rain gardens &amp; infiltration areas</td><td>500 m²</td></tr>
                <tr><td>Rainwater storage</td><td>100 m³</td></tr>
                <tr><td>Additional trees &amp; vegetation</td><td>1,000 m²</td></tr>
              </tbody>
            </table>
          </div>
          <div class="reveal">
            <h3>Illustrative financials</h3>
            <table class="data-table">
              <thead><tr><th>Item</th><th>Amount</th></tr></thead>
              <tbody>
                <tr><td>Estimated project costs</td><td>€700,000</td></tr>
                <tr><td>Illustrative contract price</td><td>€780,000</td></tr>
                <tr><td>Project contribution</td><td>€80,000</td></tr>
                <tr><td>Annual maintenance contract</td><td>€18,000</td></tr>
              </tbody>
            </table>
            <p class="note">Fictional reference project with illustrative planning assumptions — not a binding quotation or verified figure.</p>
          </div>
        </div>
        <div class="benefit-cols reveal">
          <div><h4>🌍 Ecological</h4><p>Improved rainwater retention, increased infiltration, more vegetation, better local microclimate.</p></div>
          <div><h4>💶 Economic</h4><p>Potentially lower drinking water use for irrigation, improved property attractiveness, potentially reduced stormwater costs.</p></div>
          <div><h4>📣 Corporate Image</h4><p>Visible, documented climate adaptation — credible sustainability communication without greenwashing.</p></div>
        </div>
      </div>
    </section>

    <!-- ============ WHY US ============ -->
    <section class="section section-alt" id="why-us">
      <div class="container">
        <p class="eyebrow reveal">Why Choose Us</p>
        <h2 class="reveal">Ecological expertise + measurable impact</h2>
        <div class="card-grid three">
          <article class="card reveal">
            <div class="card-icon">🤝</div>
            <h3>All-in-One Solution</h3>
            <p>Planning, implementation, maintenance and monitoring from one provider — no need to coordinate numerous contractors yourself.</p>
          </article>
          <article class="card reveal">
            <div class="card-icon">🎯</div>
            <h3>Tailor-Made Concepts</h3>
            <p>Every project is adapted to the location, infrastructure, soil conditions and climate challenges. No one-size-fits-all solutions.</p>
          </article>
          <article class="card reveal">
            <div class="card-icon">📊</div>
            <h3>Measurable Impact</h3>
            <p>We document rainwater retention and reuse, greened and unsealed areas, and runoff changes — transparently and verifiably.</p>
          </article>
        </div>
        <blockquote class="reveal">
          “We don't just build green spaces. We create long-term value for cities, businesses and future generations.”
        </blockquote>
      </div>
    </section>

    <!-- ============ TARGET GROUPS ============ -->
    <section class="section" id="businesses">
      <div class="container split">
        <div class="split-text reveal" id="municipalities">
          <p class="eyebrow">For Municipalities</p>
          <h2>Climate adaptation for public infrastructure</h2>
          <p>Municipalities are responsible for resilient public spaces. We support you with:</p>
          <ul class="check-list">
            <li>Flood prevention &amp; stormwater management</li>
            <li>Sustainable urban planning</li>
            <li>Parks, schools, municipal buildings, streets &amp; squares</li>
            <li>More efficient use of water resources</li>
          </ul>
        </div>
        <div class="split-text reveal">
          <p class="eyebrow">For Businesses &amp; Developers</p>
          <h2>Climate-resilient properties that pay off</h2>
          <p>Companies and property developers use our services to:</p>
          <ul class="check-list">
            <li>Reduce water consumption for suitable applications</li>
            <li>Strengthen long-term property value</li>
            <li>Communicate credible, measurable sustainability</li>
            <li>Transform campuses, offices, parking areas &amp; new districts</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ============ CTA / CLIMATE CHECK ============ -->
    <section class="cta-band" id="climate-check">
      <div class="container cta-inner reveal">
        <h2>The Urban Sponge Climate Check</h2>
        <p>
          Start with a free initial assessment of your property: surface sealing analysis,
          rainwater management potential, green infrastructure suggestions and a preliminary project proposal.
        </p>
        <a href="#contact" class="btn btn-light">Start with your free Climate Check</a>
      </div>
    </section>

    <!-- ============ ABOUT ============ -->
    <section class="section" id="about">
      <div class="container">
        <p class="eyebrow reveal">About Us</p>
        <h2 class="reveal">Mission, vision &amp; values</h2>
        <div class="mission-grid">
          <div class="reveal"><h3>🎯 Mission</h3><p>We transform urban spaces into climate-resilient environments through innovative water management, sustainable infrastructure and intelligent urban planning.</p></div>
          <div class="reveal"><h3>🔭 Vision</h3><p>A future in which every city can absorb, store and reuse rainwater instead of wasting it — where the sponge city principle is an essential part of modern urban development.</p></div>
          <div class="reveal"><h3>💚 Values</h3><p>Sustainability, innovation, responsibility, transparency and partnership — we document our environmental impact and communicate results honestly.</p></div>
        </div>
      </div>
    </section>

    <!-- ============ CONTACT ============ -->
    <section class="section section-alt" id="contact">
      <div class="container contact-grid">
        <div class="reveal">
          <p class="eyebrow">Contact</p>
          <h2>Let's make your city a sponge.</h2>
          <p>Tell us about your property or project — we'll get back to you with next steps for your free Climate Check.</p>
          <ul class="contact-list">
            <li>📧 hello@theurbansponge.example</li>
            <li>📍 Berlin, Germany</li>
          </ul>
        </div>
        <form class="contact-form reveal" id="contact