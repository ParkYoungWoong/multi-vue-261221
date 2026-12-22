---
name: quick-commit
description: 빠르게 Git 커밋하고 푸시하는 스킬
model: haiku
effort: low
---

따로 푸시하지 말라는 지시가 없으면 커밋하고 바로 푸시까지 한다.
커밋 메시지는 커밋하는 현재 시간을 작성한다.

```bash
git add .  # 버전 생성 준비!
git commit -m "YYYY-MM-DD HH:mm:ss"  # 버전 생성!
git push origin main  # GitHub 원격 저장소로 업로드!
```
