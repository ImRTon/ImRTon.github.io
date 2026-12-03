---
title: "作品集"
layout: single
classes: works-page
excerpt: "AI Research Engineer 作品集：從 DuoAD、LSSGen 前沿研究到超高解析度免訓練瑕疵檢測、獨立產品與硬體原型實作。"
sitemap: true
permalink: /works/
breadcrumbs: false
author_profile: false
toc: false
comments: false
---

<header class="wk-hero" data-enter>
  <div class="wk-container wk-hero__inner">
    <div class="wk-hero__grid">
      <div class="wk-hero__copy">
        <p class="wk-hero__kicker">AI Research Engineer · Computer Vision &amp; Generative Models</p>
        <h1 class="wk-hero__title">從前沿研究，<br>到產線與真實產品。</h1>
        <p class="wk-hero__lead">專注於異常檢測與生成式模型研究。從國際會議論文與專利，到 4K+ 免訓練瑕疵檢測、獨立 Android 產品與硬體原型的端到端交付。</p>
        <div class="wk-hero__actions">
          <a href="#ai-research" class="wk-btn wk-btn--ink">探索旗艦研究 <svg class="wk-arrow" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          <a href="/about/" class="wk-btn wk-btn--ghost">完整經歷與履歷</a>
        </div>
      </div>

      <div class="wk-hero__ledger">
        <dl class="wk-proof-strip" aria-label="核心研究與技術亮點">
          <div class="wk-proof-item">
            <dt>第一作者論文</dt>
            <dd><strong>2 篇</strong><span>DuoAD (arXiv ’26) · LSSGen (ICCVW ’25)</span></dd>
          </div>
          <div class="wk-proof-item">
            <dt>申請中專利家族</dt>
            <dd><strong>6 項</strong><span>台 / 中 / 美 擴散合成與瑕疵檢測</span></dd>
          </div>
          <div class="wk-proof-item">
            <dt>工業視覺落地</dt>
            <dd><strong>4K+</strong><span>免訓練、極少樣本邊緣瑕疵檢測</span></dd>
          </div>
          <div class="wk-proof-item">
            <dt>擴散模型加速</dt>
            <dd><strong>1.5×</strong><span>FLUX.1-dev · 54s → 36s</span></dd>
          </div>
        </dl>

        <div class="wk-hero__featured" aria-label="旗艦論文快速跳轉">
          <a href="#ai-research" class="wk-quick-jump">
            <span class="wk-quick-jump__meta">01 · arXiv ’26</span>
            <strong>DuoAD</strong>
            <span class="wk-quick-jump__sub">97.7% MVTec-AD · Training-Free</span>
            <svg class="wk-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
          <a href="#lssgen-section" class="wk-quick-jump">
            <span class="wk-quick-jump__meta">02 · ICCVW ’25</span>
            <strong>LSSGen</strong>
            <span class="wk-quick-jump__sub">1.5× Speedup · 1/16× Attn Cost</span>
            <svg class="wk-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
        </div>
      </div>
    </div>
  </div>
</header>

<nav class="wk-subnav" aria-label="作品分類導覽">
  <div class="wk-container wk-subnav__inner">
    <div class="wk-subnav__links">
      <a href="#ai-research" class="is-active">AI Research</a>
      <a href="#applied-ai">Applied AI</a>
      <a href="#personal-products">Independent Products</a>
      <a href="#visual-interactive">Visual &amp; Interactive</a>
      <a href="#hardware-prototyping">Hardware</a>
    </div>
    <a href="/about/" class="wk-subnav__resume">About &amp; Resume <span aria-hidden="true">→</span></a>
  </div>
</nav>

<!-- ========================================================================
     FLAGSHIP 01: DUOAD (FULL-BLEED OBSIDIAN STAGE)
     ======================================================================== -->
<section class="wk-band wk-band--duoad" id="ai-research" aria-labelledby="duoad">
  <div class="wk-container">
    <div class="wk-flagship__top">
      <div class="wk-flagship__title-col">
        <div class="wk-flagship__heading-row">
          <h2 id="duoad" class="wk-flagship__name">DuoAD</h2>
          <div class="wk-flagship__status">
            <span class="wk-pill wk-pill--amber">arXiv 2026 · First Author</span>
            <span class="wk-pill wk-pill--emerald">Production Deployed</span>
          </div>
        </div>
        <p class="wk-flagship__paper">Leveraging ViT <code>[CLS]</code> Dual Characteristics for Training-Free Few-Shot Anomaly Detection</p>
        <p class="wk-flagship__summary">善用 ViT <code>[CLS]</code> token 的雙重特性：以穩定全域語意自動校準資料增強，再以局部敏感的 attention logits 強化瑕疵定位。免訓練、免逐類調參即達 Few-Shot AD SOTA，並作為產線高解析度檢測核心演算法之一投入部署。</p>
      </div>

      <div class="wk-flagship__side">
        <div class="wk-flagship__cta">
          <a href="https://imrton.github.io/%E8%AB%96%E6%96%87/DuoAD/" class="wk-btn wk-btn--white">Project Page <svg class="wk-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          <a href="https://arxiv.org/abs/2607.23924" class="wk-btn wk-btn--dark-outline">arXiv</a>
          <a href="https://github.com/inventec-ai-center/DuoAD" class="wk-btn wk-btn--dark-outline">GitHub</a>
        </div>
        <ul class="wk-skill-row wk-skill-row--dark" aria-label="DuoAD 核心技術">
          <li>PyTorch</li>
          <li>Vision Transformer</li>
          <li>Few-Shot AD</li>
          <li>Training-Free</li>
          <li>Edge Deployment</li>
        </ul>
      </div>
    </div>

    <div class="wk-flagship__metrics">
      <div class="wk-metric-group">
        <div class="wk-metric-group__head">
          <span class="wk-dot wk-dot--amber" aria-hidden="true"></span>
          <h3>Research SOTA · MVTec-AD Benchmark</h3>
        </div>
        <div class="wk-metric-row">
          <div class="wk-metric">
            <strong class="wk-metric__val wk-metric__val--amber">97.7<span>%</span></strong>
            <span class="wk-metric__label">MVTec-AD image AUROC</span>
          </div>
          <div class="wk-metric">
            <strong class="wk-metric__val wk-metric__val--amber">1 / 4<span>-shot</span></strong>
            <span class="wk-metric__label">極少正常樣本啟動檢測</span>
          </div>
          <div class="wk-metric">
            <strong class="wk-metric__val wk-metric__val--amber">0<span> training</span></strong>
            <span class="wk-metric__label">免訓練、免逐類手動調參</span>
          </div>
        </div>
      </div>

      <div class="wk-metric-group">
        <div class="wk-metric-group__head">
          <span class="wk-dot wk-dot--emerald" aria-hidden="true"></span>
          <h3>Deployment Capabilities · 4K+ 解析度免訓練瑕疵檢測</h3>
        </div>
        <div class="wk-metric-row">
          <div class="wk-metric">
            <strong class="wk-metric__val wk-metric__val--emerald">4K+</strong>
            <span class="wk-metric__label">原生支援超高解析度影像</span>
          </div>
          <div class="wk-metric">
            <strong class="wk-metric__val wk-metric__val--emerald">Edge Ready</strong>
            <span class="wk-metric__label">低顯存預算之邊緣工作站</span>
          </div>
          <div class="wk-metric">
            <strong class="wk-metric__val wk-metric__val--emerald">Core Algo</strong>
            <span class="wk-metric__label">產線檢測核心演算法之一</span>
          </div>
        </div>
      </div>
    </div>

    <div class="wk-plate-grid">
      <div class="wk-plate">
        <a href="/assets/imgs/Papers/DuoAD/teaser.jpg" class="wk-plate__frame" aria-label="檢視 DuoAD Concept Teaser 原圖">
          <img src="/assets/imgs/Papers/DuoAD/teaser.jpg" alt="DuoAD 利用 CLS token 的語意穩定性與結構敏感性進行異常檢測">
        </a>
      </div>
      <div class="wk-plate">
        <a href="/assets/imgs/Papers/DuoAD/framework.jpg" class="wk-plate__frame" aria-label="檢視 DuoAD Architecture Pipeline 原圖">
          <img src="/assets/imgs/Papers/DuoAD/framework.jpg" alt="DuoAD 自校準資料增強與 attention 引導異常檢測流程">
        </a>
      </div>
    </div>
  </div>
</section>

<!-- ========================================================================
     FLAGSHIP 02: LSSGEN (FULL-BLEED DEEP OCEAN STAGE)
     ======================================================================== -->
<section class="wk-band wk-band--lssgen" id="lssgen-section" aria-labelledby="lssgen">
  <div class="wk-container">
    <div class="wk-flagship__top">
      <div class="wk-flagship__title-col">
        <div class="wk-flagship__heading-row">
          <h2 id="lssgen" class="wk-flagship__name">LSSGen</h2>
          <div class="wk-flagship__status">
            <span class="wk-pill wk-pill--cyan">ICCVW 2025 · First Author</span>
            <span class="wk-pill wk-pill--subtle-dark">Defect Synthesis Pipeline</span>
          </div>
        </div>
        <p class="wk-flagship__paper">Leveraging Latent Space Scaling in Flow and Diffusion for Efficient Text-to-Image Generation</p>
        <p class="wk-flagship__summary">順應 Diffusion 與 Flow 由粗到細的去噪特性，將前期高冗餘步驟移至低解析度潛空間執行，搭配輕量 Latent Upsampler Adapter 跨模型複用。在維持高解析度細節下達成 1.5× 加速，並導入內部瑕疵影像合成流程。</p>
      </div>

      <div class="wk-flagship__side">
        <div class="wk-flagship__cta">
          <a href="https://imrton.github.io/%E8%AB%96%E6%96%87/LSSGen/" class="wk-btn wk-btn--white">Project Page <svg class="wk-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          <a href="https://arxiv.org/abs/2507.16154" class="wk-btn wk-btn--dark-outline">arXiv</a>
          <a href="https://github.com/inventec-ai-center/LSSGen" class="wk-btn wk-btn--dark-outline">GitHub</a>
        </div>
        <ul class="wk-skill-row wk-skill-row--dark" aria-label="LSSGen 核心技術">
          <li>Diffusion &amp; Flow</li>
          <li>DiT / UNet</li>
          <li>Diffusers</li>
          <li>Latent Scaling</li>
          <li>Inference Acceleration</li>
        </ul>
      </div>
    </div>

    <div class="wk-flagship__metrics">
      <div class="wk-metric-group">
        <div class="wk-metric-group__head">
          <span class="wk-dot wk-dot--cyan" aria-hidden="true"></span>
          <h3>Inference Speedup · FLUX.1-dev High-Res Generation</h3>
        </div>
        <div class="wk-metric-row">
          <div class="wk-metric">
            <strong class="wk-metric__val wk-metric__val--cyan">1.5<span>×</span></strong>
            <span class="wk-metric__label">端到端生成速度提升</span>
          </div>
          <div class="wk-metric">
            <strong class="wk-metric__val wk-metric__val--cyan">54s → 36s</strong>
            <span class="wk-metric__label">較 FLUX.1-dev 縮短耗時</span>
          </div>
          <div class="wk-metric">
            <strong class="wk-metric__val wk-metric__val--cyan">1/16<span>×</span></strong>
            <span class="wk-metric__label">½ 解析度單步注意力運算</span>
          </div>
        </div>
      </div>

      <div class="wk-metric-group">
        <div class="wk-metric-group__head">
          <span class="wk-dot wk-dot--cyan-soft" aria-hidden="true"></span>
          <h3>Adapter Compatibility · 跨架構通用複用</h3>
        </div>
        <div class="wk-metric-row">
          <div class="wk-metric">
            <strong class="wk-metric__val wk-metric__val--cyan">~500K</strong>
            <span class="wk-metric__label">單一 VAE 輕量 Adapter</span>
          </div>
          <div class="wk-metric">
            <strong class="wk-metric__val wk-metric__val--cyan">DiT &amp; UNet</strong>
            <span class="wk-metric__label">免重訓 Backbone 直接套用</span>
          </div>
          <div class="wk-metric">
            <strong class="wk-metric__val wk-metric__val--cyan">Full Fidelity</strong>
            <span class="wk-metric__label">維持高解析度結構與細節</span>
          </div>
        </div>
      </div>
    </div>

    <div class="wk-plate-grid">
      <div class="wk-plate">
        <a href="/assets/imgs/Papers/LSSGen/teaser.jpg" class="wk-plate__frame" aria-label="檢視 LSSGen 品質與速度比較原圖">
          <img loading="lazy" src="/assets/imgs/Papers/LSSGen/teaser.jpg" alt="LSSGen 與 FLUX.1-dev、MegaFusion 的生成品質與速度比較">
        </a>
      </div>
      <div class="wk-plate">
        <a href="/assets/imgs/Papers/LSSGen/DynaFlow_v3.jpg" class="wk-plate__frame" aria-label="檢視 LSSGen 多階段架構原圖">
          <img loading="lazy" src="/assets/imgs/Papers/LSSGen/DynaFlow_v3.jpg" alt="LSSGen 多階段 Latent Space Scaling 生成流程架構">
        </a>
      </div>
    </div>
  </div>
</section>

<!-- ========================================================================
     CHAPTER 2: APPLIED AI & RESEARCH (FEATURED GALLERY + COMPACT INDEX)
     ======================================================================== -->
<section class="wk-band wk-band--alabaster" id="applied-ai" aria-labelledby="heading-applied-ai">
  <div class="wk-container">
    <div class="wk-section-head">
      <div>
        <span class="wk-section-eyebrow">02 · Applied AI</span>
        <h2 id="heading-applied-ai">Applied AI &amp; Research</h2>
      </div>
      <p>從碩士論文、Skywatch 實習演算法開發，到語意檢索與輕量 LLM 微調部署，精選三項代表作並收錄完整研究索引。</p>
    </div>

    <div class="wk-grid">
      <article class="wk-card wk-card--wide wk-card--contain wk-card--linked">
        <div class="wk-card__header">
          <div>
            <h3>漫畫修補 (Inpainting) &amp; 漫畫復原 (Restoration)</h3>
            <p class="wk-card__highlight">NTUST 碩士論文 · User Study 優於 LaMa、Stable Diffusion 與 Xie et al.</p>
          </div>
          <span class="wk-card__year">2024</span>
        </div>
        <p class="wk-card__desc">改良 Latent Diffusion 於黑白漫畫修補的結構失真問題，並設計 Symmetric VAE 去除老化紙本漫畫的髒污與泛黃。</p>
        <div class="wk-media wk-media--panorama">
          <a href="/assets/imgs/Projects/Software/AI/MDIM/Inpainting.jpg"><img loading="lazy" src="/assets/imgs/Projects/Software/AI/MDIM/Inpainting.jpg" alt="漫畫修補與復原流程：輸入、模型處理與輸出結果"></a>
        </div>
        <div class="wk-card__footer">
          <ul class="wk-skill-row">
            <li>Latent Diffusion</li>
            <li>Symmetric VAE</li>
            <li>Image Restoration</li>
            <li>PyTorch</li>
          </ul>
          <div class="wk-card__links">
            <a href="https://imrton.github.io/%E5%B0%88%E6%A1%88/MangaInpainting/" class="wk-link-inline">Project Page <svg class="wk-arrow" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>
        </div>
      </article>

      <article class="wk-card wk-card--contain wk-card--linked">
        <div class="wk-card__header">
          <div>
            <h3>Ti-MAE &amp; Transformer</h3>
            <p class="wk-card__highlight">從零手刻時間序列自監督學習架構與隨機遮罩訓練流程</p>
          </div>
          <span class="wk-card__year">Paper Reimpl.</span>
        </div>
        <p class="wk-card__desc">參考 Ti-MAE 論文，使用 PyTorch Lightning 從頭實作 Transformer 與 Masked Autoencoder，進行時間序列特徵表徵學習與分類。</p>
        <div class="wk-media">
          <a href="/assets/imgs/Projects/Software/AI/TiMAE/TiMAE_Architecture.png"><img loading="lazy" src="/assets/imgs/Projects/Software/AI/TiMAE/TiMAE_Architecture.png" alt="Ti-MAE 模型架構圖"></a>
        </div>
        <div class="wk-card__footer">
          <ul class="wk-skill-row">
            <li>PyTorch Lightning</li>
            <li>Transformer</li>
            <li>Self-Supervised</li>
          </ul>
          <div class="wk-card__links">
            <a href="https://github.com/ImRTon/TiMAE-Lightning" class="wk-link-inline">Source Code <svg class="wk-arrow" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>
        </div>
      </article>

      <article class="wk-card wk-card--linked">
        <div class="wk-card__header">
          <div>
            <h3>AI Smart Fast Forward</h3>
            <p class="wk-card__highlight">24 小時監控影像濃縮至 10 分鐘 · 降噪與 C++ 效能最佳化</p>
          </div>
          <span class="wk-card__year">Skywatch · 2023</span>
        </div>
        <p class="wk-card__desc">為智慧縮時演算法導入 AI 降低環境雜訊敏感度，同步重構 C++ 運算管線以改善耗時與記憶體用量。</p>
        <div class="wk-media">
          <a href="/assets/imgs/Projects/Software/SmartFF/SmartFF.jpg"><img loading="lazy" src="/assets/imgs/Projects/Software/SmartFF/SmartFF.jpg" alt="AI Smart Fast Forward 監控影像濃縮系統"></a>
        </div>
        <div class="wk-card__footer">
          <ul class="wk-skill-row">
            <li>C++</li>
            <li>Video Analysis</li>
            <li>Edge Optimization</li>
          </ul>
        </div>
      </article>
    </div>

    <!-- Compact Expandable Index for Remaining Applied AI Works -->
    <div class="wk-index" aria-label="更多 Applied AI 研究與專案索引">
      <div class="wk-index__head">
        <span>More Applied AI &amp; Experiments</span>
        <span>點擊展開檢視成果</span>
      </div>

      <details class="wk-index-row">
        <summary>
          <span class="wk-index-row__title">Image Similarity &amp; Semantic Search</span>
          <span class="wk-index-row__summary">支援以文搜圖與以圖搜圖的跨模態向量檢索原型</span>
          <span class="wk-index-row__year">2024</span>
          <span class="wk-index-row__chev" aria-hidden="true"></span>
        </summary>
        <div class="wk-index-row__body">
          <p>結合 CLIP 多模態特徵編碼與 Milvus Vector Database，實現即時自然語言與視覺相似影像搜尋。</p>
          <div class="wk-media wk-media--compact-single">
            <a href="/assets/imgs/Projects/Software/AI/ImageSimilaritySearch/Cover.png"><img loading="lazy" src="/assets/imgs/Projects/Software/AI/ImageSimilaritySearch/Cover.png" alt="以圖片和文字進行相似影像搜尋的系統介面"></a>
          </div>
          <div class="wk-index-row__foot">
            <ul class="wk-skill-row"><li>CLIP</li><li>Milvus Vector DB</li><li>Semantic Search</li></ul>
            <a href="https://imrton.github.io/%E5%B0%88%E6%A1%88/ImageSimilaritySearch/" class="wk-link-inline">Project Page <svg class="wk-arrow" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>
        </div>
      </details>

      <details class="wk-index-row">
        <summary>
          <span class="wk-index-row__title">Skywatch 產品 QA 機器人</span>
          <span class="wk-index-row__summary">RTX 2070 8GB 部署 7B LLM · QLoRA 領域微調</span>
          <span class="wk-index-row__year">Skywatch · 2023</span>
          <span class="wk-index-row__chev" aria-hidden="true"></span>
        </summary>
        <div class="wk-index-row__body">
          <p>以 GPT-4 合成產品問答資料集，透過 SFT 與 QLoRA 微調 Taiwan-LLM-7B（Llama 2），在 8GB 顯存環境完成專屬客服部署。</p>
          <div class="wk-media wk-media--dark wk-media--qa wk-media--contain-box">
            <a href="/assets/imgs/Projects/Software/AI/LLM/Skywatch-LLM/QA1.png"><img loading="lazy" src="/assets/imgs/Projects/Software/AI/LLM/Skywatch-LLM/QA1.png" alt="Skywatch QA 機器人回答一般問題的對話畫面"></a>
            <a href="/assets/imgs/Projects/Software/AI/LLM/Skywatch-LLM/QA2.png"><img loading="lazy" src="/assets/imgs/Projects/Software/AI/LLM/Skywatch-LLM/QA2.png" alt="Skywatch QA 機器人回答產品問題的對話畫面"></a>
          </div>
          <div class="wk-index-row__foot">
            <ul class="wk-skill-row"><li>Llama 2</li><li>QLoRA</li><li>LLM Fine-Tuning</li></ul>
          </div>
        </div>
      </details>

      <details class="wk-index-row">
        <summary>
          <span class="wk-index-row__title">漫畫畫格與對話框實例切割</span>
          <span class="wk-index-row__summary">自動分離複雜漫畫版面中的 Panel 與 Speech Bubble</span>
          <span class="wk-index-row__year">Research</span>
          <span class="wk-index-row__chev" aria-hidden="true"></span>
        </summary>
        <div class="wk-index-row__body">
          <p>以 Detectron2 訓練 MViT 骨幹之 Instance Segmentation 模型，作為自動化漫畫理解與修補管線的前處理基礎。</p>
          <div class="wk-media wk-media--two wk-media--portrait wk-media--contain-box">
            <a href="/assets/imgs/Projects/Software/AI/MangaSegmentation/MViT1.png"><img loading="lazy" src="/assets/imgs/Projects/Software/AI/MangaSegmentation/MViT1.png" alt="漫畫頁面的畫格與對話框實例切割結果"></a>
            <a href="/assets/imgs/Projects/Software/AI/MangaSegmentation/MViT2.png"><img loading="lazy" src="/assets/imgs/Projects/Software/AI/MangaSegmentation/MViT2.png" alt="另一頁漫畫的畫格與對話框實例切割結果"></a>
          </div>
          <div class="wk-index-row__foot">
            <ul class="wk-skill-row"><li>MViT</li><li>Detectron2</li><li>Instance Segmentation</li></ul>
          </div>
        </div>
      </details>

      <details class="wk-index-row">
        <summary>
          <span class="wk-index-row__title">Car Detection &amp; Removal of Landscape Scene</span>
          <span class="wk-index-row__summary">車輛辨識率近 99% · 2D Mask 投影至 3D 重建去除動態雜物</span>
          <span class="wk-index-row__year">大學專題</span>
          <span class="wk-index-row__chev" aria-hidden="true"></span>
        </summary>
        <div class="wk-index-row__body">
          <p>以 Mask R-CNN 偵測空拍影像中的車輛與雜物，結合相機外參將 2D 遮罩投影回 3D 場景重建流程，產出無鬼影街道模型。</p>
          <div class="wk-media wk-media--poster wk-media--contain-box wk-media--compact-single">
            <a href="/assets/imgs/Projects/Software/AI/110_%E5%9C%B0%E6%99%AF%E8%BB%8A%E8%BC%9B%E5%B0%88%E9%A1%8C%E6%B5%B7%E5%A0%B1.jpg"><img loading="lazy" src="/assets/imgs/Projects/Software/AI/110_%E5%9C%B0%E6%99%AF%E8%BB%8A%E8%BC%9B%E5%B0%88%E9%A1%8C%E6%B5%B7%E5%A0%B1.jpg" alt="地景重建車輛辨識與移除專題海報"></a>
          </div>
          <div class="wk-index-row__foot">
            <ul class="wk-skill-row"><li>Mask R-CNN</li><li>Blender</li><li>2D-to-3D Projection</li></ul>
            <a href="/assets/imgs/Projects/Software/AI/110_%E5%9C%B0%E6%99%AF%E8%BB%8A%E8%BC%9B%E5%B0%88%E9%A1%8C%E6%B5%B7%E5%A0%B1.jpg" class="wk-link-inline">查看完整海報 <svg class="wk-arrow" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>
        </div>
      </details>

      <details class="wk-index-row">
        <summary>
          <span class="wk-index-row__title">DLCV Coursework Archive</span>
          <span class="wk-index-row__summary">CNN、GAN、Diffusion、CLIP (0.8990)、NeRF DVGO 與 3D 語意分割</span>
          <span class="wk-index-row__year">NTU · 2022</span>
          <span class="wk-index-row__chev" aria-hidden="true"></span>
        </summary>
        <div class="wk-index-row__body">
          <div class="wk-grid wk-grid--nested">
            <article class="wk-card">
              <div class="wk-card__header">
                <h3>CNN &amp; Semantic Segmentation</h3>
                <span class="wk-card__year">2022</span>
              </div>
              <p class="wk-card__desc">CNN 特徵空間 t-SNE 視覺化分析與衛星影像語意分割實作。</p>
              <div class="wk-media wk-media--two">
                <a href="/assets/imgs/Projects/Software/DLCV/tSNE.png"><img loading="lazy" src="/assets/imgs/Projects/Software/DLCV/tSNE.png" alt="CNN 特徵的 t-SNE 視覺化"></a>
                <a href="/assets/imgs/Projects/Software/DLCV/Semantic%20segmentation.jpg"><img loading="lazy" src="/assets/imgs/Projects/Software/DLCV/Semantic%20segmentation.jpg" alt="衛星影像語意分割結果"></a>
              </div>
              <div class="wk-card__footer">
                <ul class="wk-skill-row"><li>CNN</li><li>t-SNE</li><li>Segmentation</li></ul>
                <div class="wk-card__links"><a href="https://hackmd.io/@RTon/H1_Wtvcfs" class="wk-link-inline">Course Notes →</a></div>
              </div>
            </article>

            <article class="wk-card wk-card--contain">
              <div class="wk-card__header">
                <h3>CLIP &amp; Image Captioning</h3>
                <span class="wk-card__year">CLIPScore 0.8990</span>
              </div>
              <p class="wk-card__desc">Predicted: “a person standing on a beach with colorful kite .” / GT: “a man is walking towards his kite on the ground.”</p>
              <div class="wk-media">
                <a href="/assets/imgs/Projects/Software/DLCV/Caption_top_sourceImg.jpg"><img loading="lazy" src="/assets/imgs/Projects/Software/DLCV/Caption_top_sourceImg.jpg" alt="海灘上的人與風箏"></a>
              </div>
              <div class="wk-card__footer">
                <ul class="wk-skill-row"><li>CLIP</li><li>Image Captioning</li></ul>
                <div class="wk-card__links"><a href="https://hackmd.io/@RTon/BkpQxeGHi" class="wk-link-inline">Course Notes →</a></div>
              </div>
            </article>

            <article class="wk-card wk-card--contain">
              <div class="wk-card__header">
                <h3>NeRF &amp; Self-Supervised Learning</h3>
                <span class="wk-card__year">2022</span>
              </div>
              <p class="wk-card__desc">DVGO（Direct Voxel Grid Optimization）新視角合成實作與渲染結果。</p>
              <div class="wk-media">
                <a href="/assets/imgs/Projects/Software/DLCV/DVGO.gif"><img loading="lazy" src="/assets/imgs/Projects/Software/DLCV/DVGO.gif" alt="DVGO 新視角合成結果動畫"></a>
              </div>
              <div class="wk-card__footer">
                <ul class="wk-skill-row"><li>NeRF</li><li>DVGO</li><li>3D Synthesis</li></ul>
                <div class="wk-card__links"><a href="https://hackmd.io/@RTon/H1YkYXjUj" class="wk-link-inline">Course Notes →</a></div>
              </div>
            </article>

            <article class="wk-card wk-card--contain">
              <div class="wk-card__header">
                <h3>3D Semantic Segmentation</h3>
                <span class="wk-card__year">DLCV Final</span>
              </div>
              <p class="wk-card__desc">3D 點雲與場景語意分割期末專題海報。</p>
              <div class="wk-media wk-media--poster">
                <a href="/assets/imgs/Projects/Software/DLCV/DLCV_ntucool_final_RGB.jpg"><img loading="lazy" src="/assets/imgs/Projects/Software/DLCV/DLCV_ntucool_final_RGB.jpg" alt="3D 語意分割期末專題海報"></a>
              </div>
              <div class="wk-card__footer">
                <ul class="wk-skill-row"><li>3D Segmentation</li><li>Point Cloud</li></ul>
              </div>
            </article>

            <article class="wk-card wk-card--wide wk-card--contain">
              <div class="wk-card__header">
                <h3>DCGAN、WGAN、Diffusion Model &amp; DANN</h3>
                <span class="wk-card__year">2022</span>
              </div>
              <p class="wk-card__desc">人臉生成（DCGAN / WGAN）、MNIST Diffusion 生成，以及 MNIST-M → SVHN / USPS 領域適應（DANN）。</p>
              <div class="wk-media wk-media--three">
                <a href="/assets/imgs/Projects/Software/DLCV/DCGAN.png"><img loading="lazy" src="/assets/imgs/Projects/Software/DLCV/DCGAN.png" alt="DCGAN 生成的人臉影像"></a>
                <a href="/assets/imgs/Projects/Software/DLCV/WGAN.png"><img loading="lazy" src="/assets/imgs/Projects/Software/DLCV/WGAN.png" alt="WGAN 生成的人臉影像"></a>
                <a href="/assets/imgs/Projects/Software/DLCV/Diffusion.png"><img loading="lazy" src="/assets/imgs/Projects/Software/DLCV/Diffusion.png" alt="在 MNIST 上訓練的 Diffusion Model 生成數字"></a>
              </div>
              <div class="wk-card__footer">
                <ul class="wk-skill-row"><li>DCGAN</li><li>WGAN</li><li>Diffusion</li><li>DANN</li></ul>
                <div class="wk-card__links"><a href="https://hackmd.io/@RTon/SJw676wms" class="wk-link-inline">Course Notes →</a></div>
              </div>
            </article>
          </div>
        </div>
      </details>
    </div>
  </div>
</section>

<!-- ========================================================================
     CHAPTER 3: PERSONAL PRODUCTS (IMMERSIVE INTERACTIVE PRODUCT STAGES)
     ======================================================================== -->
<section class="wk-band wk-band--products" id="personal-products" aria-labelledby="heading-products">
  <div class="wk-products-intro">
    <div class="wk-container">
      <div class="wk-section-head">
        <div>
          <span class="wk-section-eyebrow">03 · Independent Products</span>
          <h2 id="heading-products">Independent Products</h2>
        </div>
        <p>結合 Agentic Engineering 工作流，從問題定義、介面設計到原生 Android 程式碼架構獨立完成 0→1 交付。</p>
      </div>
    </div>
  </div>

  <!-- PRODUCT 01: HOW'S THE WEATHER (TAIWAN CARTOGRAPHIC RADAR STAGE) -->
  <div class="wk-stage-weather" data-weather-radar>
    <div class="wk-weather-bg" aria-hidden="true">
      <svg class="wk-weather-map" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g class="wk-weather-map__grid" stroke="currentColor" stroke-width="1">
          <line x1="180" y1="0" x2="180" y2="760"/>
          <line x1="420" y1="0" x2="420" y2="760"/>
          <line x1="660" y1="0" x2="660" y2="760"/>
          <line x1="900" y1="0" x2="900" y2="760"/>
          <line x1="1140" y1="0" x2="1140" y2="760"/>
          <line x1="1380" y1="0" x2="1380" y2="760"/>
          <line x1="0" y1="130" x2="1440" y2="130"/>
          <line x1="0" y1="310" x2="1440" y2="310"/>
          <line x1="0" y1="490" x2="1440" y2="490"/>
          <line x1="0" y1="670" x2="1440" y2="670"/>
        </g>

        <g class="wk-weather-map__taiwan">
          <path class="wk-weather-map__island" d="M 978 136 C 992 136, 1008 144, 1024 156 C 1038 166, 1046 176, 1040 186 C 1029 198, 1018 206, 1019 222 C 1020 236, 1022 248, 1014 272 C 1005 298, 998 326, 991 356 C 984 386, 976 418, 966 448 C 956 476, 943 502, 934 528 C 926 552, 926 580, 923 604 C 921 614, 913 614, 910 603 C 908 594, 905 588, 902 595 C 899 601, 892 597, 891 584 C 889 564, 882 544, 871 524 C 858 500, 842 478, 833 450 C 824 422, 822 392, 827 360 C 832 328, 846 296, 864 266 C 882 236, 902 206, 924 182 C 942 162, 958 148, 968 140 C 972 137, 975 136, 978 136 Z"/>
          <path class="wk-weather-map__ridge" d="M 986 196 C 998 228, 992 274, 979 324 C 966 374, 949 428, 928 474 C 912 508, 898 518, 892 492 C 886 466, 886 416, 898 362 C 910 308, 932 252, 956 214 C 968 195, 979 182, 986 196 Z"/>
          <path class="wk-weather-map__ridge" d="M 970 256 C 974 288, 966 332, 954 374 C 942 414, 926 446, 916 436 C 907 426, 910 384, 922 340 C 934 296, 952 258, 964 248 C 968 245, 969 249, 970 256 Z"/>
          <path class="wk-weather-map__island" d="M 766 404 C 771 399, 779 401, 780 408 C 781 414, 775 419, 769 417 C 764 415, 762 409, 766 404 Z"/>
          <circle class="wk-weather-map__island" cx="760" cy="426" r="3.2"/>
          <circle class="wk-weather-map__island" cx="774" cy="430" r="2.4"/>
          <circle class="wk-weather-map__island" cx="1046" cy="204" r="3.2"/>
          <circle class="wk-weather-map__island" cx="998" cy="496" r="3.8"/>
          <circle class="wk-weather-map__island" cx="994" cy="560" r="5"/>
          <circle class="wk-weather-map__island" cx="850" cy="534" r="2.8"/>
        </g>

        <g class="wk-weather-map__rings" stroke="currentColor" stroke-width="1">
          <circle cx="932" cy="368" r="118"/>
          <circle cx="932" cy="368" r="228" stroke-dasharray="5 7"/>
          <circle cx="932" cy="368" r="342"/>
          <circle cx="932" cy="368" r="468" stroke-dasharray="3 9"/>
          <line x1="920" y1="368" x2="944" y2="368"/>
          <line x1="932" y1="356" x2="932" y2="380"/>
          <circle cx="932" cy="368" r="3.5" fill="currentColor"/>
        </g>
      </svg>

      <canvas class="wk-weather-canvas" data-weather-canvas></canvas>
      <div class="wk-weather-scrim"></div>

      <div class="wk-weather-telemetry">
        <span class="wk-weather-telemetry__coords">CWA DOPPLER RADAR</span>
        <span class="wk-weather-telemetry__scale" title="Precipitation Reflectivity (dBZ)">
          <span class="wk-weather-telemetry__label">dBZ</span>
          <span class="wk-weather-telemetry__bar"></span>
        </span>
      </div>
    </div>

    <button type="button" class="wk-pause-btn wk-pause-btn--dark" data-radar-toggle aria-pressed="false" aria-label="暫停雷達掃描動畫">
      <svg class="wk-pause-btn__pause" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10" rx="0.8" fill="currentColor"/><rect x="9.5" y="3" width="3" height="10" rx="0.8" fill="currentColor"/></svg>
      <svg class="wk-pause-btn__play" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4.5 3.2 12.8 8l-8.3 4.8V3.2Z" fill="currentColor"/></svg>
    </button>

    <div class="wk-container wk-stage__inner">
      <article class="wk-product-split">
        <div class="wk-product-split__copy">
          <div class="wk-product-split__head">
            <h3>How’s the Weather</h3>
            <span class="wk-pill wk-pill--weather">Android App · 0→1</span>
          </div>
          <p class="wk-product-split__lead">為台灣日常移動打造的視覺化天氣判讀 App。</p>
          <p class="wk-product-split__desc">先以決策摘要卡抓住出門重點，再把雷達迴波、累積雨量、雲層與風場疊合在互動地圖上，直接串接中央氣象署 CWA 開放資料。</p>
          <ul class="wk-feature-list">
            <li><strong>出門決策摘要卡</strong> — 掌握即時降雨趨勢與溫濕體感</li>
            <li><strong>多圖層互動雷達</strong> — 疊加迴波、未來雨量、雲層與風場</li>
            <li><strong>在地微氣候串接</strong> — 直接整合中央氣象署 CWA 開放資料</li>
          </ul>
          <ul class="wk-skill-row" aria-label="How's the Weather 技術棧">
            <li>Kotlin</li>
            <li>Jetpack Compose</li>
            <li>Google Maps</li>
            <li>CWA Open Data</li>
            <li>Agentic Workflow</li>
          </ul>
          <div class="wk-product-split__cta">
            <a href="https://github.com/ImRTon/Hows-The-Weather" class="wk-btn wk-btn--white">GitHub · Source Code <svg class="wk-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>
        </div>

        <div class="wk-device-stage wk-device-stage--two" aria-label="How’s the Weather 應用程式畫面">
          <div class="wk-phone">
            <a href="https://raw.githubusercontent.com/ImRTon/Hows-The-Weather/main/docs/screenshots/now-decision.jpg">
              <img loading="lazy" src="https://raw.githubusercontent.com/ImRTon/Hows-The-Weather/main/docs/screenshots/now-decision.jpg" alt="展開的出門決策卡與雷達地圖">
            </a>
          </div>
          <div class="wk-phone">
            <a href="https://raw.githubusercontent.com/ImRTon/Hows-The-Weather/main/docs/screenshots/rainfall-1h.jpg">
              <img loading="lazy" src="https://raw.githubusercontent.com/ImRTon/Hows-The-Weather/main/docs/screenshots/rainfall-1h.jpg" alt="未來一小時累積雨量圖層與地圖">
            </a>
          </div>
        </div>
      </article>
    </div>
  </div>

  <!-- PRODUCT 02: EXPENSE BUCKET (INTERACTIVE LIQUID VESSEL STAGE) -->
  <div class="wk-stage-bucket-wrap">
    <div class="wk-container">
      <div class="wk-bucket-vessel" data-expense-bucket>
        <div class="wk-bucket-bg" aria-hidden="true">
          <canvas class="wk-bucket-canvas" data-bucket-canvas></canvas>
          <div class="wk-bucket-rim"></div>
          <ol class="wk-bucket-scale">
            <li><span>100%</span></li>
            <li><span>75%</span></li>
            <li><span>50%</span></li>
            <li><span>25%</span></li>
          </ol>
        </div>

        <div class="wk-bucket-hud">
          <span class="wk-bucket-level" aria-hidden="true">
            <span class="wk-bucket-level__dot"></span>
            <span>BUDGET LEVEL</span>
            <strong data-bucket-pct>46%</strong>
          </span>
          <div class="wk-bucket-hud__controls">
            <button type="button" class="wk-bucket-gyro" data-bucket-gyro hidden>
              <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="10" cy="10" r="7.5"/>
                <ellipse cx="10" cy="10" rx="7.5" ry="3"/>
                <circle cx="10" cy="10" r="1.5" fill="currentColor" stroke="none"/>
              </svg>
              <span data-bucket-gyro-label>啟用體感水位</span>
            </button>
            <button type="button" class="wk-pause-btn wk-pause-btn--light" data-bucket-toggle aria-pressed="false" aria-label="暫停水位動畫">
              <svg class="wk-pause-btn__pause" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10" rx="0.8" fill="currentColor"/><rect x="9.5" y="3" width="3" height="10" rx="0.8" fill="currentColor"/></svg>
              <svg class="wk-pause-btn__play" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4.5 3.2 12.8 8l-8.3 4.8V3.2Z" fill="currentColor"/></svg>
            </button>
          </div>
        </div>

        <article class="wk-product-split wk-product-split--reverse wk-stage__inner">
          <div class="wk-product-split__copy">
            <div class="wk-product-split__head">
              <h3>Expense Bucket</h3>
              <span class="wk-pill wk-pill--bucket">Android App · 0→1</span>
            </div>
            <p class="wk-product-split__lead">結合通知辨識與發票掃描的智慧預算記帳 App。</p>
            <p class="wk-product-split__desc">自動從刷卡消費通知與電子發票 QR Code 建立可編輯草稿，減少手動輸入負擔，同時保留每筆交易與預算分配的最終控制權。</p>
            <ul class="wk-feature-list">
              <li><strong>自動消費擷取</strong> — 偵測 Android 通知與發票 QR Code 建立草稿</li>
              <li><strong>信用卡回饋追蹤</strong> — 即時計算各卡回饋規則與每月上限</li>
              <li><strong>多幣別旅遊帳本</strong> — 獨立專案預算管理與即時匯率換算</li>
            </ul>
            <ul class="wk-skill-row" aria-label="Expense Bucket 技術棧">
              <li>Kotlin</li>
              <li>Jetpack Compose</li>
              <li>Room</li>
              <li>CameraX</li>
              <li>ML Kit</li>
              <li>Agentic Workflow</li>
            </ul>
            <div class="wk-product-split__cta">
              <a href="https://github.com/ImRTon/Expense-Bucket" class="wk-btn wk-btn--ink">GitHub · Source Code <svg class="wk-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
            </div>
          </div>

          <div class="wk-device-stage wk-device-stage--three" aria-label="Expense Bucket 應用程式畫面">
            <div class="wk-phone">
              <a href="https://raw.githubusercontent.com/ImRTon/Expense-Bucket/main/docs/screenshots/home.jpg">
                <img loading="lazy" src="https://raw.githubusercontent.com/ImRTon/Expense-Bucket/main/docs/screenshots/home.jpg" alt="Expense Bucket 月預算水位與交易紀錄首頁">
              </a>
            </div>
            <div class="wk-phone">
              <a href="https://raw.githubusercontent.com/ImRTon/Expense-Bucket/main/docs/screenshots/drafts.jpg">
                <img loading="lazy" src="https://raw.githubusercontent.com/ImRTon/Expense-Bucket/main/docs/screenshots/drafts.jpg" alt="從 Android 通知自動偵測消費並等待使用者確認">
              </a>
            </div>
            <div class="wk-phone">
              <a href="https://raw.githubusercontent.com/ImRTon/Expense-Bucket/main/docs/screenshots/project_detail.jpg">
                <img loading="lazy" src="https://raw.githubusercontent.com/ImRTon/Expense-Bucket/main/docs/screenshots/project_detail.jpg" alt="Expense Bucket 旅遊專案的多幣別預算與消費分類">
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
</section>

<!-- ========================================================================
     CHAPTER 4: VISUAL & INTERACTIVE (PURE WHITE GALLERY + COMPACT INDEX)
     ======================================================================== -->
<section class="wk-band wk-band--white" id="visual-interactive" aria-labelledby="heading-visual">
  <div class="wk-container">
    <div class="wk-section-head">
      <div>
        <span class="wk-section-eyebrow">04 · Visual &amp; Interactive</span>
        <h2 id="heading-visual">Visual &amp; Interactive</h2>
      </div>
      <p>從計算攝影、光線追蹤與 OpenGL 底層渲染管線，到即時 3D 互動與遊戲引擎實作。</p>
    </div>

    <div class="wk-grid">
      <article class="wk-card wk-card--wide wk-card--linked">
        <div class="wk-card__header">
          <div>
            <h3>Image Stitching Panorama</h3>
            <p class="wk-card__highlight">SIFT 特徵配對 × Multi-Band Blending 拼接高解析度台北 101 夜景全景</p>
          </div>
          <span class="wk-card__year">VFX · 2022</span>
        </div>
        <p class="wk-card__desc">從零實作全景拼接管線：SIFT 特徵偵測與配對、RANSAC 對齊、影像 warping、resampling 與多頻帶無縫融合。</p>
        <div class="wk-media wk-media--panorama-cover">
          <a href="/assets/imgs/Projects/Software/VFX/PR2_ImageStitching/Results/101.jpg"><img loading="lazy" src="/assets/imgs/Projects/Software/VFX/PR2_ImageStitching/Results/101.jpg" alt="由多張照片拼接而成的台北夜景全景圖"></a>
        </div>
        <div class="wk-card__footer">
          <ul class="wk-skill-row">
            <li>SIFT</li>
            <li>Feature Matching</li>
            <li>Warping &amp; Blending</li>
            <li>Python / OpenCV</li>
          </ul>
          <div class="wk-card__links">
            <a href="https://imrton.github.io/%E5%B0%88%E6%A1%88/ImageStitching/" class="wk-link-inline">Project Page <svg class="wk-arrow" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
            <a href="https://github.com/ImRTon/VFX-ImageStitching" class="wk-link-inline">Source Code <svg class="wk-arrow" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>
        </div>
      </article>

      <article class="wk-card wk-card--linked">
        <div class="wk-card__header">
          <div>
            <h3>High Dynamic Range Imaging</h3>
            <p class="wk-card__highlight">MTB 曝光對齊、反應曲線求解與 Tone Mapping 重建象山夜景</p>
          </div>
          <span class="wk-card__year">VFX · 2022</span>
        </div>
        <div class="wk-media wk-media--3-2">
          <a href="/assets/imgs/Projects/Software/VFX/PR1_HDR/results/Elephant_mountain_101/result.jpg"><img loading="lazy" src="/assets/imgs/Projects/Software/VFX/PR1_HDR/results/Elephant_mountain_101/result.jpg" alt="象山多重曝光影像合成的 HDR 結果"></a>
        </div>
        <div class="wk-card__footer">
          <ul class="wk-skill-row">
            <li>MTB Alignment</li>
            <li>Radiance Map</li>
            <li>Tone Mapping</li>
          </ul>
          <div class="wk-card__links">
            <a href="https://imrton.github.io/%E5%B0%88%E6%A1%88/HDRImaging/" class="wk-link-inline">Project Page <svg class="wk-arrow" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
            <a href="https://github.com/ImRTon/HighDynamicRange-Imaging" class="wk-link-inline">Source Code <svg class="wk-arrow" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>
        </div>
      </article>

      <article class="wk-card wk-card--linked">
        <div class="wk-card__header">
          <div>
            <h3>Incremental Instant Radiosity</h3>
            <p class="wk-card__highlight">Unity 即時全域間接光照渲染實作</p>
          </div>
          <span class="wk-card__year">Graphics</span>
        </div>
        <div class="wk-media wk-media--3-2">
          <a href="/assets/imgs/Projects/Software/3DGame/IncrementalInstantRadiosity.jpg"><img loading="lazy" src="/assets/imgs/Projects/Software/3DGame/IncrementalInstantRadiosity.jpg" alt="Incremental Instant Radiosity 間接光照渲染結果"></a>
        </div>
        <div class="wk-card__footer">
          <ul class="wk-skill-row">
            <li>Unity Engine</li>
            <li>Ray Tracing</li>
            <li>Global Illumination</li>
          </ul>
          <div class="wk-card__links">
            <a href="https://github.com/ImRTon/Incremental-Instant-Radiosity" class="wk-link-inline">Source Code <svg class="wk-arrow" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>
        </div>
      </article>
    </div>

    <div class="wk-index" aria-label="更多圖學與遊戲專案索引">
      <div class="wk-index__head">
        <span>More Graphics &amp; Game Projects</span>
        <span>點擊展開檢視成果</span>
      </div>

      <details class="wk-index-row">
        <summary>
          <span class="wk-index-row__title">Interactive Pailou Modeling</span>
          <span class="wk-index-row__summary">參數化即時生成傳統中式牌樓 3D 幾何結構</span>
          <span class="wk-index-row__year">Graphics</span>
          <span class="wk-index-row__chev" aria-hidden="true"></span>
        </summary>
        <div class="wk-index-row__body">
          <div class="wk-media wk-media--16-9 wk-media--compact-single">
            <a href="/assets/imgs/Projects/Software/3DGame/InteractivePailouModeling.jpg"><img loading="lazy" src="/assets/imgs/Projects/Software/3DGame/InteractivePailouModeling.jpg" alt="互動式牌樓程序化建模畫面"></a>
          </div>
          <div class="wk-index-row__foot">
            <ul class="wk-skill-row"><li>Unity Engine</li><li>Procedural Modeling</li></ul>
            <a href="https://github.com/ImRTon/InteractivePailouModeling" class="wk-link-inline">Source Code <svg class="wk-arrow" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>
        </div>
      </details>

      <details class="wk-index-row">
        <summary>
          <span class="wk-index-row__title">2D to 3D Maze</span>
          <span class="wk-index-row__summary">禁用 OpenGL Z-Buffer 手刻可見面判定與 3D 投影繪製</span>
          <span class="wk-index-row__year">Graphics</span>
          <span class="wk-index-row__chev" aria-hidden="true"></span>
        </summary>
        <div class="wk-index-row__body">
          <div class="wk-media wk-media--16-9 wk-media--compact-single">
            <a href="/assets/imgs/Projects/Software/Graphics/Maze.png"><img loading="lazy" src="/assets/imgs/Projects/Software/Graphics/Maze.png" alt="由 2D 迷宮轉換而成的 3D 場景"></a>
          </div>
          <div class="wk-index-row__foot">
            <ul class="wk-skill-row"><li>OpenGL</li><li>C++</li><li>Visible-Surface Determination</li></ul>
          </div>
        </div>
      </details>

      <details class="wk-index-row">
        <summary>
          <span class="wk-index-row__title">Tank Battle</span>
          <span class="wk-index-row__summary">Unity 第三人稱 3D 坦克對戰動作遊戲</span>
          <span class="wk-index-row__year">Game</span>
          <span class="wk-index-row__chev" aria-hidden="true"></span>
        </summary>
        <div class="wk-index-row__body">
          <div class="wk-media wk-media--16-9 wk-media--compact-single">
            <a href="/assets/imgs/Projects/Software/Game/TankBattle.jpg"><img loading="lazy" src="/assets/imgs/Projects/Software/Game/TankBattle.jpg" alt="Tank Battle 第三人稱坦克對戰遊戲畫面"></a>
          </div>
          <div class="wk-index-row__foot">
            <ul class="wk-skill-row"><li>Unity Engine</li><li>Third Person</li></ul>
          </div>
        </div>
      </details>

      <details class="wk-index-row">
        <summary>
          <span class="wk-index-row__title">Zombie Field 2022</span>
          <span class="wk-index-row__summary">Unreal Engine 4 第一人稱 3D 生存射擊遊戲</span>
          <span class="wk-index-row__year">Game</span>
          <span class="wk-index-row__chev" aria-hidden="true"></span>
        </summary>
        <div class="wk-index-row__body">
          <div class="wk-media wk-media--two wk-media--16-9">
            <a href="/assets/imgs/Projects/Software/Game/ZombieField_1.png"><img loading="lazy" src="/assets/imgs/Projects/Software/Game/ZombieField_1.png" alt="Zombie Field 第一人稱射擊遊戲畫面"></a>
            <a href="/assets/imgs/Projects/Software/Game/ZombieField_2.png"><img loading="lazy" src="/assets/imgs/Projects/Software/Game/ZombieField_2.png" alt="Zombie Field 遊戲中的殭屍場景"></a>
          </div>
          <div class="wk-index-row__foot">
            <ul class="wk-skill-row"><li>Unreal Engine 4</li><li>FPS</li></ul>
          </div>
        </div>
      </details>
    </div>
  </div>
</section>

<!-- ========================================================================
     CHAPTER 5: HARDWARE & PROTOTYPING (WARM ALABASTER + COMPACT INDEX)
     ======================================================================== -->
<section class="wk-band wk-band--alabaster" id="hardware-prototyping" aria-labelledby="heading-hardware">
  <div class="wk-container">
    <div class="wk-section-head">
      <div>
        <span class="wk-section-eyebrow">05 · Hardware &amp; Prototyping</span>
        <h2 id="heading-hardware">Hardware &amp; Prototyping</h2>
      </div>
      <p>結合機電整合、參數化 3D 列印與嵌入式電路設計，把日常觀察做成可騎乘、操作與迭代的實體原型。</p>
    </div>

    <div class="wk-grid">
      <article class="wk-card wk-card--wide wk-card--linked">
        <div class="wk-card__header">
          <div>
            <h3>DIY Electric Scooter v4</h3>
            <p class="wk-card__highlight">全車重 &lt; 8 kg 可折疊輕量化電輔滑板車 · 模組化可抽換電池設計</p>
          </div>
          <span class="wk-card__year">2021</span>
        </div>
        <p class="wk-card__desc">以迪卡農 Town 7 XL 改造，自行設計馬達驅動結構與 3D 列印固定件，兼顧攜帶重量與快速換電補能。</p>
        <div class="wk-media wk-media--two wk-media--4-3">
          <a href="/assets/imgs/Projects/Hardware/ElectricScooterV4/P_20210821_160935.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/ElectricScooterV4/P_20210821_160935.jpg" alt="DIY 輕量化電動滑板車側面"></a>
          <a href="/assets/imgs/Projects/Hardware/ElectricScooterV4/P_20210821_160948.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/ElectricScooterV4/P_20210821_160948.jpg" alt="DIY 電動滑板車的電池與驅動細節"></a>
        </div>
        <div class="wk-card__footer">
          <ul class="wk-skill-row">
            <li>3D Printing</li>
            <li>Motor Control</li>
            <li>Electric Circuit</li>
            <li>Lithium Battery</li>
          </ul>
        </div>
      </article>

      <article class="wk-card wk-card--linked">
        <div class="wk-card__header">
          <div>
            <h3>Battery Pack of Electric Scooter</h3>
            <p class="wk-card__highlight">12V 6×20700B 鋰電系統 · 支援 60W PD 與 20W 快充輸出</p>
          </div>
          <span class="wk-card__year">2021</span>
        </div>
        <p class="wk-card__desc">模組化可抽換電池組，整合 DC-DC 轉換電路，拆下即可作為大功率行動電源使用。</p>
        <div class="wk-media wk-media--4-3">
          <a href="/assets/imgs/Projects/Hardware/BatteryPackV1/P_20210821_161144.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/BatteryPackV1/P_20210821_161144.jpg" alt="電動滑板車的可抽換式鋰電池組"></a>
        </div>
        <div class="wk-card__footer">
          <ul class="wk-skill-row">
            <li>Lithium Battery</li>
            <li>DC-DC Circuit</li>
            <li>3D Printing</li>
          </ul>
        </div>
      </article>

      <article class="wk-card wk-card--linked">
        <div class="wk-card__header">
          <div>
            <h3>智慧約束帶 (創創 AIoT 2022)</h3>
            <p class="wk-card__highlight">創創 AIoT 2022 佳作 · 跨校醫護與機電合作降低壓瘡風險</p>
          </div>
          <span class="wk-card__year">Award · 2022</span>
        </div>
        <p class="wk-card__desc">與台科大醫工系及長庚科大護理系合作，透過氣囊、電動馬達與 App 智慧調節約束受力分布。</p>
        <div class="wk-media wk-media--4-3">
          <a href="/assets/imgs/Projects/Hardware/AIoT_SmartHealth/IMG20220714162119.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/AIoT_SmartHealth/IMG20220714162119.jpg" alt="智慧約束帶競賽展示與實體原型"></a>
        </div>
        <div class="wk-card__footer">
          <ul class="wk-skill-row">
            <li>Arduino</li>
            <li>Smart Healthcare</li>
            <li>App Integration</li>
          </ul>
        </div>
      </article>
    </div>

    <div class="wk-index" aria-label="更多硬體與黑客松原型索引">
      <div class="wk-index__head">
        <span>More Hardware &amp; Maker Prototypes</span>
        <span>點擊展開檢視照片</span>
      </div>

      <details class="wk-index-row">
        <summary>
          <span class="wk-index-row__title">3D Printed KartRider Race Car</span>
          <span class="wk-index-row__summary">Autodesk Inventor 全零件參數化建模與 3D 列印組裝</span>
          <span class="wk-index-row__year">CAD · 3D Print</span>
          <span class="wk-index-row__chev" aria-hidden="true"></span>
        </summary>
        <div class="wk-index-row__body">
          <div class="wk-media wk-media--three wk-media--4-3">
            <a href="/assets/imgs/Projects/Hardware/CarModel/CarFront.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/CarModel/CarFront.jpg" alt="3D 列印跑跑卡丁車模型正面"></a>
            <a href="/assets/imgs/Projects/Hardware/CarModel/CarBack.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/CarModel/CarBack.jpg" alt="3D 列印跑跑卡丁車模型背面"></a>
            <a href="/assets/imgs/Projects/Hardware/CarModel/CarRendered.png"><img loading="lazy" src="/assets/imgs/Projects/Hardware/CarModel/CarRendered.png" alt="跑跑卡丁車模型的 Inventor 渲染圖"></a>
          </div>
          <div class="wk-index-row__foot">
            <ul class="wk-skill-row"><li>Autodesk Inventor</li><li>3D Modeling</li><li>3D Printing</li></ul>
          </div>
        </div>
      </details>

      <details class="wk-index-row">
        <summary>
          <span class="wk-index-row__title">準時睡鬧鐘 (MakeNTU 2020)</span>
          <span class="wk-index-row__summary">24 小時黑客松 · 充電鎖定與反向觸控筆引導準時入睡</span>
          <span class="wk-index-row__year">Hackathon · 2020</span>
          <span class="wk-index-row__chev" aria-hidden="true"></span>
        </summary>
        <div class="wk-index-row__body">
          <p>睡覺時間持續響鈴直到手機放入充電並鎖定至隔日鬧鐘，緊急情況可透過刻意提高門檻的反向觸控筆操作手機。</p>
          <div class="wk-media wk-media--three wk-media--4-3">
            <a href="/assets/imgs/Projects/Hardware/SleepNowAlarmClock/Clock_intro.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/SleepNowAlarmClock/Clock_intro.jpg" alt="準時睡鬧鐘的概念說明"></a>
            <a href="/assets/imgs/Projects/Hardware/SleepNowAlarmClock/IMG_20201011_144303.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/SleepNowAlarmClock/IMG_20201011_144303.jpg" alt="準時睡鬧鐘實體原型"></a>
            <a href="/assets/imgs/Projects/Hardware/SleepNowAlarmClock/IMG_20201011_144322.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/SleepNowAlarmClock/IMG_20201011_144322.jpg" alt="手機放入準時睡鬧鐘充電鎖定"></a>
          </div>
          <div class="wk-index-row__foot">
            <ul class="wk-skill-row"><li>Arduino</li><li>24h Hackathon</li><li>Behavioral Design</li></ul>
          </div>
        </div>
      </details>

      <details class="wk-index-row">
        <summary>
          <span class="wk-index-row__title">被窩空調 (綠色生活創意設計大賽)</span>
          <span class="wk-index-row__summary">2019 佳作 · 水冷床墊局部溫控節能方案</span>
          <span class="wk-index-row__year">Award · 2019</span>
          <span class="wk-index-row__chev" aria-hidden="true"></span>
        </summary>
        <div class="wk-index-row__body">
          <p>與台科大電機及設計系合作，透過水冷管路床墊精準調節被窩微環境溫度，降低整室空調耗能。</p>
          <div class="wk-media wk-media--three wk-media--4-3">
            <a href="/assets/imgs/Projects/Hardware/EMattress/IMG20191213092136.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/EMattress/IMG20191213092136.jpg" alt="被窩空調水冷床墊系統展示"></a>
            <a href="/assets/imgs/Projects/Hardware/EMattress/IMG20191208000646.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/EMattress/IMG20191208000646.jpg" alt="被窩空調控制電路與水冷管路"></a>
            <a href="/assets/imgs/Projects/Hardware/EMattress/IMG20191212054916.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/EMattress/IMG20191212054916.jpg" alt="被窩空調原型組裝過程"></a>
          </div>
          <div class="wk-index-row__foot">
            <ul class="wk-skill-row"><li>Arduino</li><li>Thermal Control</li><li>App</li></ul>
          </div>
        </div>
      </details>

      <details class="wk-index-row">
        <summary>
          <span class="wk-index-row__title">動物森林 (互動桌遊)</span>
          <span class="wk-index-row__summary">工業設計 × 電機工程跨系合作 · RFID 實體卡牌音效主機</span>
          <span class="wk-index-row__year">Collaboration</span>
          <span class="wk-index-row__chev" aria-hidden="true"></span>
        </summary>
        <div class="wk-index-row__body">
          <p>負責機電系統實作與結構優化：主機透過 RFID 感應動物卡片，按下按鍵即觸發對應音效回饋。</p>
          <div class="wk-media wk-media--featured">
            <a class="wk-media__primary" href="/assets/imgs/Projects/Hardware/ForestBoardGame/AnimalForest_3.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/ForestBoardGame/AnimalForest_3.jpg" alt="動物森林桌遊與 RFID 互動主機完整展示"></a>
            <a href="/assets/imgs/Projects/Hardware/ForestBoardGame/AnimalForest_1.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/ForestBoardGame/AnimalForest_1.jpg" alt="動物森林桌遊互動情境"></a>
            <a href="/assets/imgs/Projects/Hardware/ForestBoardGame/Circuit.jpg"><img loading="lazy" src="/assets/imgs/Projects/Hardware/ForestBoardGame/Circuit.jpg" alt="動物森林 RFID 主機電路"></a>
          </div>
          <div class="wk-index-row__foot">
            <ul class="wk-skill-row"><li>Arduino</li><li>RFID</li><li>3D Modeling &amp; Printing</li></ul>
          </div>
        </div>
      </details>
    </div>
  </div>
</section>

<!-- ========================================================================
     CLOSING BAND (FULL-BLEED OBSIDIAN) + ONE-LINE CREDITS
     ======================================================================== -->
<section class="wk-band wk-band--close" aria-label="履歷與聯絡方式">
  <div class="wk-container">
    <div class="wk-close__inner">
      <div class="wk-close__copy">
        <h2>想進一步了解完整經歷、專利與產線系統架構？</h2>
        <p>包含 Agentic 檢測自動化平台、Diffusion 瑕疵合成技術指導、GPU 叢集維運與完整經歷細節。</p>
      </div>
      <div class="wk-close__actions">
        <a href="/about/" class="wk-btn wk-btn--white">前往關於我與完整經歷 <svg class="wk-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <a href="https://github.com/ImRTon" class="wk-btn wk-btn--dark-outline">GitHub</a>
        <a href="https://www.linkedin.com/in/tang-nick" class="wk-btn wk-btn--dark-outline">LinkedIn</a>
        <a href="mailto:col360785@gmail.com" class="wk-btn wk-btn--dark-outline">Email</a>
      </div>
    </div>
    <p class="wk-credits">部分漫畫修補與實例切割實驗影像取材自《烏龍派出所》©，僅供學術研究展示。</p>
  </div>
</section>

<script>
(function () {
  var links = document.querySelectorAll('.wk-subnav__links a');
  var sections = Array.prototype.map.call(links, function (link) {
    return document.querySelector(link.getAttribute('href'));
  });

  function update() {
    var current = 0;
    sections.forEach(function (section, index) {
      if (section && section.getBoundingClientRect().top <= 160) current = index;
    });
    links.forEach(function (link, index) {
      var active = index === current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
})();
</script>
<script src="/assets/js/works-interactive.js" defer></script>
