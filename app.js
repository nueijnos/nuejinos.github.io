const app = document.querySelector('#app');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const postUrl = post => '#post/' + encodeURIComponent(post.slug);
const dateMarkup = post => `<time datetime="${esc(post.date.replaceAll('.', '-'))}">${esc(post.date)}</time>`;

function home() {
  document.title = '손지은 블로그';
  app.innerHTML = `<h1 class="sr-only">글 목록</h1><section class="post-list" aria-label="글 목록">${POSTS.map(post => `
    <article class="post-row">
      <h2><a href="${postUrl(post)}">${esc(post.title)}</a></h2>
      <div class="post-meta">${dateMarkup(post)}${post.category ? `<span>${esc(post.category)}</span>` : ''}</div>
    </article>`).join('') || '<p class="empty">아직 작성한 글이 없습니다.</p>'}</section>`;
}

function article(slug) {
  const index = POSTS.findIndex(post => post.slug === slug);
  if (index < 0) {
    document.title = '글을 찾을 수 없습니다 | 손지은';
    app.innerHTML = '<h1>글을 찾을 수 없습니다.</h1><a class="back" href="#">전체 글</a>';
    return;
  }
  const post = POSTS[index];
  document.title = post.title + ' | 손지은';
  app.innerHTML = `<a class="back" href="#">← 전체 글</a>
    <article>
      <header class="article-head">
        <h1>${esc(post.title)}</h1>
        <div class="post-meta">${dateMarkup(post)}${post.category ? `<span>${esc(post.category)}</span>` : ''}</div>
      </header>
      <div class="body">${post.body}</div>
      ${post.source ? `<p class="source">참고: ${post.category ? esc(post.category) + ' 강의자료 · ' : ''}${esc(post.source)}</p>` : ''}
    </article>
    <nav class="neighbors" aria-label="다른 글">
      ${index > 0 ? `<a href="${postUrl(POSTS[index - 1])}"><span>이전 글</span>${esc(POSTS[index - 1].title)}</a>` : '<span></span>'}
      ${index < POSTS.length - 1 ? `<a class="next" href="${postUrl(POSTS[index + 1])}"><span>다음 글</span>${esc(POSTS[index + 1].title)}</a>` : ''}
    </nav>`;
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
  const path = location.hash.slice(1);
  if (path.startsWith('post/')) {
    let slug;
    try { slug = decodeURIComponent(path.slice(5)); } catch { slug = ''; }
    article(slug);
  } else if (path === 'about') {
    document.title = '소개 | 손지은';
    app.innerHTML = '<section class="about"><h1>소개</h1><p>계명대학교 컴퓨터공학과 손지은입니다.</p></section>';
  } else {
    home();
  }
  document.querySelectorAll('.site-nav a').forEach(link => {
    if (link.getAttribute('href') === (path === 'about' ? '#about' : '#')) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

addEventListener('hashchange', route);
route();
