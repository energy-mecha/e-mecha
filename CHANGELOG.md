# 홈페이지 변경이력

국립순천대학교 에너지메카트로닉스연구실 홈페이지 — https://emecha.scnu.ac.kr/

- 게시(push)할 때마다 버전을 하나 올리고, 같은 이름의 git 태그(`vX.Y`)를 붙입니다.
- 버전 규칙: 화면 구성·디자인이 크게 바뀌면 앞자리(1.x → 2.0), 내용 추가·수정은 뒷자리(1.6 → 1.7)를 올립니다.
- 특정 버전으로 되돌리거나 비교할 때: `git diff v1.5 v1.6`, `git checkout v1.5 -- 파일명`

| 버전 | 게시일 | 주요 변경 |
|---|---|---|
| v1.118 | 2026-12-21 | Gallery에 「한국조명 · 전기설비학회 추계학술대회 제14회 조명 · 전기설비 캡스톤디자인 경진대회 최우수상(2025.11.06)」 추가(학과 수상실적 게시물 사진 4장 kiiee-capstone-2025-1~4.jpg, 상장은 마지막) |
| v1.117 | 2026-12-21 | Gallery 장학생 선발 · 스마트에너지 챌린지 카드도 다른 카드처럼 사진이 카드를 꽉 채우도록 변경 — 사진별 전체 보기(fit) 옵션 삭제 |
| v1.116 | 2026-12-21 | v1.115 되돌림 — Gallery 사진 표시를 다시 카드 꽉 채우기(cover)로, 장학생 · 스마트에너지 챌린지 카드의 가로 사진만 전체 보기(fit) |
| v1.115 | 2026-12-21 | Gallery 카드의 모든 사진이 잘리지 않고 전체가 보이도록 변경(.gal-slide cover → contain) — 사진별 fit 옵션은 필요 없어져 삭제 |
| v1.114 | 2026-12-21 | Gallery에 「대한전기학회 하계학술대회 제17회 스마트에너지 챌린지 장려상(2026.07.09)」 추가(학과 수상실적 게시물 사진 3장 smart-energy-challenge-2026-1~3.jpg, 상장은 마지막 · 가로 사진 2장은 전체 보기) |
| v1.113 | 2026-12-21 | Gallery 장학생 선발 카드의 가로 사진 2장(scholarship-2025-1 · 2)이 잘리지 않고 전체가 보이도록 표시 — 갤러리 항목에 fit(전체 보기 사진 목록) 옵션 추가 |
| v1.112 | 2026-12-21 | Gallery에 「광주 · 전남발전협의회 2025년도 박사과정 장학생 선발(최철웅)」 추가(학과 수상실적 게시물 사진 3장 scholarship-2025-1~3.jpg, 2025.07.25) |
| v1.111 | 2026-12-21 | Gallery에 「2025 지역에너지 클러스터 인재양성 사업 성과교류회 — 전남도지사상 수상(정태규)」 추가(베리타스알파 2025.12.03 기사 사진 jeonnam-governor-award-2025.jpg) |
| v1.110 | 2026-12-21 | 네이버 서치어드바이저 소유 확인 파일(naver4f302c148959febc2b09972a9656a856.html) 추가 |
| v1.109 | 2026-12-21 | Google Search Console 소유 확인 파일(google1e46ef45bf55e028.html) 추가 |
| v1.108 | 2026-12-21 | 홈(index.html)에 Google Search Console 소유 확인 메타 태그 추가 |
| v1.107 | 2026-12-21 | 검색 노출(SEO): sitemap.xml · robots.txt 추가, 전 페이지 canonical · Open Graph 태그와 누락된 페이지 설명(description) 추가 |
| v1.106 | 2026-12-21 | Lab Book 연구실 소개 · 학생 모집 문구의 연구 분야를 「전력전자 · 전기기기 · 신재생에너지」 → 「에너지메카트로닉스」로 수정(영문 함께) |
| v1.105 | 2026-12-21 | 홈 About the Lab 첫 문장의 연구 분야를 「전력전자 · 전기기기 · 신재생에너지」 → 「에너지메카트로닉스」로 수정(영문 「energy mechatronics」 함께) |
| v1.104 | 2026-12-21 | 사이드바 버튼(Join the Lab · Lab Book · Technology Portfolio)을 검은 바탕 → 하얀 바탕 · 빨간 글씨 · 연한 테두리로 변경(마우스를 올리거나 현재 페이지면 빨간 바탕) |
| v1.103 | 2026-12-21 | 사이드바 ORCID · LinkedIn · GitHub 링크 앞 아이콘을 각 서비스 로고(브랜드 색)로 교체(main.js ICON · style.css) |
| v1.102 | 2026-12-21 | 사이드바 · 푸터 링크에 교수 ORCID(0000-0003-1575-9231) · LinkedIn · 연구실 GitHub(energy-mecha) 추가 |
| v1.101 | 2026-12-21 | Teaching 비교과과정의 예정(Upcoming) · 종료(Completed) 상태 뱃지 삭제(main.js exStatus · CSS .ex-st 제거) — 분류 뱃지(특강 · 단기특화 등)는 유지 |
| v1.100 | 2026-12-21 | Members 학부연구생 6명 추가(황지현 · 서정재 · 양현서 · 장준형 · 고동준 · 조호성, 사진 포함) — 장준형 캡스톤디자인 참여, 고동준 · 조호성 연구실 인턴(2026.12.21 ~ 2027.02.28) 표시 · 학부연구생 4명 → 10명 |
| v1.99 | 2026-12-18 | 정수연 박사 순천대 학과명을 「수학교육과」로 통일 (교육학석사·교육학박사) |
| v1.98 | 2026-12-18 | 졸업생 정수연 박사 학력 추가 — 전남대 수학과 이학사·통계학과 이학석사, 순천대 수학교육과 교육학석사 (같은 대학 학위는 한 줄로 묶어 표시) |
| v1.97 | 2026-12-18 | 비교과과정 목록 구분선 조정 — 위쪽 줄은 연하게, 항목 사이는 연한 줄, 과정의 마지막 줄만 진하게 |
| v1.96 | 2026-12-18 | 비교과과정 제목에 유형 뱃지(특강 · 단기특화 · 실습 · 해석 교육, 이모지 포함)와 상태 뱃지(예정/종료, 일정 날짜로 자동 판정) 추가 |
| v1.95 | 2026-12-18 | 비교과과정과 최신 소식에 특강 「소방관이 본 대학 연구실 안전」(12.22, 광양소방서 강명원 과장) 추가 |
| v1.94 | 2026-12-18 | 최신 소식에 「학술대회(Conference)」 분류 뱃지·필터 추가 — 학회 발표 5건 이동, ECCE 2026 중복 항목 정리(갤러리 링크, 맨 위) |
| v1.93 | 2026-12-18 | 최신 소식의 ECCE 2026 참가 항목을 맨 위로 이동(홈 화면에 표시) |
| v1.92 | 2026-12-18 | 갤러리에 「IEEE ECCE 2026 참가 및 논문 발표 (Vancouver)」 사진 7장 추가, 최신 소식에 ECCE 2026 참가 항목 추가 |
| v1.91 | 2026-12-18 | 최신 소식의 「Energy Boot Camp」 항목 링크를 교과 안내에서 갤러리(gallery.html)로 변경 |
| v1.90 | 2026-12-18 | 최신 소식에 「종합설계 종강 기념 저녁 식사 (12.16)」 추가 (People 뱃지, 갤러리 링크) |
| v1.89 | 2026-12-18 | 최신 소식에 「2026 홈커밍 행사 개최 (12.15)」 추가 (People 뱃지, 갤러리 링크) |
| v1.88 | 2026-12-17 | 홈 상단의 검은 소개 배너(제목 · 소개문 · Research Areas / Join the Lab / Lab Book 버튼 · 그림) 삭제 — 접근성을 위해 보이지 않는 h1만 유지 |
| v1.87 | 2026-12-17 | 최신 소식 — 날짜 옆에 분류 뱃지(Publication · Patent · Award · Grant · Teaching · People) 표시, 뱃지와 필터 버튼의 색 점(●/○) 제거 · 모바일은 날짜+뱃지 윗줄 / 본문 아랫줄 |
| v1.86 | 2026-12-17 | Members Alumni에 정수연 박사(스마트에너지연구소 연구교수 2024~2025, 교육학박사) 추가 — 연구분야: 수학교육 · 공학교육 · 산학교육 |
| v1.85 | 2026-12-17 | Research 페이지 — 「Facilities(보유 장비)」 섹션과 장비 목록 이미지 삭제, 제목 아래에 「Research Projects ↓」 뱃지 추가(클릭하면 연구과제 섹션으로 이동) |
| v1.84 | 2026-12-17 | 상단 메뉴 Projects를 Research에 통합 — Research 맨 아래 「연구과제」 섹션(진행 · 완료 표)으로 이동, 바로가기 「Projects」 추가, 기존 projects.html은 research.html#projects로 자동 이동 · Lab Book 목차 링크 수정 |
| v1.83 | 2026-12-17 | Gallery에 「종합설계 마지막 수업 후 모임」(12.16) 사진 추가 |
| v1.82 | 2026-12-17 | Gallery에 연도 뱃지 필터 추가 — 데이터에 있는 연도가 자동으로 뱃지로 생성되며 분류 · 검색과 함께 사용 |
| v1.81 | 2026-12-17 | Gallery 카드를 한 줄에 3개로 배치(태블릿 2개 · 모바일 1개) |
| v1.80 | 2026-12-17 | Gallery에 「Energy Boot Camp - AI Data Center Power Delivery from Grid to Chip」(12.15~16, Purdue Woongkul Lee 교수) 현장 사진 6장 추가 |
| v1.79 | 2026-12-17 | 최신 소식 · Gallery에 「Purdue University POWER Lab. 공동연구 업무협약(MOU) 체결식」(12.16) 추가 — 스마트에너지연구소 소장 김대경 교수 · Woongkul Lee 교수 |
| v1.78 | 2026-12-17 | Gallery 메뉴·페이지 추가(gallery.html) — 사진 카드(마우스를 올리면 아래 절반에 제목·설명, 카드 안 사진 넘기기, 검색·분류 필터), 클릭 시 큰 사진 + 설명 패널 · 첫 항목 「eMecha Lab 홈커밍 행사 2026」 · 그림 확대(lightbox)와 갤러리 확대 창은 왼쪽 사이드바 · 상단 메뉴를 가리지 않도록 변경 |
| v1.77 | 2026-12-14 | Research AREA 03 도서지역 UAM 물류에 3D 운항 시뮬레이션 영상 2편 추가(assets/video/uam-1.mp4 6초 · uam-2.mp4 18초, data-rate로 0.5배속 재생) · 동영상 figure는 클릭 확대(lightbox) 제외 |
| v1.76 | 2026-12-14 | 홈 「Research Areas」 카드 정리 — P2H · PV 단선 · DC 아크 카드 3장을 「태양광 시스템」 1장으로 합치고 「PSFB 경부하 효율」 · 「도서지역 UAM 물류」 카드 추가(DAB · PSFB · UAM · 태양광 · SketchMax 5장) |
| v1.75 | 2026-12-14 | Research AREA 04~06(P2H · PV, PV 단선 검출, DC 아크)을 「AREA 04 태양광 시스템 성능 향상 및 고장 진단 · 안전」 하나로 합침 — 소제목 3개(P2H · PV 단선 · DC 아크, 기존 #p2h · #pv · #arc 링크 유지), 그림 10장 · 대표 논문 3편 유지, 바로가기 「04 태양광 시스템」 · 인재양성 05 |
| v1.74 | 2026-12-14 | Research 도서지역 UAM 물류를 AREA 06 → AREA 03으로 이동 — P2H · PV 04, PV 단선 검출 05, DC 아크 06(바로가기 순서 · 번호도 같이 변경) |
| v1.73 | 2026-12-14 | Research에 「AREA 02 PSFB 컨버터 경부하 효율 향상 — 동기정류기를 고려한 스위칭 제어」 추가(IEEE ECCE 2026 논문 기반, 그림 4장 psfb-*.png) · 기존 AREA 02~05를 03~06으로, 바로가기 번호도 한 칸씩 뒤로(인재양성 07) |
| v1.72 | 2026-12-14 | Research에 「AREA 05 도서지역 UAM 물류 — 운항 가용성 · 비행 에너지 · 배터리 교환 인프라」 추가(TTE 투고 원고 기반, 그림 5장 uam-*.png, 대표 논문 IEEE ECCE 2026) · 인재양성 바로가기 번호 05 → 06 |
| v1.71 | 2026-12-14 | 홈 Partners 「Universities & Labs」에 전북대학교 Advanced Control of Electric Energy Lab.(ACE lab., Prof. Jae Suk Lee) 카드 추가 — 로고는 글자형 임시 SVG(jbnu-ace.svg) |
| v1.70 | 2026-12-14 | 왼쪽 사이드바 교수 소개 「Professor」 아래에 「Senior Member of the IEEE」 줄 추가 |
| v1.69 | 2026-12-14 | 인스타그램 뉴스카드 생성 도구 추가(tools/news_cards.py) — Latest News 소식을 1080×1080 카드 이미지 2장(1: 영어, 2: 한국어)과 영어·한국어 캡션(.txt)으로 만들어 Homepage/instagram-cards/에 저장, 사이트 화면 변경 없음 |
| v1.68 | 2026-12-14 | 왼쪽 사이드바 교수 소개 첫 줄 「Professor @ SCNU」 → 「Professor」 |
| v1.67 | 2026-12-14 | Journals 2006–2009 논문 5편 학술지명 앞에 「IEEE」 추가 — TRANSACTIONS ON MAGNETICS(3) · POWER ELECTRONICS · INDUSTRY APPLICATIONS → IEEE TRANSACTIONS ON …(build_data.py에서 자동 보정) |
| v1.66 | 2026-12-14 | Patents 「태양광 단선 검출기 및 이를 이용한 검출 방법」(10-2022-0119403) 배지 「기술이전 예정 - ㈜더블유피」 → 「기술이전(특허양도) - ㈜더블유피」 — build_data.py PLANNED_TRANSFER를 MANUAL_TRANSFER(엑셀 반영 전 기술이전)로 변경, 예정 배지 코드 삭제 |
| v1.65 | 2026-12-14 | Capstone 2025 「색온도 스펙트럼과 태양광 스트링의 임피던스를 이용한 DC 아크 검출 및 전원 차단장치」 성과 표시 「특허출원」 → 「특허등록」(영문 Patent filed → Patent registered) · 「조명·전기설비 캡스톤디자인 경진대회 최우수상」 → 「한국조명·전기설비학회 캡스톤디자인 경진대회 최우수상」(영문 Grand Prize, KIIEE Capstone Design Competition) |
| v1.64 | 2026-12-14 | 왼쪽 사이드바 교수 소개 첫 줄 「Professor @ Sunchon National University」 → 「Professor @ SCNU」 |
| v1.63 | 2026-12-14 | 왼쪽 사이드바 교수 소개 글에 「Smart Energy Research Institute」(한국어 화면: 스마트에너지연구소) 줄 추가 |
| v1.62 | 2026-12-14 | Projects 과제명 변경 — 「글로벌 협력을 통한 이차전지 및 에너지 전력변환 연구 기반 구축(대학연구소기반 구축사업)」 (수행연구과제_2026년.xlsx 수정 후 build_data.py 재실행, 영문명 갱신) |
| v1.61 | 2026-12-12 | Latest News에 IEEE 논문 작성 · 교정용 Claude Code 스킬 「ieee-peec-writer」 GitHub 공개 소식 추가 — GitHub 저장소 링크 |
| v1.60 | 2026-12-12 | Members 「Principal Investigator」 카드에서 교수 사진과 Tel · Email 삭제 — 카드는 이름 · 이력만 한 칸으로 표시(왼쪽 사이드바 사진 · 연락처는 그대로) |
| v1.59 | 2026-12-12 | Latest News SketchMax 구두 발표 소식 분류를 Publication → People로 변경 |
| v1.58 | 2026-12-12 | Latest News에 김대경 교수 「2D FEM Analysis of Electric Machines from Hand-Drawn Sketches (SketchMax)」 구두 발표 소식 추가 — 공업기술연구소 연구성과 발표대회(12.10)·광주·전남지역 전기 관련 학회 추계학술대회(12.11), SketchMax 페이지 링크 |
| v1.57 | 2026-12-12 | Publications 「Flagship Technologies」 제목 옆 빨간 「PDF ↗」 표시 삭제(글자가 안 보이고 빨간 상자로만 보이던 문제) — 제목을 누르면 PDF가 열리는 것은 그대로 |
| v1.56 | 2026-12-12 | Patents 「태양광 단선 검출기 및 이를 이용한 검출 방법」(10-2022-0119403)에 「기술이전 예정 - ㈜더블유피」 배지 추가 — build_data.py의 PLANNED_TRANSFER 목록으로 관리(양도 완료 후 삭제) |
| v1.55 | 2026-12-08 | 「Energy Boot Camp - AI Data Center Power Delivery」 비교과과정에 교육계획 PDF 링크 추가(edu/2026-ai-dc-power/course-plan.pdf) — 과정 단위 첨부파일(file) 표시 기능 추가 |
| v1.54 | 2026-12-08 | Teaching 비교과과정에 「Energy Boot Camp - AI Data Center Power Delivery from Grid to Chip」 추가(강사 : Purdue University Woongkul Lee 교수, 주관 : 김대경 교수, 12.15(화)·12.16(수) 14:00~18:00, 공과대학 1호관 137호) · Latest News에 개설 소식 추가 |
| v1.53 | 2026-12-06 | 교수 사진 좌우 교체 — 왼쪽 사이드바는 새 사진, Principal Investigator 카드는 이전 사진 |
| v1.52 | 2026-12-06 | 왼쪽 사이드바 교수 사진은 이전 사진으로 복원(prof-kim-side.jpg), Principal Investigator 카드는 새 사진 유지 |
| v1.51 | 2026-12-06 | Members 김대경 교수 사진 교체(prof-kim.jpg, 600×762) |
| v1.50 | 2026-12-05 | 「초광역 성장엔진 인재양성」 지원기관 추가 — 한국연구재단, 교육부 (영문 NRF, Ministry of Education) |
| v1.49 | 2026-12-05 | Projects 진행 과제에 「초광역 성장엔진 인재양성」(2026.09–2030.02, 공동연구자) 추가 — 수행연구과제_2026년.xlsx에 행 추가 후 build_data.py 재실행, 영문 과제명 추가 · 지원기관은 비워 둠 |
| v1.48 | 2026-12-05 | Latest News에 2026년 수상 소식 5건 추가(날짜순, Awards 링크) — 한국전자통신학회 가을철·봄철 우수논문상, 대한전기학회 전기기기 부문 추계 우수논문상, 조명·전기설비 캡스톤디자인 우수상, 스마트에너지 챌린지 장려상 |
| v1.47 | 2026-12-05 | Awards 설명 문구 변경 — Faculty: 「김대경 교수 & 대학원생 주요 수상」, Student: 「지도 학부생 교내 · 외 수상」 |
| v1.46 | 2026-12-05 | Awards에 2026년 수상 추가 — Faculty: 한국전자통신학회 가을철·봄철 우수논문상, 대한전기학회 전기기기 및 에너지변환시스템부문회 추계 우수논문상 / Student: 한국조명전기설비학회 캡스톤디자인 경진대회 우수상, 대한전기학회 제17회 스마트에너지 챌린지 장려상 |
| v1.45 | 2026-12-05 | 홈 화면 AI 템플릿 느낌 줄이기 — 첫 화면 대문자 라벨(SUNCHON NATIONAL UNIVERSITY · ELECTRICAL ENGINEERING) 삭제, 링크 끝 → 화살표 삭제(전체), Research Areas 카드 01~05 번호 삭제 · 「Sponsors & Partners」 제목을 「Partners」로 변경 |
| v1.44 | 2026-12-05 | Lab-Volt 실습(비교과과정)에 강사·주관 추가 — 강사 : (주)에스알이엔지 이용식 연구소장 / 새한테크놀로지(주) 정창호 부장, 주관 : 김대경 교수 |
| v1.43 | 2026-12-05 | Latest News에 「Lab-Volt를 활용한 동기발전기 및 유도전동기 실습」(지원 : 초광역 성장엔진 인재육성사업) 소식 추가 — 1차 12.04·2차 12.11, Teaching 비교과과정으로 링크 |
| v1.42 | 2026-12-05 | Teaching 비교과과정에 「Lab-Volt를 활용한 동기발전기 및 유도전동기 실습(지원 : 초광역 성장엔진 인재육성사업)」 추가 — 1차 12.04(금) 11:00~15:00, 2차 12.11(금) 11:00~15:00 |
| v1.41 | 2026-11-27 | Projects에 2026년 수행연구과제 추가(수행연구과제_2026년.xlsx) — 신규 6건(AI중심대학, 국립대학육성사업, 글로컬대학30 2건, 앵커사업 2건)·교육 플랫폼 과제 기간 2030.12로 연장, 진행 8건 · 영문 과제명/기관명 추가 · build_data.py가 연구과제 엑셀 여러 개를 함께 읽도록 수정 · Sponsor 칸 글자 축소(14.5→12.5px) |
| v1.40 | 2026-11-27 | Members 카드 조금 키움(카드 폭 110→160px 이상, PC 한 줄 5개, 사진·글자 확대) · 같은 학교 학위를 한 줄로 표시(예: B.S., M.S. and Ph.D., Electrical Engineering, Sunchon National University — 재학생·졸업생 모두) · 이환수 학사 학과를 전기공학과로 통일 |
| v1.39 | 2026-11-27 | Members 「Current Members」·「Alumni」 카드를 절반 크기로 — 카드 폭 230→110px(PC 한 줄 7개, 휴대폰 2개), 사진·글자·뱃지 축소, 좁은 카드에서 뱃지 줄바꿈 |
| v1.38 | 2026-11-27 | Members 교수 이력에 「Education」 추가(Career 위) — 한양대학교 공학박사(2001.03–2007.08)·공학석사(1999.03–2001.02, 학위논문 제목·지도교수 표시), 국립순천대학교 공학사(1991.03–1999.02) |
| v1.37 | 2026-11-27 | SketchMax 페이지 표가 스마트폰에서 좁은 칸에 글자가 끊겨 보이던 문제 수정 — 칸 너비는 PC에서만 적용, 휴대폰에서는 기기별 묶음에 「형식 / 해석 방법 / 주요 결과」 항목 이름 표시 · SPM/IPM 비교 표도 휴대폰에서 기종 표시 |
| v1.36 | 2026-11-27 | 홈 「About the Lab」 연구실 설명에 SketchMax 소개 문단 추가(SketchMax 페이지 링크) · 옆 그림을 「Industry Convergence」에서 SketchMax 홈 화면으로 교체(한국어/영어 화면별 그림, 누르면 SketchMax 페이지) |
| v1.35 | 2026-11-26 | SketchMax 페이지 「Example — 12슬롯 8극 IPM」 결과 그림: 영어 화면에서는 영어로 된 PMSM 해석 결과 화면(results-en.jpg, 같은 해석 결과를 영어 화면으로 새로 캡처)을 보여 주고, 한국어 화면은 기존 한국어 화면 유지 |
| v1.34 | 2026-11-26 | SketchMax 페이지 Overview 그림: 영어 화면에서는 영어로 된 SketchMax 홈 화면(hub-en.jpg, 7종 기기 모두 보이게 새로 캡처)을 보여 주고, 한국어 화면은 기존 한국어 화면 유지 |
| v1.33 | 2026-11-26 | 홈 「Research Areas」 카드 5개(01~05)를 한 줄로 — 카드·그림·글자 크기 축소(태블릿 폭 3개, 휴대폰 2개) · 상단 메뉴 8개가 1181~1420 px 폭에서 넘쳐 EN/한국어 버튼이 화면 밖으로 밀리던 문제 수정(메뉴 간격 축소, v1.32부터 발생) |
| v1.32 | 2026-11-26 | 상단 메뉴 Teaching과 Awards 사이에 「SketchMax」 추가(모든 페이지 공통, 푸터 링크 포함) · SketchMax 페이지 경로 표시를 Home / SketchMax로 변경 |
| v1.31 | 2026-11-26 | 연구실 개발 프로그램 「SketchMax」 소개 페이지(sketchmax.html) 추가 — 개요(이름의 Max = 맥스웰 방정식), 5단계 처리 흐름, 대상 기기 7종별 해석 방법·결과 표, 핵심 기술(AI 사진 인식·인식값 출처 관리·자체 2D FEM 엔진), 12슬롯 8극 IPM 해석 사례, GetDP 비교 검증, 사용 환경·문의 (한/영, 그림: assets/img/sketchmax, 손그림 사진은 넣지 않음) · 홈 Research Areas에 「05 SketchMax」 카드, Research 상단에 「SketchMax ↗」 바로가기, Latest News에 소개 소식 추가 |
| v1.30 | 2026-11-23 | Sponsors & Partners: 국립부경대학교 Electric Machines Lab. 링크를 학교 홈페이지에서 연구실 페이지(electric-eng.pknu.ac.kr/electric-eng/4092)로 변경 |
| v1.29 | 2026-11-23 | Sponsors & Partners에 국립부경대학교 Electric Machines Lab.(Prof. Kyung-il Woo) 추가 — 연구실 사이트가 없어 학교 로고 사용, 학교 홈페이지로 연결 |
| v1.28 | 2026-11-23 | Sponsors & Partners에 국립군산대학교 Electro Magnetic Energy Conversion Lab.(Prof. Byung-Taek Kim, EMEC 로고) 추가 · 긴 이름이 잘리지 않도록 카드 높이 조정(모든 카드 동일), 휴대폰은 한 줄 2개 |
| v1.27 | 2026-11-22 | 홈 「Co-Research」 제목을 「Sponsors & Partners」로 변경 · 카드 크기를 절반으로 줄이고(로고·글자·여백 축소, PC 한 줄 6개 / 휴대폰 3개) 기업·학교 카드를 모두 같은 크기로 통일 |
| v1.26 | 2026-11-22 | 홈 「Latest News」 아래 「Co-Research」 추가 — 산업체 6곳(에니트·티엠씨솔루션즈·셀시스템·더블유피·에스알이엔지·엘시스)과 대학 연구실 4곳(Purdue POWER Lab., 전남대 EPSL, 상명대 FISL, 금오공대 EDS LAB)을 로고 카드로 표시, 누르면 각 홈페이지로 연결(로고: 각 홈페이지 로고, 없으면 학교 로고 — assets/img/partners) |
| v1.25 | 2026-11-22 | 「Lab Book」 · 「Technology Portfolio」 뱃지를 누르면 3D 책이 사이드바 옆 본문 영역에 열리도록 변경(lab-book.html, tech-portfolio.html — 상단 메뉴 유지, 언어 전환 연동, 「전체 화면으로 보기」 링크) · 홈 「Lab Book」 버튼과 특허 탭 「전략기술포트폴리오 보기」도 같은 페이지로 연결 |
| v1.24 | 2026-11-22 | 왼쪽 사이드바 「Join the Lab」 옆에 「Lab Book」(book.html) · 「Technology Portfolio」(portfolio.html) 뱃지 추가 — 모든 페이지 공통 |
| v1.23 | 2026-11-22 | 전략기술포트폴리오를 3D 책(portfolio.html)으로 제작 — 16장(기술개요·적용맵, 시장·정책 동향, 보유기술 현황, 대표특허 01~08, 대표연구자, 등록특허 38건, 협력 안내), 대표특허마다 직접 조작하는 그림·「기존 vs 본 기술」 카드·TRL 표시 · Publications 특허 탭의 「전략기술포트폴리오 보기」 버튼을 PDF 대신 3D 책으로 연결(PDF 다운로드는 유지) · Lab Book과 공용 책 엔진(book-engine.js, book.css)으로 분리 |
| v1.22 | 2026-11-22 | 인터랙티브 「Lab Book」 페이지(book.html) 추가 — 책 표지를 열고 넘겨 보는 3D 책 형태로 연구실 소개·DAB·P2H·PV 단선 검출·DC 아크·연구 성과·구성원·소식 8개 장, 장마다 직접 조작하는 그림(위상차 슬라이더, 결선 전환, 모듈 고장, 커넥터 풀림→차단기 동작) · 홈 첫 화면에 「Lab Book ↗」 버튼 |
| v1.21 | 2026-11-19 | Members 졸업생 소재현 박사수료 연도 수정(2021 → 2023) |
| v1.20 | 2026-11-19 | Members 졸업생 소재현(박사수료 · 2021) 사진 추가(로고 대체 이미지 → 본인 사진) |
| v1.19 | 2026-11-19 | Members 졸업생에 코네(Konde Norbert Njuanyi, M.S. · 2022년 졸업) 추가 — 사진·학력(University of Buea 공학사, 국립순천대 전기공학과 공학석사)·관심분야(전력전자, DC-DC 컨버터) |
| v1.18 | 2026-11-18 | 비교과과정 제목과 최신뉴스 소식에 「(지원:앵커사업)」 표기 추가 |
| v1.17 | 2026-11-13 | 홈 「Latest News」에 「교육(Teaching)」 분류 뱃지 추가(◐ 빨강+검정) · 비교과과정 「자기장 해석 프로그램을 이용한 에너지변환기기 교육」 소식 게시(Teaching 비교과과정으로 연결) |
| v1.16 | 2026-11-13 | Teaching 비교과과정: 차시별 교육 날짜 표시 — 자계 원리 및 특성 해석(2026.11.06(금) & 11.13(금)), 회전기기(유도전동기)의 특성 해석(2026.11.20(금) & 11.27(금)) |
| v1.15 | 2026-11-13 | Teaching: Courses 아래 「비교과과정」 추가(연도별) — 2026 「자기장 해석 프로그램을 이용한 에너지변환기기 교육」(강사 순천제일대학교 박용운 교수, 주관 김대경 교수), 1. 자계 원리 및 특성 해석 · 2. 회전기기(유도전동기)의 특성 해석 교재 공개(edu/2026-maxwell, 동영상·그림을 media/로 분리해 GitHub 100MB 제한 해결) |
| v1.14 | 2026-11-12 | International Conferences에서 ICICT·ICNCT 논문 16편 제외(56→40) · International Journals에서 「단상 BLDC 전동기의 코깅토크 저감을 위한고정자 형상 최적설계」 제외(48→47) · 엑셀 재생성 시에도 제외되도록 build_data.py에 반영 · .gitignore에 비밀번호·키·토큰 파일 차단 |
| v1.13 | 2026-11-10 | 왼쪽 사이드바 교수 사진의 빨간 테두리 제거(Members 사진과 같은 연한 회색 선) |
| v1.12 | 2026-11-10 | 홈 「Recent Journal Papers」 삭제(Latest News를 전체 폭으로) · 페이지 제목과 섹션 제목을 검정→빨강 그라데이션 글자로(어두운 바탕 제목은 흰색 유지) |
| v1.11 | 2026-11-10 | 카드(홈 Research Areas · Patents 대표 특허기술 · Members)에 마우스를 올리면 위쪽 빨간 선이 검정으로 바뀜 |
| v1.10 | 2026-11-10 | 홈 「Latest News」 필터를 다중 선택 뱃지로 변경(논문·특허·수상·과제·구성원, 개수 표시, 고르면 검정 바탕+빨간 체크, 「전체 보기」) · 소식 목록의 글자 뱃지를 빨강·검정 ●/○ 분류 표시로 교체 |
| v1.9 | 2026-11-10 | 왼쪽 사이드바 교수 사진을 Members 페이지와 같은 세로 사진(흰 여백·둥근 모서리)으로 바꾸고 3px 연한 빨간 테두리 적용 |
| v1.8 | 2026-11-10 | 왼쪽 사이드바 교수 사진의 빨간 테두리 제거 · v1.7(버전 관리 시작) 함께 게시 |
| v1.7 | 2026-11-10 | 버전 관리 시작: 변경이력(CHANGELOG.md) 추가, 지난 게시에 버전 태그(v1.0~v1.6) 부여, README에 버전 규칙 기록 |
| v1.6 | 2026-11-09 | Members: 졸업생 카드에 「연구실 창업」(조석환·기송도), 「교수채용」(고재섭·박용운) 뱃지 |
| v1.5 | 2026-11-09 | 도메인 emecha.scnu.ac.kr 연결 (CNAME) |
| v1.4 | 2026-11-06 | Publications 첫 화면을 Patents 탭으로, Patents 탭을 맨 앞으로 · 「연도별/기술분야별」 버튼이 모든 탭에 보이던 버그 수정 · 홈 화면 저널 링크를 International Journals 탭으로 |
| v1.3 | 2026-11-06 | Patents 탭: 대표 특허기술 카드 8개, 전략기술포트폴리오 PDF 보기·다운로드, 기술분야별 보기, 협력 안내 · 최신 뉴스에 포트폴리오 발간 소식(뉴스 링크 기능) |
| v1.2 | 2026-11-06 | 구성원·졸업생 최신화, 2026년 논문·학회 추가, 특허 목록 갱신(기술이전·공동 표시), 특허별 KIPRIS 링크, 기술이전 뱃지 |
| v1.1 | 2026-11-05 | Members 페이지 구성원·졸업생 갱신, Join Us 박스·푸터 그라데이션 배경 |
| v1.0 | 2026-11-04 | 홈페이지 첫 공개 (GitHub Pages) |
