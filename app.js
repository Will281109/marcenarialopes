const state = {
  step: 0,
  environment: 'Cozinha',
  finish: 'Carvalho Natural',
  finishColor: '#ae9572',
  width: 3.2,
  height: 2.6,
  depth: 60,
  details: ['Gavetas internas', 'Instalação Lumina'],
};

const finishColors = {
  'Carvalho Natural': '#ae9572',
  'Fendi Fosco': '#b9b1a3',
  'Verde Mineral': '#68796b',
  'Grafite Intenso': '#303432',
};
const environmentIndex = {
  Cozinha: '01', Quarto: '02', Closet: '03', 'Sala / painel': '04', 'Home office': '05', Lavanderia: '06',
};
const baseRates = {
  Cozinha: 2250, Quarto: 1850, Closet: 2100, 'Sala / painel': 1600, 'Home office': 1750, Lavanderia: 1500,
};
const textureFor = (finish) => finish === 'Carvalho Natural' ? 'repeating-linear-gradient(94deg,transparent 0 13px,rgba(70,46,27,.15) 14px 16px,transparent 17px 38px),' : '';
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
}

function showToast(message) {
  const toast = $('.toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 3200);
}

function calculateEstimate() {
  const area = Math.max(1, state.width * state.height);
  const materialMultiplier = state.finish === 'Grafite Intenso' ? 1.08 : state.finish === 'Verde Mineral' ? 1.06 : 1;
  const base = area * (baseRates[state.environment] || 1800) * materialMultiplier;
  const detailsTotal = $$('.check-row input:checked').reduce((total, input) => total + Number(input.dataset.price || 0), 0);
  const low = Math.round((base + detailsTotal) / 100) * 100;
  const high = Math.round((low * 1.42) / 100) * 100;
  return { low, high };
}

function updateSummary() {
  const { low, high } = calculateEstimate();
  $('#summary-env').textContent = state.environment;
  $('#summary-finish').textContent = state.finish;
  $('#estimate').innerHTML = `${formatBRL(low)} <small>—</small> ${formatBRL(high)}`;
  $('#preview-env').textContent = environmentIndex[state.environment] || '01';
  document.documentElement.style.setProperty('--preview-finish', state.finishColor);
  const preview = $('#summary-preview');
  preview.dataset.environment = state.environment;
  localStorage.setItem('lumina-config', JSON.stringify(state));
}

function setStep(nextStep) {
  state.step = Math.max(0, Math.min(3, nextStep));
  $$('.config-section').forEach((section, index) => section.classList.toggle('active', index === state.step));
  $$('.progress-step').forEach((step, index) => step.classList.toggle('active', index <= state.step));
  $('#current-step').textContent = String(state.step + 1).padStart(2, '0');
  $('.config-back').disabled = state.step === 0;
  $('.config-next').innerHTML = state.step === 3 ? 'Revisar projeto <span>↗</span>' : 'Próximo <span>→</span>';
}

function selectEnvironment(environment) {
  state.environment = environment;
  $$('.choice-card').forEach(card => card.classList.toggle('selected', card.dataset.env === environment));
  updateSummary();
}

function selectFinish(finish, color) {
  state.finish = finish;
  state.finishColor = color || finishColors[finish];
  $$('.finish-card').forEach(card => card.classList.toggle('selected', card.dataset.finish === finish));
  updateSummary();
}

function projectSummary() {
  const selectedDetails = $$('.check-row input:checked').map(input => input.dataset.detail).join(', ') || 'Nenhum complemento selecionado';
  const { low, high } = calculateEstimate();
  return `Olá, Lumina! Quero conversar sobre meu projeto de móveis planejados.\n\nAmbiente: ${state.environment}\nMedidas aproximadas: ${state.width.toFixed(1)}m largura × ${state.height.toFixed(1)}m altura × ${state.depth}cm profundidade\nMDF: ${state.finish}\nComplementos: ${selectedDetails}\nFaixa estimada: ${formatBRL(low)} a ${formatBRL(high)}\n\nGostaria de agendar uma conversa e entender os próximos passos.`;
}

function bindEvents() {
  $$('.choice-card').forEach(card => card.addEventListener('click', () => selectEnvironment(card.dataset.env)));
  $$('.finish-card').forEach(card => card.addEventListener('click', () => selectFinish(card.dataset.finish, card.dataset.color)));
  $$('.check-row input').forEach(input => input.addEventListener('change', () => {
    state.details = $$('.check-row input:checked').map(item => item.dataset.detail);
    updateSummary();
  }));
  ['width', 'height', 'depth'].forEach(field => {
    const input = $(`#measure-${field}`);
    input.addEventListener('input', () => {
      state[field] = Number(input.value) || 0;
      updateSummary();
    });
  });
  $('.config-next').addEventListener('click', () => {
    if (state.step < 3) setStep(state.step + 1);
    else document.querySelector('.config-summary').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  $('.config-back').addEventListener('click', () => setStep(state.step - 1));
  $('#copy-project').addEventListener('click', async () => {
    const summary = projectSummary();
    try {
      await navigator.clipboard.writeText(summary);
      showToast('Resumo copiado. Agora é só enviar para a Lumina.');
    } catch {
      showToast('Selecione e copie o resumo pelo seu navegador.');
    }
  });
  $('#share-project').addEventListener('click', () => {
    const message = encodeURIComponent(projectSummary());
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank', 'noopener,noreferrer');
  });
  $$('[data-set-environment]').forEach(link => link.addEventListener('click', () => {
    selectEnvironment(link.dataset.setEnvironment);
    setStep(0);
  }));
  $$('.swatch').forEach(swatch => swatch.addEventListener('click', () => {
    $$('.swatch').forEach(item => item.classList.remove('active'));
    swatch.classList.add('active');
    const main = $('#material-main');
    main.style.background = swatch.dataset.texture === 'wood'
      ? `repeating-linear-gradient(94deg,transparent 0 9px,rgba(70,46,27,.18) 10px 12px,transparent 13px 33px), ${swatch.dataset.color}`
      : swatch.dataset.color;
    $('.material-main-name').innerHTML = swatch.dataset.material.replace(' ', '<br /><em>');
    $('.material-main-code').textContent = swatch.dataset.material.slice(0, 3).toUpperCase() + ' · 042';
    selectFinish(swatch.dataset.material, swatch.dataset.color);
  }));
  $('.menu-toggle').addEventListener('click', event => {
    const header = $('.site-header');
    const expanded = event.currentTarget.getAttribute('aria-expanded') === 'true';
    event.currentTarget.setAttribute('aria-expanded', String(!expanded));
    header.classList.toggle('menu-open', !expanded);
    if (!expanded) {
      if (!$('.mobile-nav')) {
        const nav = document.createElement('nav');
        nav.className = 'mobile-nav';
        nav.innerHTML = '<a href="#ambientes">Ambientes</a><a href="#materiais">Materiais</a><a href="#projetos">Projetos</a><a href="#configurador">Criar ambiente ↗</a>';
        nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { header.classList.remove('menu-open'); event.currentTarget.setAttribute('aria-expanded', 'false'); }));
        header.appendChild(nav);
      }
    }
  });
}

function restoreState() {
  try {
    const saved = JSON.parse(localStorage.getItem('lumina-config'));
    if (!saved) return;
    if (saved.environment) selectEnvironment(saved.environment);
    if (saved.finish) selectFinish(saved.finish, saved.finishColor);
    ['width', 'height', 'depth'].forEach(field => {
      if (saved[field]) { state[field] = saved[field]; $(`#measure-${field}`).value = saved[field]; }
    });
  } catch { /* state starts with the curated default */ }
}

function observeReveals() {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(item => item.classList.add('is-visible')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  items.forEach(item => observer.observe(item));
}

document.addEventListener('DOMContentLoaded', () => {
  bindEvents();
  restoreState();
  updateSummary();
  observeReveals();
});
