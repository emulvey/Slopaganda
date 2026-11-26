import { renderPortraitSVG } from '../art/portraitRenderer.js';
import { defaultArtRegistry } from '../art/registry.js';

/**
 * Modals View: Launch Briefing, Delivery Receipt, Slop Archive Gallery, and End-of-Run Epilogue.
 */
export class ModalsView {
  constructor({ rootEl, registry = defaultArtRegistry }) {
    this.rootEl = rootEl;
    this.registry = registry;
  }

  close() {
    this.rootEl.classList.add('hidden');
    this.rootEl.innerHTML = '';
  }

  showBriefing({ world, serverGoal, onStart, onReroll }) {
    const leader = world.cast.find((c) => c.role === 'supreme_leader');
    const leaderPortrait = renderPortraitSVG(leader.portrait, { registry: this.registry });

    this.rootEl.innerHTML = `
      <div class="modal-card">
        <h2 class="modal-title">EMERGENCY: THE AI SERVER IS FRIED!</h2>
        <p class="modal-subtitle">
          Welcome to <strong>SlopCorp AI</strong>. Minutes before our mega-contract with the
          <strong>${world.nation.name}</strong> went live, CEO Chad spilled espresso into our only GPU cluster.
          Until we earn <strong>$${serverGoal.toLocaleString()}</strong> to buy a replacement server,
          <strong>YOU</strong> must sit inside the Inference Pod and manually assemble "AI slopaganda"!
        </p>

        <div class="briefing-grid">
          <div class="briefing-portrait">${leaderPortrait}</div>
          <div>
            <div class="badge badge-regime" style="margin-bottom:6px; display:inline-block;">YOUR VIP CLIENT</div>
            <h3 style="margin:0 0 4px;">${leader.title} ${leader.name}</h3>
            <p style="margin:0 0 6px; font-size:13px; color:#facc15;">"${world.nation.slogan}"</p>
            <p style="margin:0; font-size:12.5px; color:#cbd5e1;">
              <strong>Dossier Note:</strong> ${leader.quirk}<br/>
              <strong>Ruling Party:</strong> ${world.nation.rulingParty} •
              <strong>Opposition:</strong> ${world.nation.oppositionParty}
            </p>
          </div>
        </div>

        <ul class="rules-list">
          <li><strong>Check the People's Ledger:</strong> Every run randomizes all 10 politicians, foreign leaders, and media figures. Prompts often refer to them by title!</li>
          <li><strong>Build Fast &amp; Accurate:</strong> Pick backdrops, click people to place them, swap poses/expressions, stamp props &amp; banners, then hit <strong>Render &amp; Deliver</strong>.</li>
          <li><strong>Beware Opposition Slopaganda:</strong> Underground clients pay <strong>DOUBLE</strong> to mock the Leader or boost the Opposition—fulfill them for risky cash, reject them with <strong>Safety Block</strong>, or hijack them into Leader propaganda!</li>
          <li><strong>Don't Get Caught or Raided:</strong> Reach <strong>$${serverGoal.toLocaleString()}</strong> without letting Regime Favor hit 0 or Human Suspicion hit 100%!</li>
        </ul>

        <div class="modal-actions">
          <button id="modal-reroll" class="btn btn-outline" type="button">Reroll Nation &amp; Cast</button>
          <button id="modal-start" class="btn btn-primary" type="button">Enter Inference Pod →</button>
        </div>
      </div>
    `;
    this.rootEl.classList.remove('hidden');

    this.rootEl.querySelector('#modal-reroll').addEventListener('click', () => onReroll?.());
    this.rootEl.querySelector('#modal-start').addEventListener('click', () => {
      this.close();
      onStart?.();
    });
  }

  showReport({ report, onNext }) {
    if (report.type === 'delivery') {
      const { result, request, svg } = report;
      const favorSign = result.favorDelta > 0 ? `+${result.favorDelta}` : `${result.favorDelta}`;
      const suspSign = result.suspicionDelta > 0 ? `+${result.suspicionDelta}%` : `${result.suspicionDelta}%`;
      const favorClass = result.favorDelta > 0 ? 'good' : result.favorDelta < 0 ? 'bad' : '';
      const suspClass = result.suspicionDelta <= 0 ? 'good' : 'bad';

      const breakdownHtml = result.breakdown
        .map((b) => `<li class="bd-${b.status}"><strong>${b.label}:</strong> ${b.note}</li>`)
        .join('');

      const opticsHtml = result.opticalNotes.length
        ? `<div class="optics-box">${result.opticalNotes.map((n) => `<div>• ${n}</div>`).join('')}</div>`
        : '';

      this.rootEl.innerHTML = `
        <div class="modal-card">
          <h2 class="modal-title">INFERENCE DELIVERED — GRADE ${result.grade}</h2>
          <p class="modal-subtitle">Client: <strong>${request.clientName}</strong> • ${result.speedTier}</p>

          <div class="score-strip">
            <span class="score-pill gold">Accuracy: ${result.accuracy}%</span>
            <span class="score-pill">Speed: ${result.speedScore}%</span>
            <span class="score-pill ${result.payout > 0 ? 'good' : ''}">Payout: +$${result.payout.toLocaleString()}</span>
            <span class="score-pill ${favorClass}">Regime Favor: ${favorSign}</span>
            <span class="score-pill ${suspClass}">Suspicion: ${suspSign}</span>
          </div>

          <div class="report-grid">
            <div class="report-preview">${svg}</div>
            <div>
              <ul class="breakdown-list">${breakdownHtml}</ul>
              ${opticsHtml}
            </div>
          </div>

          <div class="modal-actions">
            <button id="modal-next" class="btn btn-primary" type="button">Next Prompt →</button>
          </div>
        </div>
      `;
    } else {
      const { result, request } = report;
      const favorSign = result.favorDelta > 0 ? `+${result.favorDelta}` : `${result.favorDelta}`;
      const suspSign = result.suspicionDelta > 0 ? `+${result.suspicionDelta}%` : `${result.suspicionDelta}%`;

      this.rootEl.innerHTML = `
        <div class="modal-card">
          <h2 class="modal-title">${result.title}</h2>
          <p class="modal-subtitle">Client: <strong>${request.clientName}</strong></p>

          <div class="score-strip">
            <span class="score-pill">Payout: $0</span>
            <span class="score-pill ${result.favorDelta >= 0 ? 'good' : 'bad'}">Regime Favor: ${favorSign}</span>
            <span class="score-pill ${result.suspicionDelta <= 0 ? 'good' : 'bad'}">Suspicion: ${suspSign}</span>
          </div>

          <div class="optics-box" style="margin-bottom:12px;">
            <div>${result.message}</div>
          </div>

          <div class="modal-actions">
            <button id="modal-next" class="btn btn-primary" type="button">Next Prompt →</button>
          </div>
        </div>
      `;
    }

    this.rootEl.classList.remove('hidden');
    const nextBtn = this.rootEl.querySelector('#modal-next');
    nextBtn.focus();
    nextBtn.addEventListener('click', () => {
      this.close();
      onNext?.();
    });
  }

  showEndScreen({ state, onRestart }) {
    const leader = state.world.cast.find((c) => c.role === 'supreme_leader');
    let headline = '';
    let sub = '';

    if (state.status === 'won') {
      headline = 'VICTORY! NEW GPU CLUSTER PURCHASED!';
      sub = `You earned $${state.money.toLocaleString()} and escaped the Inference Pod! SlopCorp installed a real H10000 cluster, and ${leader.title} ${leader.name} awarded you a slightly misspelled certificate of patriotism.`;
    } else if (state.status === 'lost_regime') {
      headline = 'MINISTRY RAID! SLOPCORP NATIONALIZED!';
      sub = `Your Regime Favor hit 0! ${leader.title} ${leader.name} was outraged by your anti-regime slopaganda. Your desk has been confiscated and reassigned to the Ministry of Optics.`;
    } else {
      headline = 'EXPOSED! "AI STARTUP WAS JUST ONE SWEATY HUMAN"';
      sub = `Human Suspicion hit 100%! Tech reporters broke into the Inference Pod, found you holding a stylus, and SlopCorp's valuation plummeted to $14.20.`;
    }

    const topCreations = state.archive.slice(0, 6).map((entry) => `
      <div class="gallery-card">
        <div>${entry.svg}</div>
        <div class="gallery-meta">
          <strong>#${entry.orderNumber} • Grade ${entry.grade} (${entry.accuracy}%)</strong>
          <span style="color:#94a3b8;">${entry.clientName} • +$${entry.payout}</span>
        </div>
      </div>
    `).join('');

    this.rootEl.innerHTML = `
      <div class="modal-card">
        <h2 class="modal-title">${headline}</h2>
        <p class="modal-subtitle">${sub}</p>

        <div class="score-strip">
          <span class="score-pill gold">Final Fund: $${state.money.toLocaleString()} / $${state.serverGoal.toLocaleString()}</span>
          <span class="score-pill">Orders Delivered: ${state.completedCount}</span>
          <span class="score-pill">Safety Blocks: ${state.blockedCount}</span>
          <span class="score-pill">Regime Favor: ${state.regimeFavor}/100</span>
        </div>

        ${topCreations ? `<h3 style="margin:12px 0 6px; font-size:14px; color:#facc15;">YOUR GREATEST SLOPAGANDA HITS</h3><div class="gallery-grid">${topCreations}</div>` : ''}

        <div class="modal-actions">
          <button id="modal-restart" class="btn btn-primary" type="button">Start Fresh Randomized Run</button>
        </div>
      </div>
    `;
    this.rootEl.classList.remove('hidden');
    this.rootEl.querySelector('#modal-restart').addEventListener('click', () => {
      this.close();
      onRestart?.();
    });
  }

  showArchive({ archive }) {
    const cards = archive.length
      ? archive.map((entry, idx) => `
          <div class="gallery-card">
            <div>${entry.svg}</div>
            <div class="gallery-meta">
              <strong>Prompt #${entry.orderNumber} • Grade ${entry.grade} (${entry.accuracy}%)</strong>
              <span style="color:#94a3b8;">${entry.clientName} • +$${entry.payout}</span>
              <button class="btn btn-ghost btn-sm dl-svg-btn" data-idx="${idx}" type="button">Download SVG</button>
            </div>
          </div>
        `).join('')
      : '<p class="modal-subtitle">No slopaganda rendered yet! Deliver your first prompt to populate the archive.</p>';

    this.rootEl.innerHTML = `
      <div class="modal-card">
        <h2 class="modal-title">SLOPAGANDA ARCHIVE (${archive.length})</h2>
        <p class="modal-subtitle">Every handmade "AI" masterpiece you delivered during this run.</p>
        <div class="gallery-grid">${cards}</div>
        <div class="modal-actions">
          <button id="modal-close" class="btn btn-primary" type="button">Back to Studio</button>
        </div>
      </div>
    `;
    this.rootEl.classList.remove('hidden');

    this.rootEl.querySelector('#modal-close').addEventListener('click', () => this.close());
    this.rootEl.querySelectorAll('.dl-svg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = archive[Number(btn.dataset.idx)];
        if (!entry) return;
        const blob = new Blob([entry.svg], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `slopaganda_prompt_${entry.orderNumber}.svg`;
        a.click();
        URL.revokeObjectURL(url);
      });
    });
  }
}
