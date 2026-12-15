# Honestly Studio — Logo & Brand System Proposal

Interactive logo and brand-system concepts for **Honestly Studio**, a studio for video production, filming and creator work.

Each concept is a standalone web page:

| Concept | Page |
| --- | --- |
| 01 | [`concept-01/`](concept-01/index.html) — **Caught** · 띠 모양 프레임 속 HONESTLY, 클릭하면 프레임이 그물처럼 펼쳐지며 글자가 가장자리에 걸림 |
| 02 | [`concept-02/`](concept-02/index.html) — **Ignite** · 불꽃 프레임 속 HONESTLY가 5fps로 이글이글 끓고, 로고 위에서 마우스를 좌우로 움직이면 원근이 극단적으로 바뀜 |
| 03 | [`concept-03/`](concept-03/index.html) — **Look** · Honestly의 O가 눈(카메라)이 되어 세상을 비춤. 마우스·터치를 따라 빛줄기의 각도가 바뀌고, 빛이 닿는 곳에만 마스킹된 사람들이 드러남 |

## Overview page

The root `index.html` and `assets/` are **built** from `site/` (React + Tailwind,
shadcn/ui and Aceternity UI components). Edit the source there, then rebuild:

```
cd site
npm install
npm run build   # writes ../index.html and ../assets/
```

The design pages (`concept-0x/`) are plain HTML and need no build.
