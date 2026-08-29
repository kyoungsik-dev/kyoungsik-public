import type { QuizQuestion } from '../types/study';

export const administrativeQuiz: QuizQuestion[] = [
  {
    id: 'aq-1', subject: 'admin', kind: 'ox',
    prompt: '처분사유의 추가·변경은 처분 이후에 새로 발생한 사유라도 기본적 사실관계가 비슷하면 허용된다.',
    options: ['O', 'X'], answer: 'X',
    explanation: '추가·변경할 사유는 처분 당시 존재해야 한다. 이후 새로 발생한 사유는 별도 처분의 근거가 될 수 있을 뿐이다.',
  },
  {
    id: 'aq-2', subject: 'admin', kind: 'blank',
    prompt: '원고적격의 법률상 이익은 근거 및 관련 법규가 보호하는 (　)·(　)·(　) 이익이다.',
    answer: '개별적·직접적·구체적', acceptedAnswers: ['개별적직접적구체적', '개별적 직접적 구체적'],
    explanation: '판례는 공익의 반사적 결과가 아니라 개별적·직접적·구체적으로 보호되는 이익인지 본다.',
  },
  {
    id: 'aq-3', subject: 'admin', kind: 'multiple',
    prompt: '다음 중 집행정지의 소극적 요건은?',
    options: ['본안소송이 계속 중일 것', '회복하기 어려운 손해가 있을 것', '공공복리에 중대한 영향을 미칠 우려가 없을 것', '긴급한 필요가 있을 것'],
    answer: '공공복리에 중대한 영향을 미칠 우려가 없을 것',
    explanation: '공공복리 중대 영향 우려가 없어야 하고 본안청구가 이유 없음이 명백하지 않아야 한다는 점이 소극적 한계다.',
  },
  {
    id: 'aq-4', subject: 'admin', kind: 'ox',
    prompt: '무효등확인소송에는 취소소송과 같은 제소기간 제한이 적용된다.',
    options: ['O', 'X'], answer: 'X',
    explanation: '무효등확인소송에는 제소기간 제한이 없다. 행정심판 전치도 원칙적으로 적용되지 않는다.',
  },
  {
    id: 'aq-5', subject: 'admin', kind: 'blank',
    prompt: '처분사유 추가·변경은 (　)의 동일성이 인정되는 범위에서 허용된다.',
    answer: '기본적 사실관계', acceptedAnswers: ['기본적사실관계'],
    explanation: '법적 평가나 근거 조문이 아니라 처분의 기초가 되는 사회적 사실관계가 기본적인 점에서 같은지를 본다.',
  },
  {
    id: 'aq-6', subject: 'admin', kind: 'multiple',
    prompt: '취소되지 않은 처분의 단순 위법을 이유로 국가배상을 청구한 경우 가장 옳은 설명은?',
    options: ['민사법원은 언제나 위법을 판단할 수 없다.', '민사법원은 처분 효력을 취소하면서 배상할 수 있다.', '효력을 직접 부정하지 않는 범위에서 위법성을 독자적으로 심사할 수 있다.', '행정청 동의가 있어야 심사할 수 있다.'],
    answer: '효력을 직접 부정하지 않는 범위에서 위법성을 독자적으로 심사할 수 있다.',
    explanation: '국가배상책임의 위법성 심사는 처분을 취소하거나 효력을 부정하는 것과 구별된다.',
  },
  {
    id: 'aq-7', subject: 'admin', kind: 'ox',
    prompt: '원처분주의에 따르면 재결 후 취소소송의 대상은 원칙적으로 원처분이다.',
    options: ['O', 'X'], answer: 'O',
    explanation: '재결 자체의 고유한 위법이 있을 때만 재결취소소송이 문제되고 원칙은 원처분이다.',
  },
  {
    id: 'aq-8', subject: 'admin', kind: 'multiple',
    prompt: '부작위위법확인소송의 요건이 아닌 것은?',
    options: ['법규상 또는 조리상 신청권', '상당한 기간의 경과', '처분이 존재하지 않음', '반드시 행정심판을 먼저 거침'],
    answer: '반드시 행정심판을 먼저 거침',
    explanation: '법률에 특별한 규정이 없는 한 행정심판 전치가 일반적 필수요건은 아니다.',
  },
  {
    id: 'aq-9', subject: 'admin', kind: 'short',
    prompt: '취소소송의 두 제소기간을 쓰시오.',
    answer: '안 날부터 90일, 있은 날부터 1년', acceptedAnswers: ['90일 1년', '안날부터90일 있은날부터1년'],
    explanation: '처분 등이 있음을 안 날부터 90일과 처분 등이 있은 날부터 1년을 모두 확인한다.',
  },
  {
    id: 'aq-10', subject: 'admin', kind: 'multiple',
    prompt: '양립할 수 없는 두 허가신청 중 탈락자가 경쟁 신청인에 대한 허가를 다투는 소송은?',
    options: ['경쟁자소송', '경원자소송', '인인소송', '기관소송'],
    answer: '경원자소송',
    explanation: '서로 양립할 수 없는 신청이 경쟁하는 경우이므로 경원자소송이다.',
  },
  {
    id: 'aq-11', subject: 'admin', kind: 'outline',
    prompt: '집행정지 사례 답안에서 “요건” 아래에 둘 핵심 세부목차를 적으시오.',
    answer: '본안소송 계속 / 회복하기 어려운 손해 / 긴급한 필요 / 본안청구 명백히 이유 없음 여부 / 공공복리',
    acceptedAnswers: ['본안 회복하기어려운손해 긴급한필요 본안청구 공공복리'],
    explanation: '다섯 묶음을 순서 있게 적고 사례 사실을 각 요건에 포섭하면 된다.',
  },
  {
    id: 'aq-12', subject: 'admin', kind: 'short',
    prompt: '“회복하기 어려운 손해”가 금전보상 불가능한 손해에만 한정되는지 답하고 이유를 쓰시오.',
    answer: '아니다. 금전보상만으로 참고 견디기 현저히 곤란한 유·무형 손해도 포함한다.',
    acceptedAnswers: ['아니다 금전보상 참고 견디기 곤란', '아니오 유무형 손해'],
    explanation: '시험에서는 금전보상 불가능성에만 좁히지 말고 사회통념상 수인곤란성까지 적는다.',
  },
  {
    id: 'aq-13', subject: 'admin', kind: 'blank',
    prompt: '집행정지는 적법한 (　)이 계속 중이고, (　)를 예방하기 위한 (　)가 있어야 한다.',
    answer: '본안소송 / 회복하기 어려운 손해 / 긴급한 필요',
    acceptedAnswers: ['본안소송 회복하기어려운손해 긴급한필요'],
    explanation: '적극적 요건의 중심 세 묶음이다. 이어 본안청구의 명백한 이유 없음과 공공복리 중대 영향 여부를 확인한다.',
  },
];

export const laborQuiz: QuizQuestion[] = [
  {
    id: 'lq-1', subject: 'labor', kind: 'ox',
    prompt: '노동수요는 생산물 수요에서 파생된 수요이다.',
    options: ['O', 'X'], answer: 'O',
    explanation: '기업의 노동수요는 노동이 생산한 산출물의 판매가치에서 나오므로 파생수요다.',
  },
  {
    id: 'lq-2', subject: 'labor', kind: 'blank',
    prompt: '완전경쟁 생산물시장에서 노동의 한계생산가치는 VMPL = (　) × MPL이다.',
    answer: 'P', acceptedAnswers: ['가격', '생산물가격'],
    explanation: '완전경쟁에서 생산물 가격 P가 한계수입과 같아 VMPL과 MRPL도 일치한다.',
  },
  {
    id: 'lq-3', subject: 'labor', kind: 'multiple',
    prompt: 'Hicks-Marshall 법칙상 노동수요 탄력성을 더 크게 만드는 조건이 아닌 것은?',
    options: ['생산물 수요가 더 탄력적', '요소 대체가능성이 더 큼', '총비용 중 노동비용 비중이 더 작음', '다른 요소 공급이 더 탄력적'],
    answer: '총비용 중 노동비용 비중이 더 작음',
    explanation: '총비용 중 노동비용 비중이 클수록 임금 변화가 비용과 산출량에 미치는 영향이 커져 노동수요가 더 탄력적이다.',
  },
  {
    id: 'lq-4', subject: 'labor', kind: 'ox',
    prompt: '수요독점 노동시장에서 최저임금 도입은 항상 고용을 감소시킨다.',
    options: ['O', 'X'], answer: 'X',
    explanation: '적절한 최저임금은 MFC를 낮고 수평인 구간으로 만들어 임금과 고용을 함께 늘릴 수 있다.',
  },
  {
    id: 'lq-5', subject: 'labor', kind: 'short',
    prompt: 'Q=10√L일 때 MPL을 구하시오.',
    answer: '5/√L', acceptedAnswers: ['5루트L분의1', '5 L^-1/2'],
    explanation: '10L^(1/2)을 미분하면 5L^(−1/2)=5/√L이다.',
  },
  {
    id: 'lq-6', subject: 'labor', kind: 'multiple',
    prompt: '경쟁시장에서 구속력 있는 최저임금이 도입될 때 직접 나타나는 조합은?',
    options: ['노동수요 증가·노동공급 감소', '노동수요 감소·노동공급 증가', '노동수요와 공급 모두 감소', '고용과 임금 모두 반드시 증가'],
    answer: '노동수요 감소·노동공급 증가',
    explanation: '최저임금 수준에서 공급량과 수요량의 차이가 실업, 즉 노동 초과공급이다.',
  },
  {
    id: 'lq-7', subject: 'labor', kind: 'blank',
    prompt: '수요독점 기업은 (　) = MFC가 되는 지점에서 고용량을 정한다.',
    answer: 'MRPL', acceptedAnswers: ['한계수입생산'],
    explanation: '그 고용량을 노동공급곡선에 대입해 실제 임금을 읽는다.',
  },
  {
    id: 'lq-8', subject: 'labor', kind: 'ox',
    prompt: '위험한 직업의 높은 임금은 반드시 근로자의 생산성이 더 높다는 뜻이다.',
    options: ['O', 'X'], answer: 'X',
    explanation: '위험·불쾌함 같은 비금전적 불이익을 보상하는 보상임금격차일 수 있다.',
  },
  {
    id: 'lq-9', subject: 'labor', kind: 'multiple',
    prompt: '개인의 생산성을 관찰하기 어려워 집단 평균을 개인 평가에 쓰는 것은?',
    options: ['기호적 차별', '통계적 차별', '보상적 임금격차', '효율임금'],
    answer: '통계적 차별',
    explanation: '기호적 차별은 차별 선호, 통계적 차별은 정보 불완전이 출발점이다.',
  },
  {
    id: 'lq-10', subject: 'labor', kind: 'multiple',
    prompt: '효율임금의 생산성 상승 경로가 아닌 것은?',
    options: ['이직률 감소', '태만 비용 증가', '우수 노동자 유인', '시장청산을 위한 즉각적 임금 인하'],
    answer: '시장청산을 위한 즉각적 임금 인하',
    explanation: '효율임금은 오히려 시장청산임금보다 높은 임금을 유지해 비자발적 실업을 설명한다.',
  },
  {
    id: 'lq-11', subject: 'labor', kind: 'short',
    prompt: '장기 필립스곡선의 모양과 그 이유를 쓰시오.',
    answer: '자연실업률에서 수직. 기대가 조정되어 장기에는 인플레이션과 실업의 상충관계가 사라진다.',
    acceptedAnswers: ['수직 자연실업률 기대 조정', '수직 장기 상충관계 없음'],
    explanation: '기대인플레이션이 조정되면 실업은 자연실업률로 복귀한다.',
  },
  {
    id: 'lq-12', subject: 'labor', kind: 'outline',
    prompt: '노동수요 답안의 목차를 4단계로 적으시오.',
    answer: '파생수요 / 단기 노동수요 도출 / 장기 대체효과·규모효과 / Hicks-Marshall 탄력성',
    acceptedAnswers: ['파생수요 단기 장기 대체효과 규모효과 Hicks Marshall'],
    explanation: '공식만 적지 말고 단기 도출, 장기 효과 분해, 탄력성 결정요인까지 연결한다.',
  },
];

export const quizzes = {
  admin: administrativeQuiz,
  labor: laborQuiz,
};
