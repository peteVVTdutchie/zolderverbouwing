/* Zolderverbouwing contractor notes hotfix, independent of app.js. */
(() => {
  'use strict';
  const PROJECT_URL = 'https://bfeztcuqrvfpnxyororf.supabase.co';
  const PUBLIC_KEY = 'sb_publishable_Kme3uws5-U9EMt0F_h-Vhw_wqmk1gqA';
  let client, current = null, busy = false;
  const $ = id => document.getElementById(id);
  const modal = () => $('contractor-note-overlay');
  const status = message => { const node = $('contractor-note-status'); if (node) node.textContent = message; };
  function close() {
    if (busy) return;
    current = null;
    modal()?.classList.add('hidden');
    document.body.classList.remove('note-modal-open');
  }
  async function openFor(contractor) {
    if (!['d','h'].includes(contractor)) return;
    current = contractor;
    $('contractor-note-title').textContent = contractor === 'd' ? 'Notitie Dunselman' : 'Notitie Hertzinger';
    $('contractor-note-text').value = '';
    status('Notitie laden...');
    modal().classList.remove('hidden');
    document.body.classList.add('note-modal-open');
    $('contractor-note-text').focus();
    try {
      const { data, error } = await client.from('renovation').select('notes').eq('id',1).single();
      if (error) throw error;
      if (current === contractor) {
        $('contractor-note-text').value = data?.notes?.[contractor] || '';
        status('');
      }
    } catch (e) { status('Laden mislukt: ' + e.message); }
  }
  async function save() {
    if (!current || busy) return;
    busy = true;
    const button = $('save-contractor-note');
    button.disabled = true;
    status('Opslaan...');
    try {
      const key = current;
      const text = $('contractor-note-text').value;
      const { data: row, error: readError } = await client.from('renovation').select('notes').eq('id',1).single();
      if (readError) throw readError;
      const notes = { ...(row?.notes || {}), [key]: text };
      const { data: saved, error } = await client.from('renovation').update({ notes, updated_at: new Date().toISOString() }).eq('id',1).select('notes').single();
      if (error) throw error;
      if (saved?.notes?.[key] !== text) throw new Error('Opslaan kon niet worden bevestigd.');
      busy = false;
      close();
    } catch (e) { status('Opslaan mislukt: ' + e.message); }
    finally { busy = false; button.disabled = false; }
  }
  function init() {
    if (!window.supabase?.createClient || !modal() || !$('save-contractor-note')) {
      console.error('Notities: Supabase SDK of popup-elementen ontbreken.');
      return;
    }
    client = window.supabase.createClient(PROJECT_URL, PUBLIC_KEY);
    // Capture clicks before any older app.js listener. Never depend on its internal state.
    document.addEventListener('click', e => {
      const trigger = e.target.closest('[data-contractor-note]');
      if (trigger) {
        e.preventDefault();
        e.stopImmediatePropagation();
        openFor(trigger.dataset.contractorNote);
        return;
      }
      if (e.target.closest('#save-contractor-note')) {
        e.preventDefault(); e.stopImmediatePropagation(); save(); return;
      }
      if (e.target.closest('#close-contractor-note') || e.target === modal()) {
        e.preventDefault(); e.stopImmediatePropagation(); close();
      }
    }, true);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && current) close(); });
    console.info('Notitie-popup gereed (hotfix v10).');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once:true });
  else init();
})();
