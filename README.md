# 하루두알 HBTI 문서

하루두알 HBTI 공개 문서입니다. Quartz 4로 빌드하고 GitHub Pages로 배포합니다.

- 사이트: https://docs.harudooal.com/ (정식)
- 대체 URL: https://harudual.github.io/harudooal-docs/
- 저장소: https://github.com/harudual/harudooal-docs

원본 편집은 Obsidian vault에서 합니다. 이 저장소 content/ 는 공개 허용 목록에 있는 노트만 복사한 것입니다.

## 문서 업데이트

1. Obsidian에서 공개 노트를 수정합니다.
2. 허용 목록 경로만 content/ 에 다시 복사합니다. 폴더 구조는 그대로 두어 wikilink가 동작하게 합니다.
3. main 에 push하면 GitHub Actions가 Pages를 다시 배포합니다.

내부 폴더와 publish: false 노트는 올리지 않습니다.

## Giscus 댓글 — 남은 작업

Discussions는 저장소에서 이미 켜져 있습니다. 댓글이 실제로 보이려면 빵하디가 아래를 해야 합니다.

1. https://github.com/apps/giscus 를 harudual/harudooal-docs 에 설치합니다.
2. https://giscus.app/ko 를 열고 저장소와 Comments 또는 Announcements 카테고리를 고릅니다.
3. 나온 data-repo-id, data-category-id 를 quartz/giscus.config.ts 의 TODO에 붙여넣고 commit/push 합니다.

설정: language ko, mapping pathname, theme preferred_color_scheme.

## DNS (GitHub Pages, Obsidian 아님)

docs.harudooal.com 은 GitHub Pages 커스텀 도메인입니다. Obsidian Publish로 연결하지 마세요.

DNS에 CNAME 레코드를 추가합니다.

- 이름: docs
- 대상: harudual.github.io

GitHub Pages Custom domain을 docs.harudooal.com 으로 두면 됩니다. 저장소 루트와 빌드 산출물에 CNAME 파일이 있습니다.
