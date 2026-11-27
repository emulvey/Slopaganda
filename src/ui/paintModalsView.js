import { renderPortraitSVG } from '../art/portraitRenderer.js';
import { defaultArtRegistry } from '../art/registry.js';

function formatTime(sec) {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

/**
 * Modals View for Slopaganda Atelier:
 * Launch Briefing, Art Critic Delivery Report, Gold-Framed Gallery Wall, and Win/Loss Epilogue.
 */
export class PaintModalsView {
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
        <h2 class="modal-title">SLOPAGANDA ATELIER // THE SERVER IS FRIED!</h2>
        <p class="modal-subtitle">
          Minutes before our giant AI contract with the <strong>${world.nation.name}</strong> went live,
          CEO Chad spilled espresso into our only H10000 GPU cluster. Grab a paintbrush and pretend to be
          our neural image generator until you earn <strong>$${serverGoal.toLocaleString()}</strong> for a new server!
        </p>

        <div class="briefing-grid">
          <div class="briefing-portrait">${leaderPortrait}</div>
          <div>
            <div class="badge badge-regime" style="margin-bottom:6px; display:inline-block;">YOUR VIP CLIENT</div>
            <h3 style="margin:0 0 4px;">${leader.title} ${leader.name}</h3>
            <p style="margin:0 0 6px; font-size:13px; color:#facc15;">"${world.nation.slogan}"</p>
            <p style="margin:0; font-size:12.5px; color:#ddd6e8;">
              <strong>Dossier Note:</strong> ${leader.quirk}<br/>
              <strong>Ruling Party:</strong> ${world.nation.rulingParty} •
              <strong>Opposition:</strong> ${world.nation.oppositionParty}
            </p>
          </div>
        </div>

        <ul class="rules-list">
          <li><strong>Paint the Prompt:</strong> Use the brushes, ink, spray, and fill tools to capture the requested subject, setting, and details.</li>
          <li><strong>Match the Cast:</strong> Click anyone in the <strong>People's Ledger</strong> to pin their portrait, sample their colors, or toggle a tracing guide.</li>
          <li><strong>Speed &amp; Suspicion:</strong> Faster deliveries earn a <strong>GPU Speed Bonus</strong> and help sell the AI illusion—take longer for finer work, just don't let <strong>Human Suspicion</strong> hit 100%.</li>
          <li><strong>Play Politics:</strong> Opposition commissions pay double to smear the Regime. Take the cash at the cost of <strong>Regime Favor</strong>, refuse them with <strong>Safety Block</strong>, or turn them into a Supreme Leader tribute.</li>
        </ul>

        <div class="modal-actions">
          <a class="btn btn-ghost" href="/flashesque/">Play Flashesque Edition</a>
          <button id="modal-reroll" class="btn btn-outline" type="button">Reroll Nation &amp; Cast</button>
          <button id="modal-start" class="btn btn-primary" type="button">Grab Your Brush →</button>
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

  showReport({ report, elapsedSeconds = 0, onNext }) {
    if (report.type === 'delivery') {
      const { result, request, dataUrl } = report;
      const favorSign = result.favorDelta > 0 ? `+${result.favorDelta}` : `${result.favorDelta}`;
      const suspSign = result.suspicionDelta > 0 ? `+${result.suspicionDelta}%` : `${result.suspicionDelta}%`;
      const favorClass = result.favorDelta > 0 ? 'good' : result.favorDelta < 0 ? 'bad' : '';
      const suspClass = result.suspicionDelta <= 0 ? 'good' : 'bad';

      const breakdownHtml = result.breakdown
        .map((b) => `<li class="bd-${b.status}"><strong>${b.label}:</strong> ${b.note}</li>`)
        .join('');

      const criticHtml = result.criticQuotes?.length
        ? `<div class="critic-box">${result.criticQuotes.map((q) => `<div>${q}</div>`).join('')}</div>`
        : '';

      const opticsHtml = result.opticalNotes?.length
        ? `<div class="optics-box">${result.opticalNotes.map((n) => `<div>• ${n}</div>`).join('')}</div>`
        : '';

      this.rootEl.innerHTML = `
        <div class="modal-card">
          <h2 class="modal-title">PAINTING DELIVERED — GRADE ${result.grade}</h2>
          <p class="modal-subtitle">Client: <strong>${request.clientName}</strong> • ${result.speedTier} (${formatTime(elapsedSeconds)})</p>

          <div class="score-strip">
            <span class="score-pill gold">Accuracy: ${result.accuracy}%</span>
            <span class="score-pill">Speed Score: ${result.speedScore}%</span>
            <span class="score-pill ${result.payout > 0 ? 'good' : ''}">Payout: +$${result.payout.toLocaleString()}</span>
            <span class="score-pill ${favorClass}">Regime Favor: ${favorSign}</span>
            <span class="score-pill ${suspClass}">Suspicion: ${suspSign}</span>
          </div>

          <div class="report-grid">
            <div class="gold-frame"><img src="${dataUrl}" alt="Delivered painting" /></div>
            <div>
              ${criticHtml}
              <ul class="breakdown-list">${breakdownHtml}</ul>
              ${opticsHtml}
            </div>
          </div>

          <div class="modal-actions">
            <button id="modal-next" class="btn btn-primary" type="button">Next Commission →</button>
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
            <button id="modal-next" class="btn btn-primary" type="button">Next Commission →</button>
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
      sub = `Your hand-painted slopaganda earned $${state.money.toLocaleString()}! SlopCorp bought a brand-new server cluster, and ${leader.title} ${leader.name} opened a museum wing dedicated to your "neural masterpieces".`;
    } else if (state.status === 'lost_regime') {
      headline = 'MINISTRY RAID! ATELIER CONFISCATED!';
      sub = `Your Regime Favor hit 0! ${leader.title} ${leader.name} was outraged by your treasonous brushwork. Your easel has been nationalized by the Ministry of Optics.`;
    } else {
      headline = 'EXPOSED! "AI COMPANY WAS JUST ONE PAINTER WITH A BERET"';
      sub = `Human Suspicion hit 100%! Tech journalists spotted acrylic paint smudges inside the server rack and SlopCorp stock plummeted overnight.`;
    }

    const exhibition = state.archive.slice(0, 6).map((entry) => `
      <div class="gallery-card">
        <div class="gold-frame"><img src="${entry.dataUrl}" alt="Painting #${entry.orderNumber}" /></div>
        <div class="gallery-meta">
          <strong>#${entry.orderNumber} • Grade ${entry.grade} (${entry.accuracy}%)</strong>
          <span style="color:#b4a9bf;">${entry.clientName} • +$${entry.payout}</span>
        </div>
      </div>
    `).join('');

    this.rootEl.innerHTML = `
      <div class="modal-card">
        <h2 class="modal-title">${headline}</h2>
        <p class="modal-subtitle">${sub}</p>

        <div class="score-strip">
          <span class="score-pill gold">Final Fund: $${state.money.toLocaleString()} / $${state.serverGoal.toLocaleString()}</span>
          <span class="score-pill">Paintings Delivered: ${state.completedCount}</span>
          <span class="score-pill">Safety Blocks: ${state.blockedCount}</span>
          <span class="score-pill">Regime Favor: ${state.regimeFavor}/100</span>
        </div>

        ${exhibition ? `<h3 style="margin:12px 0 6px; font-size:14px; color:#facc15;">YOUR EXHIBITION GALLERY</h3><div class="gallery-grid">${exhibition}</div>` : ''}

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

  showGallery({ archive }) {
    const cards = archive.length
      ? archive.map((entry, idx) => `
          <div class="gallery-card">
            <div class="gold-frame"><img src="${entry.dataUrl}" alt="Commission #${entry.orderNumber}" /></div>
            <div class="gallery-meta">
              <strong>Commission #${entry.orderNumber} • Grade ${entry.grade} (${entry.accuracy}%)</strong>
              <span style="color:#b4a9bf;">${entry.clientName} • +$${entry.payout} • ${formatTime(entry.elapsedSeconds)}</span>
              <span style="color:#cbd5e1; font-style:italic;">${entry.criticQuote || ''}</span>
              <button class="btn btn-ghost btn-sm dl-png-btn" data-idx="${idx}" type="button">Download PNG</button>
            </div>
          </div>
        `).join('')
      : '<p class="modal-subtitle">Your gallery wall is empty! Deliver your first painting to frame it in gold.</p>';

    this.rootEl.innerHTML = `
      <div class="modal-card">
        <h2 class="modal-title">SLOPAGANDA EXHIBITION WALL (${archive.length})</h2>
        <p class="modal-subtitle">Every hand-painted "neural" masterpiece from this run.</p>
        <div class="gallery-grid">${cards}</div>
        <div class="modal-actions">
          <button id="modal-close" class="btn btn-primary" type="button">Back to Easel</button>
        </div>
      </div>
    `;
    this.rootEl.classList.remove('hidden');

    this.rootEl.querySelector('#modal-close').addEventListener('click', () => this.close());
    this.rootEl.querySelectorAll('.dl-png-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = archive[Number(btn.dataset.idx)];
        if (!entry?.dataUrl) return;
        const a = document.createElement('a');
        a.href = entry.dataUrl;
        a.download = `slopaganda_painting_${entry.orderNumber}.png`;
        a.click();
      });
    });
  }
}
