import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';

const root=process.cwd();
const slug='brand-store-retailer-store';
const date='2026-12-12';
const base=path.join(root,'outputs/patches/2026-12-11-us-audience-creator-casting-v1');
const out=path.join(root,`outputs/patches/${date}-${slug}-v1`);
const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
await fs.rm(out,{recursive:true,force:true});
for(const d of ['blog','blog/optimized','blog/thumbs','assets','ko/blog','ko-runtime']) await fs.mkdir(path.join(out,d),{recursive:true});
for(const f of ['BlogList.jsx','BlogList.compiled.js','blog.html','sitemap.xml','llms.txt','assets/we-logo.png','ko/blog.html','ko-runtime/BlogList.compiled.js']) await fs.copyFile(path.join(base,f),path.join(out,f));

const title={
  zh:'品牌自营 TikTok Shop 和零售商店铺，分别负责什么？',
  ko:'브랜드 직영 TikTok Shop과 리테일러 스토어, 역할을 어떻게 나눌까?'
};
const sub={zh:'先分清控制权、发现路径与证据归属',ko:'통제권·발견 경로·증거의 주인을 먼저 구분하세요'};
const headings={
  zh:['直接答案','这不是二选一，而是两套经营责任','品牌自营店负责建立第一方经营能力','零售商店铺负责降低集合发现成本','来源能说明什么，不能说明什么','先画清商品与价格权利','为两个店铺分开内容任务','不要让同一条评价回答所有问题','库存与履约必须有一个真实来源','建立不会互相打架的促销规则','把数据回读变成共同语言','什么时候以品牌店为主','什么时候让零售商店铺承担更多发现','用一页角色表开始'],
  ko:['직접 답변','둘 중 하나를 고르는 문제가 아니라 두 운영 책임을 나누는 일','브랜드 직영샵은 자사 운영 역량을 만든다','리테일러 스토어는 큐레이션 발견 비용을 낮춘다','출처가 말해 주는 것과 말하지 않는 것','상품과 가격 권한부터 그린다','두 스토어의 콘텐츠 역할을 분리한다','하나의 리뷰로 모든 질문에 답하려 하지 않는다','재고와 이행의 단일 진실 원천을 정한다','서로 충돌하지 않는 프로모션 규칙을 만든다','데이터 리드백을 공통 언어로 만든다','언제 브랜드 직영샵을 중심에 둘까','언제 리테일러 스토어가 더 많은 발견을 맡을까','한 장의 역할표로 시작한다']
};
const paras={
  zh:[
    '直接答案：品牌自营 TikTok Shop 与零售商运营的 TikTok 店铺，不应该被当成两个重复链接。品牌店更适合沉淀商品事实、价格边界、客户问题与第一方运营能力；零售商店铺更适合借助其选品信誉、组合货盘与既有购物关系降低发现成本。最小下一步不是马上复制全部 SKU，而是为每个店铺写清目标买家、主推商品、价格 Owner、库存来源、内容任务和回读指标。',
    '这不是简单的“自营还是经销”二选一。两个店铺可能同时服务同一个消费者，却处在不同的信任路径里。品牌店回答“这个品牌到底承诺什么、完整产品体系是什么、遇到问题谁负责”；零售商店铺回答“为什么这件商品值得和其他选择放在一起、它在这个货盘里的角色是什么”。如果两边都只复制同一标题、同一促销和同一达人视频，渠道增加了，经营信息却没有增加。',
    '品牌自营店的核心资产是控制权。品牌可以直接维护商品页、批准用语、套装逻辑、评论响应、客服升级与测试节奏，也更容易把创作者问题回流到包装、FAQ 和下一轮 brief。这个控制权同时意味着责任：价格、库存、功效表达与履约承诺必须由具名 Owner 维护，不能把“平台上架了”误当成已经建立美国市场能力。',
    '零售商运营店铺的价值来自集合式发现。消费者可能先信任零售商的选品标准，再认识单个品牌；同一店铺中的互补品、routine 与热门品类也能帮助用户理解新品的位置。S.NATURE 的新闻稿把其产品排名限定在已验证的 OLIVE YOUNG Finds 店铺，正好提醒团队：店内表现是特定货盘、时间与运营者下的证据，不等于全平台第一，更不能直接替代品牌自己的需求验证。',
    '本次资料提供三类背景。S.NATURE 的品牌新闻稿描述了其在 OLIVE YOUNG Finds 店铺中的阶段性排名；COS’IN 报道强调 Olive Young 在 Sephora 体系中的选品与体验角色；Dr.G 的品牌新闻稿描述了品牌在 Amazon 之后开设 TikTok Shop，并安排内容、达人与线下活动。这些都是品牌或行业材料，不是 TikTok Shop 政策，也不能证明某种店铺结构必然带来增长。',
    '先画商品权利表。每个 SKU 要写清谁拥有商品页最终编辑权、谁能创建 bundle、谁批准折扣、谁承担退货与客服、谁可以使用评价或达人素材、谁负责下架与召回通知。若零售商店铺使用不同包装、规格或组合，必须把它当成独立可核对的 offer，而不是在内容里笼统说“同款同价”。',
    '两个店铺需要不同的内容任务。品牌店内容可以深入解释配方逻辑、使用顺序、品牌边界与客服问题；零售商店铺内容应帮助消费者在一个精选货盘中比较场景、格式与搭配。创作者 brief 要明确链接到哪个店铺、展示哪个 SKU、使用哪个价格与促销、评论问题由谁接手。不要让达人在视频里说品牌店专属权益，却把链接挂到零售商店铺。',
    '评价也有渠道语境。品牌店评价能暴露产品说明、使用方法与售后系统的问题；零售商店铺评价还可能受到其配送、组合货盘和既有会员体验影响。回读时保留店铺、SKU、购买时间、价格和履约状态，不要把一个店铺中的星级或热评直接复制成另一个店铺的社会证明。能合法使用，不等于能够代表同一种购买体验。',
    '库存必须有单一真实来源，即使销售发生在两个店铺。团队要知道品牌可售库存、分配给零售商的数量、补货提前期、退货去向和安全库存。若同一批货被多个系统重复承诺，内容越成功，缺货与取消越快暴露。每个渠道都要有停止条件：可售库存低于阈值、履约时间不确定或产品状态无法同步时，先停推广。',
    '促销规则要先于活动上线。品牌店可以测试专属 bundle 或教育型套装，零售商店铺可能更适合与其会员、精选活动或组合陈列连接；但价格差异必须有理由、期限与客户沟通。不要在没有合同与库存核对的情况下用假稀缺迫使用户换店，也不要让一个店铺的过期优惠继续出现在另一个店铺的达人素材中。',
    '共同回读页至少要分开曝光、商品页访问、加购、订单、取消、退货、客服问题与贡献利润，同时记录店铺、SKU、价格、库存和活动窗口。品牌店的数据更适合回答第一方内容与商品页是否变好；零售商店铺的数据更适合回答精选环境是否帮助发现。没有可比基线时，不能因为某店销量更高就说运营模式更优。',
    '品牌仍在建立美国商品事实、需要快速修正 PDP、希望测试套装或积累直接客户问题时，品牌店应承担更多学习。此时不要急着把完整货盘复制给零售商；先用少量优先 SKU 跑通内容、履约和客服闭环。品牌店的目标不是独占所有销售，而是拥有足以对下一次渠道决定负责的事实。',
    '当零售商已经拥有目标消费者、可信选品语境和可执行的内容与履约机制时，它可以承担更多发现任务。适合进入的商品通常有清楚的角色、稳定供货、可比较的格式与不会破坏现有渠道承诺的价格。即使排名或曝光亮眼，也要回到店内时间窗、货盘范围和促销状态，避免把零售商的流量误写成品牌在全市场的确定需求。',
    '最终只需一页角色表：每个店铺的消费者问题、主推 SKU、商品页 Owner、价格与促销边界、库存来源、内容任务、评论与客服 Owner、停止条件、回读日期。每周由品牌、零售商与运营团队只选择一个需要协调的差异。这样两个店铺不是互相复制或争夺归因，而是在同一产品事实下承担不同的发现与学习责任。'
  ],
  ko:[
    '직접 답변: 브랜드 직영 TikTok Shop과 리테일러가 운영하는 TikTok 스토어를 같은 링크 두 개로 다루면 안 됩니다. 브랜드샵은 제품 사실, 가격 경계, 고객 질문과 자사 운영 역량을 축적하는 데 적합하고, 리테일러 스토어는 큐레이션 신뢰와 기존 쇼핑 관계로 발견 비용을 낮추는 데 강점이 있습니다. 가장 작은 다음 행동은 모든 SKU를 복제하는 것이 아니라 각 스토어의 목표 고객, 우선 상품, 가격 담당자, 재고 원천, 콘텐츠 역할과 리드백 지표를 적는 것입니다.',
    '이 결정은 직영과 유통 중 하나를 고르는 단순한 선택이 아닙니다. 두 스토어가 같은 소비자를 만나더라도 신뢰가 형성되는 경로는 다릅니다. 브랜드샵은 브랜드가 무엇을 약속하고 전체 제품 체계가 어떻게 연결되며 문제가 생기면 누가 책임지는지를 답합니다. 리테일러 스토어는 왜 이 상품이 다른 선택지와 함께 큐레이션되었고 그 구색 안에서 어떤 역할을 하는지를 답합니다.',
    '브랜드 직영샵의 핵심 자산은 통제권입니다. 브랜드는 PDP, 승인 표현, 번들 구조, 댓글 대응, 고객지원 escalation과 테스트 속도를 직접 관리할 수 있습니다. 크리에이터 질문을 패키지, FAQ와 다음 브리프로 돌려보내기도 쉽습니다. 하지만 통제권은 책임이기도 합니다. 가격, 재고, 효능 표현과 배송 약속에는 이름이 있는 담당자가 필요합니다.',
    '리테일러 스토어의 가치는 큐레이션을 통한 발견에서 나옵니다. 고객은 개별 브랜드보다 리테일러의 선택 기준을 먼저 신뢰할 수 있고, 같은 스토어의 보완 상품과 루틴이 신제품의 위치를 설명해 줄 수 있습니다. S.NATURE 보도자료의 순위도 검증된 OLIVE YOUNG Finds 스토어와 특정 시점에 한정됩니다. 이는 전체 플랫폼 1위나 보편적 수요 증거가 아닙니다.',
    '이번 자료는 세 가지 맥락을 제공합니다. S.NATURE 보도자료는 OLIVE YOUNG Finds 안의 단계별 순위를 설명하고, COS’IN 기사는 Sephora 체계에서 Olive Young의 큐레이션과 체험 역할을 다룹니다. Dr.G 보도자료는 Amazon 이후 브랜드 TikTok Shop을 열고 콘텐츠, 크리에이터와 오프라인 활동을 준비했다고 설명합니다. 이는 브랜드·업계 자료이지 TikTok Shop 정책이나 성장 보장이 아닙니다.',
    '먼저 상품 권한표를 만드세요. SKU별로 PDP 최종 편집자, 번들 생성자, 할인 승인자, 반품과 고객지원 책임자, 리뷰와 크리에이터 에셋 사용권자, 판매 중지와 리콜 알림 담당자를 적습니다. 리테일러 스토어의 패키지, 용량 또는 구성이 다르면 별도의 검증 가능한 오퍼로 다뤄야 합니다. 콘텐츠에서 단순히 같은 상품과 같은 가격이라고 말하지 마세요.',
    '두 스토어에는 다른 콘텐츠 역할이 필요합니다. 브랜드샵 콘텐츠는 포뮬러 논리, 사용 순서, 브랜드 경계와 고객지원 질문을 깊게 설명할 수 있습니다. 리테일러 스토어 콘텐츠는 큐레이션 안에서 상황, 형식과 조합을 비교하도록 도와야 합니다. 크리에이터 브리프에는 연결 스토어, 정확한 SKU, 가격과 프로모션, 댓글 담당자를 명시하세요.',
    '리뷰에도 채널 맥락이 있습니다. 브랜드샵 리뷰는 제품 설명, 사용법과 자사 지원 체계의 문제를 보여 줍니다. 리테일러 스토어 리뷰에는 배송, 구색과 기존 멤버십 경험이 섞일 수 있습니다. 리드백에는 스토어, SKU, 구매 시점, 가격과 이행 상태를 남기고 한 스토어의 별점이나 인기 리뷰를 다른 스토어의 사회적 증거로 자동 복제하지 마세요.',
    '판매가 두 스토어에서 일어나더라도 재고에는 하나의 진실 원천이 있어야 합니다. 브랜드 판매 가능 수량, 리테일러 배정 수량, 보충 리드타임, 반품 경로와 안전재고를 알아야 합니다. 같은 재고를 여러 시스템이 중복 약속하면 콘텐츠가 성공할수록 품절과 취소가 빨리 드러납니다. 판매 가능 수량이나 배송 상태를 확인할 수 없으면 프로모션을 멈추는 조건을 적으세요.',
    '프로모션 규칙은 캠페인보다 먼저 정해야 합니다. 브랜드샵은 전용 번들이나 교육형 세트를 테스트할 수 있고, 리테일러 스토어는 멤버십, 큐레이션 행사 또는 조합 진열과 연결될 수 있습니다. 가격 차이에는 이유, 기간과 고객 안내가 필요합니다. 한 스토어의 만료된 혜택이 다른 스토어의 크리에이터 콘텐츠에 남지 않도록 에셋 Owner를 정하세요.',
    '공동 리드백은 노출, PDP 방문, 장바구니, 주문, 취소, 반품, 고객 질문과 공헌이익을 분리하고 스토어, SKU, 가격, 재고와 행사 기간을 함께 기록해야 합니다. 브랜드샵 데이터는 자사 콘텐츠와 PDP가 좋아졌는지 답하는 데 유용하고, 리테일러 스토어 데이터는 큐레이션 환경이 발견을 도왔는지 답하는 데 유용합니다. 비교 기준이 없으면 판매량 차이만으로 운영 모델의 우열을 말할 수 없습니다.',
    '미국용 제품 사실을 아직 정리하고 PDP를 빠르게 수정해야 하며 번들이나 직접 고객 질문을 테스트하려면 브랜드 직영샵이 더 많은 학습을 맡아야 합니다. 이때 전체 구색을 서둘러 리테일러에 복제하지 말고 우선 SKU로 콘텐츠, 배송과 지원 루프를 먼저 완성하세요. 브랜드샵의 목적은 모든 매출을 독점하는 것이 아니라 다음 채널 결정을 책임질 사실을 보유하는 것입니다.',
    '리테일러가 목표 고객, 신뢰할 수 있는 큐레이션 맥락과 실행 가능한 콘텐츠·이행 체계를 보유하면 더 많은 발견 역할을 맡길 수 있습니다. 적합한 상품은 역할이 명확하고 공급이 안정적이며 비교하기 쉬운 형식과 채널 약속을 해치지 않는 가격을 가집니다. 순위나 노출이 좋아도 해당 스토어의 기간, 구색과 프로모션 범위를 벗어나 전체 시장 수요로 해석하지 마세요.',
    '최종 결과물은 한 장의 역할표면 충분합니다. 각 스토어의 고객 질문, 우선 SKU, PDP 담당자, 가격·프로모션 경계, 재고 원천, 콘텐츠 역할, 댓글과 지원 담당자, 중단 조건과 리드백 날짜를 적으세요. 매주 브랜드, 리테일러와 운영팀이 조정해야 할 차이 하나만 선택하면 두 스토어는 귀속을 두고 경쟁하는 복제본이 아니라 같은 제품 사실 아래 다른 발견과 학습 책임을 맡게 됩니다.'
  ]
};
const faq={
  zh:[['品牌店和零售商店铺应该卖完全相同的 SKU 吗？','不必。先按消费者问题、供货稳定性、价格边界和各店铺的运营角色决定。'],['零售商店铺排名能证明全平台需求吗？','不能。必须保留店铺、时间、货盘、价格和促销范围。'],['两个店铺可以共用达人素材吗？','只有在 SKU、价格、权益、授权和链接都一致且可核对时才可以。'],['谁应该负责库存真相？','指定一个库存数据 Owner，并为两个店铺设置分配量与停止条件。'],['最小下一步是什么？','完成一页店铺角色表，再决定第一个需要协调的 SKU。']],
  ko:[['브랜드샵과 리테일러 스토어에 같은 SKU를 모두 올려야 하나요?','아닙니다. 고객 질문, 공급 안정성, 가격 경계와 각 스토어의 역할로 결정하세요.'],['리테일러 스토어 순위가 전체 플랫폼 수요를 증명하나요?','아닙니다. 스토어, 기간, 구색, 가격과 프로모션 범위를 함께 보존해야 합니다.'],['두 스토어가 크리에이터 에셋을 공유할 수 있나요?','SKU, 가격, 혜택, 사용권과 링크가 모두 일치하고 검증될 때만 가능합니다.'],['재고의 진실은 누가 관리하나요?','하나의 재고 데이터 담당자를 지정하고 두 스토어의 배정량과 중단 조건을 정하세요.'],['가장 작은 다음 행동은 무엇인가요?','한 장의 스토어 역할표를 만들고 첫 조정 SKU를 선택하세요.']]
};
const sourceNote={
  zh:'来源说明：本文于 2026 年 12 月 12 日复核 S.NATURE 关于 OLIVE YOUNG Finds TikTok 店铺的品牌新闻稿、COS’IN 关于 Olive Young × Sephora 精选合作的行业报道，以及 Dr.G 关于其美国 TikTok Shop 上线的品牌新闻稿。S.NATURE 的排名只适用于报道所述店铺与时间；这些材料都不是 TikTok Shop 政策、全平台排名或业绩保证。',
  ko:'출처 안내: 2026년 12월 12일 S.NATURE의 OLIVE YOUNG Finds TikTok 스토어 보도자료, Olive Young × Sephora 큐레이션을 다룬 COS’IN 기사, Dr.G 미국 TikTok Shop 출시 보도자료를 재검토했습니다. S.NATURE 순위는 보도된 스토어와 시점에 한정되며, 이 자료들은 TikTok Shop 정책, 전체 플랫폼 순위 또는 성과 보장이 아닙니다.'
};

const logo=await fs.readFile(path.join(out,'assets/we-logo.png'),'base64');
function cover(l){
  const lines=l==='zh'?['品牌自营店','还是零售商店？','先分清角色']:['브랜드 직영샵','리테일러 스토어','역할부터 구분'];
  const font=l==='zh'?55:49;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1792" height="896"><defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#ece7ff"/><stop offset="1" stop-color="#ded8ff"/></linearGradient><filter id="s"><feDropShadow dx="0" dy="15" stdDeviation="18" flood-color="#44378a" flood-opacity=".18"/></filter></defs><rect width="1792" height="896" fill="#fbf8f5"/><rect width="1000" height="896" fill="#f0eafa"/><rect x="92" y="80" width="328" height="42" rx="21" fill="#2858c7"/><text x="118" y="108" font-family="Arial" font-weight="700" font-size="17" fill="white">TIKTOK SHOP / CHANNEL ROLES</text><text x="92" y="246" font-family="Arial" font-size="${font}" font-weight="800" fill="#171727">${lines.map((x,i)=>`<tspan x="92" dy="${i?76:0}">${x}</tspan>`).join('')}</text><text x="94" y="530" font-family="Arial" font-size="21" fill="#294b9a">${sub[l]}</text><image href="data:image/png;base64,${logo}" x="92" y="735" width="152" height="94"/><g transform="translate(1028 110)" filter="url(#s)"><path d="M45 175C126 38 541 19 674 172c111 127 60 450-110 544-157 87-473 47-538-111-51-124-35-338 19-430Z" fill="url(#g)"/><g transform="translate(35 200)"><rect width="270" height="330" rx="42" fill="#fff"/><path d="M24 88h222l-22-70H47Z" fill="#ff74b4"/><path d="M24 88h222" stroke="#6b54db" stroke-width="10"/><rect x="75" y="142" width="120" height="150" rx="25" fill="#efeaff"/><rect x="107" y="112" width="56" height="116" rx="18" fill="#6b54db"/><rect x="118" y="133" width="34" height="45" rx="9" fill="#fff"/><path d="M103 226q33 23 65 0" fill="none" stroke="#ff4ba5" stroke-width="9" stroke-linecap="round"/></g><g transform="translate(378 163)"><rect width="300" height="370" rx="42" fill="#fff"/><path d="M22 90h256l-26-72H49Z" fill="#4264d9"/><path d="M22 90h256" stroke="#ff74b4" stroke-width="10"/><rect x="54" y="130" width="192" height="178" rx="25" fill="#f1edff"/><path d="M73 190h154M73 253h154" stroke="#b7aef2" stroke-width="10" stroke-linecap="round"/><rect x="88" y="145" width="42" height="74" rx="12" fill="#ff77b5"/><rect x="143" y="139" width="40" height="80" rx="12" fill="#6b54db"/><rect x="191" y="151" width="31" height="68" rx="11" fill="#50b8d8"/><rect x="99" y="222" width="34" height="68" rx="10" fill="#50b8d8"/><rect x="148" y="232" width="43" height="58" rx="11" fill="#ff77b5"/></g><g transform="translate(272 546)"><ellipse cx="85" cy="75" rx="120" ry="28" fill="#9e90eb" opacity=".38"/><rect x="34" y="0" width="102" height="108" rx="28" fill="#fff"/><rect x="64" y="-40" width="43" height="99" rx="15" fill="#7659df"/><circle cx="150" cy="20" r="42" fill="#ff83bc"/><path d="M130 19l14 14 27-31" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg>`;
}
function diagram(l,n){
  const h=n===1?{zh:'两个店铺，两种主要任务',ko:'두 스토어, 두 가지 주요 역할'}:{zh:'同一商品事实，分开运营回读',ko:'같은 제품 사실, 분리된 운영 리드백'};
  const a=n===1?{zh:['品牌店：控制与学习','零售商：精选与发现'],ko:['브랜드샵: 통제와 학습','리테일러: 큐레이션과 발견']}:{zh:['SKU 与价格','库存与履约','内容与客服'],ko:['SKU와 가격','재고와 이행','콘텐츠와 지원']};
  const count=a[l].length;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="560"><rect width="1200" height="560" fill="${n===1?'#f1ecfa':'#fbf8f5'}"/><text x="70" y="95" font-family="Arial" font-size="38" font-weight="700" fill="#1d2450">${h[l]}</text>${a[l].map((x,i)=>`<g transform="translate(${65+i*(count===2?540:375)} 180)"><rect width="${count===2?470:320}" height="210" rx="28" fill="${i===0?'#e0d9ff':i===1?'#f7c8e7':'#d9eef7'}"/><circle cx="50" cy="48" r="25" fill="${i===0?'#6b54db':i===1?'#c33472':'#3186a5'}"/><text x="50" y="56" text-anchor="middle" font-family="Arial" font-size="21" fill="white">${i+1}</text><text x="32" y="132" font-family="Arial" font-weight="700" font-size="21" fill="#1d2450">${x}</text></g>`).join('')}</svg>`;
}
for(const l of ['zh','ko']){
  const n=`hero-${slug}-${l}-v1`, svg=path.join(out,'blog',`${n}.svg`), png=path.join(out,'blog',`${n}.png`), profile=`/tmp/wem-p22-${l}-${process.pid}`;
  await fs.writeFile(svg,cover(l));
  execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless','--disable-gpu','--no-first-run',`--user-data-dir=${profile}`,'--window-size=1792,896',`--screenshot=${png}`,`file://${svg}`],{stdio:'ignore'});
  execFileSync('sips',['-s','format','jpeg','-z','800','1600',png,'--out',path.join(out,'blog/optimized',`${n}.jpg`)],{stdio:'ignore'});
  execFileSync('sips',['-s','format','jpeg','-z','440','880',png,'--out',path.join(out,'blog/thumbs',`${n}.jpg`)],{stdio:'ignore'});
  for(const i of [1,2]) await fs.writeFile(path.join(out,'blog',`${slug}-${l}-body-${i}-v1.svg`),diagram(l,i));
}

const baseUrl=`https://www.weglobalmarketing.com/blog/${slug}`;
const langUrl=l=>l==='ko'?`https://www.weglobalmarketing.com/ko/blog/${slug}`:`${baseUrl}?lang=zh`;
const locale=l=>l==='ko'?'ko-KR':'zh-CN';
const relatedHref=(l,s)=>l==='ko'?`/ko/blog/${s}`:`/blog/${s}?lang=zh`;
const section=l=>`<article class="article ${l}" lang="${locale(l)}"><p class="eyebrow">${l==='zh'?'K-BEAUTY 渠道运营':'K-BEAUTY 채널 운영'}</p><h1>${title[l]}</h1><p class="byline">WE Marketing Team · ${l==='zh'?'2026 年 12 月 12 日':'2026년 12월 12일'}</p><img class="hero" src="/blog/hero-${slug}-${l}-v1.png" alt="${title[l]}">${paras[l].map((p,i)=>`<h2>${headings[l][i]}</h2>${i===3?`<img class="body" src="/blog/${slug}-${l}-body-1-v1.svg" alt="${headings[l][i]}">`:''}${i===8?`<img class="body" src="/blog/${slug}-${l}-body-2-v1.svg" alt="${headings[l][i]}">`:''}<p>${p}</p>`).join('')}<section><h2>${l==='zh'?'常见问题':'자주 묻는 질문'}</h2>${faq[l].map(([q,a])=>`<h3>${q}</h3><p>${a}</p>`).join('')}</section><section><h2>${l==='zh'?'相关 WEM 指南':'관련 WEM 가이드'}</h2><p><a href="${relatedHref(l,'kbeauty-us-channel-sequence')}">${l==='zh'?'K-beauty 美国渠道顺序':'K-뷰티 미국 채널 순서'}</a> · <a href="${relatedHref(l,'tiktok-hero-vs-retail-hero')}">${l==='zh'?'TikTok Hero 与零售 Hero':'TikTok 히어로와 리테일 히어로'}</a> · <a href="${relatedHref(l,'tiktok-cross-channel-measurement')}">${l==='zh'?'跨渠道测量':'크로스채널 측정'}</a></p></section><section><h2>${l==='zh'?'来源说明':'출처 안내'}</h2><p>${sourceNote[l]}</p></section></article>`;
const graph=['zh','ko'].flatMap(l=>[{'@type':'BlogPosting',headline:title[l],datePublished:date,dateModified:date,inLanguage:locale(l),mainEntityOfPage:langUrl(l),image:`https://www.weglobalmarketing.com/blog/hero-${slug}-${l}-v1.png`,author:{'@type':'Organization',name:'WE Marketing Team'}},{'@type':'FAQPage',inLanguage:locale(l),mainEntity:faq[l].map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}]);
const css=`*{box-sizing:border-box}body{margin:0;background:#fbfaf7;color:#24202b;font:18px/1.75 Arial,sans-serif}.nav{display:flex;gap:17px;align-items:center;padding:14px 6%;border-bottom:1px solid #ddd}.nav img,footer img{width:76px}.sp{flex:1}.nav a{color:#181522;text-decoration:none;font-weight:700}.wrap{max-width:980px;margin:auto;padding:34px 22px 68px}.article{display:none}.zh{display:block}html[data-lang=ko] .article{display:none}html[data-lang=ko] .ko{display:block}.eyebrow{font-weight:800;color:#2858c7;letter-spacing:.12em}.hero,.body{width:100%;display:block;border-radius:18px;margin:24px 0}h1{font-size:clamp(40px,6vw,72px);line-height:1.06;letter-spacing:-.045em;overflow-wrap:anywhere}h2{font-size:clamp(28px,4vw,43px);line-height:1.16;margin:60px 0 12px}h3{font-size:23px}.cta{background:linear-gradient(115deg,#f22b98,#6946d7);padding:56px 22px;text-align:center;color:#fff}.cta a{background:#fff;color:#17131d;border-radius:28px;padding:14px 24px;text-decoration:none;font-weight:700}.cta .ko-copy{display:none}html[data-lang=ko] .cta .zh-copy{display:none}html[data-lang=ko] .cta .ko-copy{display:block}footer{padding:32px 7%;background:#111019;color:#fff}@media(max-width:650px){.wrap{padding:22px 16px 50px}h1{font-size:36px}p{font-size:17px}h2{margin-top:44px}}`;
const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>const k=location.pathname.startsWith('/ko/');document.documentElement.dataset.lang=k?'ko':'zh';document.documentElement.lang=k?'ko-KR':'zh-CN'</script><link rel="canonical" href="${baseUrl}?lang=zh"><script>if(document.documentElement.dataset.lang==='ko')document.querySelector('link[rel=canonical]').href='https://www.weglobalmarketing.com/ko/blog/${slug}'</script><link rel="alternate" hreflang="zh-CN" href="${baseUrl}?lang=zh"><link rel="alternate" hreflang="ko-KR" href="https://www.weglobalmarketing.com/ko/blog/${slug}"><link rel="alternate" hreflang="x-default" href="${baseUrl}?lang=zh"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script><style>${css}</style></head><body><nav class="nav"><a href="/"><img src="/assets/we-logo.png" alt="WE Marketing"></a><span class="sp"></span><a href="/blog">BLOG</a><a href="/blog/${slug}?lang=zh">中文</a><a href="/ko/blog/${slug}">한국어</a></nav><main class="wrap">${section('zh')}${section('ko')}</main><section class="cta"><h2>READY TO TALK TO WEM?</h2><p class="zh-copy">把渠道角色变成清楚、可执行、可回读的运营系统。</p><p class="ko-copy">채널 역할을 명확하고 실행 가능하며 다시 읽을 수 있는 운영 시스템으로 만드세요.</p><a href="https://scheduler.zoom.us/wendylin001">BOOK A DISCOVERY CALL</a></section><footer><img src="/assets/we-logo.png" alt="WE Marketing"><p>© 2026 WE Marketing.</p></footer></body></html>`;
await fs.writeFile(path.join(out,'blog',`${slug}.html`),html);
await fs.writeFile(path.join(out,'ko/blog',`${slug}.html`),html);

const post={slug,tags:['cross-border','shop-operations','campaign-growth'],cat:{zh:'K-BEAUTY 渠道运营',ko:'K-뷰티 채널 운영'},title,excerpt:{zh:'按控制权、发现路径、库存与证据归属，分清品牌店和零售商店铺的职责。',ko:'통제권, 발견 경로, 재고와 증거의 주인으로 브랜드샵과 리테일러 스토어의 역할을 나누세요.'},date:{en:'Dec 12, 2026',zh:'2026 年 12 月 12 日',ko:'2026년 12월 12일'},read:{zh:'13 分钟阅读',ko:'13분 읽기'},image:{zh:`hero-${slug}-zh-v1.png`,ko:`hero-${slug}-ko-v1.png`},languages:['zh','ko']};
const row=JSON.stringify(post).replace(/"([A-Za-z_$][\w$]*)":/g,'$1:');
let list=await fs.readFile(path.join(out,'BlogList.jsx'),'utf8');
if(list.includes(slug)) throw Error('duplicate');
list=list.replace('const BLOG_POSTS = [',`const BLOG_POSTS = [${row},`);
await fs.writeFile(path.join(out,'BlogList.jsx'),list);
let compiled=await fs.readFile(path.join(out,'BlogList.compiled.js'),'utf8');
compiled=compiled.replace('const BLOG_POSTS=[',`const BLOG_POSTS=[${row},`);
await fs.writeFile(path.join(out,'BlogList.compiled.js'),compiled);
let idx=await fs.readFile(path.join(out,'blog.html'),'utf8');
await fs.writeFile(path.join(out,'blog.html'),idx.replace(/BlogList\.compiled\.js\?v=[^"']+/,`BlogList.compiled.js?v=${sha(compiled).slice(0,12)}`));
let sm=await fs.readFile(path.join(out,'sitemap.xml'),'utf8');
await fs.writeFile(path.join(out,'sitemap.xml'),sm.replace('</urlset>',`<url><loc>${baseUrl}?lang=zh</loc><lastmod>${date}</lastmod></url><url><loc>https://www.weglobalmarketing.com/ko/blog/${slug}</loc><lastmod>${date}</lastmod></url></urlset>`));
let kr=await fs.readFile(path.join(out,'ko-runtime/BlogList.compiled.js'),'utf8');
kr=kr.replace('const KOREAN_BLOG_POSTS=[','const KOREAN_BLOG_POSTS=['+JSON.stringify({slug,title:title.ko,excerpt:post.excerpt.ko,category:'K-뷰티 채널 운영',date:'2026-12-12',image:`thumbs/hero-${slug}-ko-v1.jpg`})+',');
await fs.writeFile(path.join(out,'ko-runtime/BlogList.compiled.js'),kr);
let ki=await fs.readFile(path.join(out,'ko/blog.html'),'utf8');
await fs.writeFile(path.join(out,'ko/blog.html'),ki.replace(/BlogList\.compiled\.js\?v=[^"']+/,`BlogList.compiled.js?v=${sha(kr).slice(0,12)}`));
let ll=await fs.readFile(path.join(out,'llms.txt'),'utf8');
await fs.writeFile(path.join(out,'llms.txt'),ll+`\n- ${title.zh}: ${baseUrl}?lang=zh\n- ${title.ko}: https://www.weglobalmarketing.com/ko/blog/${slug}\n`);
console.log(JSON.stringify({out,compiled:sha(compiled).slice(0,12),ko:sha(kr).slice(0,12),zhChars:paras.zh.join('').length,koChars:paras.ko.join('').length}));
