# 손지은 블로그

[블로그 바로가기](https://nueijnos.github.io/nuejinos.github.io/)

글 목록과 소개로 구성한 개인 블로그입니다. 과목에 관계없이 글을 추가할 수 있습니다.

## 글 추가·수정

`posts/`에 Markdown 파일을 작성하고 커밋하면 GitHub Actions가 `posts.js`를 생성한 뒤 GitHub Pages에 배포합니다. 새 날짜의 글부터 표시하며 같은 날짜의 기존 글 순서는 유지합니다.

파일 위쪽에는 다음 형식의 JSON 메타데이터를 넣습니다. `slug`는 글마다 다른 영문 식별자를 사용합니다. `category`에는 컴퓨터보안, 프로그래밍언어론, 데이터통신 등 원하는 과목을 적습니다. 과목별 메뉴를 새로 만들 필요는 없습니다.

```markdown
---
{
  "slug": "unique-post-slug",
  "title": "글 제목",
  "description": "글에 대한 짧은 설명",
  "category": "프로그래밍언어론",
  "date": "2026.12.01",
  "tags": [],
  "source": "참고한 강의자료 이름"
}
---

여기에 본문을 작성합니다.
```

`category`와 `source`는 생략할 수 있습니다. 참고 자료가 없으면 출처 문구도 표시되지 않습니다. 소개 문구는 `app.js`, 블로그 상단 이름은 `index.html`에서 변경합니다.

## 수식·이미지

수식은 `\( ... \)` 또는 `\[ ... \]`로 작성합니다. 코드 예제는 Markdown 코드 블록을 사용합니다. 이미지는 `images/`에 추가한 뒤 `![설명](images/파일명.png)`으로 삽입합니다.

## 로컬 확인

```sh
python build.py
python -m http.server 8000
```

브라우저에서 `http://localhost:8000`을 엽니다. GitHub Pages 배포 소스는 GitHub Actions입니다. 공개 방문자는 로그인 없이 글을 읽을 수 있으며, 글 수정은 GitHub 저장소에서 합니다.
