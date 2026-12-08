---
layout: archive
title: "Research"
permalink: /research/
author_profile: true
---

<p class="zw-reveal">I make optical networks <strong>intelligent and multi-purpose</strong>. I combine ML models of the physical layer, open datasets and benchmarks, and field trials on deployed fiber where data traffic, 5G radio-over-fiber, fiber sensing, and quantum links share the same strand.</p>

<div class="zw-toc">
  <a class="zw-chip" href="#cascaded-learning">01 · Cascaded learning</a>
  <a class="zw-chip" href="#edfa-dataset">02 · Open EDFA dataset &amp; challenge</a>
  <a class="zw-chip" href="#multi-service">03 · Multi-service networks</a>
  <a class="zw-chip" href="#fiber-sensing">04 · Fiber sensing</a>
  <a class="zw-chip" href="#agentic-ai">05 · Agentic AI</a>
  <a class="zw-chip" href="#earlier">Earlier work</a>
</div>

<section class="zw-topic zw-reveal" id="cascaded-learning">
  <div class="zw-topic__media"><img src="/images/research/cascaded-learning.svg" alt="Cascaded EDFA machine learning models along a multi-span optical link"></div>
  <div>
    <span class="zw-topic__num zw-grad-text">01 · Physical-layer ML</span>
    <h2>Cascaded learning for multi-span optical networks</h2>
    <p>Accurate quality-of-transmission (QoT) estimation is the basis for packing more capacity into a network with less margin. A single EDFA can be modeled well with ML, but the errors <em>accumulate</em> when models are chained across many spans. <strong>Cascaded learning</strong> builds the link prediction from per-component models and corrects the error accumulation with a minimal end-to-end measurement. This keeps multi-span predictions of the <strong>optical power spectrum, OSNR, and GSNR</strong> accurate while staying scalable to large networks.</p>
    <span class="zw-badge zw-badge--amber">OFC'24 Corning Finalist · top 0.5%</span> <span class="zw-badge zw-badge--amber">OFC'24 Top-scored</span> <span class="zw-badge">2 US patent applications</span>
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
    <span class="zw-topic__num zw-grad-text">02 · Open data &amp; benchmarks</span>
    <h2>Open EDFA dataset &amp; OFC ML Challenge</h2>
    <p>Data-driven amplifier models need data. I collected an <strong>open EDFA gain-spectrum dataset</strong> (2,785 hours of measurements, 3.1 GB) on ROADM EDFAs in the <a href="https://cosmos-lab.org/">PAWR COSMOS testbed</a>. My transfer-learning models built on it cut the required measurements by 99.5%. I then designed and hosted the <strong><a href="https://ofc-ml-challenge.github.io/ofc-ml-challenge/">first OFC ML Challenge</a></strong> (OFC 2026), building the dataset, baseline models, evaluation metrics, Kaggle competition, and website. Teams predicted commercial EDFA gain profiles under three conditions that still break today's models:</p>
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

<section class="zw-topic zw-reveal" id="multi-service">
  <div class="zw-topic__media"><img src="/images/research/multi-service.svg" alt="One fiber between data centers carrying 400 GbE, 5G radio-over-fiber, fiber sensing and a 1092 nm quantum link"></div>
  <div>
    <span class="zw-topic__num zw-grad-text">03 · Field trials</span>
    <h2>Multi-service optical networks</h2>
    <p>Tomorrow's fiber will carry far more than data. I run <strong>field trials</strong> where very different services share deployed infrastructure, and I study how they coexist:</p>
    <ul>
      <li><strong>Data-center exchange.</strong> Fast WDM optical path provisioning with live 400 GbE traffic over alien access links, with NTT and NEC Labs America.</li>
      <li><strong>Classical + sensing + radio.</strong> Coexistence of coherent optical traffic, fiber sensing, and analog radio-over-fiber (ARoF) carrying 5G.</li>
      <li><strong>Hybrid quantum-classical.</strong> With the Duke Quantum Center, a campus-wide network where a 1092 nm ion-photon link coexists with 400 GbE and 5G NR ARoF signals.</li>
    </ul>
    <span class="zw-badge zw-badge--amber">ECOC'23 Highest-scoring · top 0.5%</span> <span class="zw-badge">OFC'26 oral</span>
    <ul class="zw-keypapers">
      <li>First field demonstration of automatic WDM optical path provisioning over alien access links for data center exchange, ECOC'23</li>
      <li><a href="https://doi.org/10.1364/jocn.505729">Fast WDM provisioning with minimal probing: the first field experiments for DC exchanges</a>, JOCN 2024</li>
      <li>Coexistence field trial of 1092 nm quantum link, coherent 400 GbE, and 5G services, OFC'26</li>
      <li><a href="https://arxiv.org/abs/2611.08217">Optical network digital twin: from digital coherent transmission to intelligent network operations</a>, arXiv 2026</li>
    </ul>
  </div>
</section>

<section class="zw-topic is-flip zw-reveal" id="fiber-sensing">
  <div class="zw-topic__media"><img src="/images/research/fiber-sensing.svg" alt="Fiber sensing: urban DAS alongside 400 GbE, sensing over a 5G radio-over-fiber link, and a geothermal borehole"></div>
  <div>
    <span class="zw-topic__num zw-grad-text">04 · Sensing</span>
    <h2>Fiber sensing</h2>
    <p>Every fiber in the ground can also be a sensor. I turn existing fiber into a distributed sensor without disturbing the traffic it carries:</p>
    <ul>
      <li><strong>Urban DAS + 400 GbE.</strong> Real-time distributed acoustic sensing that coexists and switches together with coherent 400 GbE, supporting DCI and 5G services in a dense urban testbed.</li>
      <li><strong>Sensing over 5G radio-over-fiber.</strong> To my knowledge, the first joint sensing-and-communication method that uses the existing 5G NR protocol and needs no extra bandwidth or time. It detects abnormal fiber vibration without affecting the ARoF link.</li>
      <li><strong>Geothermal boreholes.</strong> Passive DAS in a 3 km geothermal well for seismic velocity profiling, supporting fracture imaging at Newberry.</li>
    </ul>
    <span class="zw-badge zw-badge--amber">OFC'23 Top-scored · top 5%</span> <span class="zw-badge">JLT invited</span>
    <ul class="zw-keypapers">
      <li><a href="https://doi.org/10.1109/jlt.2023.3319166">Field trial of coexistence and simultaneous switching of real-time fiber sensing and coherent 400 GbE in a dense urban environment</a>, JLT 2024</li>
      <li>Passive distributed acoustic sensing for borehole seismic velocity profiling: a 3 km geothermal well field trial, ECOC'26</li>
      <li>Extending permeable fracture imaging at Newberry to depth, Stanford Geothermal Workshop 2026</li>
    </ul>
  </div>
</section>

<section class="zw-topic zw-reveal" id="agentic-ai">
  <div class="zw-topic__media"><img src="/images/research/agentic-ai.svg" alt="An AI agent orchestrating the nodes of an optical network"></div>
  <div>
    <span class="zw-topic__num zw-grad-text">05 · Autonomous networks</span>
    <h2>Agentic AI for optical systems control</h2>
    <p>Operating an optical network still depends on expert engineers. I architected an <strong>MCP-based agentic framework</strong> that lets LLM agents read telemetry, reason, and call tools across <strong>8 types of optical devices</strong> to configure, optimize, and repair systems in a closed loop. I also proposed a hardware agentic-workflow benchmark scored with LLM-as-a-judge, and used it to compare local LLMs, LoRA fine-tuned coding models, and online models. The same tooling automates characterization and measurement in the photonics lab.</p>
    <ul class="zw-keypapers">
      <li><a href="https://doi.org/10.1109/access.2026.3736374">Agentic AI for scalable and robust optical systems control</a>, IEEE Access 2026</li>
      <li>Agentic tools for automated photonic device characterization and measurement, CLEO'26</li>
    </ul>
  </div>
</section>

<div class="zw-section" id="earlier"><i class="fas fa-history"></i> Earlier work</div>

<div class="zw-grid zw-grid--3 zw-reveal">
  <div class="zw-card zw-card--topic"><span class="zw-card__icon"><i class="fas fa-th"></i></span><h4>Metasurfaces</h4><p>A focus-tunable metasurface mirror (Optics Express 2019), plus metasurface holograms and surface plasmons, at Zhejiang University.</p></div>
  <div class="zw-card zw-card--topic"><span class="zw-card__icon"><i class="fas fa-wifi"></i></span><h4>WiFi human sensing</h4><p>Robust on-device WiFi sensing with domain-adaptive models (BuildSys'20), at CMU.</p></div>
  <div class="zw-card zw-card--topic"><span class="zw-card__icon"><i class="fas fa-car"></i></span><h4>Autonomous driving safety</h4><p>Safety control for autonomous vehicles.</p></div>
</div>
