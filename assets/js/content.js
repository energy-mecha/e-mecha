/* =========================================================
   직접 편집하는 콘텐츠 파일
   - 뉴스, 구성원, 수상, 연락처 등은 여기서 수정하세요.
   - 논문/학회/특허/과제 목록은 엑셀 → tools/build_data.py 로 data.js 에 자동 생성됩니다.
   - 다국어: { ko: "한국어", en: "English" } 형태로 적으면 언어 전환 시 바뀝니다.
     (en 을 생략하거나 문자열만 적으면 두 언어 모두 같은 글이 표시됩니다.)
   ========================================================= */

/* 구성원 정보에 반복해서 쓰는 값 */
const SCNU_EE = { ko: "국립순천대학교 전기공학과", en: "Electrical Engineering, Sunchon National University" };
const SCNU_EE_STUDENT = { ko: "재학 : 국립순천대학교 전기공학과", en: "Electrical Engineering, Sunchon National University" };
const CNU_JEONG = { ko: "전남대학교 수학과 · 통계학과", en: "Mathematics · Statistics, Chonnam National University" };
const SCNU_JEONG = { ko: "국립순천대학교 수학교육과", en: "Mathematics Education, Sunchon National University" };
const EDU = (ko, en, school) => ({ ko: `${ko} : ${school.ko}`, en: `${en}, ${school.en}`, deg: { ko, en }, school });
const POS = {
  phd: { ko: "박사과정", en: "Ph.D. Student" },
  int: { ko: "석·박사 통합과정", en: "Integrated M.S. & Ph.D. Student" },
  ug: { ko: "학부연구생", en: "Undergraduate Researcher" },
};
const TOPIC = {
  pe: { ko: "전력전자, DC-DC 컨버터", en: "Power electronics, DC-DC converters" },
  dg: { ko: "분산형전원(태양광)", en: "Distributed generation (PV)" },
};

window.LAB = {
  name: "Energy Mechatronics Lab.",
  nameKo: "에너지메카트로닉스연구실",
  university: "Sunchon National University",
  universityKo: "국립순천대학교",
  dept: "Department of Electrical Engineering",
  deptKo: "전기공학과",

  contact: {
    address: { ko: "(57922) 전라남도 순천시 중앙로 255, 국립순천대학교 전기공학과", en: "Dept. of Electrical Engineering, Sunchon National University, 255 Jungang-ro, Suncheon-si, Jeollanam-do 57922, Republic of Korea" },
    email: "dkkim@scnu.ac.kr",      // 비워두면 표시되지 않습니다.
    phone: "061-750-3546",
    office: "",     // 예: { ko: "공과대학 2호관 000호", en: "Room 000, Engineering Bldg. 2" }
  },

  links: [
    { label: { ko: "국립순천대학교", en: "Sunchon National University" }, url: "https://www.scnu.ac.kr", icon: "scnu" },
    { label: { ko: "ORCID", en: "ORCID" }, url: "https://orcid.org/0000-0003-1575-9231", icon: "orcid" },
    { label: { ko: "LinkedIn", en: "LinkedIn" }, url: "https://www.linkedin.com/in/%EB%8C%80%EA%B2%BD-%EA%B9%80-232382390/", icon: "linkedin" },
    { label: { ko: "GitHub", en: "GitHub" }, url: "https://github.com/energy-mecha", icon: "github" },
  ],

  /* ---------------- 지도교수 ---------------- */
  pi: {
    name: "김대경",
    nameEn: "Dae-kyong Kim, Ph.D.",
    title: { ko: "국립순천대학교 전기공학과 교수 · Senior Member of the IEEE", en: "Professor, Dept. of Electrical Engineering, Sunchon National University · Senior Member of the IEEE" },
    photo: "assets/img/prof-kim-side.jpg",
    avatar: "assets/img/prof-kim.jpg", // 왼쪽 사이드바 사진
    interests: [
      { ko: "Energy Grid용 DC-DC 컨버터(DAB) 설계 및 고장진단/예측 기술", en: "Design, fault diagnosis and prognosis of DC-DC converters (DAB) for energy grids" },
      { ko: "Solar PV 단선 위치 검출 기술", en: "Disconnection fault localization for solar PV" },
      { ko: "DC 아크 검출 기술", en: "DC arc fault detection" },
      { ko: "P2H(Power-to-Heat) 성능 향상 및 AI 예측 기술", en: "Performance enhancement and AI-based prediction for P2H (Power-to-Heat)" },
      { ko: "고주파 변압기 · 전기기기 설계 및 해석", en: "Design and analysis of high-frequency transformers and electric machines" },
    ],
    /* note: 학위논문 제목 등 둘째 줄(작은 글씨) */
    education: [
      { when: "2001.03 – 2007.08", what: { ko: "한양대학교 전자전기제어계측공학과 공학박사", en: "Ph.D. in Electronic, Electrical, Control and Instrumentation Engineering, Hanyang University, Seoul, Korea" },
        note: { ko: "박사학위논문 “Starting Performance Improvement and Torque Ripple Reduction of Brushless DC Motor for Compressor” (지도교수: 권병일 교수)", en: "Doctoral dissertation: “Starting Performance Improvement and Torque Ripple Reduction of Brushless DC Motor for Compressor” (Advisor: Prof. Byung-Il Kwon)" } },
      { when: "1999.03 – 2001.02", what: { ko: "한양대학교 전기공학과 공학석사", en: "M.S. in Electrical Engineering, Hanyang University, Seoul, Korea" },
        note: { ko: "석사학위논문 “The Characteristic Analysis of Vector Control in Linear Induction Motor Considering Static and Dynamic End Effects” (지도교수: 권병일 교수)", en: "Thesis: “The Characteristic Analysis of Vector Control in Linear Induction Motor Considering Static and Dynamic End Effects” (Advisor: Prof. Byung-Il Kwon)" } },
      { when: "1991.03 – 1999.02", what: { ko: "국립순천대학교 전기제어공학과 공학사", en: "B.S. in Electrical Control Engineering, Sunchon National University, Suncheon, Korea" } },
    ],
    career: [
      { when: { ko: "2011 – 현재", en: "2011 – Present" }, what: { ko: "국립순천대학교 전기공학과 교수", en: "Professor, Dept. of Electrical Engineering, Sunchon National University" } },
      { when: "2005 – 2011", what: { ko: "한국전자기술연구원(KETI) 디지털컨버전스연구센터 센터장", en: "Director, Digital Convergence Research Center, Korea Electronics Technology Institute (KETI)" } },
      { when: "2001 – 2005", what: { ko: "삼성전자 가전연구소(수원) 선임연구원", en: "Senior Engineer, Digital Appliance R&D Center, Samsung Electronics (Suwon)" } },
    ],
    service: [
      { when: { ko: "2020 – 현재", en: "2020 – Present" }, what: { ko: "국립순천대학교 스마트에너지연구소 연구소장", en: "Director, Smart Energy Research Institute, Sunchon National University" } },
      { when: "2022 – 2025", what: { ko: "녹색에너지연구원 사외이사", en: "Outside Director, Green Energy Institute" } },
      { when: "2021 – 2024", what: { ko: "국립순천대학교 중소기업산학협력센터 센터장", en: "Director, SME Industry-Academia Cooperation Center, Sunchon National University" } },
      { when: "2014 – 2015", what: { ko: "University of Wisconsin–Madison, WEMPEC 방문교수", en: "Visiting Professor, WEMPEC, University of Wisconsin–Madison" } },
    ],
  },

  /* ---------------- 구성원 ----------------
     예) { name: { ko: "홍길동", en: "Gil-dong Hong" }, pos: POS.phd, photo: "assets/img/members/hong.jpg",
           edu: [EDU("공학사", "B.S.", SCNU_EE)], work: { ko: "㈜회사 (2020년 ~ 현재)", en: "Company (2020–present)" },
           topic: { ko: "전력전자", en: "Power electronics" } }
     photo 를 비우면 이름 첫 글자로 표시됩니다. edu · work · topic 은 비워도 됩니다.
     badge: "startup" 을 넣으면 직위 아래에 「연구실 창업」, badge: "professor" 는 「교수채용」 뱃지가 붙습니다. */
  members: {
    grad: [
      { name: { ko: "최철웅", en: "Cheol-Woong Choi" }, pos: POS.phd, photo: "assets/img/members/choi-cheolwoong.jpg",
        edu: [EDU("공학사", "B.S.", SCNU_EE), EDU("공학석사", "M.S.", SCNU_EE)], topic: TOPIC.pe },
      { name: { ko: "정태규", en: "Tae-Gyu Jung" }, pos: POS.int, photo: "assets/img/members/jung-taegyu.jpg",
        edu: [EDU("공학사", "B.S.", SCNU_EE)], topic: TOPIC.pe },
      { name: { ko: "이환수", en: "Hwan-Su Lee" }, pos: POS.phd, photo: "assets/img/members/lee-hwansu.jpg",
        edu: [EDU("공학사", "B.S.", SCNU_EE), EDU("공학석사", "M.S.", SCNU_EE)],
        work: { ko: "㈜에니트", en: "ENIT Co., Ltd." },
        topic: { ko: "고주파 변압기, 리액터", en: "High-frequency transformers, reactors" } },
      { name: { ko: "박정희", en: "Jeong-Hee Park" }, pos: POS.int, photo: "assets/img/members/park-jeonghee.jpg",
        edu: [EDU("공학사", "B.S.", SCNU_EE)],
        work: { ko: "㈜엘시스 (2016년 ~ 현재)", en: "ELSYS Co., Ltd. (2016–present)" },
        topic: { ko: "마이크로그리드, 전력거래", en: "Microgrids, power trading" } },
      { name: { ko: "장국태", en: "Kuk-Tai Jang" }, pos: POS.int, photo: "assets/img/members/jang-kuktai.jpg",
        edu: [EDU("공학사", "B.S.", { ko: "금오공과대학교 컴퓨터공학과", en: "Computer Engineering, Kumoh National Institute of Technology" })],
        work: { ko: "㈜알파닉스 (2011년 ~ 현재)", en: "Alphanix Co., Ltd. (2011–present)" },
        topic: { ko: "신재생에너지, 신호처리, AI", en: "Renewable energy, signal processing, AI" } },
      { name: { ko: "여승엽", en: "Seung-Yeop Yeo" }, pos: POS.int, photo: "assets/img/members/yeo-seungyeop.jpg",
        edu: [EDU("공학사", "B.S.", { ko: "전남대학교 기계IT융합공학과", en: "Mechanical & IT Convergence Engineering, Chonnam National University" })],
        work: { ko: "㈜더블유피 (2021년 ~ 현재)", en: "WP Co., Ltd. (2021–present)" },
        topic: TOPIC.dg },
      { name: { ko: "윤석희", en: "Seok-Hee Youn" }, pos: POS.int, photo: "assets/img/members/youn-seokhee.jpg",
        edu: [EDU("공학사", "B.S.", { ko: "전남대학교 스마트전기제어공학과", en: "Smart Electrical & Control Engineering, Chonnam National University" })],
        work: { ko: "㈜더블유피 (2024년 ~ 현재)", en: "WP Co., Ltd. (2024–present)" },
        topic: { ko: "신재생에너지", en: "Renewable energy" } },
    ],
    undergrad: [
      { name: { ko: "진찬수", en: "Chan-Su Jin" }, pos: POS.ug, photo: "assets/img/members/jin-chansu.jpg", edu: [SCNU_EE_STUDENT], topic: TOPIC.pe },
      { name: { ko: "김민준", en: "Min-Jun Kim" }, pos: POS.ug, photo: "assets/img/members/kim-minjun.jpg", edu: [SCNU_EE_STUDENT], topic: TOPIC.pe },
      { name: { ko: "서민재", en: "Min-Jae Seo" }, pos: POS.ug, photo: "assets/img/members/seo-minjae.jpg", edu: [SCNU_EE_STUDENT], topic: TOPIC.pe },
      { name: { ko: "김준헌", en: "Jun-Heon Kim" }, pos: POS.ug, photo: "assets/img/members/kim-junheon.jpg", edu: [SCNU_EE_STUDENT], topic: TOPIC.pe },
      { name: { ko: "황지현", en: "Ji-Hyeon Hwang" }, pos: POS.ug, photo: "assets/img/members/hwang-jihyeon.jpg", edu: [SCNU_EE_STUDENT] },
      { name: { ko: "서정재", en: "Jeong-Jae Seo" }, pos: POS.ug, photo: "assets/img/members/seo-jeongjae.jpg", edu: [SCNU_EE_STUDENT] },
      { name: { ko: "양현서", en: "Hyeon-Seo Yang" }, pos: POS.ug, photo: "assets/img/members/yang-hyeonseo.jpg", edu: [SCNU_EE_STUDENT] },
      { name: { ko: "장준형", en: "Jun-Hyung Jang" }, pos: POS.ug, photo: "assets/img/members/jang-junhyung.jpg", edu: [SCNU_EE_STUDENT], work: { ko: "캡스톤디자인 참여 (2026.12.21 ~ 2027.02.28)", en: "Capstone design (Dec 21, 2026 – Feb 28, 2027)" } },
      { name: { ko: "고동준", en: "Dong-Jun Ko" }, pos: POS.ug, photo: "assets/img/members/ko-dongjun.jpg", edu: [SCNU_EE_STUDENT], work: { ko: "연구실 인턴 (2026.12.21 ~ 2027.02.28)", en: "Lab intern (Dec 21, 2026 – Feb 28, 2027)" } },
      { name: { ko: "조호성", en: "Ho-Seong Jo" }, pos: POS.ug, photo: "assets/img/members/jo-hoseong.jpg", edu: [SCNU_EE_STUDENT], work: { ko: "연구실 인턴 (2026.12.21 ~ 2027.02.28)", en: "Lab intern (Dec 21, 2026 – Feb 28, 2027)" } },
    ],
  },

  /* 졸업생 — 구성원과 같은 형식, pos 에 졸업 연도/구분.
     year(졸업·수료·재직 종료 연도) 기준 최신순으로 자동 정렬됩니다. */
  alumni: [
    { year: 2025, name: { ko: "기송도", en: "Song-Do Ki" }, pos: { ko: "Ph.D. · 2025년 졸업", en: "Ph.D. · 2025" }, photo: "assets/img/members/ki-songdo.jpg",
      edu: [EDU("공학사", "B.S.", { ko: "호남대학교 컴퓨터공학과", en: "Computer Engineering, Honam University" }), EDU("공학박사", "Ph.D.", SCNU_EE)],
      work: { ko: "㈜에니트 대표이사 (2018년 ~ 현재)", en: "CEO, ENIT Co., Ltd. (2018–present)" }, badge: "startup",
      topic: { ko: "신재생에너지, 전력전자, 에너지변환기기", en: "Renewable energy, power electronics, energy conversion devices" } },
    { year: 2026, name: { ko: "조석환", en: "Seok-Hwan Cho" }, pos: { ko: "Ph.D. · 2026년 졸업", en: "Ph.D. · 2026" }, photo: "assets/img/members/cho-seokhwan.jpg",
      edu: [EDU("공학사", "B.S.", { ko: "국립순천대학교 전자공학과", en: "Electronic Engineering, Sunchon National University" }), EDU("공학박사", "Ph.D.", SCNU_EE)],
      work: { ko: "㈜티엠씨솔루션즈 대표이사 (2022년 ~ 현재)", en: "CEO, TMC Solutions Co., Ltd. (2022–present)" }, badge: "startup",
      topic: { ko: "신재생에너지, 전력전자", en: "Renewable energy, power electronics" } },
    { year: 2025, name: { ko: "고재섭", en: "Jae-Sub Ko" }, pos: { ko: "연구교수 (2020 ~ 2025)", en: "Research Professor (2020–2025)" }, photo: "assets/img/members/ko-jaesub.jpg",
      edu: [EDU("공학사", "B.S.", SCNU_EE), EDU("공학석사", "M.S.", SCNU_EE), EDU("공학박사", "Ph.D.", SCNU_EE)],
      work: { ko: "국립강원대학교 전기공학과 교수 (2025년 ~ 현재)", en: "Professor, Electrical Engineering, Kangwon National University (2025–present)" }, badge: "professor",
      topic: { ko: "신재생에너지, 전력전자, 에너지변환기기", en: "Renewable energy, power electronics, energy conversion devices" } },
    { year: 2025, name: { ko: "정수연", en: "Su-Youn Jeong" }, pos: { ko: "스마트에너지연구소 연구교수 (2024 ~ 2025)", en: "Research Professor, Smart Energy Research Institute (2024–2025)" }, photo: "assets/img/members/jeong-suyoun.jpg",
      edu: [EDU("이학사", "B.S.", CNU_JEONG), EDU("이학석사", "M.S.", CNU_JEONG),
        EDU("교육학석사", "M.Ed.", SCNU_JEONG), EDU("교육학박사", "Ed.D.", SCNU_JEONG)],
      topic: { ko: "수학교육, 공학교육, 산학교육", en: "Mathematics education, engineering education, industry-academia education" } },
    { year: 2023, name: { ko: "소재현", en: "Jae-hyeon So" }, pos: { ko: "박사수료 · 2023년", en: "Ph.D. Coursework Completed · 2023" }, photo: "assets/img/members/so-jaehyeon.jpg",
      edu: [EDU("공학사", "B.S.", SCNU_EE), EDU("공학박사수료", "Ph.D. coursework", SCNU_EE)],
      topic: { ko: "전기기기", en: "Electric machines" } },
    { year: 2024, name: { ko: "이승훈", en: "Seung-Hoon Lee" }, pos: { ko: "M.S. · 2024년 졸업", en: "M.S. · 2024" }, photo: "assets/img/members/lee-seunghoon.jpg",
      edu: [EDU("공학사", "B.S.", SCNU_EE), EDU("공학석사", "M.S.", SCNU_EE)],
      work: { ko: "㈜셀시스템 책임연구원 (2024년 ~ 현재)", en: "Principal Researcher, Cell System Co., Ltd. (2024–present)" },
      topic: { ko: "신재생에너지, EMS", en: "Renewable energy, EMS" } },
    { year: 2022, name: { ko: "코네", en: "Konde Norbert Njuanyi" }, pos: { ko: "M.S. · 2022년 졸업", en: "M.S. · 2022" }, photo: "assets/img/members/kone-norbert.jpg",
      edu: [EDU("공학사", "B.S.", { ko: "University of Buea, Buea - Cameroon", en: "University of Buea, Buea, Cameroon" }), EDU("공학석사", "M.S.", SCNU_EE)],
      topic: { ko: "전력전자, DC-DC 컨버터", en: "Power electronics, DC-DC converters" } },
    { year: 2019, name: { ko: "박용운", en: "Young-Un Park" }, pos: { ko: "Ph.D. · 2019년 졸업", en: "Ph.D. · 2019" }, photo: "assets/img/members/park-youngun.jpg",
      edu: [EDU("공학사", "B.S.", SCNU_EE), EDU("공학석사", "M.S.", SCNU_EE), EDU("공학박사", "Ph.D.", SCNU_EE)],
      work: { ko: "순천제일대학교 전기자동화과 교수 (2025년 ~ 현재)", en: "Professor, Electrical Automation, Suncheon Jeil College (2025–present)" }, badge: "professor",
      topic: { ko: "마이크로그리드 및 전기기기", en: "Microgrids and electric machines" } },
    { year: 2019, name: { ko: "박제석", en: "Je-Seok Park" }, pos: { ko: "M.S. · 2019년 졸업", en: "M.S. · 2019" }, photo: "assets/img/members/park-jeseok.jpg",
      edu: [EDU("공학사", "B.S.", SCNU_EE), EDU("공학석사", "M.S.", SCNU_EE), EDU("공학박사", "Ph.D.", { ko: "국민대학교 자동차모빌리티대학원", en: "Graduate School of Automotive Engineering & Mobility, Kookmin University" })],
      work: { ko: "국민대학교 박사후연구원", en: "Postdoctoral Researcher, Kookmin University" },
      topic: { ko: "모터 드라이브", en: "Motor drives" } },
    { year: 2015, name: { ko: "김동성", en: "Dong-Seong Kim" }, pos: { ko: "M.S. · 2015년 졸업", en: "M.S. · 2015" }, photo: "assets/img/members/kim-dongseong.jpg",
      edu: [EDU("공학사", "B.S.", SCNU_EE), EDU("공학석사", "M.S.", SCNU_EE)],
      work: { ko: "㈜그린파워", en: "Green Power Co., Ltd." },
      topic: { ko: "전력전자", en: "Power electronics" } },
    { year: 2016, name: { ko: "서은재", en: "Eun-Jae Seo" }, pos: { ko: "M.S. · 2016년 졸업", en: "M.S. · 2016" }, photo: "assets/img/members/seo-eunjae.jpg",
      edu: [EDU("공학사", "B.S.", SCNU_EE), EDU("공학석사", "M.S.", SCNU_EE)],
      work: { ko: "한국전력공사", en: "Korea Electric Power Corporation (KEPCO)" },
      topic: { ko: "전력전자, 전기기기", en: "Power electronics, electric machines" } },
    { year: 2014, name: { ko: "정학균", en: "Hak-Gyun Jeong" }, pos: { ko: "M.S. · 2014년 졸업", en: "M.S. · 2014" }, photo: "assets/img/members/jeong-hakgyun.jpg",
      edu: [EDU("공학사", "B.S.", SCNU_EE), EDU("공학석사", "M.S.", SCNU_EE)],
      work: { ko: "㈜현대상선", en: "Hyundai Merchant Marine (HMM)" },
      topic: { ko: "전기기기", en: "Electric machines" } },
  ],

  /* ---------------- 강의 ---------------- */
  /* term: 개설 학년·학기 */
  teaching: [
    { ko: "전기자기학", en: "Electromagnetics", term: { ko: "2학년 1학기, 2학기", en: "Sophomore · Spring & Fall" } },
    { ko: "스마트에너지변환공학", en: "Smart Energy Conversion Engineering", term: { ko: "3학년 1학기", en: "Junior · Spring" } },
    { ko: "전기기기", en: "Electric Machines", term: { ko: "3학년 2학기", en: "Junior · Fall" } },
    { ko: "종합설계", en: "Capstone Design", term: { ko: "4학년 1학기, 2학기", en: "Senior · Spring & Fall" }, href: "capstone.html" },
    { ko: "기초전기실험", en: "Basic Electrical Engineering Laboratory", term: { ko: "2학년 2학기 (3주간)", en: "Sophomore · Fall (3 weeks)" } },
  ],

  /* ---------------- 비교과과정 (Teaching 페이지, 연도별) ----------------
     교재 HTML은 edu/<연도-주제>/ 폴더에 두고 file 에 경로를 적습니다.
     (동영상·그림은 각 폴더의 media/ 에 따로 있어야 GitHub 100MB 제한을 넘지 않습니다) */
  extracurricular: [
    { year: "2026", kind: "lecture",
      title: { ko: "특강 「소방관이 본 대학 연구실 안전 - 전기·전자 연구실을 중심으로」", en: "Special Lecture \"University Laboratory Safety Seen by a Firefighter - Focusing on Electrical and Electronic Labs\"" },
      people: [
        { ko: "강사 : 광양소방서 강명원 과장", en: "Lecturer: Director Myeong-won Kang, Gwangyang Fire Station" },
        { ko: "주관 : 김대경 교수", en: "Organizer: Prof. Dae-kyong Kim" },
        { ko: "장소 : 국립순천대학교 공과대학 3호관 410호 에너지메카트로닉스 연구실", en: "Venue: Room 410, Engineering Building 3, Energy Mechatronics Lab., Sunchon National University" },
      ],
      items: [
        { ko: "연구실 안전 특강", en: "Laboratory safety lecture",
          date: { ko: "2026.12.22(화) 10:30 ~ 11:30", en: "Tue, Dec 22, 2026, 10:30–11:30" } },
      ] },
    { year: "2026", kind: "camp",
      title: { ko: "Energy Boot Camp - AI Data Center Power Delivery from Grid to Chip (스마트에너지연구소 비교과 단기특화 교육과정, 지원 : 대학연구소 기반 구축 지원사업)", en: "Energy Boot Camp - AI Data Center Power Delivery from Grid to Chip (Smart Energy Research Institute short-term extracurricular course, supported by the University Research Institute Infrastructure Support Program)" },
      file: "edu/2026-ai-dc-power/course-plan.pdf",
      people: [
        { ko: "강사 : Professor Woongkul Lee (Elmore Family School of Electrical and Computer Engineering, Purdue University, USA)", en: "Instructor: Prof. Woongkul Lee, Elmore Family School of Electrical and Computer Engineering, Purdue University, USA" },
        { ko: "주관 : 김대경 교수", en: "Organizer: Prof. Dae-kyong Kim" },
        { ko: "장소 : 국립순천대학교 공과대학 1호관 137호 전기공학과 실습실 · 대상 : 전기공학과 학사 · 석사 · 박사과정", en: "Venue: Room 137, Engineering Building 1, Sunchon National University · For B.S., M.S. and Ph.D. students in Electrical Engineering" },
      ],
      items: [
        { ko: "1일차 — 데이터센터 · 랙 단위 전력변환", en: "Day 1 — Facility- and Rack-Level Power Conversion",
          date: { ko: "2026.12.15(화) 14:00 ~ 18:00", en: "Tue, Dec 15, 2026, 14:00–18:00" },
          note: { ko: "AI 데이터센터 전력 구조(Grid to Chip) · 반도체 변압기(SST) · 800 V 직류 배전 · 토템폴 PFC · LLC 공진형 컨버터 설계 및 시뮬레이션", en: "Grid-to-chip power architecture · solid-state transformer (SST) · 800 V DC distribution · totem-pole PFC and LLC converter design and simulation" } },
        { ko: "2일차 — 중간 버스 · 전압 레귤레이터", en: "Day 2 — Intermediate Bus and Voltage Regulators",
          date: { ko: "2026.12.16(수) 14:00 ~ 18:00", en: "Wed, Dec 16, 2026, 14:00–18:00" },
          note: { ko: "48 V 버스 컨버터(DCX · GaN) · 다상 벅 VRM · TLVR · 수직 전력 공급(VPD) · 집적 전압 레귤레이터(IVR) · 연구 동향", en: "48 V bus converters (DCX, GaN) · multiphase buck VRM · TLVR · vertical power delivery (VPD) · integrated voltage regulators (IVR) · research outlook" } },
      ] },
    { year: "2026", kind: "hands",
      title: { ko: "Lab-Volt를 활용한 동기발전기 및 유도전동기 실습(지원 : 초광역 성장엔진 인재육성사업)", en: "Hands-on Training on Synchronous Generators and Induction Motors with Lab-Volt (Supported by the Mega-Regional Growth Engine Talent Development Project)" },
      people: [
        { ko: "강사 : (주)에스알이엔지 이용식 연구소장 / 새한테크놀로지(주) 정창호 부장", en: "Instructors: Yong-Sik Lee, Director of R&D Center, SRENG Co., Ltd. / Chang-Ho Jeong, General Manager, Saehan Technology Co., Ltd." },
        { ko: "주관 : 김대경 교수", en: "Organizer: Prof. Dae-kyong Kim" },
      ],
      items: [
        { ko: "1차", en: "Session 1", date: { ko: "2026.12.04(금) 11:00 ~ 15:00", en: "Fri, Dec 4, 2026, 11:00–15:00" } },
        { ko: "2차", en: "Session 2", date: { ko: "2026.12.11(금) 11:00 ~ 15:00", en: "Fri, Dec 11, 2026, 11:00–15:00" } },
      ] },
    { year: "2026", kind: "sw",
      title: { ko: "자기장 해석 프로그램을 이용한 에너지변환기기 교육 (지원:앵커사업)", en: "Energy Conversion Machines Training with Magnetic Field Analysis Software (Supported by the ANCHOR Project)" },
      people: [
        { ko: "강사 : 순천제일대학교 박용운 교수", en: "Instructor: Prof. Young-Un Park, Suncheon Jeil College" },
        { ko: "주관 : 김대경 교수", en: "Organizer: Prof. Dae-kyong Kim" },
      ],
      items: [
        { ko: "자계 원리 및 특성 해석", en: "Magnetic Field Principles and Characteristic Analysis",
          date: { ko: "2026.11.06(금) & 2026.11.13(금)", en: "Fri, Nov 6 & Fri, Nov 13, 2026" },
          note: { ko: "초급 · 막대자석 착자 Maxwell 2D 따라하기", en: "Beginner · Bar-magnet magnetization, Maxwell 2D walkthrough" },
          file: "edu/2026-maxwell/01-magnet/index.html" },
        { ko: "회전기기(유도전동기)의 특성 해석", en: "Characteristic Analysis of Rotating Machines (Induction Motors)",
          date: { ko: "2026.11.20(금) & 2026.11.27(금)", en: "Fri, Nov 20 & Fri, Nov 27, 2026" },
          note: { ko: "중급 · 3상 유도전동기 RMxprt–Maxwell 2D/3D 따라하기", en: "Intermediate · 3-phase induction motor, RMxprt–Maxwell 2D/3D walkthrough" },
          file: "edu/2026-maxwell/02-induction-motor/index.html" },
      ] },
  ],

  /* ---------------- 종합설계(캡스톤디자인) 과제 — capstone.html ----------------
     yt: YouTube 영상 ID, awards: 수상·성과 목록 */
  capstone: [
    { year: "2025", yt: "ha_2q9V-PNk",
      title: { ko: "색온도 스펙트럼과 태양광 스트링의 임피던스를 이용한 DC 아크 검출 및 전원 차단장치", en: "DC Arc Detection and Power Cut-off Device Using Color-Temperature Spectrum and PV String Impedance" },
      awards: [
        { ko: "한국조명·전기설비학회 캡스톤디자인 경진대회 최우수상", en: "Grand Prize, KIIEE Capstone Design Competition" },
        { ko: "특허등록", en: "Patent registered" },
        { ko: "대한전기학회 학술대회 발표", en: "Presented at KIEE Conference" } ] },
    { year: "2024", yt: "MDxx5ssl2ws",
      title: { ko: "바이패스 다이오드의 특성을 이용한 모듈 고장 위치 검출 및 원인 진단", en: "PV Module Fault Localization and Root-Cause Diagnosis Using Bypass Diode Characteristics" },
      awards: [
        { ko: "SCNU 캡스톤디자인 대상", en: "Grand Prize, SCNU Capstone Design" },
        { ko: "대한전기학회 스마트에너지경진대회 금상", en: "Gold Prize, KIEE Smart Energy Competition" },
        { ko: "대한전기학회 지역혁신 신기술 아이디어 페스티벌 장려상", en: "Honorable Mention, KIEE Regional Innovation Idea Festival" },
        { ko: "한국산학협력학회 캡스톤디자인 경진대회 장려상", en: "Honorable Mention, KSIAC Capstone Design Competition" },
        { ko: "특허등록", en: "Patent registered" },
        { ko: "대한전기학회 학술대회 발표", en: "Presented at KIEE Conference" } ] },
    { year: "2023", yt: "R0vDsg9BSZU",
      title: { ko: "가돌리늄의 특성을 이용한 배터리 화재 이중 안전장치", en: "Dual Safety Device for Battery Fires Using the Properties of Gadolinium" },
      awards: [
        { ko: "SCNU 캡스톤디자인 대상", en: "Grand Prize, SCNU Capstone Design" },
        { ko: "대한전기학회 스마트에너지경진대회 장려상", en: "Honorable Mention, KIEE Smart Energy Competition" },
        { ko: "SCNU 지산학연 성과 페스티벌 Creative상", en: "Creative Award, SCNU Regional-Industry-Academia Festival" },
        { ko: "특허등록", en: "Patent registered" },
        { ko: "대한전기학회 학술대회 발표", en: "Presented at KIEE Conference" } ] },
    { year: "2022", yt: "a5ORaoE4YhU",
      title: { ko: "주파수 특성을 이용한 태양광 단선 검출기", en: "Solar PV Disconnection Detector Using Frequency Characteristics" },
      awards: [
        { ko: "SCNU 캡스톤디자인 대상", en: "Grand Prize, SCNU Capstone Design" },
        { ko: "KEPCO 국제발명특허대전 동상", en: "Bronze Prize, KEPCO International Invention & Patent Exhibition" },
        { ko: "대한전기학회 스마트에너지경진대회 장려상", en: "Honorable Mention, KIEE Smart Energy Competition" },
        { ko: "전남도지사상 특별상", en: "Special Award, Governor of Jeollanam-do" },
        { ko: "SCNU 산학연성과 페스티벌 H-Tech상", en: "H-Tech Award, SCNU Industry-Academia Festival" },
        { ko: "특허등록", en: "Patent registered" },
        { ko: "대한전기학회 학술대회 발표", en: "Presented at KIEE Conference" } ] },
    { year: "2021", yt: "zK6yBW_POvg",
      title: { ko: "전자장 원리를 활용한 철가루 시계 구현", en: "Iron-Filings Clock Based on Electromagnetic Field Principles" },
      awards: [
        { ko: "SCNU 캡스톤디자인 금상", en: "Gold Prize, SCNU Capstone Design" },
        { ko: "S해커톤경진대회 장려상", en: "Honorable Mention, S-Hackathon Competition" },
        { ko: "특허등록", en: "Patent registered" },
        { ko: "대한전기학회 학술대회 발표", en: "Presented at KIEE Conference" } ] },
    { year: "2020", yt: "V2HaFmPrj3k",
      title: { ko: "스마트 치즈 숙성고", en: "Smart Cheese Ripening Chamber" },
      awards: [
        { ko: "특허등록", en: "Patent registered" },
        { ko: "대한전기학회 학술대회 발표", en: "Presented at KIEE Conference" } ] },
    { year: "2020", yt: "X6d_5AW8GHM",
      title: { ko: "카메라와 초음파 센서를 이용한 농업 기계용 안전 센서", en: "Safety Sensor for Agricultural Machinery Using a Camera and Ultrasonic Sensors" },
      awards: [
        { ko: "SCNU 캡스톤디자인 대상", en: "Grand Prize, SCNU Capstone Design" },
        { ko: "특허등록", en: "Patent registered" },
        { ko: "대한전기학회 학술대회 발표", en: "Presented at KIEE Conference" } ] },
  ],

  /* ---------------- 갤러리 ----------------
     cat: conf(학술대회) | visit(방문·교류) | life(연구실 생활)
     d: 날짜(YYYY-MM), img: assets/img/gallery/ 아래 사진 목록(첫 장이 대표) — 아래는 예시 항목 */
  gallery: [
    { cat: "conf", d: "2026-10-29", title: { ko: "한국조명 · 전기설비학회 2026 추계학술대회 조명 · 전기설비 캡스톤디자인 경진대회 우수상", en: "Excellence Award, Lighting & Electrical Installation Capstone Design Competition, KIIEE 2026 Autumn Conference" }, desc: { ko: "학부연구생 팀(김준헌 · 김민준 · 서민재 · 진찬수)이 「전자기 유도 가열 원리와 온도 감응성 소재의 상변화를 활용한 미세플라스틱 포집 장치」로 우수상을 받았습니다. 지도교수: 김대경", en: "An undergraduate team (Jun-Heon Kim, Min-Jun Kim, Min-Jae Seo, Chan-Su Jin) received the Excellence Award for a microplastic collector using induction heating and the phase change of a temperature-sensitive material. Advisor: Prof. Dae-kyong Kim" }, tags: ["Award", "Capstone", "KIIEE", "Students"], img: ["kiiee-capstone-2026-1.jpg", "kiiee-capstone-2026-2.jpg", "kiiee-capstone-2026-3.jpg"] },
    { cat: "conf", d: "2026-12-11", title: { ko: "대한전기학회 광주 · 전남지회 2026 추계학술대회 논문상 최우수상", en: "Best Paper Award, KIEE Gwangju-Jeonnam Branch 2026 Autumn Conference" }, desc: { ko: "「2D FEM Analysis of Electric Machines from Hand-Drawn Sketches (SketchMax)」(김대경 · 최철웅 · 정태규 · 윤근영)로 최우수논문에 선정되어 논문상 최우수상을 받았습니다.", en: "Received the Best Paper Award for \"2D FEM Analysis of Electric Machines from Hand-Drawn Sketches (SketchMax)\" (Dae-kyong Kim, Cheol-Woong Choi, Tae-Gyu Jung, Geun-Young Yoon)." }, tags: ["Award", "KIEE", "SketchMax"], img: ["kiee-gwangju-jeonnam-2026-1.jpg", "kiee-gwangju-jeonnam-2026-2.jpg", "kiee-gwangju-jeonnam-2026-3.jpg", "kiee-gwangju-jeonnam-2026-4.jpg", "kiee-gwangju-jeonnam-2026-5.jpg"] },
    { cat: "life", d: "2026-09-09", title: { ko: "연구실 졸업생 조석환 대표(㈜티엠씨솔루션즈), 뉴스메이커에 소개", en: "Lab Alumnus Dr. Seok-Hwan Cho, CEO of TMC Solutions, Featured in NewsMaker" }, desc: { ko: "연구실 졸업생 조석환 박사가 대표로 있는 ㈜티엠씨솔루션즈가 국립순천대 기업협업센터(ICC)의 지원으로 태양광 단선 검출 기술에 전력 자동 차단 기능을 더한 통합 안전 시스템 시제품을 개발해, 4개월 만에 납품과 약 4,200만 원의 매출, 신규 채용 2명의 성과를 냈습니다. 김대경 교수가 전문가로 참여해 회로 설계와 제어 알고리즘 개선을 지원했습니다. (사진: 국립순천대, 뉴스메이커 2026.09.09)", en: "TMC Solutions, led by lab alumnus Dr. Seok-Hwan Cho, developed a prototype PV safety system that combines cable-fault detection with automatic power shutdown, supported by the Industry Collaboration Center (ICC) of Sunchon National University. Within four months it delivered the prototype, earned about KRW 42 million in sales and hired two people. Prof. Dae-kyong Kim supported the circuit design and control algorithm as the expert. (Photo: Sunchon National University, NewsMaker, 2026.09.09)" }, tags: ["Alumni", "Startup", "PV"], img: ["tmc-solutions-2026.jpg"], link: "http://www.newsmaker.or.kr/news/articleView.html?idxno=182210" },
    { cat: "life", d: "2026-12-22", title: { ko: "특강 「소방관이 본 대학 연구실 안전 - 전기·전자 연구실을 중심으로」", en: "Special Lecture \"University Laboratory Safety Seen by a Firefighter - Focusing on Electrical and Electronic Labs\"" }, desc: { ko: "광양소방서 강명원 과장을 모시고 공과대학 3호관 410호 에너지메카트로닉스 연구실에서 연구실 안전 특강을 열었습니다. 주관: 김대경 교수", en: "Director Myeong-won Kang of Gwangyang Fire Station gave a special lecture on laboratory safety in Room 410, Engineering Building 3, Energy Mechatronics Lab., Sunchon National University. Organizer: Prof. Dae-kyong Kim" }, tags: ["Lecture", "Safety"], img: ["safety-lecture-2026-1.jpg", "safety-lecture-2026-2.jpg", "safety-lecture-2026-3.jpg", "safety-lecture-2026-4.jpg", "safety-lecture-2026-5.jpg"] },
    { cat: "visit", d: "2026-10-22", title: { ko: "한양대학교 에너지변환시스템연구실 선후배님 방문", en: "Visit from Alumni of the Energy Conversion Systems Lab., Hanyang University" }, desc: { ko: "한양대학교 에너지변환시스템연구실 선후배님들이 국립순천대학교 에너지메카트로닉스연구실을 방문해 주셔서 즐거운 시간을 보냈습니다.", en: "Senior and junior alumni of the Energy Conversion Systems Lab. at Hanyang University visited the Energy Mechatronics Lab. at Sunchon National University, and we enjoyed a pleasant time together." }, tags: ["Hanyang", "Visit"], img: ["hanyang-visit-2026.jpg"] },
    { cat: "conf", d: "2026-10-23", title: { ko: "대한전기학회 전기기기 및 에너지변환시스템부문회 2026 추계학술대회 우수논문상", en: "Outstanding Paper Award, KIEE Electrical Machinery and Energy Conversion Systems Society 2026 Autumn Conference" }, desc: { ko: "「SiC MOSFET의 동작 특성을 고려한 DAB 컨버터의 데드타임 설계」(최철웅 · 정태규 · 김대경 · 고재섭)로 우수논문상을 받았습니다.", en: "Received the Outstanding Paper Award for \"Dead-Time Design of a DAB Converter Considering the Operating Characteristics of SiC MOSFETs\" (Cheol-Woong Choi, Tae-Gyu Jung, Dae-kyong Kim, Jae-Sub Ko)." }, tags: ["Award", "KIEE", "DAB"], img: ["kiee-emecs-2026-1.jpg", "kiee-emecs-2026-2.jpg"] },
    { cat: "conf", d: "2025-11-06", title: { ko: "한국조명 · 전기설비학회 추계학술대회 제14회 조명 · 전기설비 캡스톤디자인 경진대회 최우수상", en: "Grand Prize, 14th Lighting & Electrical Installation Capstone Design Competition, KIIEE Autumn Conference" }, desc: { ko: "롯데리조트 부여에서 열린 2025년 한국조명 · 전기설비학회 추계학술대회(11.5–7)에서 「색온도 스펙트럼과 태양광 스트링의 임피던스를 이용한 DC 아크 검출 및 차단 장치」로 최우수상을 받았습니다. 참가자: 박우준 · 제갈승신 · 장성훈 · 김희원 · 조계헌", en: "At the 2025 KIIEE Autumn Conference (Nov. 5–7, Lotte Resort Buyeo), a five-student team won the Grand Prize for a DC arc detection and interruption device using the color-temperature spectrum and the impedance of PV strings." }, tags: ["Award", "Capstone", "KIIEE", "DC Arc"], img: ["kiiee-capstone-2025-1.jpg", "kiiee-capstone-2025-2.jpg", "kiiee-capstone-2025-4.jpg"] },
    { cat: "conf", d: "2026-07-09", title: { ko: "대한전기학회 하계학술대회 제17회 스마트에너지 챌린지 장려상", en: "Honorable Mention, 17th Smart Energy Challenge, KIEE Summer Conference" }, desc: { ko: "학부연구생 팀(진찬수 · 김민준 · 김준헌 · 김태형 · 서민재 · 이태호)이 「소수력 발전 시스템에 전자기 유도 가열 장치를 추가한 열 · 전력 동시 생산 시스템」으로 장려상을 받았습니다. 지도교수: 김대경", en: "An undergraduate team (Chan-Su Jin, Min-Jun Kim, Jun-Heon Kim, Tae-Hyung Kim, Min-Jae Seo, Tae-Ho Lee) received an Honorable Mention for a combined heat and power system adding an induction heater to a small hydropower system. Advisor: Prof. Dae-kyong Kim" }, tags: ["Award", "KIEE", "Students"], img: ["smart-energy-challenge-2026-1.jpg", "smart-energy-challenge-2026-2.jpg", "smart-energy-challenge-2026-3.jpg"] },
    { cat: "life", d: "2025-07-25", title: { ko: "광주 · 전남발전협의회 2025년도 박사과정 장학생 선발 (최철웅)", en: "Gwangju-Jeonnam Development Council 2025 Doctoral Scholarship (Cheol-Woong Choi)" }, desc: { ko: "지역 발전에 기여할 고급 인재를 육성하는 광주 · 전남발전협의회 박사과정 장학생에 최철웅 박사과정생이 선발되어, 장학증서 수여 및 학술발표회에서 장학증서를 받았습니다.", en: "Ph.D. student Cheol-Woong Choi was selected as a doctoral scholar of the Gwangju-Jeonnam Development Council, which fosters talent for the region, and received his certificate at the scholarship ceremony and research presentation." }, tags: ["Scholarship", "Ph.D."], img: ["scholarship-2025-1.jpg", "scholarship-2025-2.jpg", "scholarship-2025-3.jpg"] },
    { cat: "conf", d: "2025-12", title: { ko: "2025 지역에너지 클러스터 인재양성 사업 성과교류회 — 전남도지사상 수상", en: "2025 Regional Energy Cluster Talent Program Showcase — Jeollanam-do Governor's Award" }, desc: { ko: "여수 호텔 JCS에서 열린 광주 · 전남 · 전북 · 충북 지역에너지 클러스터 인재양성 사업 참여대학 성과교류회에서 전기공학과 정태규 석사과정생이 전남도지사상을 수상했습니다. 김대경 교수는 국립순천대 과제책임자로 참여하고 있습니다. (사진: 베리타스알파, 2025.12.03)", en: "At the performance-sharing showcase of the Regional Energy Cluster Talent Development Program (Gwangju · Jeonnam · Jeonbuk · Chungbuk) held at Hotel JCS in Yeosu, M.S. student Tae-Gyu Jung received the Jeollanam-do Governor's Award. Prof. Dae-kyong Kim leads the program at SCNU. (Photo: Veritas Alpha, Dec. 3, 2025)" }, tags: ["Award", "Energy Cluster", "Yeosu"], img: ["jeonnam-governor-award-2025.jpg"] },
    { cat: "conf", d: "2026-10-04", title: { ko: "IEEE ECCE 2026 참가 및 논문 발표 (Vancouver, Canada)", en: "IEEE ECCE 2026 — Conference Attendance & Paper Presentations (Vancouver, Canada)" }, desc: { ko: "IEEE Energy Conversion Congress & Exposition (ECCE 2026, 10.4–8, Vancouver Convention Centre)에 참가하여 연구실 논문 3편을 포스터로 발표했습니다.", en: "Attended the IEEE Energy Conversion Congress & Exposition (ECCE 2026, Oct. 4–8, Vancouver Convention Centre) and presented three lab papers in the poster sessions." }, tags: ["IEEE ECCE", "Vancouver", "Poster"], img: ["ecce-2026-1.jpg", "ecce-2026-2.jpg", "ecce-2026-3.jpg", "ecce-2026-4.jpg", "ecce-2026-5.jpg", "ecce-2026-6.jpg", "ecce-2026-7.jpg"] },
    { cat: "visit", d: "2026-12-16", title: { ko: "Purdue University POWER Lab. 공동연구 업무협약(MOU) 체결식", en: "Joint Research MOU Signing with Purdue University POWER Lab." }, desc: { ko: "국립순천대학교 스마트에너지연구소와 Purdue University POWER Lab.이 공동연구 업무협약(MOU)을 체결했습니다. 스마트에너지연구소 소장 김대경 교수와 POWER Lab. Woongkul Lee 교수가 참석했으며, 글로벌 협력을 통한 이차전지 및 에너지·전력변환 연구 기반을 구축합니다.", en: "The Smart Energy Research Institute of Sunchon National University and the POWER Lab. of Purdue University signed a joint research MOU. Prof. Dae-kyong Kim (Director, Smart Energy Research Institute) and Prof. Woongkul Lee (POWER Lab.) attended, building a research foundation in secondary batteries and energy/power conversion through global collaboration." }, tags: ["MOU", "Purdue"], img: ["mou-purdue-2026.jpg"] },
    { cat: "visit", d: "2026-12-15", title: { ko: "Energy Boot Camp - AI Data Center Power Delivery from Grid to Chip", en: "Energy Boot Camp - AI Data Center Power Delivery from Grid to Chip" }, desc: { ko: "스마트에너지연구소 단기 비교과과정(대학 연구소 기반구축 지원사업 지원). 강사: Purdue University Woongkul Lee 교수, 주관: 김대경 교수. 12.15(화) · 12.16(수), 공과대학 1호관 137호, 전기공학 학사 · 석사 · 박사과정 대상.", en: "Smart Energy Research Institute short-term extracurricular course, supported by the University Research Institute Infrastructure Support Program. Instructor: Prof. Woongkul Lee (Purdue University); organizer: Prof. Dae-kyong Kim. Dec. 15-16, Room 137, Engineering Building 1, for B.S., M.S. and Ph.D. students in Electrical Engineering." }, tags: ["Boot Camp", "Purdue"], img: ["bootcamp-2026-1.jpg", "bootcamp-2026-2.jpg", "bootcamp-2026-3.jpg", "bootcamp-2026-4.jpg", "bootcamp-2026-5.jpg", "bootcamp-2026-6.jpg"] },
    { cat: "life", d: "2026-12-16", title: { ko: "종합설계 마지막 수업 후 모임", en: "Capstone Design Wrap-up Dinner" }, desc: { ko: "종합설계 수강 학생들과 마지막 수업을 마치고 즐거운 시간을 가졌습니다.", en: "After the final Capstone Design class, we enjoyed a pleasant evening together with the students." }, tags: ["Capstone", "Students"], img: ["capstone-last-class-2026.jpg"] },
    { cat: "life", d: "2026-12-15", title: { ko: "eMecha Lab 홈커밍 행사 2026", en: "eMecha Lab Homecoming Event 2026" }, desc: { ko: "2026년 홈커밍 행사에서 재학생, 졸업생, 협력 연구자가 함께 모여 교류하고 즐거운 시간을 보냈습니다.", en: "eMecha Lab hosted its 2026 Homecoming Event, bringing together current members, alumni, and collaborators for networking and community celebration." }, tags: ["Homecoming", "Networking"], img: ["homecoming-2026.jpg"] },
  ],

  /* ---------------- 수상 ---------------- */
  awardsPI: [
    { y: "2026", t: { ko: "대한전기학회 광주·전남지회 2026 추계학술대회 논문상 최우수상 (2D FEM Analysis of Electric Machines from Hand-Drawn Sketches (SketchMax))", en: "Best Paper Award, KIEE Gwangju-Jeonnam Branch 2026 Autumn Conference (2D FEM Analysis of Electric Machines from Hand-Drawn Sketches (SketchMax))" } },
    { y: "2026", t: { ko: "한국전자통신학회 2026 가을철종합학술대회 우수논문상 (경부하 손실 저감을 위한 Full Bridge 컨버터 제어 기법)", en: "Outstanding Paper Award, KIECS 2026 Fall Conference (Control Method of a Full-Bridge Converter for Light-Load Loss Reduction)" } },
    { y: "2026", t: { ko: "대한전기학회 전기기기 및 에너지변환시스템부문회 2026 추계학술대회 우수논문상 (SiC MOSFET의 동작 특성을 고려한 DAB 컨버터의 데드타임 설계)", en: "Outstanding Paper Award, KIEE Electrical Machinery and Energy Conversion Systems Society 2026 Autumn Conference (Dead-Time Design of a DAB Converter Considering SiC MOSFET Operating Characteristics)" } },
    { y: "2026", t: { ko: "한국전자통신학회 2026 봄철종합학술대회 우수논문상 (저일사량 조건에서 태양광 모듈 직·병렬 조합에 따른 P2H 시스템의 지역별 발전량 비교)", en: "Outstanding Paper Award, KIECS 2026 Spring Conference (Regional Generation Comparison of P2H Systems by Series-Parallel PV Module Combination under Low Irradiance)" } },
    { y: "2025", t: { ko: "국립순천대학교 총장 표창장, 기술이전 우수자", en: "Presidential Commendation, Sunchon National University — Excellence in Technology Transfer" } },
    { y: "2024", t: { ko: "중소벤처기업부 장관 표창장, 산학협력 부문", en: "Minister's Commendation, Ministry of SMEs and Startups — Industry-Academia Cooperation" } },
    { y: "2024", t: { ko: "국립순천대학교 총장 표창장, 산학협력 우수자", en: "Presidential Commendation, Sunchon National University — Excellence in Industry-Academia Cooperation" } },
    { y: "2024", t: { ko: "국립순천대학교 총장 표창장, 특허등록 실적 우수자", en: "Presidential Commendation, Sunchon National University — Excellence in Patent Registration" } },
    { y: "2009", t: { ko: "광주광역시장 표창장, 기업유치 부문", en: "Mayor's Commendation, Gwangju Metropolitan City — Business Attraction" } },
    { y: "2009", t: "IEEE INTELEC 2009 Outstanding Paper Award" },
    { y: "2007", t: "ICEMS 2007 Outstanding Paper Award" },
    { y: "2005", t: { ko: "삼성전자 연말종합포상, 대표이사 표창 / 연구개발부문 동상", en: "Samsung Electronics Annual Awards — CEO Commendation / Bronze Prize in R&D" } },
    { y: "2003", t: { ko: "삼성전자 회로제어전문가과정 우수과제상", en: "Samsung Electronics Circuit Control Expert Program — Best Project Award" } },
  ],
  awardsStudents: [
    { y: "2026", t: { ko: "한국조명전기설비학회 2026 추계학술대회 조명·전기설비 캡스톤디자인 경진대회 우수상", en: "Excellence Award, Lighting & Electrical Installation Capstone Design Competition, KIIEE 2026 Autumn Conference" } },
    { y: "2026", t: { ko: "대한전기학회 제17회 스마트에너지 챌린지 장려상", en: "Honorable Mention, 17th KIEE Smart Energy Challenge" } },
    { y: "2025", t: { ko: "한국조명전기설비학회 캡스톤디자인 경진대회 최우수상", en: "Grand Prize, Capstone Design Competition, Korean Institute of Illuminating and Electrical Installation Engineers" } },
    { y: "2022–2024", t: { ko: "국립순천대학교 캡스톤디자인 경진대회 대상 (3년 연속)", en: "Grand Prize, Sunchon National University Capstone Design Competition (3 consecutive years)" } },
    { y: "2024", t: { ko: "공학교육혁신센터 교내 캡스톤디자인 경진대회 대상", en: "Grand Prize, Campus Capstone Design Competition, Engineering Education Innovation Center" } },
    { y: "2024", t: { ko: "International Students Joint Capstone Design Project (i-CAPS) Competition 금상", en: "Gold Prize, International Students Joint Capstone Design Project (i-CAPS) Competition" } },
    { y: "2022–2024", t: { ko: "대한전기학회 스마트에너지 경진대회 장려상 · 금상", en: "Honorable Mention and Gold Prize, KIEE Smart Energy Competition" } },
    { y: "2024", t: { ko: "대한전기학회 지역혁신 신기술 아이디어 페스티벌 장려상", en: "Honorable Mention, KIEE Regional Innovation New Technology Idea Festival" } },
    { y: "2024", t: { ko: "한국산학협력학회 창의혁신 캡스톤디자인 경진대회 장려상", en: "Honorable Mention, Creative Innovation Capstone Design Competition, Korea Society of Industry-Academic Cooperation" } },
    { y: "2023", t: { ko: "제53회 대한전기학회, 한국동서발전사장상", en: "Korea East-West Power CEO Award, 53rd KIEE Conference" } },
    { y: "2019, 2022", t: { ko: "한국전력 주관 BIXPO 국제발명특허대전 대학생 부문 동상", en: "Bronze Prize (University Division), BIXPO International Invention & Patent Exhibition hosted by KEPCO" } },
  ],

  /* ---------------- 공동연구 (홈 「Co-Research」) ----------------
     group: industry | academia · logo: assets/img/partners/ (홈페이지 로고, 없으면 학교 로고) */
  coResearch: [
    { group: "industry", name: { ko: "㈜에니트", en: "ENIT Co., Ltd." }, logo: "assets/img/partners/enit.png", url: "https://enitt.co.kr/" },
    { group: "industry", name: { ko: "㈜티엠씨솔루션즈", en: "TMC Solutions Co., Ltd." }, logo: "assets/img/partners/tmc.png", url: "https://tmcsolutions.co.kr/" },
    { group: "industry", name: { ko: "㈜셀시스템", en: "SEL System Co., Ltd." }, logo: "assets/img/partners/selsystem.png", url: "http://selsystem.co.kr/main/main.php" },
    { group: "industry", name: { ko: "㈜더블유피", en: "WP Co., Ltd." }, logo: "assets/img/partners/wp.png", url: "http://www.wp-pv.com/" },
    { group: "industry", name: { ko: "㈜에스알이엔지", en: "SRENG Co., Ltd." }, logo: "assets/img/partners/sreng.png", url: "http://www.sreng.kr/main" },
    { group: "industry", name: { ko: "㈜엘시스", en: "ELSYS Co., Ltd." }, logo: "assets/img/partners/elsys.png", url: "https://www.elsys.kr/" },
    { group: "academia", name: "Purdue POWER Lab.", sub: { ko: "퍼듀대학교 · Prof. Woongkul Lee", en: "Purdue University · Prof. Woongkul Lee" }, logo: "assets/img/partners/purdue-power.png", url: "https://mattwklee.github.io/" },
    { group: "academia", name: "Electric Propulsion System Laboratory", sub: { ko: "전남대학교 · Prof. Yong-min You", en: "Chonnam National University · Prof. Yong-min You" }, logo: "assets/img/partners/jnu-epsl.png", url: "https://sites.google.com/view/epsl-jnu" },
    { group: "academia", name: "Future Intelligence System Lab.", sub: { ko: "상명대학교 · Prof. Soo-Whang Baek", en: "Sangmyung University · Prof. Soo-Whang Baek" }, logo: "assets/img/partners/smu.svg", url: "https://sites.google.com/view/smufisl/home" },
    { group: "academia", name: "Electric Driven System LAB", sub: { ko: "국립금오공과대학교 · Prof. Kyu-Yun Hwang", en: "Kumoh National Institute of Technology · Prof. Kyu-Yun Hwang" }, logo: "assets/img/partners/kit-edslab.png", url: "https://sites.google.com/view/edslab/home" },
    { group: "academia", name: "Electro Magnetic Energy Conversion Lab.", sub: { ko: "국립군산대학교 · Prof. Byung-Taek Kim", en: "Kunsan National University · Prof. Byung-Taek Kim" }, logo: "assets/img/partners/kunsan-emec.png", url: "https://sites.google.com/view/ksnu-emec" },
    { group: "academia", name: "Electric Machines Lab.", sub: { ko: "국립부경대학교 · Prof. Kyung-il Woo", en: "Pukyong National University · Prof. Kyung-il Woo" }, logo: "assets/img/partners/pknu.png", url: "https://electric-eng.pknu.ac.kr/electric-eng/4092" },
    { group: "academia", name: "Advanced Control of Electric Energy Lab.", sub: { ko: "전북대학교 · Prof. Jae Suk Lee", en: "Jeonbuk National University · Prof. Jae Suk Lee" }, logo: "assets/img/partners/jbnu-ace.svg", url: "https://sites.google.com/view/e-drive-system-lab/ace" },
  ],

  /* ---------------- 뉴스 ----------------
     type: publication | award | people | grant | patent */
  news: [
    { date: "2026.12", type: "award", link: "gallery.html", text: { ko: "대한전기학회 광주·전남지회 2026 추계학술대회 논문상 최우수상 (12.11) — 2D FEM Analysis of Electric Machines from Hand-Drawn Sketches (SketchMax) (김대경·최철웅·정태규·윤근영)", en: "Best Paper Award, KIEE Gwangju-Jeonnam Branch 2026 Autumn Conference (Dec. 11) — 2D FEM Analysis of Electric Machines from Hand-Drawn Sketches (SketchMax) (Dae-kyong Kim, Cheol-Woong Choi, Tae-Gyu Jung, Geun-Young Yoon)" } },
    { date: "2026.09", type: "people", link: "http://www.newsmaker.or.kr/news/articleView.html?idxno=182210", text: { ko: "연구실 졸업생 조석환 대표의 ㈜티엠씨솔루션즈, 뉴스메이커에 소개 (09.09) — 태양광 단선 검출과 전력 자동 차단을 결합한 통합 안전 시스템을 4개월 만에 사업화, 김대경 교수 기술 지원", en: "TMC Solutions, led by lab alumnus Dr. Seok-Hwan Cho, featured in NewsMaker (Sep. 9) — PV safety system combining cable-fault detection and automatic power shutdown commercialized in four months, with technical support from Prof. Dae-kyong Kim" } },
    { date: "2026.12", type: "teaching", link: "gallery.html", text: { ko: "비교과과정 특강 「소방관이 본 대학 연구실 안전 - 전기·전자 연구실을 중심으로」 (강사: 광양소방서 강명원 과장) — 12.22(화) 10:30~11:30, 공과대학 3호관 410호 에너지메카트로닉스 연구실", en: "Extracurricular special lecture \"University Laboratory Safety Seen by a Firefighter - Focusing on Electrical and Electronic Labs\" (Director Myeong-won Kang, Gwangyang Fire Station) — Tue, Dec 22, 10:30–11:30, Room 410, Engineering Building 3" } },
    { date: "2026.10", type: "conference", link: "gallery.html", text: { ko: "IEEE ECCE 2026 논문 3편 발표 (PSFB 경부하 효율 향상, PV MPPT 입력 커패시터 영향, 도서지역 UAM 물류 에너지·비용 분석)", en: "Three papers presented at IEEE ECCE 2026 (PSFB light-load efficiency, input-capacitor effect on PV MPPT, and UAM logistics energy and cost analysis for island regions)" } },
    { date: "2026.12", type: "people", link: "gallery.html", text: { ko: "종합설계 학생들과 마지막 수업 후 종강 기념 저녁 식사 (12.16) — 즐거운 시간을 가졌습니다", en: "Capstone Design wrap-up dinner (Dec. 16) — after the final class, we enjoyed a pleasant evening together with the students" } },
    { date: "2026.12", type: "people", link: "gallery.html", text: { ko: "2026 홈커밍 행사 개최 (12.15) — 재학생 · 졸업생 · 협력 연구자가 함께 모여 교류하고 연구실 공동체를 축하하는 시간을 가졌습니다", en: "eMecha Lab hosted its 2026 Homecoming Event (Dec. 15), bringing together current members, alumni, and collaborators for networking and community celebration" } },
    { date: "2026.12", type: "grant", link: "gallery.html", text: { ko: "국립순천대학교 스마트에너지연구소 – Purdue University POWER Lab. 공동연구 업무협약(MOU) 체결 (12.16) — 스마트에너지연구소 소장 김대경 교수, POWER Lab. Woongkul Lee 교수. 글로벌 협력을 통한 이차전지 및 에너지·전력변환 연구 기반 구축", en: "Joint research MOU signed between the Smart Energy Research Institute, Sunchon National University and the POWER Lab., Purdue University (Dec. 16) — Prof. Dae-kyong Kim (Director) and Prof. Woongkul Lee. Building a research foundation in secondary batteries and energy/power conversion through global collaboration" } },
    { date: "2026.12", type: "publication", link: "https://github.com/energy-mecha/-ieee-peec-writer", text: { ko: "IEEE 논문 작성 · 교정용 Claude Code 스킬 「ieee-peec-writer」 GitHub 공개 — IEEE TPEL · TIE · TEC · TMAG · TIA · TTE 저널 스타일에 맞춘 초안 작성, AI 문체 교정, 투고 전 점검", en: "Released the Claude Code skill \"ieee-peec-writer\" on GitHub — drafting, de-AI editing and pre-submission checks for IEEE TPEL, TIE, TEC, TMAG, TIA and TTE papers" } },
    { date: "2026.12", type: "people", link: "sketchmax.html", text: { ko: "김대경 교수, 「2D FEM Analysis of Electric Machines from Hand-Drawn Sketches (SketchMax)」 구두 발표 — 2026년도 국립순천대학교 공업기술연구소 주관 연구성과 발표대회(12.10) · 2026년도 광주·전남지역 전기 관련 학회 추계학술대회(12.11)", en: "Prof. Dae-kyong Kim gave oral presentations on \"2D FEM Analysis of Electric Machines from Hand-Drawn Sketches (SketchMax)\" at the 2026 Research Achievement Presentation hosted by the Industrial Technology Research Institute, Sunchon National University (Dec 10) and the 2026 Autumn Conference of Electrical Societies in the Gwangju–Jeonnam Region (Dec 11)" } },
    { date: "2026.12", type: "teaching", link: "gallery.html", text: { ko: "비교과과정 「Energy Boot Camp - AI Data Center Power Delivery from Grid to Chip」 개설 (강사: Purdue University Woongkul Lee 교수) — 12.15(화)·12.16(수) 14:00~18:00, 공과대학 1호관 137호", en: "Extracurricular course \"Energy Boot Camp - AI Data Center Power Delivery from Grid to Chip\" (instructor: Prof. Woongkul Lee, Purdue University) — Tue, Dec 15 & Wed, Dec 16, 14:00–18:00, Room 137, Engineering Building 1" } },
    { date: "2026.12", type: "teaching", link: "teaching.html#extracurricular-programs", text: { ko: "비교과과정 「Lab-Volt를 활용한 동기발전기 및 유도전동기 실습」(지원 : 초광역 성장엔진 인재육성사업) 운영 — 1차 12.04(금)·2차 12.11(금) 11:00~15:00", en: "Extracurricular program \"Hands-on Training on Synchronous Generators and Induction Motors with Lab-Volt\" (supported by the Mega-Regional Growth Engine Talent Development Project) — Fri, Dec 4 & Fri, Dec 11, 11:00–15:00" } },
    { date: "2026.11", type: "teaching", link: "sketchmax.html", text: { ko: "연구실 개발 프로그램 「SketchMax」 소개 페이지 게시 — 손그림 단면 스케치를 AI로 읽어 PMSM · 직류전동기 · 동기기 · 유도전동기 · 변압기 · 축방향 자속 전동기를 2D FEM으로 해석하는 교육 · 설계용 프로그램", en: "New page for SketchMax, developed in our lab — education and design software that reads hand-drawn cross-section sketches with AI and analyzes PMSMs, DC motors, synchronous machines, induction motors, transformers and axial-flux motors by 2D FEM" } },
    { date: "2026.11", type: "teaching", link: "teaching.html#extracurricular-programs", text: { ko: "비교과과정 「자기장 해석 프로그램을 이용한 에너지변환기기 교육」(지원:앵커사업) 운영 (강사: 순천제일대학교 박용운 교수) — 자계 원리 및 특성 해석(11.06·11.13), 회전기기(유도전동기)의 특성 해석(11.20·11.27), 실습 교재 공개", en: "Extracurricular program \"Energy Conversion Machines Training with Magnetic Field Analysis Software\" (supported by the ANCHOR Project; instructor: Prof. Young-Un Park, Suncheon Jeil College) — magnetic field principles (Nov 6 & 13) and induction motor analysis (Nov 20 & 27); workbooks now online" } },
    { date: "2026.11", type: "patent", link: "publications.html#pt", text: { ko: "「국립순천대학교 에너지메카트로닉스연구실 전략기술포트폴리오」 발간 — 스마트 전력변환 · 신재생 고장진단 대표 특허기술 8건과 등록특허 38건을 소개합니다 (PDF 보기·다운로드)", en: "Published the lab's Strategic Technology Portfolio — 8 flagship patented technologies and all 38 registered patents in smart power conversion and renewable-energy fault diagnosis (view or download the PDF)" } },
    { date: "2026.10", type: "award", link: "awards.html", text: { ko: "한국전자통신학회 2026 가을철종합학술대회 우수논문상 — 경부하 손실 저감을 위한 Full Bridge 컨버터 제어 기법 (정태규·최철웅·김대경)", en: "Outstanding Paper Award, KIECS 2026 Fall Conference — Control Method of a Full-Bridge Converter for Light-Load Loss Reduction (Tae-Gyu Jung, Cheol-Woong Choi, Dae-kyong Kim)" } },
    { date: "2026.10", type: "award", link: "awards.html", text: { ko: "학부생 팀, 한국조명전기설비학회 추계학술대회 조명·전기설비 캡스톤디자인 경진대회 우수상 — 전자기 유도 가열 원리와 온도 감응성 소재의 상변화를 활용한 미세플라스틱 포집 장치", en: "Undergraduate team won the Excellence Award at the KIIEE Autumn Conference Capstone Design Competition — Microplastic collector using induction heating and phase change of a temperature-sensitive material" } },
    { date: "2026.10", type: "award", link: "awards.html", text: { ko: "대한전기학회 전기기기 및 에너지변환시스템부문회 추계학술대회 우수논문상 — SiC MOSFET의 동작 특성을 고려한 DAB 컨버터의 데드타임 설계 (최철웅·정태규·김대경)", en: "Outstanding Paper Award, KIEE Electrical Machinery and Energy Conversion Systems Society Autumn Conference — Dead-Time Design of a DAB Converter Considering SiC MOSFET Operating Characteristics (Cheol-Woong Choi, Tae-Gyu Jung, Dae-kyong Kim)" } },
    { date: "2026.10", type: "patent", text: { ko: "특허 3건 등록: 색온도를 이용한 DC 아크 검출 및 전원 차단장치, SiC-MOSFET 기생 커패시턴스를 고려한 DAB 변환기 보상 시스템, 태양광 모듈 MPPT 직병렬연결 방법", en: "Three patents registered: DC arc detection and power cut-off using color temperature, a DAB converter compensation system considering SiC-MOSFET parasitic capacitance, and a PV series-parallel connection method for MPPT" } },
    { date: "2026.10", type: "conference", text: { ko: "대한전기학회 전기기기 및 에너지변환시스템부문회 추계학술대회 논문 3편 발표 (DAB 데드타임 설계, 동기정류기 제어 등)", en: "Three papers presented at the KIEE EMECS Autumn Conference (DAB dead-time design, synchronous rectifier control, and more)" } },
    { date: "2026.09", type: "patent", text: { ko: "특허 등록: 누설인덕턴스 전류변화를 이용한 DAB 컨버터의 제어 시스템 및 방법 (㈜에니트 공동특허)", en: "Patent registered: Control system and method of DAB converter using leakage inductance current change (joint patent with ENIT Co., Ltd.)" } },
    { date: "2026.07", type: "award", link: "awards.html", text: { ko: "학부생 팀, 대한전기학회 제17회 스마트에너지 챌린지 장려상 — 소수력 발전 시스템에 전자기 유도 가열 장치를 추가한 열·전력 동시 생산 시스템", en: "Undergraduate team won an Honorable Mention at the 17th KIEE Smart Energy Challenge — Combined heat and power system adding an induction heater to a small hydropower system" } },
    { date: "2026.07", type: "conference", text: { ko: "대한전기학회 하계학술대회 논문 3편 발표 (SiC MOSFET 유효 출력 커패시턴스, PV MPPT 입력커패시터 영향 등)", en: "Three papers presented at the KIEE Summer Conference (SiC MOSFET effective output capacitance, input-capacitor effect on PV MPPT, and more)" } },
    { date: "2026.07", type: "patent", text: { ko: "특허 등록: 자동 급수와 가습 기능을 추가한 식물 재배 방법 및 장치", en: "Patent registered: Method and apparatus for growing plants with automatic water supply and humidification" } },
    { date: "2026.06", type: "award", link: "awards.html", text: { ko: "한국전자통신학회 2026 봄철종합학술대회 우수논문상 — 저일사량 조건에서 태양광 모듈 직·병렬 조합에 따른 P2H 시스템의 지역별 발전량 비교 (장국태·최철웅·정태규·김대경)", en: "Outstanding Paper Award, KIECS 2026 Spring Conference — Regional Generation Comparison of P2H Systems by Series-Parallel PV Module Combination under Low Irradiance (Kuk-Tai Jang, Cheol-Woong Choi, Tae-Gyu Jung, Dae-kyong Kim)" } },
    { date: "2026.04", type: "patent", text: { ko: "특허 등록: 누설 인덕턴스 가변이 가능한 에너지 변환 장치 및 변환 방법", en: "Patent registered: Energy conversion device with variable leakage inductance and conversion method" } },
    { date: "2026.02", type: "publication", text: { ko: "한국전자통신학회논문지(KCI) 논문 3편 게재 (SVG 무효전력 보상, 도서지역 UAM 시뮬레이션, PSFB 동기정류기)", en: "Three papers published in the Journal of the Korea Institute of Electronic Communication Sciences (KCI): SVG reactive power compensation, island UAM simulation, and PSFB synchronous rectification" } },
    { date: "2026.02", type: "people", text: { ko: "연구실 출신 ㈜티엠씨솔루션즈 조석환 대표 박사 졸업 (연구실 출신 두 번째 창업, 2022년)", en: "Dr. Seok-Hwan Cho, CEO of TMC Solutions Co., Ltd., received his Ph.D. (the lab's second startup, founded 2022)" } },
    { date: "2026.02", type: "patent", text: { ko: "특허 등록: 가돌리늄 보조 개폐 장치를 포함하는 화재 감시 시스템", en: "Patent registered: Fire monitoring system with a gadolinium-based auxiliary switching device" } },
    { date: "2026.01", type: "patent", text: { ko: "특허 등록: 온도 변화에 따라 자기적 특성이 변하는 가돌리늄을 이용한 리드스위치", en: "Patent registered: Reed switch using gadolinium whose magnetic properties change with temperature" } },
    { date: "2025.12", type: "patent", text: { ko: "특허 등록: 누설인덕턴스 전류 변화를 이용한 DAB 컨버터 내부 자성부품 파라미터 계산 시스템 (㈜에니트 공동특허)", en: "Patent registered: System for calculating magnetic-component parameters inside a DAB converter using leakage inductance current change (joint patent with ENIT Co., Ltd.)" } },
    { date: "2025.12", type: "patent", text: { ko: "특허 등록: 태양광 단선 검출기 및 이를 이용한 검출 방법", en: "Patent registered: Solar PV disconnection detector and detection method" } },
    { date: "2025.10", type: "conference", text: { ko: "IEEE ECCE 2025 논문 3편 발표 (DAB 위상각 보상, 재구성형 PV 어레이 P2H 등)", en: "Three papers presented at IEEE ECCE 2025 (DAB phase-shift compensation, reconfigurable PV array for P2H, and more)" } },
    { date: "2025.10", type: "conference", text: "IEEE IECON 2025 — Current Calculation Method for PV System using Capacitor Voltage Characteristics" },
    { date: "2025.08", type: "people", text: { ko: "연구실 출신 ㈜에니트 기송도 대표 박사 졸업 (연구실 출신 첫 창업, 2018년)", en: "Dr. Song-Do Ki, CEO of ENIT Co., Ltd., received his Ph.D. (the lab's first startup, founded 2018)" } },
    { date: "2025", type: "people", text: { ko: "연구실 출신 박용운 박사 순천제일대학교 전기자동화과 교수 임용", en: "Lab alumnus Dr. Young-Un Park appointed Professor at Suncheon Jeil College, Dept. of Electrical Automation" } },
    { date: "2025", type: "award", text: { ko: "김대경 교수, 국립순천대학교 총장 표창 (기술이전 우수자)", en: "Prof. Dae-kyong Kim received the SCNU Presidential Commendation (Excellence in Technology Transfer)" } },
    { date: "2025", type: "award", text: { ko: "한국조명전기설비학회 캡스톤디자인 경진대회 최우수상", en: "Grand Prize at the KIIEE Capstone Design Competition" } },
    { date: "2025.06", type: "publication", text: { ko: "Energies (SCIE) 게재 — PV Module Configurations in a Fixed-Load P2H System Considering Regional and Seasonal Solar Irradiance in Korea", en: "Published in Energies (SCIE) — PV Module Configurations in a Fixed-Load P2H System Considering Regional and Seasonal Solar Irradiance in Korea" } },
    { date: "2025.05", type: "patent", text: { ko: "특허 등록: DAB 컨버터에 사용되는 변압기의 변압비와 누설 인덕턴스 추정 시스템", en: "Patent registered: System for estimating turns ratio and leakage inductance of transformers in DAB converters" } },
    { date: "2025.05", type: "grant", text: { ko: "스마트 전력시스템 연계 에너지기술공유 교육 플랫폼 구축 사업 참여 (한국에너지기술평가원)", en: "Joined the KETEP project on an energy-technology sharing education platform linked to smart power systems" } },
    { date: "2025.02", type: "publication", text: { ko: "Energies (SCIE) 게재 — A Novel Structure of Variable Inductance HF Transformer for Power Level Enhancement in DAB Converters", en: "Published in Energies (SCIE) — A Novel Structure of Variable Inductance HF Transformer for Power Level Enhancement in DAB Converters" } },
    { date: "2024", type: "award", text: { ko: "김대경 교수, 중소벤처기업부 장관 표창 (산학협력 부문)", en: "Prof. Dae-kyong Kim received the Minister's Commendation, Ministry of SMEs and Startups (Industry-Academia Cooperation)" } },
    { date: "2024", type: "people", text: { ko: "연구교수 고재섭 박사 국립강릉원주대학교 전기공학과 교수 임용", en: "Research Professor Dr. Jae-Sub Ko appointed Professor at Gangneung-Wonju National University, Dept. of Electrical Engineering" } },
    { date: "2024", type: "award", text: { ko: "i-CAPS Competition 금상 · 교내 캡스톤디자인 경진대회 대상 (3년 연속)", en: "Gold Prize at i-CAPS Competition · Grand Prize at the campus Capstone Design Competition (3 consecutive years)" } },
    { date: "2024.10", type: "publication", text: { ko: "Energies (SCIE) 게재 — Current-Sensorless Method for Photovoltaic System Using Capacitor Charging Characteristics", en: "Published in Energies (SCIE) — Current-Sensorless Method for Photovoltaic System Using Capacitor Charging Characteristics" } },
    { date: "2024.01", type: "publication", text: { ko: "IEEE Access (SCIE) 게재 — Novel Phase Shift Angle Compensation Method of DAB Converter Considering Parasitic Capacitance of SiC MOSFET", en: "Published in IEEE Access (SCIE) — Novel Phase Shift Angle Compensation Method of DAB Converter Considering Parasitic Capacitance of SiC MOSFET" } },
  ],

  /* ---------------- 연구과제 영문명 ----------------
     data.js(엑셀 자동 생성)의 과제명/기관명은 한국어입니다.
     영어 화면에서 보여줄 이름을 "한국어 이름": "English name" 으로 추가하세요. 없으면 한국어 그대로 표시됩니다. */
  projectsEn: {
    "AI중심대학": "AI-Centered University Program",
    "초광역 성장엔진 인재양성": "Mega-Regional Growth Engine Talent Development Program",
    "글로벌 협력을 통한 이차전지 및 에너지 전력변환 연구 기반 구축(대학연구소기반 구축사업)": "Building a Research Base for Secondary Batteries and Energy Power Conversion through Global Cooperation (University Research Institute Infrastructure Support Program)",
    "드론향 배터리 스왑 스테이션(BSS)의 배터리 충전제어 기술개발": "Battery Charging Control for Drone Battery Swap Stations (BSS)",
    "스마트팜 단지 내 e-DAS 송전선로 모니터링 시스템 기술개발": "e-DAS Power Line Monitoring System for Smart Farm Complexes",
    "드론 배터리 스왑 스테이션(BSS) 및 CSMS 기반 드론 운용 인프라 개발": "Drone Operation Infrastructure Based on Battery Swap Stations (BSS) and CSMS",
    "풀브릿지 DC-DC 컨버터 경부하 효율 개선을 위한 제어 기술 개발": "Control Techniques for Improving Light-Load Efficiency of Full-Bridge DC-DC Converters",
    "스마트 전력시스템 연계 에너지기술공유 교육 플랫폼 구축을 통한 고급인력 양성": "Advanced Workforce Training through an Energy-Technology Sharing Education Platform Linked to Smart Power Systems",
    "SW중심대학(국립순천대학교)": "Software-Centered University Program (Sunchon National University)",
    "광주·전남지역에너지 클러스터 인재양성": "Gwangju–Jeonnam Regional Energy Cluster Workforce Development",
    "환경조건을 고려한 P2H 시스템 구성 방법 및 제어 방법에 따른 국내 지역별, 계절별 경제성 분석": "Regional and Seasonal Economic Analysis of P2H System Configuration and Control Methods Considering Environmental Conditions in Korea",
    "스마트전력변환기 특성 분석 및 고장진단": "Characteristic Analysis and Fault Diagnosis of Smart Power Converters",
    "PV 시스템의 기생커패시턴스를 이용한 휴대형 단선위치 검출 장비 실용화 개발": "Commercialization of a Portable Disconnection-Location Detector Using the Parasitic Capacitance of PV Systems",
    "BI(BA) PV 안전 및 자산관리를 위한 Sentinel System & Cloud Analytics System 개발": "Sentinel System & Cloud Analytics System for BI(BA) PV Safety and Asset Management",
    "시뮬레이션을 통한 TAB 컨버터의 SPS 및 DPS 제어 비교 연구": "Simulation-Based Comparison of SPS and DPS Control for TAB Converters",
    "실증 데이터 분석 및 활용 전략 수립": "Field Data Analysis and Utilization Strategy",
    "Solar PV Analyzer 실증 및 데이터 분석": "Solar PV Analyzer Field Demonstration and Data Analysis",
    "이동형 융합기기용 전원시스템 고안전성 평가기반 구축사업": "High-Safety Evaluation Infrastructure for Power Systems of Mobile Convergence Devices",
    "4차 산업혁명 혁신선도대학 사업": "Leading University Program for the Fourth Industrial Revolution",
    "멀티펄스 전자기파를 이용한 태양광 솔라 디렉터 개발": "Solar Director for PV Systems Using Multi-Pulse Electromagnetic Waves",
    "수소연료전지시스템의 셀 고장진단 및 모니터링 선행기술조사": "Prior-Art Study on Cell Fault Diagnosis and Monitoring of Hydrogen Fuel Cell Systems",
    "분산전원에 사용되는 50kVA급 전력변환기용 일체형 변압기·리액터의 최적화 설계기술 개발": "Optimal Design of Integrated Transformer/Reactor for 50 kVA Power Converters in Distributed Generation",
    "농축산용 신재생에너지 표준화 센터 지원사업": "Renewable Energy Standardization Center for Agriculture and Livestock",
    "대전력 고주파 변압기의 성능향상을 위한 최적화 설계 및 온도해석": "Optimal Design and Thermal Analysis for Performance Enhancement of High-Power High-Frequency Transformers",
    "Smart Campus 구축을 통한 에너지 신사업 실증": "Demonstration of New Energy Business through a Smart Campus",
    "영구자석형 전동기의 코깅토크 저감을 위한 Sloping 노치의 최적설계에 관한 연구": "Optimal Design of Sloping Notches for Cogging Torque Reduction in Permanent Magnet Motors",
    "지역산업을 연계한 창조형에너지자동화설비 인재양성사업단": "Creative Energy Automation Workforce Program Linked to Regional Industry",
    "저낙차 소수력 발전용 30kW급 gearless 모듈형 다극 영구자석 발전기 개발": "30 kW Gearless Modular Multi-Pole PM Generator for Low-Head Small Hydropower",
    "선박용 3kW급 직류전원 시스템 개발": "3 kW DC Power System for Ships",
    "전력선 통신 기반의 다채널 HD급 멀티미디어 송수신 시스템 개발": "Multi-Channel HD Multimedia Transceiver System Based on Power Line Communication",
    "전동식 공기압축기용 모터제어기에 관한 기초연구": "Basic Study on Motor Controllers for Electric Air Compressors",
  },
  agencyEn: {
    "과기정통부": "MSIT",
    "국립대학육성사업(국립순천대학교)": "National University Development Project (Sunchon National University)",
    "글로컬대학30사업(국립순천대학교)": "Glocal University 30 (Sunchon National University)",
    "앵커사업(국립순천대학교)": "Anchor Project (Sunchon National University)",
    "한국에너지기술평가원": "KETEP",
    "정보통신기획평가원": "IITP",
    "순천대학교": "Sunchon National University",
    "일반기업체": "Industry",
    "전남대학교산학협력단": "Chonnam National University",
    "중소기업기술정보진흥원": "TIPA",
    "한국산업기술진흥원": "KIAT",
    "한국연구재단": "NRF",
    "한국연구재단, 교육부": "NRF, Ministry of Education",
    "전남테크노파크": "Jeonnam Technopark",
    "한국전력공사": "KEPCO",
    "교육부": "Ministry of Education",
    "산업통상자원부": "MOTIE",
  },

  /* 특허 탭의 「기술분야별」 보기: 등록번호 앞 7자리로 분류합니다.
     새 특허가 생기면 알맞은 세부기술의 목록에 번호를 추가하세요. (없으면 「미분류」로 표시) */
  patentFields: [
    { name: { ko: "전력변환", en: "Power Conversion" }, subs: [
      { name: { ko: "DAB 위상각 보상 제어", en: "DAB phase-shift compensation" }, nos: ["2745924", "3033031"] },
      { name: { ko: "DAB 파라미터 추정·제어", en: "DAB parameter estimation" }, nos: ["2815838", "2902142", "3018949"] },
      { name: { ko: "다중포트(TAB) 컨버터", en: "Multi-port (TAB) converter" }, nos: ["2732670"] },
    ] },
    { name: { ko: "자성부품", en: "Magnetics" }, subs: [
      { name: { ko: "가변 누설인덕턴스 변압기", en: "Variable-leakage transformer" }, nos: ["2790915", "2954804", "2455751", "2455726"] },
      { name: { ko: "변압기 구조·해석", en: "Transformer structure & analysis" }, nos: ["2497961", "2497969", "2131584", "2139004", "2136026"] },
    ] },
    { name: { ko: "태양광 운전·진단", en: "PV Operation & Diagnostics" }, subs: [
      { name: { ko: "PV 단선 위치 검출", en: "PV disconnection location" }, nos: ["2480168", "2508632", "2518017", "2518018", "2898838"] },
      { name: { ko: "PV 직병렬 재구성 MPPT", en: "Reconfigurable PV MPPT" }, nos: ["2626309", "3038569"] },
    ] },
    { name: { ko: "전기안전", en: "Electrical Safety" }, subs: [
      { name: { ko: "DC 아크 검출·차단", en: "DC arc detection" }, nos: ["3038560"] },
      { name: { ko: "가돌리늄 Fail-safe 화재감시", en: "Gadolinium fail-safe fire monitoring" }, nos: ["2915006", "2934326"] },
    ] },
    { name: { ko: "융합응용", en: "Convergence Applications" }, subs: [
      { name: { ko: "스마트팜·식품", en: "Smart farm & food" }, nos: ["1586544", "2992641", "2483166", "2545886", "2545890"] },
      { name: { ko: "농기계 안전", en: "Farm-machinery safety" }, nos: ["2460083", "2494578"] },
      { name: { ko: "생활가전·기타", en: "Home appliances & others" }, nos: ["2213544", "2213537", "2213550", "2040390", "2658718", "2654599"] },
    ] },
  ],
};
