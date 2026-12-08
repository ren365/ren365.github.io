---
layout: archive
title: "Research"
permalink: /research/
author_profile: true
---

<p class="zw-reveal">I make optical networks <strong>intelligent, observable, and ready for new services</strong>. I combine ML models of the physical layer, open datasets, and field trials on deployed fiber that carries live traffic, fiber sensing, and quantum signals side by side.</p>

<div class="zw-toc">
  <a class="zw-chip" href="#cascaded-learning">01 · Cascaded learning</a>
  <a class="zw-chip" href="#edfa-dataset">02 · EDFA dataset &amp; ML challenge</a>
  <a class="zw-chip" href="#fiber-sensing">03 · Fiber sensing &amp; field trials</a>
  <a class="zw-chip" href="#agentic-ai">04 · Agentic AI</a>
  <a class="zw-chip" href="#digital-twin">05 · Digital twin &amp; DC exchange</a>
  <a class="zw-chip" href="#earlier">Earlier work</a>
</div>

<section class="zw-topic zw-reveal" id="cascaded-learning">
  <div class="zw-topic__media"><img src="/images/research/cascaded-learning.svg" alt="Cascaded EDFA machine learning models along a multi-span optical link"></div>
  <div>
    <span class="zw-topic__num zw-grad-text">01 · Physical-layer ML</span>
    <h2>Cascaded learning for multi-span optical networks</h2>
    <p>Accurate quality-of-transmission (QoT) estimation is the basis for packing more capacity into a network with less margin. A single EDFA can be modeled well with ML, but the errors <em>accumulate</em> when models are chained across many spans. <strong>Cascaded learning</strong> trains per-amplifier models that are aware of their neighbors and fine-tunes them with a single end-to-end measurement. This keeps multi-span predictions of the <strong>optical power spectrum, OSNR, and GSNR</strong> accurate while staying scalable to large networks.</p>
    <span class="zw-badge zw-badge--amber">OFC'24 Top-scored · Corning Finalist</span> <span class="zw-badge">2 JOCN invited papers</span> <span class="zw-badge">US patent application</span>
    <ul class="zw-keypapers">
      <li><a href="https://doi.org/10.1364/ofc.2024.m1h.6">Multi-span optical power spectrum prediction using ML-based EDFA models and cascaded learning</a>, OFC'24</li>
      <li><a href="https://doi.org/10.1364/jocn.533634">Cascaded learning with one-shot end-to-end measurement</a>, JOCN 2025 (invited)</li>
      <li><a href="https://doi.org/10.1364/ofc.2025.tu3i.6">Multi-span OSNR and GSNR prediction using cascaded learning</a>, OFC'25</li>
      <li><a href="https://doi.org/10.1364/jocn.572370">Scalable ML models and cascaded learning for efficient multi-span OSNR and GSNR prediction</a>, JOCN 2026 (invited)</li>
    </ul>
  </div>
</section>

<section class="zw-topic is-flip zw-reveal" id="edfa-dataset">
  <div class="zw-topic__media"><img src="/images/research/edfa-challenge.svg" alt="Open EDFA dataset and the three OFC 2026 ML Challenge tasks: aging, spectral hole burning and unseen gain and tilt settings"></div>
  <div>
    <span class="zw-topic__num zw-grad-text">02 · Open data</span>
    <h2>Open EDFA dataset &amp; ML challenge</h2>
    <p>Data-driven amplifier models need data. We released an <strong>open EDFA gain-spectrum dataset</strong> collected on ROADM booster and pre-amplifier EDFAs in the <a href="https://cosmos-lab.org/">PAWR COSMOS testbed</a>, so the community can benchmark ML gain models on real hardware. Building on it, the <strong><a href="https://ofc-ml-challenge.github.io/ofc-ml-challenge/">OFC 2026 ML Challenge</a></strong> asked teams to predict commercial EDFA gain profiles under three conditions that still break today's models:</p>
    <div class="zw-subtasks">
      <div class="zw-subtask zw-subtask--aging"><b>⏳ Aging</b>The same EDFAs are measured again 3 years later, with only a few aged samples for training. Can the model track the drift?</div>
      <div class="zw-subtask zw-subtask--unseen"><b>🕳️ Spectral hole burning</b>Under "goalpost" channel loading, which never appears in training, can the model capture the gain distortion?</div>
      <div class="zw-subtask zw-subtask--few"><b>🔭 Unseen settings</b>Can the model generalize to gain and tilt settings it was never trained on, such as 20 dB gain or non-zero tilt?</div>
    </div>
    <div class="zw-btns" style="margin-top:0.2em">
      <a class="zw-btn zw-btn--light" href="https://www.kaggle.com/competitions/ofc-2026-ml-challenge"><i class="fab fa-kaggle"></i> Kaggle competition</a>
      <a class="zw-btn zw-btn--light" href="https://ofc-ml-challenge.github.io/ofc-ml-challenge/"><i class="fas fa-flag-checkered"></i> Challenge website</a>
    </div>
    <ul class="zw-keypapers">
      <li><a href="https://doi.org/10.1364/opticaopen.22661170">Open EDFA gain spectrum dataset and its applications in data-driven EDFA gain modeling</a>, JOCN 2023</li>
      <li>Transfer learning-based ROADM EDFA wavelength-dependent gain prediction using minimized data collection, OFC'23</li>
      <li><a href="https://doi.org/10.1364/jocn.560987">Generalized few-shot transfer learning architecture for modeling the EDFA gain spectrum</a>, JOCN 2025</li>
    </ul>
  </div>
</section>

<section class="zw-topic zw-reveal" id="fiber-sensing">
  <div class="zw-topic__media"><img src="/images/research/fiber-sensing.svg" alt="Fiber sensing field trials: urban DAS with 400 GbE, a 1092 nm quantum link, and a geothermal borehole"></div>
  <div>
    <span class="zw-topic__num zw-grad-text">03 · Field trials</span>
    <h2>Fiber sensing, quantum coexistence &amp; field trials</h2>
    <p>Every fiber in the ground can also be a sensor. I run <strong>field trials</strong> that show sensing and new services working on infrastructure that already carries live traffic:</p>
    <ul>
      <li><strong>Urban DAS + 400 GbE.</strong> Real-time distributed acoustic sensing coexisting and switching simultaneously with coherent 400 GbE, supporting DCI and 5G services in a dense urban testbed.</li>
      <li><strong>Quantum + classical.</strong> A 1092 nm quantum link sharing fiber with coherent 400 GbE and 5G services.</li>
      <li><strong>Geothermal boreholes.</strong> Passive DAS in a 3 km geothermal well for seismic velocity profiling, supporting fracture imaging at Newberry.</li>
    </ul>
    <span class="zw-badge zw-badge--amber">OFC'23 Top-scored</span> <span class="zw-badge">JLT invited</span> <span class="zw-badge">OFC'26 oral</span>
    <ul class="zw-keypapers">
      <li><a href="https://doi.org/10.1109/jlt.2023.3319166">Field trial of coexistence and simultaneous switching of real-time fiber sensing and coherent 400 GbE in a dense urban environment</a>, JLT 2024</li>
      <li>Coexistence field trial of 1092 nm quantum link, coherent 400 GbE, and 5G services, OFC'26</li>
      <li>Passive distributed acoustic sensing for borehole seismic velocity profiling: a 3 km geothermal well field trial, ECOC'26</li>
    </ul>
  </div>
</section>

<section class="zw-topic is-flip zw-reveal" id="agentic-ai">
  <div class="zw-topic__media"><img src="/images/research/agentic-ai.svg" alt="An AI agent orchestrating the nodes of an optical network"></div>
  <div>
    <span class="zw-topic__num zw-grad-text">04 · Autonomous networks</span>
    <h2>Agentic AI for optical systems control</h2>
    <p>Operating an optical network still depends on expert engineers. I build <strong>LLM-based agents</strong> that read telemetry, reason over digital-twin tools, and call device APIs to configure, optimize, and repair optical systems in a closed loop. The same agentic tooling also automates characterization and measurement in the photonics lab.</p>
    <ul class="zw-keypapers">
      <li><a href="https://doi.org/10.1109/access.2026.3736374">Agentic AI for scalable and robust optical systems control</a>, IEEE Access 2026</li>
      <li>Agentic tools for automated photonic device characterization and measurement, CLEO'26</li>
    </ul>
  </div>
</section>

<section class="zw-topic zw-reveal" id="digital-twin">
  <div class="zw-topic__media"><img src="/images/research/digital-twin.svg" alt="A digital twin network floating above and synchronized with the physical network"></div>
  <div>
    <span class="zw-topic__num zw-grad-text">05 · Digital twin</span>
    <h2>Optical network digital twin &amp; data-center exchange</h2>
    <p>A <strong>digital twin</strong> mirrors a live network closely enough to plan on it. With NTT and NEC Labs America, I worked on field-verified twins for <strong>fast WDM provisioning over alien access links</strong> between data centers, physical-parameter-aware line-system provisioning, and fault localization. I also co-authored a survey that frames the field around fidelity, dynamicity, and deployability.</p>
    <span class="zw-badge zw-badge--amber">ECOC'23 Highest-scored</span>
    <ul class="zw-keypapers">
      <li>First field demonstration of automatic WDM optical path provisioning over alien access links for data center exchange, ECOC'23</li>
      <li><a href="https://doi.org/10.1364/jocn.505729">Fast WDM provisioning with minimal probing: the first field experiments for DC exchanges</a>, JOCN 2024</li>
      <li><a href="https://doi.org/10.1364/jocn.524669">Semi-automatic line-system provisioning with an integrated physical-parameter-aware methodology</a>, JOCN 2024</li>
      <li><a href="https://arxiv.org/abs/2611.08217">Optical network digital twin: from digital coherent transmission to intelligent network operations</a>, arXiv 2026</li>
    </ul>
  </div>
</section>

<div class="zw-section" id="earlier"><i class="fas fa-history"></i> Earlier work</div>

<div class="zw-grid zw-grid--3 zw-reveal">
  <div class="zw-card zw-card--topic"><span class="zw-card__icon"><i class="fas fa-th"></i></span><h4>Metasurfaces</h4><p>A focus-tunable metasurface mirror (Optics Express 2019), plus metasurface holograms and surface plasmons, at Zhejiang University.</p></div>
  <div class="zw-card zw-card--topic"><span class="zw-card__icon"><i class="fas fa-wifi"></i></span><h4>WiFi human sensing</h4><p>Robust on-device WiFi sensing with domain-adaptive models (BuildSys'20), at CMU.</p></div>
  <div class="zw-card zw-card--topic"><span class="zw-card__icon"><i class="fas fa-car"></i></span><h4>Autonomous driving safety</h4><p>Safety control for autonomous vehicles.</p></div>
</div>
