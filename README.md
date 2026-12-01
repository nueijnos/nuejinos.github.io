# 손지은 | 공부 기록

GitHub Pages용 개인 학습 블로그. Markdown 글 8편과 수식 표시를 포함합니다.

## 글 수정
`posts/`의 `.md` 파일을 수정하고 커밋하면 GitHub Actions로 자동 배포됩니다. 파일 위쪽 `---` 사이의 JSON 메타데이터는 유지하고 제목·설명·태그를 변경할 수 있습니다. 아래 본문은 Markdown입니다.

## 손그림 추가
`images/`에 그림을 올린 뒤 해당 글에 `![RSA 암호화 과정](images/rsa-diagram.png)` 형태로 추가합니다. 저장소 이름에 관계없이 상대 경로로 작동합니다.

## 배포
새 저장소에 업로드 후 Settings → Pages → Source를 GitHub Actions로 선택합니다. 사용자 대표 블로그는 정확한 GitHub 아이디와 같은 `아이디.github.io` 저장소를 사용합니다. 기존 저장소가 있으면 덮어쓰지 말고 확인합니다.

## 로컬 확인
`python build.py` 실행 후 `index.html`을 브라우저에서 열거나 VS Code Live Server로 실행합니다. 추가 패키지는 필요 없습니다.

이 버전은 정적 사이트입니다. 서버·ChatGPT 로그인·R2에 의존하지 않으며, 수정·삭제는 GitHub 또는 VS Code에서 합니다. 다른 호스팅의 서버 저장 수정본은 포함하지 않았습니다. 최초 준비된 학습 글을 기반으로 합니다.
