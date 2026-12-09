(function () {
  const data = window.HUIXIN_DATA;
  if (!data) return;

  const yearEl = document.getElementById('year-now');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  document.getElementById('person-en').textContent = data.nameEn;
  document.getElementById('person-cn').textContent = data.nameCn;
  document.getElementById('person-tagline').textContent = data.tagline;
  document.getElementById('person-tagline-en').textContent = data.taglineEn;
  document.getElementById('person-bio').innerHTML = data.bio.map((p) => `<p>${p}</p>`).join('');

  const currentlyEl = document.getElementById('currently-list');
  if (currentlyEl) {
    currentlyEl.innerHTML = data.currently
      .map(
        (item) => `
      <div class="ledger-item">
        <dt>${item.label}</dt>
        <dd>${item.value}</dd>
      </div>`
      )
      .join('');
  }

  const notesEl = document.getElementById('notes-list');
  const modal = document.getElementById('reader-modal');
  const rMeta = document.getElementById('reader-meta');
  const rTitle = document.getElementById('reader-title');
  const rBody = document.getElementById('reader-body');

  function openNote(note) {
    if (!modal || !note) return;
    rMeta.textContent = `${note.date} · ${note.tag}`;
    rTitle.textContent = note.title;
    rBody.innerHTML = note.content.map((p) => `<p>${p}</p>`).join('');
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeNote() {
    if (!modal) return;
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  if (notesEl) {
    notesEl.innerHTML = data.notes
      .map(
        (note) => `
      <button type="button" class="note-row" data-note-id="${note.id}">
        <div class="note-meta">
          <span class="note-date">${note.date}</span>
          <span class="note-tag">${note.tag}</span>
        </div>
        <div>
          <h3 class="note-title">${note.title}</h3>
          <p class="note-excerpt">${note.excerpt}</p>
        </div>
        <span class="note-arrow">阅读 &rarr;</span>
      </button>`
      )
      .join('');

    notesEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-note-id]');
      if (!btn) return;
      const found = data.notes.find((n) => n.id === btn.dataset.noteId);
      if (found) openNote(found);
    });
  }

  document.getElementById('reader-close')?.addEventListener('click', closeNote);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeNote();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hasAttribute('hidden')) closeNote();
  });
})();
