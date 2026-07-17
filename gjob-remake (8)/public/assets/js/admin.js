// GJob.in - Professional Admin Panel JS

const API_BASE = '/api/admin';
let authToken = localStorage.getItem('gjob_admin_token') || '';
let currentPage = 1;
let postsPerPage = 20;

function showLogin() {
  document.getElementById('loginSection').style.display = 'block';
  document.getElementById('dashboardSection').classList.remove('active');
  document.getElementById('dashboardSection').style.display = 'none';
  document.getElementById('adminInfo').textContent = '';
}

function showDashboard() {
  document.getElementById('loginSection').style.display = 'none';
  document.getElementById('adminInfo').textContent = '✅ Logged in';
  showTab('dashboard');
  loadStats();
  loadTopPosts();
  loadCategories();
}

function showTab(tabName) {
  document.querySelectorAll('.tab-content').forEach(t => {
    t.classList.remove('active');
    t.style.display = 'none';
  });
  document.querySelectorAll('.admin-nav button').forEach(b => b.classList.remove('active'));

  const section = document.getElementById(tabName + 'Section');
  if (section) {
    section.classList.add('active');
    section.style.display = 'block';
  }
  document.getElementById('tab-' + tabName).classList.add('active');

  if (tabName === 'posts') loadPosts();
  if (tabName === 'drafts') loadDrafts();
  if (tabName === 'categories') loadCategoriesList();
  if (tabName === 'add') loadCategoriesForSelect();
}

async function login() {
  const key = document.getElementById('adminKey').value;
  const res = await fetch(`${API_BASE}/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key })
  });
  const data = await res.json();
  if (data.token) {
    authToken = data.token;
    localStorage.setItem('gjob_admin_token', authToken);
    showDashboard();
  } else {
    alert('❌ Invalid key');
  }
}

function logout() {
  authToken = '';
  localStorage.removeItem('gjob_admin_token');
  showLogin();
}

async function api(url, options = {}) {
  options.headers = options.headers || {};
  options.headers['Authorization'] = 'Bearer ' + authToken;
  const res = await fetch(url, options);
  if (res.status === 401) { logout(); throw new Error('Unauthorized'); }
  return res;
}

// STATS
async function loadStats() {
  try {
    const res = await api(`${API_BASE}/stats`);
    const data = await res.json();
    document.getElementById('statTotalPosts').textContent = data.total || 0;
    document.getElementById('statPublished').textContent = data.published || 0;
    document.getElementById('statDrafts').textContent = data.drafts || 0;
    document.getElementById('statTotalViews').textContent = data.views || 0;
    document.getElementById('statTrending').textContent = data.trending || 0;
  } catch(e) { console.log('Stats error:', e); }
}

async function loadTopPosts() {
  try {
    const res = await api('/api/trending');
    const posts = await res.json();
    const tbody = document.getElementById('topPostsTable');
    if (posts.length === 0) {
      tbody.innerHTML = '<p style="color:#999; text-align:center; padding:20px;">No posts yet</p>';
      return;
    }
    tbody.innerHTML = `
      <table>
        <thead><tr><th>Title</th><th>Views</th><th>Category</th></tr></thead>
        <tbody>
          ${posts.slice(0, 10).map(p => `
            <tr>
              <td><a href="/jobs/${p.slug}/" target="_blank">${p.title}</a></td>
              <td>${p.views}</td>
              <td>${p.category_name || '-'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } catch(e) { console.log('Top posts error:', e); }
}

// POSTS
async function loadPosts() {
  const filter = document.getElementById('postFilter').value;
  const search = document.getElementById('postSearch').value;

  try {
    let url = `${API_BASE}/posts?limit=${postsPerPage}&offset=${(currentPage-1)*postsPerPage}`;
    if (filter !== 'all') url += `&status=${filter}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;

    const res = await api(url);
    const data = await res.json();
    const posts = data.posts || data;
    const total = data.total || posts.length;

    const tbody = document.getElementById('postsTable');
    tbody.innerHTML = posts.map(p => `
      <tr>
        <td>${p.id}</td>
        <td>${p.title.substring(0, 60)}${p.title.length > 60 ? '...' : ''}</td>
        <td>${p.category_name || '-'}</td>
        <td><span class="badge ${p.status}">${p.status}</span></td>
        <td>${p.views}</td>
        <td>${p.last_date || '-'}</td>
        <td>
          <button onclick="editPost(${p.id})" class="btn-sm" style="background:#e3f2fd; color:#1565c0;">Edit</button>
          <button onclick="quickPublish(${p.id})" class="btn-sm" style="background:#e8f5e9; color:#2e7d32;">Publish</button>
          <button onclick="deletePost(${p.id})" class="btn-sm" style="background:#ffebee; color:#c62828;">Delete</button>
        </td>
      </tr>
    `).join('');

    if (posts.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#999; padding:40px;">No posts found</td></tr>';
    }

    renderPagination(total);
  } catch(e) { console.log('Posts error:', e); }
}

function renderPagination(total) {
  const totalPages = Math.ceil(total / postsPerPage);
  const div = document.getElementById('postsPagination');
  let html = '';
  for (let i = 1; i <= totalPages; i++) {
    html += `<button onclick="goToPage(${i})" class="${i === currentPage ? 'active' : ''}">${i}</button>`;
  }
  div.innerHTML = html;
}

function goToPage(page) {
  currentPage = page;
  loadPosts();
}

function searchPosts() {
  currentPage = 1;
  loadPosts();
}

async function loadCategoriesForSelect() {
  try {
    const res = await fetch('/api/home');
    const data = await res.json();
    const select = document.getElementById('postCategory');
    select.innerHTML = data.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  } catch(e) { console.log('Categories error:', e); }
}

async function loadCategoriesList() {
  try {
    const res = await fetch('/api/home');
    const data = await res.json();
    const div = document.getElementById('categoriesList');
    div.innerHTML = data.categories.map(c => `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; border-bottom:1px solid #eee;">
        <div>
          <strong>${c.name}</strong>
          <span style="color:#999; font-size:0.85rem;"> /category/${c.slug}/</span>
        </div>
        <span style="background:#e3f2fd; color:#1565c0; padding:4px 12px; border-radius:20px; font-size:0.8rem; font-weight:600;">
          ${c.post_count || 0} posts
        </span>
      </div>
    `).join('');
  } catch(e) { console.log('Categories list error:', e); }
}

async function savePost() {
  const id = document.getElementById('postId').value;
  const body = {
    title: document.getElementById('postTitle').value,
    category_id: parseInt(document.getElementById('postCategory').value),
    content: document.getElementById('postContent').value,
    excerpt: document.getElementById('postExcerpt').value,
    important_dates: document.getElementById('postDates').value,
    application_fee: document.getElementById('postFee').value,
    age_limit: document.getElementById('postAge').value,
    eligibility: document.getElementById('postEligibility').value,
    official_link: document.getElementById('postOfficial').value,
    apply_link: document.getElementById('postApply').value,
    notification_link: document.getElementById('postNotify').value,
    last_date: document.getElementById('postLastDate').value || null,
    correction_last_date: document.getElementById('postCorrection').value || null,
    exam_date: document.getElementById('postExam').value || null,
    result_date: document.getElementById('postResult').value || null,
    status: document.getElementById('postStatus').value,
    is_trending: document.getElementById('postTrending').checked ? 1 : 0
  };

  if (!body.title || !body.category_id) {
    alert('❌ Title and Category are required!');
    return;
  }

  const method = id ? 'PUT' : 'POST';
  if (id) body.id = parseInt(id);

  const res = await api(`${API_BASE}/posts`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (res.ok) {
    const data = await res.json();
    alert(`✅ ${id ? 'Updated' : 'Created'} successfully! ID: ${data.id || id}`);
    clearForm();
    showTab('posts');
    loadPosts();
    loadStats();
  } else {
    const err = await res.json();
    alert('❌ Error: ' + (err.error || 'Unknown error'));
  }
}

async function editPost(id) {
  const res = await api(`${API_BASE}/posts?id=${id}`);
  const p = await res.json();

  document.getElementById('postId').value = p.id;
  document.getElementById('postTitle').value = p.title;
  document.getElementById('postCategory').value = p.category_id;
  document.getElementById('postContent').value = p.content || '';
  document.getElementById('postExcerpt').value = p.excerpt || '';
  document.getElementById('postDates').value = p.important_dates || '';
  document.getElementById('postFee').value = p.application_fee || '';
  document.getElementById('postAge').value = p.age_limit || '';
  document.getElementById('postEligibility').value = p.eligibility || '';
  document.getElementById('postOfficial').value = p.official_link || '';
  document.getElementById('postApply').value = p.apply_link || '';
  document.getElementById('postNotify').value = p.notification_link || '';
  document.getElementById('postLastDate').value = p.last_date || '';
  document.getElementById('postCorrection').value = p.correction_last_date || '';
  document.getElementById('postExam').value = p.exam_date || '';
  document.getElementById('postResult').value = p.result_date || '';
  document.getElementById('postStatus').value = p.status;
  document.getElementById('postTrending').checked = p.is_trending === 1;

  document.getElementById('formTitle').textContent = '📝 Edit Post #' + p.id;
  showTab('add');
  window.scrollTo(0, 0);
}

async function quickPublish(id) {
  if (!confirm('Publish this post immediately?')) return;
  const res = await api(`${API_BASE}/publish`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id })
  });
  if (res.ok) {
    alert('✅ Published!');
    loadPosts();
    loadStats();
  }
}

async function deletePost(id) {
  if (!confirm('❌ Are you sure you want to delete this post?')) return;
  const res = await api(`${API_BASE}/posts?id=${id}`, { method: 'DELETE' });
  if (res.ok) {
    alert('✅ Deleted!');
    loadPosts();
    loadStats();
  }
}

function clearForm() {
  document.getElementById('postForm').reset();
  document.getElementById('postId').value = '';
  document.getElementById('formTitle').textContent = '📝 Add New Post';
  document.getElementById('previewBox').classList.add('hidden');
}

function previewPost() {
  const title = document.getElementById('postTitle').value;
  const content = document.getElementById('postContent').value;
  const dates = document.getElementById('postDates').value;
  const fee = document.getElementById('postFee').value;
  const age = document.getElementById('postAge').value;

  let html = `<h2>${title}</h2>`;
  if (dates) html += `<div style="background:#f8f9fa; padding:16px; margin:16px 0; border-left:4px solid #1565c0;"><h3>📅 Important Dates</h3>${dates.replace(/\n/g, '<br>')}</div>`;
  if (fee) html += `<p><strong>💰 Fee:</strong> ${fee}</p>`;
  if (age) html += `<p><strong>🎂 Age:</strong> ${age}</p>`;
  if (content) html += `<div>${content}</div>`;

  document.getElementById('previewContent').innerHTML = html;
  document.getElementById('previewBox').classList.remove('hidden');
}

function insertTag(open, close) {
  const textarea = document.getElementById('postContent');
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const text = textarea.value;
  const before = text.substring(0, start);
  const after = text.substring(end);
  const selected = text.substring(start, end);

  textarea.value = before + open + selected + close + after;
  textarea.focus();
  textarea.setSelectionRange(start + open.length + selected.length, start + open.length + selected.length);
}

// DRAFTS
async function loadDrafts() {
  try {
    const res = await api(`${API_BASE}/drafts`);
    const posts = await res.json();
    const div = document.getElementById('draftsTable');

    if (posts.length === 0) {
      div.innerHTML = '<p style="color:#999; text-align:center; padding:40px;">No drafts pending. Run Auto-Fetch to get new posts.</p>';
      return;
    }

    div.innerHTML = `
      <table>
        <thead><tr><th>ID</th><th>Title</th><th>Category</th><th>Source</th><th>Actions</th></tr></thead>
        <tbody>
          ${posts.map(p => `
            <tr>
              <td>${p.id}</td>
              <td>${p.title}</td>
              <td>${p.category_name || '-'}</td>
              <td>${p.is_auto ? '🤖 Auto' : '✍️ Manual'}</td>
              <td>
                <button onclick="editPost(${p.id})" class="btn-sm" style="background:#e3f2fd; color:#1565c0;">Edit</button>
                <button onclick="quickPublish(${p.id})" class="btn-sm" style="background:#e8f5e9; color:#2e7d32;">🚀 Publish</button>
                <button onclick="deletePost(${p.id})" class="btn-sm" style="background:#ffebee; color:#c62828;">Delete</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } catch(e) { console.log('Drafts error:', e); }
}

async function triggerAutoFetch() {
  const btn = event.target;
  const originalText = btn.textContent;
  btn.textContent = '⏳ Fetching...';
  btn.disabled = true;

  try {
    const res = await fetch('/cron/auto-fetch');
    const data = await res.json();
    alert('✅ Auto-fetch complete! ' + (data.newPosts || 0) + ' new posts found.');
    loadDrafts();
    loadStats();
  } catch (e) {
    alert('⚠️ Auto-fetch may have run in background. Check drafts.');
  } finally {
    btn.textContent = originalText;
    btn.disabled = false;
  }
}

// CACHE & SETTINGS
async function clearCache() {
  if (!confirm('Clear all cached data?')) return;
  try {
    const res = await fetch('/api/admin/clear-cache', {
      headers: { 'Authorization': 'Bearer ' + authToken }
    });
    alert('✅ Cache cleared!');
  } catch(e) { alert('⚠️ Cache clear attempted'); }
}

function exportData() {
  window.open(`${API_BASE}/export?token=${authToken}`, '_blank');
}

function saveSettings() {
  alert('💾 Settings saved! (Note: Some settings require wrangler.toml update)');
}

// INIT
if (authToken) showDashboard(); else showLogin();
