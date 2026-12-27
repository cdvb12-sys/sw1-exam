/* 벼락치기 · 암기 탭. 기존 sw1_* 저장값은 읽기만 하고, 새 기록은 sw1ui_* 키에 둔다. */
(function () {
  'use strict';
  var root = document.getElementById('cramRoot');
  if (!root) return;

  var VIDEO = 'https://www.youtube.com/watch?list=PLmluSFbl-9xkylmgoIQidd_ZkxzoavhlZ&v=';
  /* 주제는 "어쌤의 암기도우미" 재생목록 순서를 참고했고, 내용과 암기 단서는 따로 정리한 것이다. */
  var CARDS = [
    ['p0nJSg9Kr7A', '인행사', '에릭슨 심리사회적 8단계 (위기 → 강점)', ['신뢰 대 불신 → 희망', '자율 대 수치·의심 → 의지', '주도 대 죄책감 → 목적', '근면 대 열등감 → 능력', '정체감 대 역할혼란 → 성실', '친밀 대 고립 → 사랑', '생산 대 침체 → 배려', '통합 대 절망 → 지혜'], '강점 앞글자: 희·의·목·능·성·사·배·지'],
    ['bY_OM73ZcoM', '인행사', '퀴블러-로스 임종 5단계', ['부정', '분노', '타협', '우울', '수용'], '부·분·타·우·수'],
    ['uv9qJwEAp5Y', '조사론', '내적타당도를 해치는 내재적 요인', ['성숙(시간이 지나며 자람)', '우연한 사건(역사)', '검사효과', '도구요인', '통계적 회귀', '선택 편향', '실험대상 탈락', '모방(개입의 확산)', '인과관계 방향의 모호함'], '"처치 말고 다른 것이 결과를 바꿨나?"를 묻는 목록'],
    ['ChUQLpFs_D8', '실천론', '로웬버그·돌고프 윤리원칙 우선순위', ['1. 생명보호', '2. 평등과 불평등', '3. 자율과 자유', '4. 최소손실', '5. 삶의 질', '6. 사생활·비밀보장', '7. 진실성과 정보공개'], '생·평·자·최·삶·사·진'],
    ['xFccThCHtJ8', '실천론', '펄먼의 4P와 6P', ['4P: 사람(person)', '문제(problem)', '장소(place)', '과정(process)', '+ 전문가(professional)', '+ 제공(provision)'], '사·문·장·과 + 전·제'],
    ['fPY4XyV43tQ', '실천기술', '심리사회모델의 직접적 개입', ['지지', '직접적 영향(조언·제안)', '탐색-기술-환기', '인간-상황에 대한 고찰', '유형-역동에 대한 고찰', '발달적 고찰'], '지·직·탐·인·유·발'],
    ['usYuMIPUjxE', '실천기술', '과제중심모델의 특성과 과정', ['단기(시간제한)', '구조화된 접근', '클라이언트가 인식한 문제 중심', '합의한 과제 수행', '현재에 초점', '과정: 시작 → 문제규명 → 계약 → 실행 → 종결'], '짧고, 구조적이고, 지금, 합의한 과제'],
    ['tu9ctxbnVEM', '지역사회', '지역사회개발에서 사회복지사 역할(로스)', ['안내자', '조력자', '전문가', '치료자'], '안·조·전·치'],
    ['3v-BQ_nZ6ko', '지역사회', '테일러·로버츠 실천모델 5가지', ['프로그램 개발·조정', '계획', '지역사회연계', '지역사회개발', '정치적 역량강화'], '후원자 결정(프로그램) ↔ 클라이언트 결정(정치적 역량강화)의 연속선'],
    ['H-IxZ7axK-4', '법제론', '사회복지법인 임원(사회복지사업법 제18조)', ['이사: 대표이사 포함 7명 이상', '감사: 2명 이상', '이사 임기 3년', '감사 임기 2년', '각각 연임 가능'], '이7감2, 임기 3·2'],
    ['N2j2kleeuzI', '행정론', '사회복지관의 3대 기능', ['사례관리: 사례발굴·사례개입·서비스연계', '서비스제공: 가족기능강화·지역사회보호·교육문화·자활지원', '지역조직화: 복지네트워크·주민조직화·자원개발 및 관리'], '사·서·지'],
    ['Ke6Zlf0nudo', '정책론', '베버리지 보고서의 3가지 전제', ['아동(가족)수당', '포괄적 보건·재활서비스', '완전고용'], '수당·보건·고용'],
    ['gRL3z2-Q39I', '법제론', '사회보장기본법의 사회적 위험 8가지', ['출산', '양육', '실업', '노령', '장애', '질병', '빈곤', '사망'], '출·양·실·노·장·질·빈·사'],
    ['qJplZsm-JC8', '정책론', '지니계수', ['값의 범위 0~1', '0은 완전평등, 1은 완전불평등', '로렌츠곡선에서 계산', '대각선과 곡선 사이 면적 ÷ 대각선 아래 삼각형 면적'], '클수록 불평등'],
    ['rx7sI0JLPJE', '법제론', '사회보장제도 운영원칙(기본법 제25조)', ['보편성: 모든 국민에게', '형평성: 급여수준·비용부담', '민주성: 이해관계인 참여', '효율성: 연계성·전문성', '책임: 사회보험은 국가, 공공부조·사회서비스는 국가와 지자체'], '보·형·민·연·전'],
    ['p90Zc9oFpo8', '법제론', '국민연금 급여의 종류', ['노령연금(가입기간 10년 이상)', '장애연금', '유족연금', '반환일시금', '(별도 규정) 사망일시금'], '노·장·유·반'],
    ['1THsI7rEjQg', '법제론', '장기요양급여 제공의 기본원칙(법 제3조)', ['자립적 일상생활이 가능하도록', '심신상태·환경·가족의 욕구와 선택을 고려해 적정하게', '재가급여 우선', '악화 방지를 위해 의료서비스와 연계'], '자립·적정·재가·의료연계'],
    ['sSDRTKnJGAM', '법제론', '국민기초생활보장 급여 7종', ['생계', '주거', '의료', '교육', '해산', '장제', '자활'], '생·주·의·교·해·장·자']
  ];

  function read(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function load(k) { try { return JSON.parse(read(k)) || {}; } catch (e) { return {}; } }
  function save(k, v) { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 저장 불가 시 이번 화면에서만 유지 */ } }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function button(text, cls, fn) { var b = el('button', 'btn ' + cls, text); b.type = 'button'; b.onclick = fn; return b; }

  var mem = load('sw1ui_mem');       // 카드별 1=외움
  var log = load('sw1ui_cram');      // 문항별 'P-N': 1=맞음, 0=틀림
  var questions = null, mode = 'sprint', onlyUnknown = false;

  /* 문항 상태: 벼락치기 최근 결과가 있으면 우선, 없으면 본 풀이 답안. */
  function status(q) {
    if (q.id in log) return log[q.id] ? 'right' : 'wrong';
    var a = (read('sw1_ans_24_' + q.p) || '').charAt(q.no - 1);
    if (a >= '1' && a <= '5') return Number(a) === q.answer ? 'right' : 'wrong';
    return 'todo';
  }
  function starred(q) { return (read('sw1_flg_24_' + q.p) || '').charAt(q.no - 1) === '1'; }

  function subjects() {
    var map = {};
    questions.forEach(function (q) {
      var s = map[q.subject] || (map[q.subject] = { name: q.subject, total: 0, done: 0, right: 0 });
      var st = status(q);
      s.total++;
      if (st !== 'todo') s.done++;
      if (st === 'right') s.right++;
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) {
      var x = a.done ? a.right / a.done : -1, y = b.done ? b.right / b.done : -1;
      return x - y;
    });
  }

  /* 틀린 문제 → 별표 → 약한 과목의 안 푼 문제 순서로 10개. */
  function pick(subject) {
    var rank = {};
    subjects().forEach(function (s, i) { rank[s.name] = i; });
    var weight = { wrong: 0, todo: 2, right: 4 };
    return questions.filter(function (q) { return !subject || q.subject === subject; })
      .map(function (q) { var st = status(q); return { q: q, w: starred(q) && st !== 'wrong' ? 1 : weight[st], r: rank[q.subject], x: Math.random() }; })
      .sort(function (a, b) { return a.w - b.w || a.r - b.r || a.x - b.x; })
      .slice(0, 10).map(function (o) { return o.q; });
  }

  function quiz(list, i, score) {
    root.textContent = '';
    if (i >= list.length) {
      var done = el('div', 'card');
      done.appendChild(el('h2', 'card-title', '한 세트 끝! ' + score + ' / ' + list.length));
      done.appendChild(el('p', '', score === list.length ? '전부 맞았어요. 다른 약한 과목으로 넘어가요.' : '틀린 문제는 다음 세트에 먼저 나와요.'));
      done.appendChild(button('다음 10문제', 'primary', function () { quiz(pick(), 0, 0); }));
      done.appendChild(button('처음으로', 'ghost', render));
      root.appendChild(done);
      return;
    }
    var q = list[i], card = el('div', 'card'), answered = false;
    card.appendChild(el('p', 'cram-meta', (i + 1) + ' / ' + list.length + ' · ' + q.p + '교시 ' + q.no + '번 · ' + q.subject));
    card.appendChild(el('h2', 'card-title', q.stem));
    if (q.box && q.box.length) {
      var box = el('div', 'cram-box');
      q.box.forEach(function (line) { box.appendChild(el('p', '', line)); });
      card.appendChild(box);
    }
    var opts = q.options.map(function (text, n) {
      var b = button('①②③④⑤'.charAt(n) + ' ' + text, 'ghost cram-opt', function () {
        if (answered) return;
        answered = true;
        var ok = n + 1 === q.answer;
        log[q.id] = ok ? 1 : 0;
        save('sw1ui_cram', log);
        opts[q.answer - 1].classList.add('cram-right');
        if (!ok) b.classList.add('cram-wrong');
        var next = button(i + 1 < list.length ? '다음' : '결과 보기', 'primary wide', function () { quiz(list, i + 1, score + (ok ? 1 : 0)); });
        card.appendChild(el('p', 'cram-meta', ok ? '정답!' : '오답 · 정답은 ' + '①②③④⑤'.charAt(q.answer - 1)));
        card.appendChild(next);
      });
      card.appendChild(b);
      return b;
    });
    card.appendChild(button('그만하기', 'ghost sm', render));
    root.appendChild(card);
    card.scrollIntoView({ block: 'start' });
  }

  function sprintView() {
    if (!questions) { root.appendChild(el('p', 'card', '문제를 불러오는 중이에요.')); return; }
    var head = el('div', 'card');
    head.appendChild(el('h2', 'card-title', '10문제씩 끊어 풀기'));
    head.appendChild(el('p', '', '틀린 문제 → 별표 → 약한 과목 순서로 골라요. 제24회 200문항 기준이에요.'));
    head.appendChild(button('바로 시작', 'primary wide', function () { quiz(pick(), 0, 0); }));
    root.appendChild(head);
    var list = el('div', 'card');
    list.appendChild(el('h2', 'card-title', '과목별 약점 (약한 순)'));
    subjects().forEach(function (s) {
      var rate = s.done ? Math.round(s.right / s.done * 100) : null;
      var row = button('', 'ghost cram-subject', function () { quiz(pick(s.name), 0, 0); });
      row.appendChild(el('span', '', s.name));
      row.appendChild(el('b', rate !== null && rate < 60 ? 'cram-low' : '', rate === null ? '아직 안 풂' : rate + '% · ' + s.done + '/' + s.total));
      list.appendChild(row);
    });
    root.appendChild(list);
  }

  function cardView() {
    var known = CARDS.filter(function (c) { return mem[c[0]]; }).length;
    var head = el('div', 'card');
    head.appendChild(el('h2', 'card-title', '암기 카드 · ' + known + ' / ' + CARDS.length + ' 외움'));
    head.appendChild(el('p', '', '제목만 보고 먼저 말해 본 다음 눌러서 확인해요. 법령 숫자는 시험 전 최신 조문으로 한 번 더 확인하세요.'));
    head.appendChild(button(onlyUnknown ? '전체 보기' : '못 외운 것만 보기', 'ghost', function () { onlyUnknown = !onlyUnknown; render(); }));
    root.appendChild(head);
    CARDS.forEach(function (c) {
      if (onlyUnknown && mem[c[0]]) return;
      var card = el('details', 'card cram-card' + (mem[c[0]] ? ' known' : ''));
      var title = el('summary');
      title.appendChild(el('span', 'cram-meta', c[1]));
      title.appendChild(el('b', '', c[2]));
      card.appendChild(title);
      var ul = el('ul');
      c[3].forEach(function (item) { ul.appendChild(el('li', '', item)); });
      card.appendChild(ul);
      card.appendChild(el('p', 'cram-hint', '암기 단서: ' + c[4]));
      card.appendChild(button(mem[c[0]] ? '다시 외울게요' : '외웠어요', mem[c[0]] ? 'ghost' : 'primary', function () {
        mem[c[0]] = mem[c[0]] ? 0 : 1; save('sw1ui_mem', mem); render();
      }));
      var link = el('a', 'cram-link', '관련 강의 영상 ↗');
      link.href = VIDEO + c[0]; link.target = '_blank'; link.rel = 'noopener';
      card.appendChild(link);
      root.appendChild(card);
    });
  }

  function render() {
    root.textContent = '';
    var switcher = el('div', 'cram-switch');
    [['sprint', '벼락치기 풀이'], ['cards', '암기 카드']].forEach(function (m) {
      var b = button(m[1], mode === m[0] ? 'primary' : 'ghost', function () { mode = m[0]; render(); });
      b.setAttribute('aria-pressed', String(mode === m[0]));
      switcher.appendChild(b);
    });
    root.appendChild(switcher);
    if (mode === 'cards') cardView(); else sprintView();
  }

  document.getElementById('tab-cram').addEventListener('click', render);
  render();
  fetch('questions-24.json').then(function (r) { if (!r.ok) throw new Error(); return r.json(); }).then(function (data) {
    questions = [];
    Object.keys(data.periods).forEach(function (p) {
      data.periods[p].questions.forEach(function (q) {
        q.p = Number(p); q.id = p + '-' + q.no;
        questions.push(q);
      });
    });
    render();
  }).catch(function () {
    mode = 'cards';
    render();
  });
})();
