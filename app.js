const app = document.querySelector('#app');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const categories = [...new Set(['컴퓨터보안', '프로그래밍언어론', '데이터통신', ...POSTS.map(post => post.category).filter(Boolean)])];
const categoryHash = category => category ? '#category/' + encodeURIComponent(category) : '#';
const postUrl = (post, category = '') => '#post/' + encodeURIComponent(post.slug) + (category ? '?category=' + encodeURIComponent(category) : '');
const dateMarkup = post => `<time datetime="${esc(post.date.replaceAll('.', '-'))}">${esc(post.date)}</time>`;
let renderedListHash = null;
let restoreListOnReturn = false;
let restoringScroll = false;
let routeVersion = 0;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

function rememberListPosition() {
  if (restoringScroll || renderedListHash === null || (location.hash || '#') !== renderedListHash) return;
  const position = {hash: renderedListHash, y: window.scrollY};
  history.replaceState({...history.state, blogList: position}, '');
  try { sessionStorage.setItem('blog-list:' + renderedListHash, String(position.y)); } catch {}
}

function storedListPosition(hash) {
  try { return Math.max(0, Number(sessionStorage.getItem('blog-list:' + hash)) || 0); } catch { return 0; }
}

function restoreScroll(y) {
  restoringScroll = true;
  const version = ++routeVersion;
  window.scrollTo({top: y, behavior: 'instant'});
  requestAnimationFrame(() => {
    if (version !== routeVersion) return;
    window.scrollTo({top: y, behavior: 'instant'});
    restoringScroll = false;
  });
}

function home(category = '') {
  const posts = category ? POSTS.filter(post => post.category === category) : POSTS;
  document.title = category ? category + ' | 손지은' : '손지은 블로그';
  app.innerHTML = `<h1 class="sr-only">${esc(category || '전체')} 글 목록</h1>
    <nav class="subject-nav" aria-label="과목 선택">${['', ...categories].map(subject => `<a href="${categoryHash(subject)}"${subject === category ? ' aria-current="page"' : ''}>${esc(subject || '전체')}</a>`).join('')}</nav>
    <section class="post-list" aria-label="글 목록">${posts.map(post => `
    <article class="post-row">
      <h2><a href="${postUrl(post, category)}">${esc(post.title)}</a></h2>
      <div class="post-meta">${dateMarkup(post)}${post.category ? `<span>${esc(post.category)}</span>` : ''}</div>
    </article>`).join('') || '<p class="empty">아직 작성한 글이 없습니다.</p>'}</section>`;
}

function article(slug, category = '') {
  const post = POSTS.find(post => post.slug === slug);
  const posts = category ? POSTS.filter(post => post.category === category) : POSTS;
  const index = posts.findIndex(post => post.slug === slug);
  const backLink = `<a class="back" data-list-back href="${categoryHash(category)}">← ${category ? '목록으로' : '전체 글'}</a>`;
  if (!post) {
    document.title = '글을 찾을 수 없습니다 | 손지은';
    app.innerHTML = '<h1>글을 찾을 수 없습니다.</h1>' + backLink;
    return;
  }
  document.title = post.title + ' | 손지은';
  app.innerHTML = `${backLink}
    <article>
      <header class="article-head">
        <h1>${esc(post.title)}</h1>
        <div class="post-meta">${dateMarkup(post)}${post.category ? `<span>${esc(post.category)}</span>` : ''}</div>
      </header>
      <div class="body">${post.body}</div>
      ${post.source ? `<p class="source">참고: ${post.category ? esc(post.category) + ' 강의자료 · ' : ''}${esc(post.source)}</p>` : ''}
    </article>
    <nav class="neighbors" aria-label="다른 글">
      ${index > 0 ? `<a href="${postUrl(posts[index - 1], category)}"><span>이전 글</span>${esc(posts[index - 1].title)}</a>` : '<span></span>'}
      ${index >= 0 && index < posts.length - 1 ? `<a class="next" href="${postUrl(posts[index + 1], category)}"><span>다음 글</span>${esc(posts[index + 1].title)}</a>` : ''}
    </nav>`;
  if (window.hljs) {
    document.querySelectorAll('.body pre code').forEach(code => {
      const language = [...code.classList].find(name => name.startsWith('language-'))?.slice(9);
      if (language && !['text', 'plaintext'].includes(language) && hljs.getLanguage(language)) {
        hljs.highlightElement(code);
      }
      code.parentElement.tabIndex = 0;
    });
  }
  if (window.renderMathInElement) {
    renderMathInElement(document.querySelector('.body'), {
      delimiters: [
        {left: '\\[', right: '\\]', display: true},
        {left: '\\(', right: '\\)', display: false},
        {left: '$$', right: '$$', display: true},
        {left: '$', right: '$', display: false}
      ],
      throwOnError: false,
      strict: false
    });
  }
}

function route() {
  const [path, query = ''] = location.hash.slice(1).split('?');
  renderedListHash = null;
  let restoreY = 0;
  if (path.startsWith('post/')) {
    let slug;
    try { slug = decodeURIComponent(path.slice(5)); } catch { slug = ''; }
    const requestedCategory = new URLSearchParams(query).get('category') || '';
    article(slug, categories.includes(requestedCategory) ? requestedCategory : '');
  } else if (path === 'about') {
    document.title = '소개 | 손지은';
    app.innerHTML = '<section class="about"><h1>소개</h1><p>계명대학교 컴퓨터공학과 손지은입니다.</p></section>';
  } else {
    let category = '';
    if (path.startsWith('category/')) {
      try { category = decodeURIComponent(path.slice(9)); } catch {}
      if (!categories.includes(category)) category = '';
    }
    const hash = categoryHash(category);
    const saved = history.state?.blogList;
    restoreY = saved?.hash === hash ? Math.max(0, Number(saved.y) || 0) : restoreListOnReturn ? storedListPosition(hash) : 0;
    home(category);
    renderedListHash = hash;
    history.replaceState({...history.state, blogList: {hash, y: restoreY}}, '');
  }
  restoreListOnReturn = false;
  document.querySelectorAll('.site-nav a').forEach(link => {
    if (link.getAttribute('href') === (path === 'about' ? '#about' : '#')) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  restoreScroll(restoreY);
}

document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!link.getAttribute('href')?.startsWith('#')) return;
  rememberListPosition();
  if (link.hasAttribute('data-list-back')) restoreListOnReturn = true;
});
let scrollFramePending = false;
addEventListener('scroll', () => {
  if (scrollFramePending) return;
  scrollFramePending = true;
  requestAnimationFrame(() => { scrollFramePending = false; rememberListPosition(); });
}, {passive: true});
addEventListener('pagehide', rememberListPosition);
addEventListener('hashchange', route);
route();
