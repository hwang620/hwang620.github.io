<style>
  .pub-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 24px 0 8px;
    font-size: 24px;
    color: #031b4e;
  }

  .pub-tabs, .custom-bibliography {
    --ink: #132c49;
    --author: #364b60;
    --muted: #54677a;
    --venue: #873e38;
    --link: #175b92;
    --rule: #dbe2e9;
  }

  html[data-theme="dark"] :is(.pub-tabs, .custom-bibliography) {
    --ink: #eef3fa;
    --author: #cbd5e1;
    --muted: #adbdcf;
    --venue: #efb3a8;
    --link: #89d1f8;
    --rule: #404754;
  }

  .pub-tabs {
    display: flex;
    gap: 24px;
    border-bottom: 1px solid var(--rule);
  }

  .pub-tab-btn {
    padding: 6px 0 9px;
    margin-bottom: -1px;
    border: 0;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: var(--muted);
    font-family: Arial, Helvetica, sans-serif;
    font-size: 15px;
    line-height: 1.5;
    font-weight: 600;
    cursor: pointer;
  }

  .pub-tab-btn.active { color: var(--ink); border-color: currentColor; }
  .pub-tab-btn:hover { color: var(--link); }
  .pub-tab-content:not(.active) { display: none; }
  .custom-bibliography { list-style: none; margin: 0; padding: 6px 0 0; }
  .pub-item { padding: 10px 0; text-wrap: pretty; }
  .pub-title { font-size: 17px; font-weight: 600; line-height: 1.45; }
  .pub-title, .pub-item .pub-title a { color: var(--ink); }
  .pub-venue {
    margin-right: 4px;
    color: var(--venue);
    font-size: 16px;
    white-space: nowrap;
  }
  .pub-ccf, .pub-note { color: var(--muted); font-size: 14px; font-weight: 500; }
  .pub-authors { color: var(--author); font-size: 15px; line-height: 1.55; }
  .pub-award { display: flex; align-items: center; gap: 6px; color: var(--venue); margin-top: 5px; font-weight: 600; }
  .pub-award svg { stroke: currentColor; }

  .pub-links {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    column-gap: 6px;
  }
  .pub-links > * { margin-top: 4px; }
  .pub-item .pub-links a {
    color: var(--link);
    font: 600 12px/1.55 system-ui, sans-serif;
    border: 1px solid #91a4b8;
    border-radius: 3px;
    padding: 1px 6px;
    text-decoration: none;
  }
  .pub-item .pub-links a:hover { border-color: currentColor; }
  .pub-item .pub-links a:hover, .pub-item .pub-title a:hover {
    color: var(--link);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .pub-tab-btn:focus-visible, .pub-item a:focus-visible {
    outline: 2px solid var(--link);
    outline-offset: 3px;
  }
  @media (max-width: 600px) {
    .pub-tabs { gap: 18px; }
    .pub-tab-btn { font-size: 14px; }
    .pub-item .pub-links a { padding: 4px 8px; }
  }
</style>

<h2 id="publications" class="pub-header">
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#21409a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
  Publications
</h2>

<div class="pub-tabs">
  <button class="pub-tab-btn active" aria-pressed="true" onclick="switchPubTab(event, 'tab-selected')">Selected Publications</button>
  <button class="pub-tab-btn" aria-pressed="false" onclick="switchPubTab(event, 'tab-all')">All Publications</button>
</div>

<div id="tab-selected" class="pub-tab-content active">
  <ul class="custom-bibliography">
    {% for link in site.data.publications_selected.main %}
    {% assign paper_name = link.title | split: ':' | first %}
    {% assign paper_id = '' %}
    {% case paper_name %}
      {% when 'Odin' %}{% assign paper_id = 'pub-odin' %}
      {% when 'Hades' %}{% assign paper_id = 'pub-hades' %}
      {% when 'Sisyphus' %}{% assign paper_id = 'pub-sisyphus' %}
      {% when 'PAuth' %}{% assign paper_id = 'pub-pauth' %}
      {% when 'μMan' %}{% assign paper_id = 'pub-uman' %}
    {% endcase %}
    <li class="pub-item"{% if paper_id != '' %} id="{{ paper_id }}"{% endif %}>
      {% include publication_entry.html %}
    </li>
    {% endfor %}
  </ul>
</div>

<div id="tab-all" class="pub-tab-content">
  <ul class="custom-bibliography">
    {% for link in site.data.publications_all.main %}
    <li class="pub-item">
      {% include publication_entry.html %}
    </li>
    {% endfor %}
  </ul>
</div>

<script>
function switchPubTab(evt, tabId) {
  document.querySelectorAll('.pub-tab-content').forEach(function (panel) {
    panel.classList.toggle('active', panel.id === tabId);
  });
  document.querySelectorAll('.pub-tab-btn').forEach(function (button) {
    var active = button === evt.currentTarget;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}
(function () {
  function showSelectedPaper(hash) {
    if (!/^#pub-(odin|hades|sisyphus|pauth|uman)$/.test(hash)) return;
    var button = document.querySelector('.pub-tab-btn');
    switchPubTab({ currentTarget: button }, 'tab-selected');
  }
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href^="#pub-"]');
    if (link) showSelectedPaper(link.getAttribute('href'));
  });
  if (location.hash) {
    showSelectedPaper(location.hash);
    var paper = document.getElementById(location.hash.slice(1));
    if (paper) paper.scrollIntoView();
  }
})();
</script>