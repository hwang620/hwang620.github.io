<h2 id="publications" class="section-header">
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
      {% include publication_entry.html number=forloop.index %}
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
  function revealPaper() {
    if (!location.hash.startsWith('#pub-')) return;
    var paper = document.getElementById(location.hash.slice(1));
    if (!paper || !paper.matches('#tab-selected .pub-item')) return;
    switchPubTab({ currentTarget: document.querySelector('.pub-tab-btn') }, 'tab-selected');
    paper.scrollIntoView();
  }
  window.addEventListener('hashchange', revealPaper);
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href^="#pub-"]');
    if (link && link.hash === location.hash) revealPaper();
  });
  revealPaper();
})();
</script>
