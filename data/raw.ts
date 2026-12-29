// 콘텐츠 데이터. summary(원문 요약)는 한글로, 최대 2문장. 문단은 [영어, 한국어] 문장 쌍의 배열이고, 소제목은 { h: [영어, 한국어] }, 원문에서 건너뛴 자리는 { gap: true } 로 문단 사이에 둔다.
// 영어 제목은 첫 글자만 대문자로 적어도 화면에서 Title Case로 바뀐다.
import type { RawArticle } from "@/lib/types";

export const RAW: RawArticle[] = [
  {
    // 진짜 아티클 1호. 원문: Figma Blog. 요약·인사이트·인용·적용은 운영자 검수 완료(2026.12.28). paras 번역은 검수 전 AI 초안.
    id: 'r1', src: 'figma', topic: 'mindset', sourceLine: 'Figma', date: '2026.05.23', url: 'https://www.figma.com/blog/what-matters-when-anyone-can-build/',
    titleKo: '누구나 만들 수 있는 시대에 무엇이 중요한가',
    titleEn: 'What matters when anyone can build',
    summary: 'AI 때문에 누구나 빠르게 프로덕트를 만들 수 있게 됐다면, 진짜 경쟁력은 무엇을 만들지 고를 수 있는 판단력과 퀄리티를 끌어올리는 장인 정신이에요.',
    // 인사이트 본문의 문단은 \n\n 으로 나눈다.
    insights: [
      {
        title: '모두가 빠르게 만들 수 있다면 차이는 방향에서 나와요',
        body: 'AI 때문에 상상한 것이 현실이 되기까지의 거리가 거의 사라져서 빠른 속도는 이제 기본 조건이 돼버렸어요. 그런데 문제는 속도가 ‘진전이 있다’는 착각을 낳을 수 있다는 거예요. 잘못된 방향으로 빠르게 가고 있을 수도 있고, 모두 각자 빠르게 움직이고 있지만 팀으로서 함께 빨라지지는 않았을 수도 있어요.\n\n누구나 프로덕트를 만들 수 있을 때, 차별점이 되는 건 속도가 아니라 방향이에요. 지금 필요한 질문은 더 이상 ‘어떻게 만드느냐’가 아니라 ‘애초에 무엇이 만들 가치가 있느냐’이죠.',
      },
      {
        title: '넓게 보면서 동시에 깊게 파야 맞는 아이디어를 찾아요',
        body: '무한한 가능성 속에서 어떤 게 만들 가치가 있는지 가려내는 건 어려워요. 특히 초보 빌더일수록 처음 떠올린 아이디어에 매달리게 되는데, 요즘은 혼자서 늘 협조적인 에이전트와 작업할 수 있기 때문에 시야가 좁아지기 쉬워요.\n\n최고의 아이디어를 찾는 방법은 넓게 바라보는 동시에 깊게 접근하는 거예요. 서로 다른 방향의 안을 여러 개 만들고 각 안을 처음부터 끝까지 경험할 수 있도록 구체적으로 설계하는 거죠.\n\n피그마 팀에서는 같은 문제에 대해 다른 방향으로 접근한 인터랙티브 프로토타입을 AI로 여러 개 만들고, 동료나 에이전트를 초대해서 함께 테스트하면서 의견을 나눠요. 이렇게 AI와 함께 일하면서도, 혼자 고립되지 않고 팀의 맥락에서 작업해요.',
      },
      {
        title: '장인 정신은 첫 결과를 받아들이지 않고 계속 선택하는 일이에요',
        body: 'AI는 통계적으로 잘 통할 만한 패턴을 따라서 첫 눈에 보기에 괜찮아 보이는 결과물을 만들지만, 깊이 고민한 결과물을 만들지는 못해요. AI가 만들어낸 결과물에 의문을 품지 않는다면, 그 상태가 그대로 프로덕트가 돼버리고, 그 결과로 서로 비슷해 보이는 프로덕트가 넘쳐나게 돼요.\n\n이때 중요한 건 장인 정신이에요. 장인 정신은 단지 기능적인 것과 정말 기억할 만한 것을 가르고, AI 결과물을 바로 수용하지 않고 의심하고 선택하는 능동적인 일이에요. 타고난 감각에 달린 게 아니라, 계속 개선하고 다시 보고 “이게 정말 맞나?”라고 질문하고 정말 그렇게 만드는 과정이죠.\n\n기준점이 올라가면서 결과물들이 평균적으로 잘 다듬어져 보이게 됐지만, 정말 눈에 띄는 것은 툴이나 속도에서 나오는 게 아니라 얼마나 신경을 기울이고 정성을 쏟았는지에서 탄생해요.',
      },
    ],
    quotes: [
      {
        en: 'When anyone can ship, speed stops being what sets you apart. Direction does.',
        ko: '누구나 프로덕트를 만들 수 있을 때, 차별점이 되는 건 속도가 아니라 방향이에요.',
      },
      {
        en: 'The better way, the way you actually find the right idea, is to go broad and deep at the same time.',
        ko: '맞는 아이디어를 실제로 찾아내는 방법은 넓게 바라보는 동시에 깊게 접근하는 거예요.',
      },
      {
        en: 'Craft is what separates the memorable from the merely functional. It’s active: choosing, not accepting.',
        ko: '장인 정신은 단지 기능적인 것과 정말 기억할 만한 것을 가르는 요소예요. 장인 정신은 능동적이에요. 수용하는 게 아니라 선택하는 일이에요.',
      },
      {
        en: 'Speed, direction, and craft. The best teams don’t trade these off—they move quickly, choose deliberately, and refine relentlessly.',
        ko: '속도, 방향, 장인 정신. 좋은 팀은 이 3가지를 타협하지 않아요. 그들은 빠르게 움직이고, 고심한 뒤에 선택하고, 끈질기게 다듬어요.',
      },
    ],
    actions: [
      '지금 만들고 있는 기능에서 처음 떠올린 안 말고, 서로 다른 방향 2~3가지를 실제 사용 가능한 프로토타입으로 만들어 본다.',
      '다음 디자인 리뷰에서 팀원을 불러 프로토타입 여러 개를 함께 보며 각 방향의 실제 사용 경험을 비교하고 의견을 나눈다.',
      'AI가 만든 결과물 중 적당히 맞아 보여서 그대로 쓴 부분을 골라 "이게 정말 맞나?"를 물으며 다시 다듬어 본다.',
    ],
    paras: [
      { h: ['Choosing what’s worth building', '무엇을 만들 가치가 있는지 고르기'] },
      [
        ['Figuring out what’s actually worth building isn’t obvious.', '무엇이 정말 만들 가치가 있는지 알아내는 일은 쉽지 않습니다.'],
        ['The space of possibilities is vast, and navigating it is as much art as method.', '가능성의 영역은 넓고, 그 안에서 길을 찾는 일은 방법만큼이나 감각의 영역이기도 합니다.'],
        ['A common trap, especially for newer builders, is latching onto the first idea and going deep.', '특히 초보 빌더에게 흔한 함정은 처음 떠오른 아이디어에 매달려 깊이 파고드는 것입니다.']
      ],
      { gap: true },
      [
        ['The better way, the way you actually find the right idea, is to go broad and deep at the same time.', '더 나은 방법, 즉 올바른 아이디어를 실제로 찾는 방법은 넓게, 그리고 동시에 깊게 파고드는 것입니다.'],
        ['AI now makes it possible to explore multiple directions in parallel while pushing each far enough to feel real.', '이제 AI 덕분에 여러 방향을 병렬로 탐색하면서도, 각각을 실감 날 만큼 충분히 밀어붙일 수 있습니다.'],
        ['Instead of choosing one path, you generate several distinct directions and develop each into something concrete: not just ideas, but end-to-end experiences.', '하나의 길을 고르는 대신 서로 다른 여러 방향을 만들고, 각각을 구체적인 결과물로 발전시킵니다. 아이디어에 그치지 않고, 처음부터 끝까지 이어지는 경험으로 말입니다.']
      ],
      { h: ['Making it yours', '나만의 것으로 만들기'] },
      [
        ['Choosing the right direction gets you to something worth building.', '올바른 방향을 고르면 만들 가치가 있는 무언가에 다다릅니다.'],
        ['But when anyone can build and build quickly, everything drifts toward what’s typical, making “good enough” both easy to reach and easy to accept.', '하지만 누구나 빠르게 만들 수 있는 시대에는 모든 것이 평범한 쪽으로 쏠리고, “이 정도면 충분하다”는 수준에 도달하기도, 받아들이기도 쉬워집니다.']
      ],
      { gap: true },
      [
        ['But craft is what separates the memorable from the merely functional.', '하지만 기억에 남는 것과 그저 기능만 하는 것을 가르는 것은 craft입니다.'],
        ['It’s active: choosing, not accepting.', 'craft는 능동적인 일입니다. 받아들이는 것이 아니라 선택하는 것입니다.'],
        ['Revisiting and interrogating each decision, refining, removing, tightening, pushing past the first few versions until the work has a point of view.', '각 결정을 다시 살펴보고 따져 묻고, 다듬고, 덜어내고, 조이면서, 작업이 자기만의 관점을 갖출 때까지 처음 몇 버전을 넘어 밀고 나가는 것입니다.']
      ],
      { h: ['What matters now', '지금 중요한 것'] },
      [
        ['Speed, direction, and craft.', '속도, 방향, 그리고 craft입니다.']
      ],
      [
        ['The best teams don’t trade these off—they move quickly, choose deliberately, and refine relentlessly.', '최고의 팀은 이 셋을 맞바꾸지 않습니다. 빠르게 움직이고, 신중하게 선택하고, 끈질기게 다듬습니다.'],
        ['That’s what it takes to build something that actually stands out.', '그렇게 해야 정말로 눈에 띄는 무언가를 만들 수 있습니다.'],
        ['Because when anything can be built, the only edge is in what you choose and how well you shape it.', '무엇이든 만들 수 있는 시대에는, 유일한 우위가 무엇을 선택하고 그것을 얼마나 잘 빚어내는가에 있기 때문입니다.']
      ]
    ]
  },

  {
    // 진짜 아티클 2호. 원문: NN/G. 요약·인사이트·인용·적용은 운영자 검수 완료(2026.12.29). 본문 발췌(paras)는 싣지 않는다.
    id: 'r2', src: 'nng', topic: 'process', sourceLine: 'NN/G', date: '2026.03.13', url: 'https://www.nngroup.com/articles/design-process-isnt-dead/',
    titleKo: '디자인 프로세스는 죽지 않았다, 압축됐을 뿐이다',
    titleEn: 'Design Process Isn\'t Dead, It’s Compressed',
    summary: 'AI 시대에 디자인 프로세스는 압축됐을 뿐이라 해결하려는 문제에 맞는 접근법을 고르는 능력이 중요해요.',
    insights: [
      {
        title: '프로세스를 건너뛰는 게 아니라 압축해서 밟고 있어요',
        body: '요즘 “프로세스는 죽었다”며 프로세스를 버리고 직관에 따라 바로 만들자는 주장이 많아졌어요. 빨리 움직여야 한다는 압박에 놓인 디자이너에게는 설득력이 강하게 들릴 수 있어요.\n\n하지만 이 주장이 근거로 드는 모습은 숙련된 디자이너의 행동 방식에 가까워요. 이들은 발견, 아이데이션, 평가의 과정을 완전히 내재화해서 정해진 순서를 따르지 않고 유연하게 오가며 작업해요. 프로세스를 건너뛰는 것처럼 보인 건 사실 압축된 것이죠.\n\n더블 다이아몬드, 디자인 씽킹 같은 프로세스는 그대로 따라야 하는 낡은 체크리스트가 아니라, 문제를 해결하는 사람이 거치는 단계를 단순히 표현한 틀이에요. 팀이 문제를 이해하고 해결책을 탐색할 수 있도록 돕고, 엉뚱한 걸 만드는 확률을 줄일 수 있게 해왔어요.',
      },
      {
        title: '직관은 프로세스를 대체할 수 없어요',
        body: '모두가 직관으로 결정을 할 수는 없어요. 믿을 수 있는 직관을 기르려면 좋은 팀과 환경에서 오랫동안 사용자와 도메인에 대해 쌓은 지식이 있어야 해요. 그래서 주니어 디자이너는 시니어와 달리 자신의 직관을 따르기 어려워요.\n\n또, 많은 조직에서는 의사결정을 할 때 근거가 있어야 이해관계자를 설득할 수 있기 때문에 리서치 결과, 사용성 테스트 결과, 분석 데이터와 같은 프로세스 산출물이 필요해요.\n\n그리고 직관을 잘 길렀다 해도 맹점이 있어서 무의식적으로 익숙한 패턴을 고르거나 예외 상황을 놓칠 수 있는데, 프로세스는 이걸 방지할 수 있어요.',
      },
      {
        title: '중요한 역량은 문제에 맞는 프로세스를 고르는 거예요',
        body: 'AI가 아이디어에서 실제 제품이 되기까지의 틈을 줄이면서 AI 사용자가 숙련자와 같은 프로세스 압축 과정을 경험할 수 있게 됐어요. 하지만 AI가 작업 과정을 더 많이 압축하고 사람 대신 더 많은 결정을 내릴수록 우리가 풀려고 하는 문제에 맞는 프로세스를 고르지 않으면 오히려 이로 인한 비용은 늘어나요.\n\n요즘 디자인에서 진짜 필요한 능력은 프로세스 버리기가 아니라 프로세스 리터러시예요. 즉, 문제에 맞는 접근법과 도구를 고를 수 있어야 해요. 어떤 문제는 깊이 있는 조사가 필요하고, 어떤 문제는 빠르게 실험하고 개선하는 게 더 좋을 수도 있어요.',
      },
    ],
    quotes: [
      {
        en: 'What looks like “skipping the process” is just compressing it — running faster through the stages and using experience as a guide.',
        ko: '"프로세스를 건너뛰는 것"처럼 보이는 일은 사실 압축하는 것이에요. 경험을 바탕으로 각 단계를 더 빠르게 지나가요.',
      },
      {
        en: 'What gets called "intuition" is really process, compressed and internalized through years of doing the work.',
        ko: '흔히 "직관"이라고 불리는 것은 사실 프로세스예요. 수 년 동안 일하며 압축되고 내재화된 것이에요.',
      },
      {
        en: 'The real skill in modern design is not the ability to abandon process — it’s process literacy: picking the right approach and tool for the problem.',
        ko: '요즘 디자인에서 진짜 필요한 능력은 프로세스 버리기가 아니라 프로세스 리터러시예요. 즉, 문제에 맞는 접근법과 도구를 고를 수 있어야 해요.',
      },
    ],
    actions: [
      '최근 "바로 만들었다"고 느낀 작업이 있다면 머릿속에서 거친 단계를 구체적으로 적어 본다.',
      '다음 프로젝트를 시작할 때 깊은 조사와 빠른 실험 중 무엇이 적절할지 먼저 정해 본다.',
      '종료된 프로젝트에서 문제 해결에 사용한 방법을 정리하고, 다른 방법을 사용하는 게 더 나았을지 회고해 본다.',
    ],
    paras: [],
  },

  // ───── 더미 글 3개 (화면 확인용). 제목·요약·인사이트·인용은 Paper 시안의 샘플 문구이고 실제 원문이 아니다. 운영 빌드에서는 숨겨진다(NEXT_PUBLIC_SHOW_DUMMY).
  {
    id: 'd1', dummy: true, src: 'nng', topic: 'process', sourceLine: 'NN/G', date: '2026.11.03', url: 'https://www.nngroup.com/',
    titleKo: '사용자가 온보딩을 건너뛰는 이유와 그 대안',
    titleEn: 'Why users skip your onboarding (and what to do instead)',
    summary: '사용자에게 적절한 온보딩을 제공할 수 있는 방안을 추천하는 글이에요.',
    insights: [
      { title: "사용자는 온보딩을 '배우는 시간'이 아니라 '기다리는 시간'으로 느낍니다.", body: '앱을 연 목적이 분명할수록 설명 화면은 장애물이 됩니다. 사용자는 원래 하려던 일에 닿기 전까지의 모든 단계를 기다림으로 받아들입니다.' },
      { title: '가장 잘 작동하는 온보딩은 화면이 아니라 타이밍입니다.', body: '기능을 처음 쓰려는 순간에 한 줄짜리 힌트를 보여주는 편이 처음에 길게 설명하는 것보다 기억에 오래 남습니다.' },
      { title: '건너뛰기 비율은 실패 지표가 아닐 수 있습니다.', body: '건너뛴 사용자가 핵심 작업을 끝내는지를 함께 봐야 온보딩의 진짜 효과를 알 수 있습니다.' },
    ],
    quotes: [
      { en: 'Users don’t read onboarding. They tolerate it until they can get to the thing they came for.', ko: '사용자는 온보딩을 읽지 않습니다. 원래 하려던 일에 닿을 때까지 견딜 뿐입니다.' },
      { en: 'The best tutorial is the one that appears exactly when it’s needed, and not a second earlier.', ko: '가장 좋은 튜토리얼은 꼭 필요한 순간에 나타나고, 그보다 일찍 나타나지 않습니다.' },
      { en: 'A high skip rate is a signal, not a verdict.', ko: '높은 건너뛰기 비율은 신호일 뿐, 판결이 아닙니다.' },
    ],
    actions: [
      '우리 앱 온보딩 화면 중 ‘건너뛰기’가 가장 많이 눌리는 단계를 찾아보기',
      '첫 화면 설명 하나를 없애고, 해당 기능을 처음 누를 때 뜨는 힌트로 옮겨보기',
      '건너뛴 사용자와 끝까지 본 사용자의 핵심 작업 완료율을 나란히 비교해 보기',
    ],
    paras: [
      { h: ['Why people skip', '사람들이 건너뛰는 이유'] },
      [
        ['People open an app with a goal in mind.', '사람들은 목적을 가지고 앱을 엽니다.'],
        ['Anything that stands between them and that goal feels like friction.', '그 목적과 자신 사이에 놓인 모든 것은 마찰처럼 느껴집니다.']
      ],
      { gap: true },
      [
        ['Show help at the moment of need instead of up front.', '도움은 미리 보여주지 말고 필요한 순간에 보여주세요.']
      ]
    ]
  },
  {
    id: 'd2', dummy: true, src: 'nng', topic: 'process', sourceLine: 'NN/G', date: '2026.11.02', url: 'https://www.nngroup.com/',
    titleKo: '디자인 시스템은 라이브러리가 아니라 제품이다',
    titleEn: 'Your design system is a product, not a library',
    summary: '디자인 시스템을 컴포넌트 모음이 아니라 사용자와 로드맵이 있는 제품으로 운영해야 하는 이유를 정리한 글이에요.',
    insights: [
      { title: '디자인 시스템에도 사용자가 있고, 그 사용자는 디자이너와 개발자입니다.', body: '쓰는 사람이 무엇을 어려워하는지 듣지 않으면 컴포넌트가 아무리 많아도 채택되지 않습니다.' },
      { title: '배포 후의 유지보수가 진짜 일입니다.', body: '버전, 변경 내역, 폐기 계획이 없는 시스템은 몇 달 안에 팀이 우회하는 대상이 됩니다.' },
      { title: '채택률이 품질의 가장 정직한 지표입니다.', body: '얼마나 많은 화면이 시스템을 쓰는지, 예외가 어디서 생기는지를 꾸준히 측정해야 합니다.' },
    ],
    quotes: [
      { en: 'A library is something you ship. A product is something you keep improving.', ko: '라이브러리는 내보내는 것이고, 제품은 계속 개선하는 것입니다.' },
      { en: 'If nobody uses it, it is not a system.', ko: '아무도 쓰지 않는다면 그것은 시스템이 아닙니다.' },
    ],
    actions: [
      '우리 디자인 시스템을 쓰는 사람 세 명에게 가장 불편한 점을 물어보기',
      '최근 한 달 동안 시스템 밖에서 새로 만든 컴포넌트 목록을 뽑아보기',
    ],
    paras: [
      { h: ['Treat it like a product', '제품처럼 다루기'] },
      [
        ['A design system needs a roadmap, owners, and a feedback loop.', '디자인 시스템에는 로드맵과 담당자, 피드백 순환이 필요합니다.'],
        ['Adoption is the metric that tells you whether it works.', '채택률은 시스템이 제대로 작동하는지 알려 주는 지표입니다.']
      ]
    ]
  },
  {
    id: 'd3', dummy: true, src: 'nng', topic: 'process', sourceLine: 'NN/G', date: '2026.11.01', url: 'https://www.nngroup.com/',
    titleKo: '핸드오프의 끝, 함께 만드는 초안의 시대',
    titleEn: 'Handoffs are dead. Long live the shared draft',
    summary: '디자인을 완성해서 넘기는 핸드오프 대신, 디자이너와 개발자가 초안을 함께 다듬는 방식으로 옮겨 가야 한다는 글이에요.',
    insights: [
      { title: '완성본을 넘기는 순간 대화가 끊깁니다.', body: '핸드오프 뒤에 나온 질문과 예외는 대부분 비용이 큰 재작업이 됩니다.' },
      { title: '초안 단계에서 함께 보면 결정이 빨라집니다.', body: '기술 제약과 사용자 요구를 같은 화면에서 보면 합의에 드는 시간이 줄어듭니다.' },
      { title: '공유하는 초안은 완벽할 필요가 없습니다.', body: '거칠어도 모두가 고칠 수 있는 상태가 완성도 높은 파일보다 더 많은 의견을 끌어냅니다.' },
    ],
    quotes: [
      { en: 'The handoff is not a finish line. It is where the real conversation should begin.', ko: '핸드오프는 결승선이 아니라, 진짜 대화가 시작되어야 하는 지점입니다.' },
      { en: 'A rough draft everyone can edit beats a polished file nobody dares to touch.', ko: '모두가 고칠 수 있는 거친 초안이, 아무도 건드리지 못하는 잘 다듬은 파일보다 낫습니다.' },
    ],
    actions: [
      '다음 기능은 디자인이 끝나기 전에 개발자를 초안 리뷰에 초대해 보기',
      '핸드오프 이후에 나온 질문을 모아서 어느 단계에서 물었어야 했는지 표시해 보기',
    ],
    paras: [
      { h: ['From handoff to shared draft', '핸드오프에서 공유 초안으로'] },
      [
        ['Invite engineers into the draft while decisions are still cheap.', '결정에 드는 비용이 아직 낮을 때 개발자를 초안에 초대하세요.'],
        ['Shared drafts turn review into collaboration.', '공유된 초안은 리뷰를 협업으로 바꿉니다.']
      ]
    ]
  }
];
