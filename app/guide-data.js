'use strict';
window.MOA_GUIDE = {
  "schemaVersion": 1,
  "version": "0.1-draft",
  "status": "editorial-draft",
  "koTitle": "수학적 사고의 탄생과 진화",
  "enTitle": "The Birth and Evolution of Mathematical Thought",
  "koSubtitle": "수와 도형에서 구조와 관계로",
  "enSubtitle": "From Numbers and Figures to Structures and Relations",
  "chapters": [
    {
      "table": {
        "ko": {
          "title": "같은 수 7, 다른 표현",
          "columns": [
            "표현",
            "의미"
          ],
          "rows": [
            [
              "7",
              "십진 표기"
            ],
            [
              "VII",
              "로마 숫자 표기"
            ],
            [
              "111₂",
              "이진 표기: 4+2+1"
            ]
          ]
        },
        "en": {
          "title": "The same number seven in different representations",
          "columns": [
            "Notation",
            "Meaning"
          ],
          "rows": [
            [
              "7",
              "Decimal"
            ],
            [
              "VII",
              "Roman numeral"
            ],
            [
              "111₂",
              "Binary: 4+2+1"
            ]
          ]
        }
      },
      "id": "counting",
      "number": 1,
      "ko": {
        "title": "인간은 왜 세기 시작했는가",
        "summary": "수는 물건에서 추출된 관계인가, 독립적인 대상인가? 일대일 대응에서 위치 기수법까지, 수학의 출발을 살핀다."
      },
      "en": {
        "title": "Why Did Humans Begin to Count?",
        "summary": "Is number a relation abstracted from objects, or an independent object? Explore the beginnings of mathematical thought, from one-to-one correspondence to numeral systems."
      },
      "tags": "수, 수량, 자연수, 측량, 추상화, 자연수, number, counting, abstraction, measurement",
      "related": [
        "classics",
        "modern",
        "history",
        "philosophy"
      ],
      "sections": [
        {
          "id": "counting-01",
          "kind": "history",
          "ko": {
            "title": "세는 행위와 수의 표현",
            "text": "집에 돌아오는 양을 우리 안에 들일 때 한 마리마다 돌 하나를 다른 바구니로 옮긴다고 상상해 보자. 다음 날 아침 돌과 양을 다시 짝지을 수 있다면, 양의 이름이나 무늬를 기억하지 않고도 몇 마리가 없는지 알아낼 수 있다. 이 장면은 특정한 고고학적 사건을 재현한 것이 아니라 수 개념의 발생을 설명하기 위한 현대적 사고 실험이다. 물건 한 개와 표시 한 개를 대응시킨다는 간단한 행위에, 서로 전혀 다른 대상이 공통된 양적 성질을 가질 수 있다는 추상화가 이미 담겨 있다.\n기록이 남기 시작하면 이전에 있던 양과 오늘 있는 양을 비교하고, 내일의 수요를 예상하고, 다른 사람에게 수량을 전달할 수 있다. 이러한 행위는 교환, 물자의 관리, 달력, 분배 및 측정과 결합하여 여러 사회에서 서로 다른 수학적 표현을 낳았다. 다만 남아 있는 기록만으로 인류가 처음으로 수를 생각한 때나 한 가지 공통의 기원을 확정할 수는 없다. 역사적 자료의 부재를 사고 자체의 부재로 착각하지 않는 것이 출발점이다."
          },
          "en": {
            "title": "Counting and representing number",
            "text": "Imagine moving one pebble into a basket for each sheep entering a pen. The next morning, pairing sheep with pebbles can show whether any are missing without remembering their names or markings. This is a modern thought experiment, not a reconstruction of a specific archaeological event. In matching one object to one sign, we already abstract a shared quantitative feature across very different objects.\nOnce quantities can be recorded, people can compare yesterday with today, anticipate future needs, and communicate quantities. These practices interacted with exchange, storage, calendars, division of resources and measurement, leading to different mathematical representations in different societies. Surviving records cannot establish the first moment when humans conceived number or a single universal origin. Absence of surviving evidence is not evidence that mathematical thought was absent."
          },
          "sources": [
            "MATH-OVERVIEW",
            "EGY-NUM"
          ]
        },
        {
          "id": "counting-02",
          "kind": "concept",
          "ko": {
            "title": "수와 숫자는 같은 것이 아니다",
            "text": "자연수 7은 손가락 일곱 개, 나무 막대 일곱 개, 일곱 번의 소리로 나타낼 수 있다. 7, VII, 111(이진법)은 표기법은 다르지만 동일한 수를 가리킬 수 있다. 우리가 글자 7을 지운다고 해서 수 7에 관한 수학적 관계까지 사라지지는 않는다. 숫자라는 기호와 수라는 개념을 구별하면, 수학의 핵심이 단순한 기호 조작만으로 설명되지 않는다는 사실이 드러난다.\n오늘날에는 자연수를 순서에 따른 위치로 볼 수도 있고, 유한한 모임이 가진 원소의 개수로 볼 수도 있다. 첫째는 순서의 측면이고 둘째는 크기의 측면이다. 경주에서 일곱 번째라는 말과 참가자가 일곱 명이라는 말은 동일한 수를 사용하지만 관심의 대상이 다르다. 덧셈과 곱셈은 이러한 공통적 구조에 일정한 규칙을 부여한다."
          },
          "en": {
            "title": "Number is not numeral",
            "text": "The natural number seven may be represented by seven fingers, seven sticks, or seven sounds. The numerals 7, VII and 111 in binary can denote the same number. Erasing the written symbol 7 does not erase the mathematical relationships involving seven. Distinguishing the notation from the concept shows why mathematics cannot be reduced simply to manipulating written marks.\nNatural numbers may express positions in an ordered sequence or sizes of finite collections. The first use is ordinal, the second cardinal. Finishing seventh in a race and having seven participants use the same number but concern different things. Addition and multiplication give regular operations to this common structure."
          },
          "sources": []
        },
        {
          "id": "counting-03",
          "kind": "example",
          "ko": {
            "title": "위치가 의미를 바꾸는 기수법",
            "text": "십진법의 304는 3×100+0×10+4이다. 같은 세 가지 숫자라도 순서가 바뀌면 값이 달라진다. 이진법에서는 1011₂=1×8+0×4+1×2+1=11₁₀이다. 기호 자체보다 기호가 놓인 위치와 기수(밑)가 중요하다. 위치적 기수법은 적은 수의 기호를 반복하여 매우 큰 수를 표시할 수 있게 한다.\n이 사례는 나중에 만나는 추상 구조의 작은 예다. 서로 다른 표기에서 어떤 관계를 유지하고 어떤 표현만 바꾸는지 살피면, 수학적 번역의 원리도 이해할 수 있다. 현대 컴퓨터의 이진 표현도 이와 연결되지만, 고대의 위치적 기수법을 컴퓨터의 발명으로 소급해서 설명할 수는 없다."
          },
          "en": {
            "title": "Place value changes meaning",
            "text": "In decimal notation 304 means 3×100+0×10+4. Reordering the symbols changes the value. In binary, 1011₂=1×8+0×4+1×2+1=11₁₀. The position and base matter more than a symbol in isolation. Positional notation can express very large numbers using a small repeated alphabet.\nThis is a modest preview of abstract structure. By asking which relations are preserved and which representations change, we see how mathematical translation works. Modern binary computers are connected to this idea, but ancient place-value systems must not be described as though they were invented for computers."
          },
          "sources": []
        },
        {
          "id": "counting-04",
          "kind": "concept",
          "ko": {
            "title": "양을 세는 것과 측정하는 것",
            "text": "사과 다섯 개의 개수는 보통 정확히 셀 수 있다. 그러나 탁자의 길이를 자로 잴 때는 단위와 측정 도구가 필요하며 관측값에는 오차가 있을 수 있다. 길이 2.35m는 현실의 물체에 대한 측정 결과인 동시에 연속적인 양을 수로 대응시키는 모델이다. 수학 안에서는 정확히 정의된 길이와 실수의 관계를 연구하지만, 현실에서 얻은 숫자는 관측 절차와 그 한계를 갖는다.\n이 차이를 잊으면 도구가 내놓은 정밀한 소수점 자릿수를 대상의 정확성과 혼동하기 쉽다. 모델을 세울 때 무엇을 셌는가, 무엇을 측정했는가, 어떤 단위를 선택했는가, 무엇을 생략했는가를 묻는 것은 오늘날의 통계·과학·AI에서도 중요하다. 수학은 세계를 이해하는 강력한 방법이지만 세계에 대한 모든 판단과 동일하지는 않다."
          },
          "en": {
            "title": "Counting versus measuring",
            "text": "Five apples can normally be counted exactly. Measuring a table requires a unit and an instrument, and the observed value may contain error. A length of 2.35 metres is both an observation about an object and a numerical model of continuous quantity. Mathematics studies precisely defined lengths and real numbers, whereas measurements have procedures and limitations.\nConfusing these can turn a tool’s many decimal places into false confidence about the object. What was counted or measured? Which unit was chosen? What was left out? Such questions matter in statistics, science and AI. Mathematics is a powerful way to understand the world; it is not identical to every judgment about the world."
          },
          "sources": []
        },
        {
          "id": "counting-05",
          "kind": "reflection",
          "ko": {
            "title": "추상화는 현실의 부정인가",
            "text": "같은 수량을 가진 구슬과 책을 동일하게 취급하는 것은 그것들의 물질적인 차이를 잠시 보류한다는 뜻이다. 그러나 추상화가 차이를 모두 부정하는 것은 아니다. 우리가 관심을 갖는 관계를 선택하여 더 분명히 드러내는 것이다. 추상화는 생산적이면서도 선택적이다. 수학적 표현이 적절한가를 평가하려면 그 표현이 어떤 목적을 갖고 있는지도 보아야 한다.\n이 책의 첫 질문은 '인간은 왜 수를 발명했는가?'에 머물지 않는다. 수학적 대상을 발견한 것인지 발명한 것인지, 여러 표기와 서로 다른 문화의 수학이 동일한 관계를 탐구한다고 말할 근거가 무엇인지 묻는다. 이 질문들은 마지막 장의 연산, 이해, 판단의 문제까지 이어진다."
          },
          "en": {
            "title": "Is abstraction a rejection of reality?",
            "text": "Treating equally numerous beads and books alike is a temporary suspension of their material differences, not a denial of all differences. Abstraction selects relationships in order to make them clearer. It is productive but selective. To evaluate whether a representation is appropriate, we must also consider its purpose.\nOur opening question is not merely why humans invented numbers. Were mathematical objects discovered or invented? On what basis can we say that different notations and cultural mathematical practices investigate the same relations? These questions lead all the way to calculation, understanding and judgment in the final chapter."
          },
          "sources": []
        },
        {
          "id": "counting-06",
          "kind": "exercise",
          "ko": {
            "title": "직접 해보기",
            "text": "13을 이진법으로 표현하고, 왜 1101₂와 13₁₀의 값이 같은지 설명하라. 또 책 13권과 사람 13명은 어떤 점에서 같은가, 어떤 점에서는 비교하기 어려운가?"
          },
          "en": {
            "title": "Try it yourself",
            "text": "Write thirteen in binary and explain why 1101₂ and 13₁₀ have the same value. In what respect are thirteen books and thirteen people the same, and in what respects are they difficult to compare?"
          },
          "sources": []
        },
        {
          "id": "counting-07",
          "kind": "answer",
          "ko": {
            "title": "해설",
            "text": "13=8+4+1이므로 1101₂이다. 양자는 일대일 대응을 만들 수 있다는 의미에서 수량이 같다. 책과 인간의 가치나 기능이 같다는 결론은 수량의 동등성에서 나오지 않는다."
          },
          "en": {
            "title": "Explanation",
            "text": "Thirteen equals eight plus four plus one, so its binary representation is 1101₂. One can pair the two collections one-to-one, so their cardinalities agree. Equal cardinality does not imply equal value or function."
          },
          "sources": []
        }
      ]
    },
    {
      "table": {
        "ko": {
          "title": "13×17: 두 배 늘리기",
          "columns": [
            "선택",
            "대응하는 수"
          ],
          "rows": [
            [
              "1 ✓",
              "17"
            ],
            [
              "2",
              "34"
            ],
            [
              "4 ✓",
              "68"
            ],
            [
              "8 ✓",
              "136"
            ],
            [
              "13",
              "221"
            ]
          ]
        },
        "en": {
          "title": "13×17: doubling",
          "columns": [
            "Selected power",
            "Corresponding value"
          ],
          "rows": [
            [
              "1 ✓",
              "17"
            ],
            [
              "2",
              "34"
            ],
            [
              "4 ✓",
              "68"
            ],
            [
              "8 ✓",
              "136"
            ],
            [
              "13",
              "221"
            ]
          ]
        }
      },
      "id": "ancient",
      "number": 2,
      "ko": {
        "title": "고대 문명의 수학적 지혜",
        "summary": "이집트의 파피루스와 메소포타미아의 점토판에 담긴 계산 체계를 살펴보고, 실용과 이론을 이분법적으로 대립시키지 않는다."
      },
      "en": {
        "title": "The Mathematical Wisdom of Ancient Civilizations",
        "summary": "Explore calculation in Egyptian papyri and Mesopotamian tablets without treating practical and theoretical mathematics as opposites."
      },
      "tags": "이집트, 바빌로니아, 파피루스, 점토판, 60진법, 분수, 고대, Egypt, Babylon, sexagesimal, fraction",
      "related": [
        "classics",
        "history",
        "modern"
      ],
      "sections": [
        {
          "id": "ancient-01",
          "kind": "history",
          "ko": {
            "title": "남아 있는 자료에서 출발하기",
            "text": "이집트에서 전해지는 린드 파피루스와 모스크바 파피루스는 고대 수학의 중요한 자료다. 거기에는 곱셈, 분수, 면적, 부피와 같은 문제 및 풀이 절차가 등장한다. 메소포타미아에서는 파피루스보다 오래 보존되기 쉬운 점토판이 여러 계산과 교육의 흔적을 남겼다. 두 문명의 자료는 행정과 실용의 요구가 정교한 수학적 방법을 촉진했다는 견해를 뒷받침한다.\n그러나 이집트 기하학이 오직 나일강 범람 이후의 측량에서 생겨났다고 단정할 수는 없다. 그런 유래 설명은 후대의 이야기와 현존 자료를 구별해 검토해야 한다. 또 점토판과 파피루스의 내용이 당대 사람들의 모든 수학적 사고를 대표하지는 않는다. 보존된 문서의 성격과 역사적 현실의 전체를 구분해야 한다."
          },
          "en": {
            "title": "Begin with surviving evidence",
            "text": "The Rhind and Moscow papyri are important surviving sources of Egyptian mathematics. They include problems and procedures involving multiplication, fractions, areas and volumes. In Mesopotamia, comparatively durable clay tablets preserve evidence of calculation and education. The records from both civilizations support an account in which practical and administrative needs encouraged sophisticated mathematical methods.\nHowever, Egyptian geometry cannot be said to have originated solely in land surveys following the flooding of the Nile. Origin stories must be distinguished from surviving evidence. Nor do tablets and papyri represent every mathematical thought of their societies. The character of surviving documents must not be confused with the whole historical reality."
          },
          "sources": [
            "EGY-MATH",
            "EGY-PAP",
            "MATH-OVERVIEW"
          ]
        },
        {
          "id": "ancient-02",
          "kind": "example",
          "ko": {
            "title": "두 배로 곱하기",
            "text": "오늘날 13×17을 계산할 때 세로셈을 사용할 수 있다. 이집트 계산법에서 발견되는 두 배 늘리기 방식에 착안하면 다음과 같이 계산할 수 있다. 1에 17, 2에 34, 4에 68, 8에 136을 대응시킨다. 13을 8+4+1로 나누고 오른쪽 대응값을 더하면 136+68+17=221이다. 이 예제의 숫자는 설명을 위해 새로 정한 것이다.\n이 방식은 큰 수를 두 배로 반복 확대하고 필요한 결과만 합하는 방법이다. 현대적으로 해석하면 13을 2의 거듭제곱들의 합으로 나타내는 이진 분해와 연결된다. 그러나 고대 필경사가 사용한 기호와 사고를 오늘날의 이진 컴퓨터 용어로 직접 등치하면 안 된다. 수학적 유사성과 역사적 동일성은 별개다."
          },
          "en": {
            "title": "Multiplication by doubling",
            "text": "To calculate 13×17, one might use modern long multiplication. Inspired by the doubling method found in Egyptian mathematics, pair 1 with 17, 2 with 34, 4 with 68, and 8 with 136. Decompose thirteen as 8+4+1 and add the corresponding values: 136+68+17=221. These numbers are newly chosen for the illustration.\nThe method repeatedly doubles a value and combines the needed terms. In modern terms, it is related to binary decomposition into powers of two. That does not mean that an ancient scribe had the symbols or concepts of a modern binary computer. Mathematical similarity is distinct from historical identity."
          },
          "sources": [
            "EGY-PAP"
          ]
        },
        {
          "id": "ancient-03",
          "kind": "concept",
          "ko": {
            "title": "단위분수와 여러 표현",
            "text": "오늘날 5/6은 분자와 분모로 간결하게 표현하지만 1/2+1/3으로도 나타낼 수 있다. 고대 이집트의 분수 계산에서는 1/n 형태의 단위분수가 중요한 역할을 했다. 서로 다른 분수 표현을 합성하거나 분해하는 과정은 분배 문제에서 유용한 계산 방법이 될 수 있다.\n현대 독자는 5/6을 0.8333…이라고 쓸 수도 있다. 어떤 표기법이 좋은지는 계산의 목적과 허용되는 표현에 따라 달라진다. 계산이 간단하다는 이유만으로 현대 기호가 모든 역사적 질문에 우월한 답이 되는 것은 아니다. 각각의 표기는 서로 다른 교육·기록·계산의 환경 속에서 형성되었다."
          },
          "en": {
            "title": "Unit fractions and multiple representations",
            "text": "Today five-sixths is compactly written with a numerator and denominator, but it is also one-half plus one-third. Unit fractions of the form 1/n played a major role in Egyptian fractional calculation. Combining and decomposing fractional representations can support practical division problems.\nModern readers can also write five-sixths as 0.8333…. Which notation is useful depends on the purpose and the permitted representations. Simpler computation does not make modern notation the superior answer to every historical question. Each representation emerged within particular educational, documentary and calculative practices."
          },
          "sources": [
            "EGY-MATH"
          ]
        },
        {
          "id": "ancient-04",
          "kind": "history",
          "ko": {
            "title": "메소포타미아의 60진 위치 기수법",
            "text": "메소포타미아 수학의 특징 중 하나는 60을 밑으로 한 위치적 수 표현이다. 60은 2, 3, 4, 5, 6 등 여러 작은 정수로 나누어떨어진다. 따라서 분수나 비율을 표현할 때 편리한 경우가 많다. 현대적으로 1;30을 1+30/60=1.5라고 읽는 예는 이러한 원리를 보여 준다. 다만 원래 점토판에서 자리의 크기를 확인하는 문제는 현대의 소수점 표기만큼 명시적이지 않을 수 있다.\n플림프턴 322로 불리는 점토판에 관련된 수들은 현대적으로 피타고라스 관계를 만족하는 정수들의 연구와 연결해 해석할 수 있다. 그러나 그 점토판의 정확한 용도와 제작 방식에 대해서는 복수의 역사학적 해석이 있다. '최초의 삼각법 표'라고 단정하거나 특정한 용도를 확실한 사실로 제시하지 않는다."
          },
          "en": {
            "title": "Mesopotamian sexagesimal place value",
            "text": "An important feature of Mesopotamian mathematics is positional representation with base sixty. Sixty divides evenly by many small integers, including 2, 3, 4, 5 and 6, often making fractional and proportional representation convenient. The modern convention 1;30=1+30/60=1.5 illustrates the principle. The magnitude represented by positions on original tablets could be less explicit than in modern decimal-point notation.\nNumbers on the tablet called Plimpton 322 can be interpreted in relation to integer solutions of the Pythagorean relationship. Historians disagree over its precise purpose and methods of construction. It should not be definitively labeled the earliest trigonometric table or assigned a certain use."
          },
          "sources": [
            "BAB-NUM",
            "BAB-TRIP"
          ]
        },
        {
          "id": "ancient-05",
          "kind": "reflection",
          "ko": {
            "title": "실용은 이론의 반대가 아니다",
            "text": "계산 규칙을 정확히 반복할 수 있으며 다른 수치에 적용할 수 있으려면 일정한 일반화가 필요하다. 어떤 고대 문서에 결론과 풀이 절차가 있고 별도의 공리적 증명이 없다고 해서 그 저자가 아무런 이유도 생각하지 않았다고 결론 내릴 수는 없다. 그리스식 증명과는 다른 설명 방식이 있었을 가능성을 자료를 통해 탐구해야 한다.\n실용과 이론은 오히려 서로 자극한다. 건축은 면적과 부피 문제를, 천문 관측은 주기와 각도 문제를, 거래는 비례와 분수 문제를 제기한다. 그러한 문제를 해결하는 과정에서 반복 가능한 관계가 발견되고, 그 관계를 일반화하는 질문이 뒤따른다. 오늘날의 응용 수학과 순수 수학도 이런 왕복 관계를 유지하고 있다."
          },
          "en": {
            "title": "Practice is not the opposite of theory",
            "text": "A rule that can be repeated accurately and applied to different numbers already requires a degree of generalization. When an ancient document gives a result and procedure without a separate axiomatic proof, it does not follow that its author considered no reasons. Evidence must be examined for forms of justification different from Greek proof.\nPractice and theory stimulate each other. Construction raises questions of area and volume, astronomy of periods and angles, trade of ratios and fractions. Recurring relationships can emerge from solving these problems, prompting further general questions. Modern applied and pure mathematics likewise maintain this reciprocal relationship."
          },
          "sources": []
        },
        {
          "id": "ancient-06",
          "kind": "exercise",
          "ko": {
            "title": "직접 해보기",
            "text": "두 배 늘리기 방식으로 19×23을 구하라. 또 60진 분수 0;45는 십진법의 얼마인가?"
          },
          "en": {
            "title": "Try it yourself",
            "text": "Calculate 19×23 by doubling. What is the decimal value of the sexagesimal fraction 0;45?"
          },
          "sources": []
        },
        {
          "id": "ancient-07",
          "kind": "answer",
          "ko": {
            "title": "해설",
            "text": "19=16+2+1이다. 23×16=368, 23×2=46, 23×1=23을 합하면 437이다. 0;45=45/60=3/4=0.75이다."
          },
          "en": {
            "title": "Explanation",
            "text": "Nineteen equals 16+2+1. Adding 368, 46 and 23 gives 437. The fraction 0;45 equals 45/60=3/4=0.75."
          },
          "sources": []
        }
      ]
    },
    {
      "table": {
        "ko": {
          "title": "관찰과 증명의 차이",
          "columns": [
            "활동",
            "확인할 수 있는 것"
          ],
          "rows": [
            [
              "유한 사례 관찰",
              "특정 사례의 성립"
            ],
            [
              "반례 제시",
              "보편 명제의 반박"
            ],
            [
              "전제에서 논증",
              "해당 전제 아래 결론의 필연성"
            ]
          ]
        },
        "en": {
          "title": "Observation and proof",
          "columns": [
            "Activity",
            "What it establishes"
          ],
          "rows": [
            [
              "Observe finitely many cases",
              "Validity for those cases"
            ],
            [
              "Give a counterexample",
              "Refutation of a universal statement"
            ],
            [
              "Reason from premises",
              "Necessity of the conclusion under those premises"
            ]
          ]
        }
      },
      "id": "proof",
      "number": 3,
      "ko": {
        "title": "증명한다는 것은 무엇인가",
        "summary": "유클리드의 공리적 전통과 소수의 무한성에서, 관찰과 논증의 차이 및 증명의 힘을 이해한다."
      },
      "en": {
        "title": "What Does It Mean to Prove?",
        "summary": "Use Euclidean axiomatic reasoning and the infinitude of primes to understand the difference between observation and demonstration."
      },
      "tags": "증명, 유클리드, 원론, 공리, 소수, 그리스, 피타고라스, proof, Euclid, axiom, primes",
      "related": [
        "classics",
        "modern",
        "philosophy",
        "problems"
      ],
      "sections": [
        {
          "id": "proof-01",
          "kind": "history",
          "ko": {
            "title": "증명의 전통은 어떻게 형성되었는가",
            "text": "고대 그리스 수학의 주요 성취는 서로 관련된 명제들을 조직하고, 전제에서 결론에 이르는 이유를 체계적으로 제시하는 방식의 발전에 있다. 탈레스와 피타고라스에게 여러 정리나 최초의 증명이 전해지지만, 당대 저술이 남아 있지 않거나 훨씬 뒤의 전승에 의존하는 경우가 많다. 특정 인물이 증명 개념을 한순간에 발명했다고 말하는 것은 신중해야 한다.\n기원전 약 300년경의 유클리드 《원론》은 선행 수학의 성과를 종합하고 정의, 공준, 공통 개념, 명제 등의 형태로 정리한 저술이다. 기하학뿐 아니라 비례, 정수에 관한 결과와 정다면체의 연구도 담고 있다. 저술은 후대의 필사, 편집, 주석, 번역 과정을 거쳐 전해졌다. 오늘 읽는 번역문과 원래의 표현을 구분하는 일 역시 수학사를 읽는 일부다."
          },
          "en": {
            "title": "How did the tradition of proof develop?",
            "text": "A major achievement of ancient Greek mathematics was the development of organized propositions and systematic accounts of why conclusions follow from premises. Many theorems and first proofs are attributed to Thales and Pythagoras, but contemporary writings are often unavailable and evidence relies on much later traditions. It is prudent not to say that a single individual invented proof at one moment.\nEuclid's Elements, composed around 300 BCE, organizes earlier mathematical achievements through definitions, postulates, common notions and propositions. It includes geometry, proportions, results about integers and regular polyhedra. The work reached us through manuscript transmission, editing, commentary and translation. Distinguishing a translation read today from an original expression is part of reading mathematical history."
          },
          "sources": [
            "GREEK-SOURCES",
            "THALES",
            "PYTH",
            "EUCLID"
          ]
        },
        {
          "id": "proof-02",
          "kind": "concept",
          "ko": {
            "title": "명제의 참과 증명의 타당성",
            "text": "세 변이 3, 4, 5인 삼각형에서 3²+4²=5²가 성립한다는 사실을 셀 수 없이 많은 그림으로 확인한다고 하자. 아무리 많은 그림이 같은 결과를 보이더라도 모든 직각삼각형의 두 직각변 a, b와 빗변 c가 a²+b²=c²를 만족한다는 일반 명제 전체를 증명한 것은 아니다. 반대로 모든 사례에서 참이라는 명제를 반박하려면 단 하나의 적절한 반례만 있으면 된다.\n증명은 명확한 가정, 이미 인정된 결과, 정의 및 논리 규칙을 이용하여 결론이 따라올 수밖에 없음을 보이는 과정이다. 명제가 무엇을 뜻하는지 분명해야 하며, 수학적 체계 안에서 어떤 가정을 사용하는지도 밝혀야 한다. 그림은 추론의 단서를 제공하고 이해를 돕지만, 그림에서 우연히 그려진 각도나 대칭을 논증의 근거로 사용할 때는 해당 성질이 실제로 보장되는지 확인해야 한다."
          },
          "en": {
            "title": "Truth of a statement and validity of a proof",
            "text": "A triangle with sides 3, 4 and 5 satisfies 3²+4²=5². Even if countless drawings exhibit the same pattern, they do not prove the universal statement that the legs a, b and hypotenuse c of every right triangle satisfy a²+b²=c². Conversely, one suitable counterexample refutes a universal claim.\nA proof shows that a conclusion follows from specified assumptions, accepted results, definitions and rules of inference. The statement must have a clear meaning, and the assumptions of the mathematical system must be identified. Diagrams provide clues and improve understanding, but a symmetry or angle that merely happens to occur in a drawing must not be assumed to be guaranteed."
          },
          "sources": []
        },
        {
          "id": "proof-03",
          "kind": "example",
          "ko": {
            "title": "유클리드의 소수 논증",
            "text": "소수를 1보다 큰 자연수 가운데 1과 자기 자신으로만 나누어떨어지는 수로 정의한다. 2, 3, 5, 7은 소수다. 2, 3, 5만이 모든 소수라고 가정해 보자. 그 곱에 1을 더해 31을 만들면 2, 3, 5 어느 것으로도 나누어떨어지지 않는다.\n일반적으로 임의의 유한한 소수 목록 p₁, …, pₙ에 대해 N=p₁×⋯×pₙ+1을 만들면 N을 목록 안 어떤 소수로 나누어도 나머지는 1이다. N은 1보다 크므로 적어도 하나의 소인수를 가진다. 그 소인수는 원래 목록에 없다. 따라서 어떤 유한한 목록도 모든 소수를 포함하지 못한다. 이 증명은 현대 표기를 이용한 재구성이며 《원론》 제9권 제20명제의 핵심 논증과 관련된다.\n주의: N 자체가 반드시 소수라는 주장은 틀리다. 논증은 N이 소수이든 합성수이든 기존 목록에 없는 소수가 있다는 것으로 충분하다. 소수 무한성의 예는 답을 구하는 계산에서 필연적 관계를 드러내는 논증으로 넘어가는 수학적 전환을 잘 보여 준다."
          },
          "en": {
            "title": "Euclid's argument about primes",
            "text": "Define a prime as a natural number greater than one whose only positive divisors are one and itself. The numbers 2, 3, 5 and 7 are prime. Suppose 2, 3 and 5 were all the primes. Their product plus one is 31, divisible by none of them.\nMore generally, for an arbitrary finite list of primes p₁, …, pₙ, construct N=p₁×⋯×pₙ+1. Dividing N by any prime on the list leaves remainder one. Since N>1, it has a prime divisor, and that divisor is absent from the list. Hence no finite list includes every prime. This is a reconstruction in modern notation, related to the argument in Elements IX.20.\nBeware: N is not necessarily itself prime. It suffices that N has a prime divisor outside the list, whether N is prime or composite. The infinitude of primes illustrates the move from calculating an answer to revealing a necessary relationship."
          },
          "sources": [
            "PRIMES"
          ]
        },
        {
          "id": "proof-04",
          "kind": "concept",
          "ko": {
            "title": "공리는 왜 필요한가",
            "text": "어떤 증명의 출발점도 다시 증명해야 한다면 끝없는 소급이 발생한다. 공리적 방법은 체계의 출발점으로 채택하는 명제와 그로부터 추론하는 명제를 구별한다. 하지만 공리는 아무런 근거가 없는 자의적인 선언이라고만 볼 수 없다. 연구 대상의 성격, 공리들의 일관성, 풍부한 귀결 및 다른 체계와의 관계를 고려하여 선택할 수 있다.\n유클리드의 역사적 공준과 현대 형식 체계의 공리 개념에는 차이가 있다. 특히 그림을 통한 구성이나 크기의 직관이 고대의 논증에서 수행한 역할을 무시하면 원전을 실제보다 현대적인 것으로 읽게 된다. 공리의 선택과 그 선택으로부터 정리가 따라온다는 사실은 각각 다른 평가의 문제다."
          },
          "en": {
            "title": "Why do we need axioms?",
            "text": "If every starting point in a proof had to be proved first, an endless regress would result. Axiomatic methods distinguish accepted starting assumptions from propositions derived from them. Yet axioms are not necessarily arbitrary declarations. They may be evaluated according to the character of the subject matter, consistency, richness of consequences and relation to other systems.\nEuclid's historical postulates differ from the axioms of modern formal systems. Ignoring the role of construction and geometrical intuition in ancient arguments risks reading modern formalism into the source. The choice of axioms and the derivation of a theorem from them are different evaluative questions."
          },
          "sources": []
        },
        {
          "id": "proof-05",
          "kind": "reflection",
          "ko": {
            "title": "증명은 이해와 동일한가",
            "text": "매우 긴 증명의 모든 추론이 타당하다고 확인하더라도 왜 그 정리가 중요한지, 어떤 개념이 발견을 가능하게 했는지 즉시 이해되는 것은 아닐 수 있다. 그러나 증명의 타당성은 수학적 주장에 대한 필수적인 엄밀성의 기준이다. 증명과 설명은 경쟁 관계가 아니라 상호 보완 관계에 있다.\n증명에 대한 교육은 결과를 받아들이는 것에 그치지 않고 전제를 찾아내고, 핵심 발상을 재구성하고, 가능한 반례의 조건을 검토하도록 해야 한다. 수학사와 철학을 함께 다루는 모아마테마의 학습 방식 역시 이런 이해의 과정을 돕고자 한다."
          },
          "en": {
            "title": "Is proof identical to understanding?",
            "text": "Even confirming the validity of every step in a long proof may not immediately explain why its theorem matters or what ideas enabled its discovery. Yet validity remains an essential criterion of mathematical rigor. Proof and explanation are complementary rather than competing.\nLearning proof means doing more than accepting a result: identify its assumptions, reconstruct its key insight and examine the conditions under which counterexamples might occur. MoaMathema's combination of history and philosophy aims to support this process of understanding."
          },
          "sources": []
        },
        {
          "id": "proof-06",
          "kind": "exercise",
          "ko": {
            "title": "직접 해보기",
            "text": "2×3×5×7×11×13+1=30031은 반드시 소수인가? 59×509를 계산하고 이 결과가 소수 무한성의 증명에 어떤 영향을 주는지 설명하라."
          },
          "en": {
            "title": "Try it yourself",
            "text": "Must 2×3×5×7×11×13+1=30031 be prime? Calculate 59×509 and explain the effect on the proof of infinitely many primes."
          },
          "sources": []
        },
        {
          "id": "proof-07",
          "kind": "answer",
          "ko": {
            "title": "해설",
            "text": "59×509=30031이다. 따라서 N은 합성수일 수 있다. 그러나 59와 509는 처음 목록에 속하지 않는 소인수이므로 증명에 문제가 생기지 않는다. 필요한 결론은 새로운 소수가 존재한다는 것이다."
          },
          "en": {
            "title": "Explanation",
            "text": "59×509=30031, so N can be composite. But 59 and 509 are prime divisors outside the initial list, which does not undermine the proof. The required conclusion is that a new prime exists."
          },
          "sources": []
        }
      ]
    },
    {
      "table": {
        "ko": {
          "title": "라틴 방진 3×3 (현대 예시)",
          "columns": [
            "1열",
            "2열",
            "3열"
          ],
          "rows": [
            [
              "A",
              "B",
              "C"
            ],
            [
              "B",
              "C",
              "A"
            ],
            [
              "C",
              "A",
              "B"
            ]
          ]
        },
        "en": {
          "title": "3×3 Latin square (modern example)",
          "columns": [
            "Column 1",
            "Column 2",
            "Column 3"
          ],
          "rows": [
            [
              "A",
              "B",
              "C"
            ],
            [
              "B",
              "C",
              "A"
            ],
            [
              "C",
              "A",
              "B"
            ]
          ]
        }
      },
      "id": "asia",
      "number": 4,
      "ko": {
        "title": "동양의 또 다른 수학 전통",
        "summary": "중국의 산술과 논증, 인도의 수와 급수, 조선의 조합적 탐구를 비교하여 수학사의 다원성을 이해한다."
      },
      "en": {
        "title": "Mathematical Traditions Across Asia",
        "summary": "Compare Chinese calculation and justification, Indian number systems and series, and Korean combinatorial explorations to appreciate the plurality of mathematical history."
      },
      "tags": "중국, 구장산술, 유휘, 인도, 브라마굽타, 마다바, 케랄라, 한국, 최석정, China, Liu Hui, India, Madhava, Korea, Choi",
      "related": [
        "classics",
        "history",
        "mathematicians",
        "philosophy"
      ],
      "sections": [
        {
          "id": "asia-01",
          "kind": "history",
          "ko": {
            "title": "중국의 수학은 공식의 모음에 불과했는가",
            "text": "《구장산술》은 오랜 기간 축적된 문제와 절차를 담고 있으며, 토지 측량, 곡물 교환, 분배, 세금, 부피, 직각삼각형 계산, 연립 문제 등 다양한 영역을 포괄한다. 서양 수학사의 시각에서 이 책을 계산 기술의 집합으로만 평가하는 경우가 있었다. 그러나 문제가 어떻게 일반적인 방법으로 풀리는지, 그 방법을 어떻게 정당화하는지 살펴보면 다른 종류의 수학적 추론이 보인다.\n3세기 유휘가 남긴 주석은 계산 절차의 이유를 밝히고 그림에 의한 분해 및 재구성을 활용하는 중요한 전통을 보여 준다. 유휘의 원둘레와 원넓이에 관련된 다각형 계산을 현대적 언어로 설명할 때는 수치 근사와 극한을 구별해야 한다. 당대의 수학적 추론을 존중하되 현대 해석학의 엄밀한 극한 정의를 그에게 귀속해서는 안 된다."
          },
          "en": {
            "title": "Was Chinese mathematics merely a collection of rules?",
            "text": "The Nine Chapters on the Mathematical Art contains problems and procedures accumulated over a long period. They include surveying, grain exchange, division, taxation, volumes, right-triangle calculations and simultaneous problems. Some Western-centered histories treated the work as little more than calculation techniques. Examining how problems are generalized and methods justified reveals other forms of mathematical reasoning.\nLiu Hui's third-century commentary illustrates a tradition of explaining procedures and using geometrical dissection and reconstruction. When discussing his polygonal calculations related to circles in modern language, we must distinguish numerical approximation from a formally defined limit. His reasoning deserves respect without attributing modern rigorous analysis to him."
          },
          "sources": [
            "NINE",
            "CHINESE",
            "LIU"
          ]
        },
        {
          "id": "asia-02",
          "kind": "example",
          "ko": {
            "title": "연립방정식과 절차의 보편성",
            "text": "다음은 《구장산술》의 방정술과 같은 유형을 이해하기 위한 현대적 문제다. x+y=7이고 2x+y=11이라고 하자. 두 번째 식에서 첫 번째 식을 빼면 x=4이다. 첫 번째 식에 대입하면 y=3이다. 중요한 것은 이 두 수를 찾았다는 사실뿐 아니라, 비슷한 형태의 다른 문제에도 소거 절차를 적용할 수 있다는 점이다.\n오늘날 행렬의 행 연산을 사용하는 소거법과 고대 중국의 계산 배열 방식에는 비교할 만한 수학적 관계가 있다. 다만 현대의 행렬 표기, 벡터 공간, 선형변환 이론을 그대로 중국 고전의 개념으로 간주해서는 안 된다. 서로 닮은 알고리즘이 서로 다른 이론적 환경에서 작동할 수 있다는 점이 중요하다."
          },
          "en": {
            "title": "Simultaneous equations and general procedures",
            "text": "Consider a modern example related in type to the fangcheng procedures in the Nine Chapters: x+y=7 and 2x+y=11. Subtracting the first equation from the second gives x=4; substitution gives y=3. Beyond finding these values, the key idea is that elimination can apply to other problems of a similar form.\nModern elimination using elementary row operations and ancient Chinese computational arrays exhibit mathematical relationships worth comparing. However, modern matrix notation, vector spaces and the theory of linear transformations are not concepts explicitly contained in the classical text. Similar algorithms can function in different theoretical settings."
          },
          "sources": [
            "NINE"
          ]
        },
        {
          "id": "asia-03",
          "kind": "history",
          "ko": {
            "title": "인도에서 이어진 수와 무한급수의 탐구",
            "text": "인도 수학에서는 십진 위치 기수법과 0, 양수 및 음수의 연산이 중요한 역할을 했다. 7세기 브라마굽타는 0과 음수에 관한 연산 규칙을 체계적으로 다루었다. 이러한 전통은 수가 양의 물량만을 나타내지 않고 상쇄와 관계를 표현할 수 있음을 보여 준다. 다만 0으로 나누는 문제에 관한 그의 설명은 현대의 규칙과 완전히 일치하지 않는다.\n남인도 케랄라의 마다바에게 귀속되는 삼각함수와 원주율 관련 무한급수의 연구는 근대 유럽 미적분학에 앞선 중요한 사례다. 마다바 자신의 수학 저술이 소실되었으므로 상당 부분은 후대 계승자들의 기록을 통해 파악한다. 이 성과를 근대 유럽의 미적분학 전체와 동일시하거나 직접 전파가 있었다고 단정하지 않는다."
          },
          "en": {
            "title": "India's exploration of number and infinite series",
            "text": "Decimal place value, zero and operations involving positive and negative numbers played important roles in Indian mathematics. In the seventh century, Brahmagupta treated rules involving zero and negative numbers systematically. This shows that numbers can express cancellation and relations rather than only positive physical quantities. His treatment of division by zero, however, did not entirely match modern rules.\nResearch on infinite series associated with Madhava of Kerala, including trigonometric and π-related expansions, predates European modern calculus. Much is known through records of later successors because Madhava's own mathematical writings have not survived. The achievements should not be equated with the entire modern European calculus or taken as evidence of direct transmission."
          },
          "sources": [
            "BRAHMA",
            "MADHAVA",
            "CHRON-500"
          ]
        },
        {
          "id": "asia-04",
          "kind": "history",
          "ko": {
            "title": "조선의 조합적 탐구",
            "text": "조선 후기에 최석정은 수학 저술 《구수략》을 통해 수의 배치와 조합에 관련된 문제를 탐구했다. 마방진과 서로 직교하는 라틴 방진의 사례는 특정한 양을 계산하는 작업을 넘어, 일정한 배열 조건을 만족하는 구조 자체가 연구의 대상이 될 수 있음을 보여 준다. 그의 작업은 동아시아 수학 전통 안에서 살펴야 하며, 서양의 발전 단계에 단순히 대입해서 평가할 필요는 없다.\n현대 라틴 방진은 각 행과 각 열에 주어진 기호가 정확히 한 번씩 나타나는 배열이다. 예를 들어 세 기호 A, B, C를 첫 행에는 A B C, 둘째 행에는 B C A, 셋째 행에는 C A B로 놓을 수 있다. 이는 현대적 입문 예시이고 최석정의 원문 배열을 그대로 옮긴 것이 아니다. 같은 대상을 여러 개의 배열 조건으로 연구하는 발상은 후대 조합론을 이해하는 다리가 된다."
          },
          "en": {
            "title": "Combinatorial exploration in Joseon Korea",
            "text": "In late Joseon Korea, Choi Seok-jeong investigated problems of arrangement and combination in his mathematical work Gusuryak. Magic squares and examples of orthogonal Latin squares show that research can concern configurations satisfying certain conditions, beyond calculating a particular quantity. His work should be read in its East Asian mathematical setting, not merely assigned to a stage of Western development.\nA modern Latin square uses prescribed symbols exactly once in each row and column. For three symbols A, B and C, the rows can be A B C, B C A and C A B. This is a new introductory example, not a transcription of Choi's text. Studying arrangements subject to multiple conditions can serve as a bridge to modern combinatorics."
          },
          "sources": [
            "CHOI"
          ]
        },
        {
          "id": "asia-05",
          "kind": "reflection",
          "ko": {
            "title": "다원적인 수학사는 무엇을 바꾸는가",
            "text": "수학 정리의 타당성은 어느 문명에서 만들어졌는지에 따라 달라지지 않는다. 그러나 사람들이 어떠한 문제에 관심을 두고 어떤 표기와 논증으로 접근했는지는 역사적으로 다양하다. 수학적 보편성과 수학적 활동의 문화적 다양성을 동시에 인식해야 한다.\n어떤 전통이 공리적 체계를 만들지 않았다고 해서 미성숙하다고 단정할 수 없고, 오늘날의 정리와 닮았다고 해서 당대에 현대적 개념이 그대로 있었다고 할 수도 없다. 역사의 빈칸을 우월성 경쟁으로 채우기보다 남은 자료, 후대 전승, 현대적 비교를 구분하여 탐구해야 한다."
          },
          "en": {
            "title": "What changes when mathematical history becomes plural?",
            "text": "The validity of a theorem does not depend on the civilization in which it was developed. Yet interests, notations and styles of reasoning varied historically. Mathematical universality and the cultural plurality of mathematical practices must both be recognized.\nA tradition need not be immature merely because it did not construct an axiomatic system. Nor does resemblance to a modern theorem show that an identical modern concept existed then. Rather than fill historical gaps with contests for superiority, distinguish surviving evidence, later traditions and modern comparison."
          },
          "sources": []
        },
        {
          "id": "asia-06",
          "kind": "exercise",
          "ko": {
            "title": "직접 해보기",
            "text": "A B C / B C A / C A B 배열에서 각 행과 열에 각 기호가 한 번씩 나타나는지 확인하라. 첫 행의 두 기호만 서로 바꾸면 어떤 조건이 깨지는가?"
          },
          "en": {
            "title": "Try it yourself",
            "text": "Check whether each symbol appears once in each row and column of A B C / B C A / C A B. What fails if only the first two symbols in the first row are exchanged?"
          },
          "sources": []
        },
        {
          "id": "asia-07",
          "kind": "answer",
          "ko": {
            "title": "해설",
            "text": "원래 배열은 라틴 방진 조건을 만족한다. 첫 행을 B A C로 바꾸면 첫 열은 B,B,C, 둘째 열은 A,C,A가 되어 열 조건이 깨진다. 각 행의 성질만으로 전체 배열의 구조를 판단할 수 없음을 보여 준다."
          },
          "en": {
            "title": "Explanation",
            "text": "The original arrangement satisfies the Latin-square condition. Changing the first row to B A C produces the columns B,B,C and A,C,A, so the column condition fails. Properties of individual rows do not alone determine the structure of the whole array."
          },
          "sources": []
        }
      ]
    },
    {
      "table": {
        "ko": {
          "title": "완전제곱법의 변형 과정 (실수 범위)",
          "columns": [
            "단계",
            "식"
          ],
          "rows": [
            [
              "출발",
              "x²+6x=16"
            ],
            [
              "양변에 9를 더함",
              "x²+6x+9=25"
            ],
            [
              "제곱으로 묶기",
              "(x+3)²=25"
            ],
            [
              "두 해",
              "x=2, −8"
            ]
          ]
        },
        "en": {
          "title": "Completing the square over the reals",
          "columns": [
            "Step",
            "Equation"
          ],
          "rows": [
            [
              "Start",
              "x²+6x=16"
            ],
            [
              "Add 9 to both sides",
              "x²+6x+9=25"
            ],
            [
              "Factor as a square",
              "(x+3)²=25"
            ],
            [
              "Two roots",
              "x=2, −8"
            ]
          ]
        }
      },
      "id": "algebraic-language",
      "number": 5,
      "ko": {
        "title": "숫자에서 기호로",
        "summary": "0과 음수, 알콰리즈미의 방정식 풀이, 기호 대수의 발전을 통해 연산 규칙이 어떻게 탐구 대상이 되었는지 살핀다."
      },
      "en": {
        "title": "From Numbers to Symbols",
        "summary": "Follow zero, negative numbers, al-Khwarizmi's equations and symbolic algebra to see how rules of operation became objects of inquiry."
      },
      "tags": "영, 0, 음수, 인도, 이슬람, 알콰리즈미, 대수학, 알고리즘, 방정식, zero, algebra, algorithm",
      "related": [
        "classics",
        "modern",
        "history",
        "problems"
      ],
      "sections": [
        {
          "id": "algebraic-language-01",
          "kind": "history",
          "ko": {
            "title": "0은 비어 있음과 같은 것인가",
            "text": "자리 기수법에서 비어 있는 자리를 표시하는 역할과, 0 자체를 하나의 수로 다루는 역할은 구별해야 한다. 302에서 0은 십의 자리가 비어 있음을 표시하지만, 5−5=0에서 그것은 연산의 결과다. 어떤 기호의 사용이 발견되었다고 해서 현대적인 0의 모든 성질이 이미 정립되어 있었다고 결론 내려서는 안 된다.\n브라마굽타의 저술은 영 및 음수에 관한 연산 규칙의 역사에서 중요한 위치를 차지한다. 현대의 산술에서는 a+0=a, a×0=0, a+(−a)=0이 성립한다. 이러한 표현은 현대적 재구성이다. 마야 문명의 영 표기 등도 서로 다른 수의 표기 전통을 보여 주므로 0을 한 인물이 어느 날 완성한 단일 발명으로 단순화하지 않는다."
          },
          "en": {
            "title": "Is zero the same thing as absence?",
            "text": "Distinguish marking an empty place in positional notation from treating zero itself as a number. In 302 the zero marks an empty tens place; in 5−5=0 it is the result of an operation. Finding a particular symbol does not show that all modern properties of zero had already been established.\nBrahmagupta's work is important for the history of arithmetic involving zero and negative numbers. In modern arithmetic a+0=a, a×0=0 and a+(−a)=0. These expressions use modern notation. The Maya's representation of zero, among other traditions, also illustrates different numerical cultures; zero should not be reduced to a single invention completed by one person at one moment."
          },
          "sources": [
            "BRAHMA",
            "CHRON-500"
          ]
        },
        {
          "id": "algebraic-language-02",
          "kind": "concept",
          "ko": {
            "title": "방정식의 세계로 들어가기",
            "text": "수치 계산에서 7+5의 결과를 찾는다면 답은 12이다. 그런데 x+5=12라는 문제에서는 모르는 수를 찾기 위해 이미 주어진 관계를 활용한다. 양변에서 5를 뺄 수 있다는 것은 등식의 의미가 보존되는 연산을 수행한다는 뜻이다. 대수학은 이러한 허용된 변형과 일반적인 해결 방법을 탐구한다.\nx가 무엇을 가리키는지에 따라 해의 범위도 달라진다. x²=2는 자연수에서는 해가 없지만 실수에서는 두 개의 해 √2와 −√2를 갖는다. 따라서 기호 조작은 언제나 정해진 대상 영역에서 수행된다. x²=−1도 실수에서는 해가 없지만 복소수에서는 i와 −i가 해다. 수의 체계가 확장되면 가능한 방정식의 해에 관한 이해도 달라진다."
          },
          "en": {
            "title": "Enter the world of equations",
            "text": "Calculating 7+5 produces twelve. In x+5=12, instead, we use a given relationship to find an unknown number. Subtracting five from both sides preserves equality. Algebra investigates such permitted transformations and general methods of solution.\nThe domain in which x is allowed to range affects the solutions. The equation x²=2 has no natural-number solution but two real solutions, √2 and −√2. Symbolic manipulation always takes place within a specified domain. Similarly, x²=−1 has no real solution but has i and −i as complex solutions. Extending number systems changes our understanding of what can be solved."
          },
          "sources": []
        },
        {
          "id": "algebraic-language-03",
          "kind": "history",
          "ko": {
            "title": "알콰리즈미와 방정식의 체계화",
            "text": "9세기 바그다드의 학문 환경에서 활동한 알콰리즈미는 방정식의 유형과 해법을 체계화한 저술로 잘 알려져 있다. 대수학을 뜻하는 algebra라는 말은 그의 저술에 나타난 al-jabr와 관계가 있으며 algorithm도 그의 이름이 전달되는 과정과 관련된다. 이는 다양한 언어와 지역의 수학적 지식이 번역 및 재구성을 통해 이동했음을 보여 준다.\n알콰리즈미의 대수학은 현대의 x나 등호를 사용하는 기호 대수학과 동일하지 않다. 말로 방정식을 설명했고, 일부 해법을 기하학적 그림으로 정당화했다. 유클리드의 영향을 어떤 방식으로 받았는지에 대해서도 해석상의 차이가 있다. 그의 성취는 모든 기하학에서 벗어났다는 데 있지 않고, 방정식의 여러 형태와 해결 절차를 체계적으로 조직했다는 데 있다."
          },
          "en": {
            "title": "Al-Khwarizmi and systematic equations",
            "text": "Al-Khwarizmi, working in the ninth-century intellectual environment of Baghdad, is known for organizing types of equations and their solutions. The word algebra relates to al-jabr in his work, and algorithm to the transmission of his name. These connections illustrate how mathematical knowledge traveled across languages and regions through translation and reconstruction.\nHis algebra was not modern symbolic algebra using x and an equals sign. Equations were explained in words, and some procedures were justified through geometric figures. Interpretations differ about the form of Euclidean influence. His achievement lies not in abandoning all geometry but in systematically organizing equation types and methods."
          },
          "sources": [
            "AL-KHW"
          ]
        },
        {
          "id": "algebraic-language-04",
          "kind": "example",
          "ko": {
            "title": "완전제곱을 만드는 원리",
            "text": "x²+6x=16을 현대 기호로 푼다고 하자. x²+6x+9=16+9를 만들면 (x+3)²=25이다. 실수 범위에서는 x+3=5 또는 −5이므로 x=2 또는 −8이다. 양의 양만을 허용한 역사적 해석에서는 음의 해가 다른 지위를 가질 수 있으므로 고대 문제와 현대 문제의 해의 조건을 구분한다.\n이 변형을 기하학적으로 이해할 수도 있다. 양의 x에 대해 한 변이 x인 정사각형에 넓이 3x인 두 직사각형을 붙이면 작은 한 조각의 넓이 9가 비어 있다. 이 조각을 채워 한 변이 x+3인 정사각형을 완성한다. 그 넓이의 관계를 기호로 나타내면 x²+6x+9=(x+3)²이다. 그림에 따른 설명은 양수 조건에 의존하지만, 전개한 다항식 항등식은 실수 전체에서 성립한다."
          },
          "en": {
            "title": "Completing the square",
            "text": "Solve x²+6x=16 using modern notation. Add nine to both sides, obtaining (x+3)²=25. Over the real numbers x+3 equals five or minus five, so x=2 or −8. In historical interpretations restricted to positive quantities, a negative solution can have a different status. Keep historical and modern solution domains distinct.\nThere is also a geometric interpretation. For positive x, attach two rectangles each of area 3x to a square of side x, leaving a small missing square of area nine. Filling it completes a square of side x+3. The area identity is x²+6x+9=(x+3)². The picture uses a positive-length assumption, whereas the expanded polynomial identity holds over all real numbers."
          },
          "sources": []
        },
        {
          "id": "algebraic-language-05",
          "kind": "reflection",
          "ko": {
            "title": "기호가 사고를 대신하는가",
            "text": "기호는 복잡한 문제를 저장, 조작, 비교하기 쉽게 한다. 하지만 기호만 추적하면 연산의 조건이 빠지기 쉽다. 예를 들어 x²=x에서 양변을 x로 나누면 x=1을 얻지만, x=0의 가능성을 놓친다. x로 나누는 연산은 x가 0이 아니라는 조건을 필요로 한다. 바른 대수적 사고는 효율적인 변형과 조건의 유지가 함께 이루어져야 한다.\n기호화는 사고를 압축하고 새로운 관계를 드러내는 중요한 변화였지만, 이전의 언어적·도형적 사고를 열등한 것으로 만들지는 않았다. 오히려 하나의 관계를 말, 기호, 도형으로 서로 번역할 수 있을 때 이해가 더 풍부해진다. 이 세 표현의 교차는 해석기하학으로 이어지는 핵심 다리다."
          },
          "en": {
            "title": "Do symbols replace thought?",
            "text": "Symbols help us store, manipulate and compare complex problems. Yet following symbols mechanically may erase conditions. Dividing both sides of x²=x by x gives x=1 but misses x=0. Division by x requires x≠0. Sound algebraic reasoning combines efficient transformations with preservation of the necessary conditions.\nSymbolization compressed reasoning and revealed new relations, but it did not make earlier verbal and geometrical reasoning inferior. Understanding becomes richer when we can translate a relationship among words, symbols and figures. Their interaction forms a bridge to analytic geometry."
          },
          "sources": []
        },
        {
          "id": "algebraic-language-06",
          "kind": "exercise",
          "ko": {
            "title": "직접 해보기",
            "text": "실수 범위에서 x²−8x+15=0을 완전제곱 방법으로 풀고, 모든 해가 포함되어 있는지 확인하라."
          },
          "en": {
            "title": "Try it yourself",
            "text": "Solve x²−8x+15=0 over the reals by completing the square and check that all solutions have been included."
          },
          "sources": []
        },
        {
          "id": "algebraic-language-07",
          "kind": "answer",
          "ko": {
            "title": "해설",
            "text": "x²−8x=−15이므로 양변에 16을 더하면 (x−4)²=1이다. x−4=1 또는 −1이므로 x=5, 3이다. 두 값을 원래 식에 대입하여 모두 0이 됨을 확인할 수 있다."
          },
          "en": {
            "title": "Explanation",
            "text": "From x²−8x=−15, add sixteen to obtain (x−4)²=1. Thus x−4=1 or −1 and x=5 or 3. Substituting both values in the original equation gives zero."
          },
          "sources": []
        }
      ]
    },
    {
      "table": {
        "ko": {
          "title": "반지름 3인 원: x²+y²=9",
          "columns": [
            "점",
            "제곱합",
            "원 위 여부"
          ],
          "rows": [
            [
              "(3,0)",
              "9",
              "예"
            ],
            [
              "(0,3)",
              "9",
              "예"
            ],
            [
              "(1,1)",
              "2",
              "아니오"
            ]
          ]
        },
        "en": {
          "title": "Circle of radius 3: x²+y²=9",
          "columns": [
            "Point",
            "Sum of squares",
            "On circle?"
          ],
          "rows": [
            [
              "(3,0)",
              "9",
              "Yes"
            ],
            [
              "(0,3)",
              "9",
              "Yes"
            ],
            [
              "(1,1)",
              "2",
              "No"
            ]
          ]
        }
      },
      "id": "coordinates",
      "number": 6,
      "ko": {
        "title": "도형과 방정식의 만남",
        "summary": "좌표와 방정식으로 도형을 표현하면서 서로 다른 수학 분야를 연결하는 해석기하학의 의미를 살핀다."
      },
      "en": {
        "title": "When Geometry Meets Equations",
        "summary": "Explore analytic geometry as a bridge between mathematical fields through coordinates and equations representing figures."
      },
      "tags": "데카르트, 페르마, 해석기하학, 좌표, 직선, 원, 함수, Descartes, analytic geometry, coordinate, circle",
      "related": [
        "classics",
        "modern",
        "lab",
        "history"
      ],
      "sections": [
        {
          "id": "coordinates-01",
          "kind": "history",
          "ko": {
            "title": "기하학과 대수학을 연결하다",
            "text": "17세기 유럽에서는 도형의 문제를 대수적 관계로 나타내고 다시 기하적으로 구성하는 방법이 새로운 연구 방향을 이루었다. 데카르트의 1637년 《기하학》은 그 중요한 전환을 상징한다. 이 시기에는 페르마를 비롯한 다른 수학자들의 관련 연구도 있었다. 오늘날 가르치는 Cartesian 좌표와 운동하는 점의 그래프를 데카르트가 처음부터 완전한 현대적 형태로 제시한 것은 아니므로, 역사적 방법과 후대의 교육적 표현을 구별한다.\n대수와 기하의 연결은 단순히 계산량을 줄이는 기술 이상의 의미를 갖는다. 도형을 이루는 점들의 위치를 수의 쌍으로 나타내면 도형의 성질이 변수 사이의 관계로 표현된다. 반대로 방정식을 만족하는 수의 쌍을 좌표에 나타내면 기호적 관계는 볼 수 있는 형태가 된다. 한 영역에서 어려운 문제를 다른 영역의 방법으로 풀 수 있는 가능성이 생긴다."
          },
          "en": {
            "title": "Connecting geometry and algebra",
            "text": "In seventeenth-century Europe, expressing geometrical problems through algebraic relationships and reconstructing figures from them became a new research direction. Descartes's Geometry of 1637 symbolizes this turning point. Related work was also carried out by mathematicians including Fermat. Descartes did not present today's Cartesian coordinate system and graphs of moving points in their complete modern classroom form. Historical methods and later pedagogy must be distinguished.\nConnecting algebra and geometry means more than reducing computation. When a point's position is represented by a pair of numbers, geometrical properties become relations between variables. Conversely, plotting coordinate pairs satisfying an equation turns a symbolic relation into a visible form. Problems difficult in one domain may be approachable using methods from another."
          },
          "sources": [
            "DESCARTES",
            "MATH-OVERVIEW"
          ]
        },
        {
          "id": "coordinates-02",
          "kind": "example",
          "ko": {
            "title": "원을 하나의 식으로 표현하기",
            "text": "평면에서 원점 O=(0,0)으로부터 거리가 3인 점들의 집합을 생각하자. 피타고라스 정리에 의해 점 P=(x,y)의 원점까지 거리의 제곱은 x²+y²이다. 따라서 원의 방정식은 x²+y²=9이다. (3,0), (0,3), (−3,0), (0,−3)은 모두 이 식을 만족한다.\n원 위의 점들의 좌표를 x, y라는 기호로 나타내면, 교점과 대칭의 문제를 대수적으로 계산할 수 있다. 예컨대 직선 y=x와 원 x²+y²=9의 교점에서는 2x²=9이므로 x=±3/√2이다. 두 좌표의 부호가 함께 같아야 하므로 교점은 (3/√2, 3/√2)와 (−3/√2, −3/√2)이다. 방정식으로 얻은 해를 다시 도형에 대응시키는 과정이 중요하다."
          },
          "en": {
            "title": "Expressing a circle by an equation",
            "text": "Consider the set of all points in a plane whose distance from the origin O=(0,0) is three. By the Pythagorean theorem, the squared distance from P=(x,y) to the origin is x²+y². The circle therefore has equation x²+y²=9. The points (3,0), (0,3), (−3,0), and (0,−3) all satisfy it.\nRepresenting points by x and y enables algebraic calculations of intersections and symmetries. The line y=x intersects x²+y²=9 where 2x²=9, so x=±3/√2. Since both coordinates must have the same sign, the intersections are (3/√2, 3/√2) and (−3/√2, −3/√2). Translating algebraic solutions back to the figure is essential."
          },
          "sources": []
        },
        {
          "id": "coordinates-03",
          "kind": "concept",
          "ko": {
            "title": "함수, 관계, 그리고 그래프",
            "text": "모든 방정식이 y를 x의 함수로 나타내는 것은 아니다. 원 x²+y²=9에서 x=0에 대응하는 y는 3과 −3 두 개다. 따라서 원 전체를 하나의 실함수 y=f(x)의 그래프로 볼 수는 없다. 그러나 위쪽 반원 y=√(9−x²)과 아래쪽 반원 y=−√(9−x²)은 각각 정의역 [−3,3]에서 함수가 된다.\n함수는 정해진 정의역의 각 입력에 하나의 출력이 대응하도록 정해진 관계다. 함수의 그래프만으로 함수의 모든 구조를 이해할 수 있는 것은 아니지만, 증가, 감소, 극값, 대칭과 같은 성질을 파악하는 데 유용하다. 이러한 함수의 개념은 역사적으로 발전했으며 현대의 일반적인 정의를 17세기 수학자의 용어와 동일하게 취급해서는 안 된다."
          },
          "en": {
            "title": "Functions, relations and graphs",
            "text": "Not every equation expresses y as a function of x. For x=0 in x²+y²=9, there are two corresponding y-values, 3 and −3. The whole circle cannot therefore be the graph of a single real-valued function y=f(x). Its upper and lower semicircles, y=√(9−x²) and y=−√(9−x²), are functions on [−3,3].\nA function assigns exactly one output to each input in a specified domain. A graph does not necessarily reveal every feature of a function, but it helps us study increase, decrease, extrema and symmetry. The concept of function developed historically; its modern general definition should not be identified with seventeenth-century terminology."
          },
          "sources": []
        },
        {
          "id": "coordinates-04",
          "kind": "concept",
          "ko": {
            "title": "좌표의 선택과 도형의 성질",
            "text": "원점의 위치를 바꿔도 반지름 3인 원이 사라지는 것은 아니다. 중심이 (a,b)인 원은 (x−a)²+(y−b)²=9로 표현된다. 기호의 외형은 달라졌지만 거리와 각의 관계는 그대로 유지된다. 회전하거나 평행이동했을 때에도 어떤 성질이 변하지 않는지 묻는 것은 대칭과 불변량의 개념으로 연결된다.\n좌표는 공간 자체가 아니라 공간을 표현하는 방법이다. 적절한 좌표를 선택하면 어려운 계산이 단순해질 수 있으며, 여러 좌표에서 표현이 달라져도 동일한 기하학적 내용을 지닐 수 있다. 따라서 수학에서 표현과 대상의 구분은 수와 숫자의 구분에서 한 걸음 더 나아가 구조와 변환을 탐구하는 문제로 확대된다."
          },
          "en": {
            "title": "Coordinate choices and geometrical properties",
            "text": "Moving the origin does not eliminate a circle of radius three. A circle centered at (a,b) has equation (x−a)²+(y−b)²=9. The symbols look different, but distance and angle relations are preserved. Asking which properties remain unchanged under rotation and translation leads toward symmetry and invariants.\nCoordinates are a representation of space, not space itself. Choosing convenient coordinates can simplify calculation; different coordinates can express the same geometrical content. The distinction between representation and object extends beyond numbers and numerals toward the study of structures and transformations."
          },
          "sources": []
        },
        {
          "id": "coordinates-05",
          "kind": "reflection",
          "ko": {
            "title": "두 가지 수학 언어",
            "text": "그림이 보여 주는 직관, 식이 제공하는 엄밀한 계산, 그리고 그 둘의 대응을 설명하는 논리는 서로 다른 장점을 갖는다. 예를 들어 방정식이 두 개의 해를 주어도 원래 문제에서 양의 길이만 허용한다면 하나의 해만 의미가 있을 수 있다. 모델링 과정에서 조건을 추적하지 않으면 형태상 정확한 계산이 문제의 의미를 놓칠 수 있다.\n해석기하학은 공간 속의 위치를 수와 함수의 언어로 바꾸어 변화의 연구로 나아갈 길을 열었다. 이제 위치가 시간에 따라 달라질 때 그 변화의 순간적 속도를 어떻게 이해할 수 있는지 다음 장에서 살펴보자."
          },
          "en": {
            "title": "Two mathematical languages",
            "text": "Intuition provided by a figure, precise calculation provided by an equation, and reasoning that explains their correspondence have different strengths. An equation might give two solutions, for example, while only a positive length makes sense in the original problem. A formally correct calculation can miss the meaning of a problem if modeling conditions are neglected.\nAnalytic geometry made it possible to translate positions in space into numbers and functions, opening a path toward the study of change. The next chapter asks how to understand instantaneous rates when position varies with time."
          },
          "sources": []
        },
        {
          "id": "coordinates-06",
          "kind": "exercise",
          "ko": {
            "title": "직접 해보기",
            "text": "중심이 (2,−1), 반지름이 4인 원의 방정식을 세우고 점 (6,−1)이 그 원 위에 있는지 계산하라."
          },
          "en": {
            "title": "Try it yourself",
            "text": "Write the equation of a circle centered at (2,−1) with radius four. Determine whether (6,−1) lies on it."
          },
          "sources": []
        },
        {
          "id": "coordinates-07",
          "kind": "answer",
          "ko": {
            "title": "해설",
            "text": "(x−2)²+(y+1)²=16이다. (6−2)²+(−1+1)²=16+0=16이므로 해당 점은 원 위에 있다."
          },
          "en": {
            "title": "Explanation",
            "text": "The equation is (x−2)²+(y+1)²=16. Since (6−2)²+(−1+1)²=16+0=16, the point lies on the circle."
          },
          "sources": []
        }
      ]
    },
    {
      "table": {
        "ko": {
          "title": "s(t)=t²의 t=2에서 평균 변화율",
          "columns": [
            "h",
            "4+h"
          ],
          "rows": [
            [
              "0.1",
              "4.1"
            ],
            [
              "0.01",
              "4.01"
            ],
            [
              "−0.01",
              "3.99"
            ],
            [
              "h→0",
              "4 (극한값)"
            ]
          ]
        },
        "en": {
          "title": "Average rate at t=2 for s(t)=t²",
          "columns": [
            "h",
            "4+h"
          ],
          "rows": [
            [
              "0.1",
              "4.1"
            ],
            [
              "0.01",
              "4.01"
            ],
            [
              "−0.01",
              "3.99"
            ],
            [
              "h→0",
              "4 (limit)"
            ]
          ]
        }
      },
      "id": "calculus",
      "number": 7,
      "ko": {
        "title": "변화와 무한을 계산하다",
        "summary": "접선과 넓이의 문제에서 미적분학이 형성된 경로를 살피고, 극한과 미분 및 적분의 현대적 의미를 이해한다."
      },
      "en": {
        "title": "Calculating Change and Infinity",
        "summary": "Trace the development of calculus through tangent and area problems and understand modern limits, derivatives and integrals."
      },
      "tags": "미적분, 뉴턴, 라이프니츠, 극한, 접선, 적분, 변화, 무한급수, calculus, Newton, Leibniz, limit, derivative",
      "related": [
        "classics",
        "modern",
        "lab",
        "history",
        "problems"
      ],
      "sections": [
        {
          "id": "calculus-01",
          "kind": "history",
          "ko": {
            "title": "순간적인 변화를 어떻게 이해하는가",
            "text": "곡선의 넓이와 부피, 운동하는 물체의 위치와 속도, 접선의 기울기를 구하는 문제는 오랜 역사적 배경을 지닌다. 그리스의 소진법은 면적이나 부피를 더 세밀한 도형으로 근사하며 논증하는 전통을 보여 준다. 인도의 케랄라 학파는 삼각함수 등에 관련된 무한급수를 탐구했다. 이러한 사례는 미적분학의 형성에 여러 수학적 문제의 역사적 맥락이 있었음을 알려 주되, 오늘날의 미적분학 체계와 그대로 동일시해서는 안 된다.\n17세기 뉴턴과 라이프니츠의 연구는 접선과 변화율, 넓이와 누적량에 관련된 계산 방법을 강력한 체계로 발전시켰다. 두 사람의 관점과 기호는 달랐고, 선행 수학자들의 연구를 바탕으로 발전했다. 미적분학의 전환은 개인의 우선권 문제에만 머무르지 않는다. 서로 달라 보이는 두 가지 변화의 문제를 하나의 수학적 관계로 조직했다는 점이 중요하다."
          },
          "en": {
            "title": "How can instantaneous change be understood?",
            "text": "Areas and volumes bounded by curves, positions and velocities of moving objects, and tangent slopes have long histories. The Greek method of exhaustion developed arguments using progressively finer geometrical approximations. India's Kerala tradition investigated infinite series relating to trigonometric functions. Such examples provide historical context for the emergence of calculus without being identical to the modern calculus system.\nIn the seventeenth century Newton and Leibniz developed methods concerning tangents, rates of change, areas and accumulation into powerful systems. Their approaches and notation differed and drew on prior work. The turning point was not merely a priority dispute; it involved organizing apparently different problems about change into a connected mathematical framework."
          },
          "sources": [
            "CALCULUS",
            "MATH-OVERVIEW",
            "MADHAVA"
          ]
        },
        {
          "id": "calculus-02",
          "kind": "example",
          "ko": {
            "title": "평균과 순간의 차이",
            "text": "물체의 위치를 s(t)=t²라고 가정하자. 여기서 t의 정의역과 단위를 정하고, s가 길이를 나타내도록 단위에 맞는 계수를 1로 둔다. 시간 t=2에서 t=2+h까지의 평균 변화율은 (s(2+h)−s(2))/h이다. h≠0일 때 식을 전개하면 ((2+h)²−4)/h=4+h가 된다.\nh가 0에 가까워지면 이 평균 변화율은 4에 가까워진다. 따라서 t=2에서의 미분계수는 4이다. h=0을 처음부터 대입해서 0/0으로 계산한 것이 아니라 h≠0인 범위에서 변화율을 구하고 극한을 취했다는 점을 주목하자. 미분은 순간 변화에 대한 문제를 극한을 통해 엄밀하게 표현하는 방식이다."
          },
          "en": {
            "title": "Average versus instantaneous rate",
            "text": "Suppose an object's position is modeled by s(t)=t². Specify the time domain and units, taking the coefficient to be one in compatible units. The average rate of change from t=2 to t=2+h is (s(2+h)−s(2))/h. For h≠0, expansion gives ((2+h)²−4)/h=4+h.\nAs h approaches zero, the average rate approaches four. Thus the derivative at t=2 is four. We did not substitute h=0 at the beginning and calculate 0/0. We used a nonzero interval and then took a limit. Differentiation formulates instantaneous change rigorously through limits."
          },
          "sources": []
        },
        {
          "id": "calculus-03",
          "kind": "concept",
          "ko": {
            "title": "넓이와 누적량",
            "text": "함수 f(x)=x가 0에서 1까지 정의되어 있을 때 그래프 아래의 넓이는 밑변과 높이가 모두 1인 직각삼각형의 넓이로 1/2이다. 적분 기호로는 ∫₀¹ x dx=1/2라고 쓴다. 직사각형으로 더 세밀하게 나누어 각 넓이를 합하고 구간의 폭을 줄이는 방법을 생각할 수도 있다.\n누적되는 양은 반드시 기하학적 넓이만을 의미하지 않는다. 일정 시간의 유량, 이동량, 일률의 누적 등 상황과 단위에 따라 다른 양을 나타낼 수 있다. 음의 값이 포함되면 부호 있는 적분과 기하학적 넓이를 구별해야 한다. 단위와 모델이 수식의 의미를 부여한다는 점은 제1장에서 측정의 문제와 연결된다."
          },
          "en": {
            "title": "Area and accumulation",
            "text": "For f(x)=x on [0,1], the area under the graph is that of a right triangle with base and height one: 1/2. In integral notation, ∫₀¹ x dx=1/2. One can also use increasingly fine rectangles, sum their areas and decrease the interval widths.\nAccumulation need not mean geometrical area alone. It may represent accumulated flow, displacement, or accumulated power over time, depending on the units and context. If negative values occur, distinguish signed integrals from geometrical area. Units and modeling conditions give meaning to the expression, as in the measurement discussion in Chapter 1."
          },
          "sources": []
        },
        {
          "id": "calculus-04",
          "kind": "concept",
          "ko": {
            "title": "미분과 적분은 어떤 관계인가",
            "text": "연속함수 f가 주어졌다고 하고 A(x)=∫₀ˣ f(t)dt를 정의하자. 적절한 조건에서 A′(x)=f(x)가 성립한다. 다시 말해 x까지 누적한 양이 얼마나 빠르게 변하는지는 그 지점의 f의 값과 연결된다. 미적분학의 기본정리는 변화율과 누적량 사이의 관계를 보여 주는 중요한 결과다.\n현대의 정의는 19세기 이후 엄밀화된 극한 이론을 통해 기술할 수 있다. 역사적으로 뉴턴과 라이프니츠가 사용했던 여러 표현과 추론은 현대적인 ε–δ 정의와 동일하지 않았다. 오늘날의 미적분학 교재는 현재의 수학적 언어를 제공하는 반면, 원전은 당시의 문제를 이해하는 데 필요한 서로 다른 개념적 맥락을 제공한다."
          },
          "en": {
            "title": "How are differentiation and integration related?",
            "text": "Let f be continuous and define A(x)=∫₀ˣ f(t)dt. Under the relevant conditions, A′(x)=f(x). The rate of change of the accumulation up to x is linked to the value of f at that point. The fundamental theorem of calculus captures a central relationship between rates and accumulated quantities.\nModern definitions can be formulated through rigorous limit theory developed particularly in the nineteenth century. Newton's and Leibniz's expressions and arguments were not identical to modern ε–δ definitions. A modern textbook provides today's mathematical language, whereas original texts provide the distinct conceptual setting of the earlier problems."
          },
          "sources": []
        },
        {
          "id": "calculus-05",
          "kind": "reflection",
          "ko": {
            "title": "무한한 과정과 유한한 결과",
            "text": "1/2+1/4+1/8+⋯는 처음 n개 항의 합이 1−1/2ⁿ이기 때문에 1로 수렴한다. 실제로 무한히 많은 덧셈을 끝냈다는 뜻이 아니라, 유한 부분합들의 수열이 일정한 값에 가까워지는 방식으로 무한급수의 값을 정의한다. 변화와 무한함을 다룬다고 해서 무엇이든 무조건 합산하거나 미분할 수 있는 것은 아니다. 조건이 달라지면 수렴하지 않거나 미분이 불가능할 수 있다.\n예컨대 f(x)=|x|는 x=0에서 연속이지만, 왼쪽 기울기 −1과 오른쪽 기울기 1이 달라 미분 가능하지 않다. 이 사례는 직관적으로 매끄럽다고 여겨지는 변화라는 말의 의미를 수학적으로 분명히 한다. 미적분의 성공은 무한을 막연히 상상한 데 있지 않고, 어떠한 극한이 성립하는지를 정의하고 논증하는 방법을 발전시킨 데 있다."
          },
          "en": {
            "title": "Infinite processes and finite results",
            "text": "The series 1/2+1/4+1/8+⋯ converges to one because its first n terms sum to 1−1/2ⁿ. This does not mean that infinitely many additions were physically completed; an infinite series is defined through the limit of finite partial sums. Studying change and infinity does not make every expression summable or differentiable. Convergence or differentiability can fail under different conditions.\nFor example, f(x)=|x| is continuous at zero but not differentiable there because its left slope is −1 and its right slope is 1. This clarifies mathematically what smooth change means. Calculus succeeds not through vague imagination of infinity, but through definitions and arguments about the conditions under which limits exist."
          },
          "sources": []
        },
        {
          "id": "calculus-06",
          "kind": "exercise",
          "ko": {
            "title": "직접 해보기",
            "text": "f(x)=x²+3x라고 하자. f(1+h)−f(1)을 전개하고 h로 나눠 x=1에서의 미분계수를 구하라."
          },
          "en": {
            "title": "Try it yourself",
            "text": "Let f(x)=x²+3x. Expand f(1+h)−f(1), divide by h, and find the derivative at x=1."
          },
          "sources": []
        },
        {
          "id": "calculus-07",
          "kind": "answer",
          "ko": {
            "title": "해설",
            "text": "(1+h)²+3(1+h)−4=5h+h²이다. h≠0이면 변화율은 5+h, h→0이면 5이다."
          },
          "en": {
            "title": "Explanation",
            "text": "(1+h)²+3(1+h)−4=5h+h². For nonzero h the rate is 5+h, whose limit as h approaches zero is five."
          },
          "sources": []
        }
      ]
    },
    {
      "table": {
        "ko": {
          "title": "공간과 측지 삼각형의 내각 합",
          "columns": [
            "기하학",
            "내각의 합"
          ],
          "rows": [
            [
              "유클리드 평면",
              "180°"
            ],
            [
              "구면 (비퇴화 볼록 측지 삼각형)",
              "180° 초과"
            ],
            [
              "쌍곡 공간",
              "180° 미만"
            ]
          ]
        },
        "en": {
          "title": "Geometry and geodesic triangle angle sums",
          "columns": [
            "Geometry",
            "Interior angle sum"
          ],
          "rows": [
            [
              "Euclidean plane",
              "180°"
            ],
            [
              "Sphere (nondegenerate convex geodesic triangle)",
              "Greater than 180°"
            ],
            [
              "Hyperbolic space",
              "Less than 180°"
            ]
          ]
        }
      },
      "id": "space",
      "number": 8,
      "ko": {
        "title": "공간은 하나뿐인가",
        "summary": "평행선 공준과 비유클리드 기하학에서 공리, 상대적 무모순성, 수학적 모델과 실재의 관계를 탐구한다."
      },
      "en": {
        "title": "Is There Only One Geometry?",
        "summary": "Explore the parallel postulate, non-Euclidean geometries, relative consistency and the relation between models and reality."
      },
      "tags": "비유클리드, 공리, 평행선, 로바쳅스키, 볼리아이, 리만, 벨트라미, 구면, non-Euclidean, geometry, parallel, Riemann, Beltrami",
      "related": [
        "classics",
        "modern",
        "lab",
        "philosophy"
      ],
      "sections": [
        {
          "id": "space-01",
          "kind": "history",
          "ko": {
            "title": "평행선 공준이 제기한 문제",
            "text": "유클리드 기하학에서 평행선 공준은 다른 공준에 비해 복잡한 형태를 가진다. 후대 수학자들이 다른 전제만으로 이 공준을 증명할 수 있는지를 오랫동안 탐구했다. 적절한 유클리드 기하 체계에서 평행선 공준은 한 직선 밖의 한 점을 지나 그 직선과 만나지 않는 평행선이 정확히 하나라는 명제와 동치인 형태로 제시될 수 있다.\n19세기 로바쳅스키와 볼리아이의 연구는 평행선 공준을 바꾼 기하학을 체계적으로 탐구하는 중요한 변화를 이루었다. 리만의 기하학적 관점은 공간과 그 구조를 더 폭넓게 연구하는 길을 열었다. 다만 이들을 모두 같은 종류의 비유클리드 기하학을 발견한 인물로 묶거나 그 즉시 모든 모순의 부재를 증명했다고 설명해서는 안 된다."
          },
          "en": {
            "title": "The problem of the parallel postulate",
            "text": "Euclid's parallel postulate has a more complex form than the other postulates. Mathematicians long investigated whether it could be derived from other assumptions. Within an appropriate Euclidean framework, an equivalent statement is that exactly one line through a point outside a given line is parallel to it and does not meet it.\nNineteenth-century work by Lobachevsky and Bolyai marked a major shift toward systematically investigating a geometry with a different parallel assumption. Riemann's geometrical perspective opened wider studies of spaces and their structures. They should not all be described as discovering the same kind of non-Euclidean geometry or as immediately proving absolute freedom from contradiction."
          },
          "sources": [
            "NON-EUCLID",
            "EUCLID"
          ]
        },
        {
          "id": "space-02",
          "kind": "concept",
          "ko": {
            "title": "평면과 구면 그리고 쌍곡 공간",
            "text": "평평한 유클리드 평면에서는 삼각형의 내각의 합이 180°이다. 구면에서 직선에 해당하는 지오데식(국소적으로 직진하는 경로)을 큰원의 호로 생각하면 사정이 달라진다. 북극에서 적도의 서로 90° 떨어진 두 지점으로 내려가고, 그 두 지점을 적도를 따라 연결하자. 세 꼭짓점의 내각이 모두 90°이므로 합은 270°이다.\n이것은 일상적인 자와 각도기로 그린 평면 삼각형이 아니라 구면 위의 큰원 호로 이루어진 삼각형이다. 쌍곡 기하학에서는 비퇴화 삼각형의 내각의 합이 180°보다 작다. 서로 다른 기하학은 같은 정의를 아무 조건 없이 적용하는 것이 아니라 공간, 거리, 곡률, 직선에 해당하는 개념의 설정에 차이가 있음을 보여 준다."
          },
          "en": {
            "title": "Plane, sphere and hyperbolic space",
            "text": "On a flat Euclidean plane the angles of a triangle add up to 180°. On a sphere, consider geodesics—locally straight paths—as arcs of great circles. Travel from the North Pole down to two equatorial points separated by 90°, then connect the two points along the equator. Each corner is a right angle, giving a total of 270°.\nThis is a triangle on a sphere formed by great-circle arcs, not an ordinary triangle drawn with a ruler on a flat sheet. In hyperbolic geometry, the angle sum of a nondegenerate triangle is less than 180°. Different geometries do not simply apply identical definitions without conditions; they differ in the specification of space, distance, curvature and the notion of straightness."
          },
          "sources": []
        },
        {
          "id": "space-03",
          "kind": "concept",
          "ko": {
            "title": "비교 도해: 삼각형의 각도",
            "text": "평면: 60°+60°+60°=180° (정삼각형 예시)\n구면: 90°+90°+90°=270° (북극과 적도를 이용한 예시)\n쌍곡 공간: 내각의 합이 180° 미만 (비퇴화 측지 삼각형)\n이 비교에서 예시들의 각도와 변의 길이는 서로 같다는 전제는 없다. 핵심은 기하학의 구조에 따라 정리의 조건과 귀결이 달라진다는 점이다. 구면의 큰원은 전체로서 닫힌 곡선이므로 평행선 공준 하나만 간단히 교체하면 완전한 구면 기하학이 된다고 설명하는 것 역시 지나친 단순화다."
          },
          "en": {
            "title": "Comparison: triangle angle sums",
            "text": "Plane: 60°+60°+60°=180° (an example of an equilateral triangle).\nSphere: 90°+90°+90°=270° (the pole-and-equator example).\nHyperbolic space: interior angles sum to less than 180° (nondegenerate geodesic triangles).\nThere is no assumption that the angles or side lengths of these examples match. The key is that the conditions and consequences of a theorem depend on the geometry. A great circle is closed as a whole, so reducing all of spherical geometry to a simple replacement of one postulate would be an oversimplification."
          },
          "sources": []
        },
        {
          "id": "space-04",
          "kind": "history",
          "ko": {
            "title": "상대적 무모순성이라는 전환",
            "text": "비유클리드 기하학을 연구하는 것과 그 체계가 모순을 만들지 않는다는 사실을 입증하는 것은 구분해야 한다. 1868년 벨트라미의 연구는 쌍곡 기하학을 유클리드 기하학 안에서 해석하는 모델을 제공하는 중요한 역할을 했다. 뒤이어 모델 연구가 발전함에 따라 비유클리드 기하학의 무모순성 문제를 유클리드 기하학의 무모순성에 상대적으로 연결할 수 있게 되었다.\n상대적 무모순성이란, 적절한 모델을 제공하는 체계가 모순이 없다는 조건 아래 다른 체계에서도 모순이 나오지 않는다는 식의 결과다. 이 접근은 유클리드 기하학의 공리들을 모두 먼저 절대적으로 증명했다고 전제하지 않는다. 형식적 체계가 성립할 수 있는 여러 가능성을 비교하는 수학적 방법이 발전한 것이다."
          },
          "en": {
            "title": "The significance of relative consistency",
            "text": "Investigating a non-Euclidean geometry is distinct from establishing that it cannot generate a contradiction. Beltrami's work in 1868 played an important role in providing interpretations of hyperbolic geometry within Euclidean geometry. As model constructions developed further, the consistency question for non-Euclidean geometry could be related to that of Euclidean geometry.\nRelative consistency establishes that, given the consistency of a suitable modeling system, a further system is consistent as well. This does not presuppose an absolute proof of all Euclidean axioms. It develops mathematical methods for comparing different possible formal systems."
          },
          "sources": [
            "NON-EUCLID",
            "BELTRAMI"
          ]
        },
        {
          "id": "space-05",
          "kind": "reflection",
          "ko": {
            "title": "수학적 진리는 상대적인가",
            "text": "서로 다른 기하학이 공존할 수 있다는 사실은 모든 수학적 주장이 아무렇게나 참이라는 뜻이 아니다. 각 정리의 정의, 가정, 결론이 명확해져야 한다는 뜻이다. 특정 공리계에서 증명된 정리는 그 체계에서 정해진 추론에 따라 다루어진다. 다른 공리계로 이동하면 어떤 명제가 유지되는지 또는 달라지는지 새로운 질문이 생긴다.\n물리적 세계를 설명하는 기하학을 선택하는 일은 또 다른 문제다. 수학적으로 이론을 구성하는 일과 실제 측정에 비추어 모델의 적합성을 평가하는 일은 구분된다. 추상적 가능성과 경험적 타당성 사이의 긴장은 수학이 현실에서 사용될 때 어떤 판단이 필요한지를 보여 준다. 공간 연구는 결국 대상의 내부 성질뿐 아니라 구조와 관계를 비교하는 현대 수학의 중심 문제로 이어진다."
          },
          "en": {
            "title": "Is mathematical truth relative?",
            "text": "The coexistence of different geometries does not make mathematical claims true arbitrarily. It means that definitions, assumptions and conclusions must be explicit. A theorem proved in a given axiomatic system is treated according to its rules. Moving to another system raises questions about which propositions remain valid and which change.\nSelecting a geometry to describe physical reality is a different problem. Constructing a mathematical theory and evaluating its suitability against measurements are distinct. The tension between abstract possibility and empirical adequacy shows why judgment matters in applications. The study of space leads toward a modern concern with comparing structures and relations."
          },
          "sources": []
        },
        {
          "id": "space-06",
          "kind": "exercise",
          "ko": {
            "title": "직접 해보기",
            "text": "북극과 적도 위의 두 점(경도 차이 90°)으로 만든 구면 삼각형에서 내각의 합을 계산하라. 이것이 유클리드 평면 삼각형의 정리를 반박하는가?"
          },
          "en": {
            "title": "Try it yourself",
            "text": "Calculate the angle sum of a spherical triangle whose vertices are the North Pole and two equatorial points separated by 90° of longitude. Does it refute the Euclidean plane-triangle theorem?"
          },
          "sources": []
        },
        {
          "id": "space-07",
          "kind": "answer",
          "ko": {
            "title": "해설",
            "text": "내각은 세 개 모두 90°이므로 합은 270°이다. 평면의 직선이 아니라 구면의 큰원 호로 이루어진 삼각형이므로 유클리드 평면 삼각형 정리의 전제를 만족하지 않는다. 다른 기하학적 구조에서 얻은 결과이다."
          },
          "en": {
            "title": "Explanation",
            "text": "All three angles are right angles, so their sum is 270°. The figure uses great-circle arcs on a sphere, not straight segments in the Euclidean plane, so the premises of the Euclidean theorem are not satisfied. It is a result in a different geometrical structure."
          },
          "sources": []
        }
      ]
    },
    {
      "table": {
        "ko": {
          "title": "정사각형의 회전과 4를 법으로 한 덧셈",
          "columns": [
            "회전",
            "나머지 기호"
          ],
          "rows": [
            [
              "0°",
              "0"
            ],
            [
              "90°",
              "1"
            ],
            [
              "180°",
              "2"
            ],
            [
              "270°",
              "3"
            ],
            [
              "360°",
              "0"
            ]
          ]
        },
        "en": {
          "title": "Square rotations and addition modulo four",
          "columns": [
            "Rotation",
            "Residue label"
          ],
          "rows": [
            [
              "0°",
              "0"
            ],
            [
              "90°",
              "1"
            ],
            [
              "180°",
              "2"
            ],
            [
              "270°",
              "3"
            ],
            [
              "360°",
              "0"
            ]
          ]
        }
      },
      "id": "structure",
      "number": 9,
      "ko": {
        "title": "수에서 구조로",
        "summary": "방정식의 해를 구하는 문제에서 대칭성과 군의 구조를 찾는 문제로 이동한 추상대수학의 전환을 살핀다."
      },
      "en": {
        "title": "From Numbers to Structures",
        "summary": "Explore the shift in abstract algebra from solving equations to investigating symmetry and group structure."
      },
      "tags": "갈루아, 아벨, 군론, 대칭, 군, 환, 체, 구조, Galois, Abel, group, symmetry, ring, field, structure",
      "related": [
        "modern",
        "classics",
        "lab",
        "philosophy"
      ],
      "sections": [
        {
          "id": "structure-01",
          "kind": "history",
          "ko": {
            "title": "해를 구하는 문제에서 해의 구조로",
            "text": "대수학의 오랜 관심사 가운데 하나는 다항방정식의 해를 주어진 계수와 사칙연산 및 근호로 표현하는 것이었다. 이차방정식에 대한 일반 공식처럼 삼차와 사차 방정식도 적절한 형태의 일반 해법이 발견되었다. 그러나 모든 오차방정식에 적용되는 같은 종류의 근호 공식은 존재하지 않는다. 19세기 아벨의 연구는 이러한 불가능성의 문제를 해결하는 데 중요한 성취였다.\n갈루아의 연구는 방정식의 근들 사이에 가능한 치환과 그 대수적 구조를 분석하여 어떤 방정식이 근호로 풀리는지를 이해하는 방향을 열었다. 이 변화에서 중요한 것은 기존의 계산 능력이 더 정교해졌다는 점뿐 아니라 해법의 존재 조건과 불가능성 자체가 연구의 대상이 되었다는 점이다. 현대 군론은 갈루아 이후 여러 수학자의 연구를 거쳐 보다 일반화되었다."
          },
          "en": {
            "title": "From finding roots to investigating their structure",
            "text": "A long-standing concern in algebra was expressing roots of polynomial equations through known coefficients, arithmetic operations and radicals. General methods were found for quadratics, cubics and quartics. But there is no radical formula of the same kind for all quintic equations. Abel's nineteenth-century work was a major achievement in establishing this impossibility.\nGalois's work opened the way to understanding solvability by radicals through permissible permutations of roots and their algebraic structure. The change was not merely a refinement of computational power: conditions for the existence of a method, including impossibility, became objects of study. Modern group theory was generalized by many mathematicians after Galois."
          },
          "sources": [
            "GROUP",
            "GALOIS"
          ]
        },
        {
          "id": "structure-02",
          "kind": "concept",
          "ko": {
            "title": "대칭 속에 숨어 있는 연산",
            "text": "정사각형을 중심을 기준으로 시계 방향 90° 회전시키면 꼭짓점의 위치는 바뀌지만 정사각형의 형태는 유지된다. 이 회전을 r이라고 하자. 두 번 회전하면 180°, 세 번이면 270°, 네 번이면 처음 상태로 돌아온다. 회전들의 집합은 e, r, r², r³로 나타낼 수 있고, 두 회전을 연속하여 실행하는 합성이 연산이 된다. 네 번 회전한 결과 r⁴는 아무 것도 하지 않는 항등변환 e와 같다.\n이 연산에는 역원도 있다. r의 역원은 r³이다. r을 실행한 뒤 r³을 실행하면 원래 위치로 돌아오기 때문이다. 회전의 합성은 결합법칙을 만족한다. 회전만을 고려한 이 네 개 변환은 군을 이루며, 반사까지 포함하는 정사각형의 전체 대칭군에는 여덟 개 변환이 있다. 일상적 대칭을 연산의 규칙으로 번역하면 대수의 대상이 꼭 수일 필요는 없다는 점이 드러난다."
          },
          "en": {
            "title": "Operations hidden in symmetry",
            "text": "Rotating a square clockwise by 90° about its center permutes the vertices while preserving the shape. Call this rotation r. Two applications give 180°, three give 270°, and four restore the initial position. The rotations are represented by e, r, r² and r³, with composition of rotations as the operation. The fourth power r⁴ equals the identity transformation e.\nThe operation also has inverses. The inverse of r is r³, since performing them in succession restores the initial position. Composition is associative. These four rotations constitute a group; the full symmetry group of the square, including reflections, has eight transformations. Translating familiar symmetry into operations reveals that algebraic objects need not be numbers."
          },
          "sources": []
        },
        {
          "id": "structure-03",
          "kind": "concept",
          "ko": {
            "title": "군과 환, 체의 차이",
            "text": "군은 집합 G와 두 원소에 적용하는 연산이 주어졌을 때 닫힘, 결합법칙, 항등원, 역원이라는 조건을 만족하는 구조다. 덧셈을 하는 정수의 집합 ℤ은 군이다. 항등원 0과 각 정수 n의 역원 −n이 있으며, 두 정수의 합은 다시 정수다. 그러나 자연수 전체는 덧셈에 관하여 일반적으로 군이 아니다. 양의 자연수의 덧셈 역원이 자연수 안에 없기 때문이다.\n환과 체는 두 가지 연산(흔히 덧셈과 곱셈) 및 그 사이의 분배법칙을 포함한 구조를 연구한다. 정수는 덧셈과 곱셈에 대해 환이지만, 0이 아닌 모든 원소가 곱셈 역원을 가지는 체는 아니다. 예를 들어 2의 역원 1/2는 정수가 아니다. 유리수는 체의 대표적 예다. 이러한 정의는 수학적 대상의 이름보다 그 대상들이 만족하는 관계가 중요하다는 점을 보여 준다."
          },
          "en": {
            "title": "Groups, rings and fields",
            "text": "A group consists of a set G with a binary operation satisfying closure, associativity, an identity and inverses. The integers ℤ under addition form a group: zero is the identity, −n is the inverse of n, and sums of integers are integers. Natural numbers under addition generally do not form a group because additive inverses of positive natural numbers lie outside the set.\nRings and fields investigate structures with two operations, commonly addition and multiplication, related through laws such as distributivity. Integers form a ring under these operations but not a field, since not every nonzero integer has a multiplicative inverse in the integers. The inverse of two, one-half, is not an integer. The rational numbers form a field. These definitions focus on relations obeyed by mathematical objects rather than their names."
          },
          "sources": []
        },
        {
          "id": "structure-04",
          "kind": "example",
          "ko": {
            "title": "서로 다른 대상이 같은 구조를 가진다",
            "text": "정사각형의 네 회전을 0°, 90°, 180°, 270°라는 값 대신 0,1,2,3이라는 기호로 나타내고 두 숫자를 더한 뒤 4로 나눈 나머지로 표시한다고 하자. 예를 들어 3+2는 4로 나눈 나머지 1이 된다. 회전으로 읽으면 270°와 180°를 연속해서 실행한 결과가 90°와 같다는 뜻이다.\n이 대응은 군의 연산을 그대로 보존하는 일대일 대응이다. 이러한 구조 보존 관계를 동형이라고 부른다. 하나는 공간에서의 변환이고 다른 하나는 나머지 연산이지만, 군으로서의 구조는 동일하다. 추상화의 힘은 대상을 표면적 모습에 따라 분류하는 것이 아니라 연산과 관계의 성질을 보존하는 방식으로 비교할 수 있게 하는 데 있다."
          },
          "en": {
            "title": "Different objects with the same structure",
            "text": "Label the four rotations not as angles but as 0,1,2,3. Add the labels and take the remainder modulo four. For example, 3+2 gives remainder one. As rotations, applying 270° and 180° is equivalent to 90°.\nThis bijection preserves the group operation. Such a structure-preserving correspondence is called an isomorphism. One group consists of transformations in space and the other of modular arithmetic, yet they share the same group structure. Abstraction enables comparison by preserved properties of operations and relations rather than by superficial appearance."
          },
          "sources": []
        },
        {
          "id": "structure-05",
          "kind": "reflection",
          "ko": {
            "title": "구조는 대상보다 근본적인가",
            "text": "수학적 구조주의에 따르면 개별적인 수학적 대상의 중요한 성질은 그 대상이 어떤 구조 속에서 차지하는 위치와 관계에 있다. 그러므로 정수나 회전의 경우에도 어떤 구체적인 구현을 사용하느냐보다, 연구하려는 연산 구조의 성질이 더 중요할 수 있다.\n그러나 모든 수학적 활동을 구조주의라는 하나의 철학으로 환원할 수는 없다. 수학자들이 구조를 비교하는 방법을 사용하는 것과 구조가 인간과 독립적으로 존재한다고 주장하는 것은 다른 명제다. 또 동형 여부만으로 모든 문맥에서 완전히 동일한 대상이라고 단정할 수는 없다. 응용이나 역사적 의미는 별도로 고려해야 한다. 다음 장에서는 수학적 구조를 기술하는 기초 개념으로 부상한 집합과 무한을 다룬다."
          },
          "en": {
            "title": "Are structures more fundamental than objects?",
            "text": "According to mathematical structuralism, important properties of an object concern its position and relations in a structure. For integers or rotations, the relevant operational structure can therefore matter more than a particular concrete realization.\nYet mathematical practice cannot simply be reduced to a single philosophy called structuralism. The methodological practice of comparing structures is distinct from claiming that structures exist independently of humans. Isomorphism does not by itself make objects identical in every context; applications and historical meaning may require separate consideration. The next chapter considers sets and infinity as concepts for describing mathematical structures."
          },
          "sources": [
            "STRUCT",
            "PHIL-MATH"
          ]
        },
        {
          "id": "structure-06",
          "kind": "exercise",
          "ko": {
            "title": "직접 해보기",
            "text": "정사각형의 90° 회전을 r이라 하자. r²와 r³을 연속하여 실행하면 어떤 회전과 같은가? 4를 법으로 한 덧셈으로 설명하라."
          },
          "en": {
            "title": "Try it yourself",
            "text": "Let r be a 90° clockwise rotation of a square. What rotation equals applying r² and then r³? Explain through addition modulo four."
          },
          "sources": []
        },
        {
          "id": "structure-07",
          "kind": "answer",
          "ko": {
            "title": "해설",
            "text": "r²r³=r⁵=r이다. 2+3=5이고 5를 4로 나눈 나머지가 1이기 때문이다. 총 450° 회전은 90° 회전과 같은 변환이다."
          },
          "en": {
            "title": "Explanation",
            "text": "r²r³=r⁵=r. Two plus three is five, whose remainder modulo four is one. A rotation by 450° is the same transformation as a 90° rotation."
          },
          "sources": []
        }
      ]
    },
    {
      "table": {
        "ko": {
          "title": "일대일 대응 n↦2n",
          "columns": [
            "양의 자연수",
            "양의 짝수"
          ],
          "rows": [
            [
              "1",
              "2"
            ],
            [
              "2",
              "4"
            ],
            [
              "3",
              "6"
            ],
            [
              "4",
              "8"
            ],
            [
              "…",
              "…"
            ],
            [
              "n",
              "2n"
            ]
          ]
        },
        "en": {
          "title": "Bijection n↦2n",
          "columns": [
            "Positive integer",
            "Positive even integer"
          ],
          "rows": [
            [
              "1",
              "2"
            ],
            [
              "2",
              "4"
            ],
            [
              "3",
              "6"
            ],
            [
              "4",
              "8"
            ],
            [
              "…",
              "…"
            ],
            [
              "n",
              "2n"
            ]
          ]
        }
      },
      "id": "infinity",
      "number": 10,
      "ko": {
        "title": "무한에도 크기가 있는가",
        "summary": "일대일 대응과 가산·비가산 무한, 칸토어의 대각선 논증을 통해 무한을 연구 대상으로 다루는 변화를 이해한다."
      },
      "en": {
        "title": "Are There Different Sizes of Infinity?",
        "summary": "Understand the study of infinity through bijections, countable and uncountable sets, and Cantor's diagonal argument."
      },
      "tags": "무한, 집합론, 칸토어, 가산, 비가산, 대각선, 연속체, infinity, set, Cantor, cardinality, diagonal",
      "related": [
        "modern",
        "problems",
        "philosophy",
        "history"
      ],
      "sections": [
        {
          "id": "infinity-01",
          "kind": "concept",
          "ko": {
            "title": "끝없이 계속하는 것과 무한 집합",
            "text": "자연수를 1,2,3,…이라고 쓸 때에는 어떤 자연수 다음에도 더 큰 자연수를 만들 수 있다는 생각이 있다. 끝없이 진행할 수 있는 절차는 무한에 대한 한 가지 접근을 나타낸다. 다른 접근은 모든 자연수의 집합 ℕ이라는 완결된 수학적 대상을 가정하고 그 성질을 연구하는 것이다. 잠재적 무한과 실재적 무한의 구분은 수학과 철학에서 이 문제를 논의하는 중요한 관점이다.\n수학적으로 무한 집합을 다룬다는 말은 물리적으로 무한한 물건을 모두 수집했다는 뜻이 아니다. 특정한 공리와 정의를 통해 무한한 대상을 기술하고 그 성질에 관한 정리를 증명한다는 뜻이다. 이러한 수학적 사용과 무한한 대상의 존재를 철학적으로 어떻게 해석할지는 별개의 논쟁이다."
          },
          "en": {
            "title": "Endless process and infinite set",
            "text": "Writing the natural numbers 1,2,3,… expresses the idea that a larger natural number can follow any given one. An indefinitely extendable procedure is one approach to infinity. Another is to consider ℕ, the set of all natural numbers, as a mathematical totality and study its properties. The distinction between potential and actual infinity is significant in mathematical and philosophical discussions.\nTreating an infinite set mathematically does not mean physically collecting infinitely many items. It means specifying infinite objects through axioms and definitions and proving results about them. The mathematical practice and the philosophical interpretation of the existence of infinite objects are distinct controversies."
          },
          "sources": []
        },
        {
          "id": "infinity-02",
          "kind": "example",
          "ko": {
            "title": "자연수와 짝수의 크기는 같다",
            "text": "자연수 1,2,3,…을 양의 짝수 2,4,6,…과 n↦2n으로 대응시켜 보자. 서로 다른 자연수에는 서로 다른 짝수가 대응하며, 모든 양의 짝수는 어떤 자연수의 두 배이다. 따라서 이 대응은 일대일 대응, 즉 전단사이다. 집합의 원소 수를 이런 대응의 존재로 비교하면 두 무한 집합의 크기(기수)는 같다.\n짝수는 자연수의 진부분집합인데도 같은 기수를 갖는다. 유한 집합에서는 진부분집합의 원소 수가 반드시 작다. 따라서 무한의 경우에는 유한에 관한 직관을 그대로 사용하기 어렵다. 크기가 같은가라는 질문의 의미를 엄밀하게 정의하면 기존의 직관을 넘어서는 결과가 나타난다."
          },
          "en": {
            "title": "Natural and even numbers have the same cardinality",
            "text": "Pair the positive natural numbers 1,2,3,… with the positive even numbers 2,4,6,… by n↦2n. Distinct natural numbers yield distinct even numbers, and every positive even number is twice a natural number. This is a bijection. Comparing set sizes through such correspondences gives the two infinite sets equal cardinality.\nThe even numbers form a proper subset of the natural numbers despite having the same cardinality. For finite sets, a proper subset must have fewer elements. Intuitions about the finite cannot simply be transferred to the infinite. Precisely defining what it means to have equal size leads to results beyond familiar intuition."
          },
          "sources": []
        },
        {
          "id": "infinity-03",
          "kind": "history",
          "ko": {
            "title": "칸토어가 열어 준 새로운 문제",
            "text": "19세기 칸토어는 무한 집합의 원소를 서로 대응시켜 크기를 비교하는 연구를 발전시켰다. 1874년의 연구에서는 실수가 가산 집합이 아니라는 점이 중요한 성과로 등장했다. 1891년에 발표한 대각선 논증은 무한한 목록에 포함되지 않는 대상을 구성하는 방법을 보여 준다.\n이 연구는 무한 집합이 모두 같은 크기가 아니라는 결론을 낳았다. 자연수처럼 목록을 붙일 수 있는 무한과, 그런 목록으로는 모두 열거할 수 없는 무한이 구별된다. 현대에서는 자연수 집합과 전단사가 존재하는 무한 집합을 가산 무한이라고 한다. 실수 집합은 비가산이다. 이러한 결과는 무한을 막연한 '끝없음'이 아니라 정밀한 비교가 가능한 수학적 문제로 바꾸었다."
          },
          "en": {
            "title": "Cantor's new question",
            "text": "In the nineteenth century Cantor developed comparisons of infinite sets through correspondences between their elements. Showing that the real numbers are not countable was a major achievement of his work of 1874. The diagonal argument published in 1891 showed how to construct an object absent from an infinite list.\nThe work led to the conclusion that infinite sets need not have the same size. Some infinite sets can be listed in the manner of natural numbers, while others cannot be exhaustively listed. In modern terminology, an infinite set in bijection with the natural numbers is countably infinite. The real numbers are uncountable. These results transformed infinity from vague endlessness into a precise problem of comparison."
          },
          "sources": [
            "CANTOR",
            "DIAGONAL"
          ]
        },
        {
          "id": "infinity-04",
          "kind": "example",
          "ko": {
            "title": "현대적 대각선 논증",
            "text": "끝없이 이어지는 0과 1의 모든 수열을 자연수 순서로 목록화할 수 있다고 가정하자. 첫째 수열의 첫째 자리, 둘째 수열의 둘째 자리, 셋째 수열의 셋째 자리, …를 차례로 확인한다. 각 자리에서 0이면 1, 1이면 0으로 바꾼 새로운 수열 d를 만든다. 그러면 d는 첫째 수열과 첫째 자리에서 다르고, 둘째 수열과 둘째 자리에서 다르며, 일반적으로 n번째 수열과 n번째 자리에서 다르다.\n그러므로 d는 목록에 들어 있는 어떤 수열과도 같지 않다. 모든 무한 이진 수열을 나열했다는 가정과 모순된다. 이 예는 칸토어식 대각선 논법의 현대적인 설명이다. 이진 수열을 실수에 연결할 때는 0.0111…과 0.1000…처럼 중복 표현이 있을 수 있으므로 표현의 유일성 문제를 해결해야 한다. 여기서는 수열 자체에 관한 논증만으로 비가산성을 보여 준다."
          },
          "en": {
            "title": "A modern diagonal argument",
            "text": "Suppose all infinite binary sequences can be enumerated by natural numbers. Inspect the first digit of sequence one, second digit of sequence two, third digit of sequence three, and so on. Construct a sequence d by replacing zero with one and one with zero at each of these diagonal positions. Then d differs from sequence one at its first digit, from sequence two at its second digit, and in general from sequence n at its nth digit.\nThus d is distinct from every sequence on the list, contradicting the claim that all infinite binary sequences were enumerated. This is a modern explanation of Cantor-style diagonal reasoning. Relating binary sequences to real numbers requires care with duplicate expansions such as 0.0111… and 0.1000…. Here the argument establishes uncountability for sequences themselves."
          },
          "sources": []
        },
        {
          "id": "infinity-05",
          "kind": "reflection",
          "ko": {
            "title": "무한의 존재와 수학의 기초",
            "text": "집합은 수학의 여러 대상을 기술하는 매우 강력한 언어가 되었다. 예를 들어 함수는 입력과 출력의 관계로, 공간은 점들의 집합과 그 위의 추가 구조로 설명할 수 있다. 하지만 아무런 제한 없이 모든 조건에 해당하는 대상의 집합을 만들 수 있다고 가정하면 모순이 일어날 수 있다. 이런 문제들은 보다 엄밀한 공리적 집합론의 발전으로 이어졌다.\n수학적 대상의 크기와 실제 세계에서 그 대상이 어떻게 존재하는지는 동일한 질문이 아니다. 수학적 정리의 효력과 무한한 존재에 대한 형이상학적 입장을 구분할 필요가 있다. 무한 집합을 허용하는 체계와 그렇지 않은 구성주의적·기타 접근의 차이를 알아보면 수학적 진리에 관한 철학적 논쟁의 폭이 드러난다."
          },
          "en": {
            "title": "Infinite existence and foundations",
            "text": "Sets became a powerful language for describing mathematical objects: a function can be described through input-output relations, a space through points plus additional structure. But contradictions can arise if one assumes without restraint that all conditions define sets. Such problems encouraged the development of more rigorous axiomatic set theories.\nThe size of a mathematical object and how it exists in reality are different questions. Distinguish mathematical results from metaphysical commitments about infinite objects. Comparing systems that accept infinite totalities with constructive and other alternatives reveals the range of philosophical debates about mathematical truth."
          },
          "sources": [
            "PHIL-MATH",
            "STRUCT"
          ]
        },
        {
          "id": "infinity-06",
          "kind": "exercise",
          "ko": {
            "title": "직접 해보기",
            "text": "양의 자연수 n을 홀수 2n−1에 대응시켜라. 이 대응이 왜 일대일이며 모든 양의 홀수를 포함하는지 설명하라."
          },
          "en": {
            "title": "Try it yourself",
            "text": "Map each positive natural number n to the odd number 2n−1. Explain why this map is one-to-one and covers every positive odd number."
          },
          "sources": []
        },
        {
          "id": "infinity-07",
          "kind": "answer",
          "ko": {
            "title": "해설",
            "text": "2n−1=2m−1이면 n=m이므로 일대일이다. 임의의 양의 홀수 k에 대해 n=(k+1)/2는 양의 자연수이며 2n−1=k이다. 전단사가 존재하므로 두 집합은 같은 기수를 가진다."
          },
          "en": {
            "title": "Explanation",
            "text": "If 2n−1=2m−1, then n=m, so the map is injective. For any positive odd k, n=(k+1)/2 is a positive natural number and 2n−1=k, so it is surjective. The bijection gives equal cardinalities."
          },
          "sources": []
        }
      ]
    },
    {
      "table": {
        "ko": {
          "title": "기초론에서 구분해야 할 세 질문",
          "columns": [
            "관점",
            "질문"
          ],
          "rows": [
            [
              "무모순성",
              "P와 ¬P를 동시에 증명하는가?"
            ],
            [
              "이론의 완전성",
              "모든 문장 또는 그 부정을 증명하는가?"
            ],
            [
              "의미론적 참",
              "의도하는 해석에서 참인가?"
            ]
          ]
        },
        "en": {
          "title": "Three distinct foundational questions",
          "columns": [
            "Perspective",
            "Question"
          ],
          "rows": [
            [
              "Consistency",
              "Can both P and ¬P be proved?"
            ],
            [
              "Completeness of a theory",
              "Is every sentence or its negation provable?"
            ],
            [
              "Semantic truth",
              "Is it true in the intended interpretation?"
            ]
          ]
        }
      },
      "id": "foundations",
      "number": 11,
      "ko": {
        "title": "수학적 진리의 토대를 묻다",
        "summary": "힐베르트의 기초론, 괴델의 불완전성, 구조주의와 범주론을 둘러싼 수학적·철학적 쟁점을 구분한다."
      },
      "en": {
        "title": "Asking About the Foundations of Mathematical Truth",
        "summary": "Distinguish mathematical and philosophical issues in Hilbert's foundational program, Gödel's incompleteness results, structuralism and category theory."
      },
      "tags": "힐베르트, 괴델, 불완전성, 공리계, 형식주의, 직관주의, 범주론, 부르바키, Hilbert, Gödel, incompleteness, category, axioms",
      "related": [
        "modern",
        "philosophy",
        "history",
        "classics"
      ],
      "sections": [
        {
          "id": "foundations-01",
          "kind": "history",
          "ko": {
            "title": "수학 전체를 확실하게 세우려는 계획",
            "text": "19세기 말부터 20세기 초에 수학의 여러 분야가 공리적 구조를 명시하게 되면서 수학의 기초 자체가 연구의 주요 문제가 되었다. 집합론의 역설과 비유클리드 기하학의 전환은 우리가 어떤 가정을 받아들이며 그 가정들의 결과를 어떻게 조사할 수 있는지 더욱 중요하게 만들었다.\n힐베르트의 프로그램은 고전 수학을 형식화하고, 유한주의적인 방법을 통해 그 형식 체계의 무모순성을 정당화하려는 야심찬 기획이었다. 이 계획에는 당대의 다양한 기초론적 논쟁에 대한 대응이 담겨 있었으며, 단지 공식을 기계적으로 늘어놓는 일과 동일하지 않았다. 형식화된 수학 체계에 대한 연구, 곧 메타수학이 발전하는 계기를 제공했다."
          },
          "en": {
            "title": "The ambition to secure mathematics",
            "text": "As mathematical fields increasingly articulated axiomatic structures around the turn of the twentieth century, the foundations of mathematics themselves became a major object of research. Set-theoretic paradoxes and the emergence of non-Euclidean geometries increased the importance of asking which assumptions are accepted and how their consequences can be studied.\nHilbert's program was an ambitious project to formalize classical mathematics and justify the consistency of its formal systems through finitary methods. It responded to foundational controversies and was not merely a matter of mechanically writing formulas. It helped stimulate the development of metamathematical research on formalized systems."
          },
          "sources": [
            "HILBERT",
            "GODEL"
          ]
        },
        {
          "id": "foundations-02",
          "kind": "concept",
          "ko": {
            "title": "무모순성과 완전성은 다른 개념이다",
            "text": "어떤 이론에서 한 명제 P와 그 부정 ¬P가 모두 증명되는 일이 없다면 그 이론을 무모순이라고 한다. 한편 이론의 언어로 작성되는 모든 문장에 대해 그 문장이나 부정 가운데 적어도 하나를 증명할 수 있다면 그 이론은 해당 의미에서 완전하다. 완전성이라는 말은 논리학의 여러 문맥에서 다른 의미로도 쓰이므로 어떤 대상을 평가하는지 명확히 한다.\n공리가 몇 개 있는지, 계산 속도가 얼마나 빠른지 또는 수학자가 얼마나 똑똑한지와 이러한 개념은 다르다. 특정 이론에서 어떤 문장이 증명되는가는 공리와 추론 규칙에 의존한다. 그 이론이 의도한 대상에 관해 어떤 문장이 참인가라는 의미론적 문제도 별도로 고려해야 한다."
          },
          "en": {
            "title": "Consistency and completeness are different",
            "text": "A theory is consistent if it does not prove both a proposition P and its negation ¬P. A theory is complete in a particular sense if for every sentence in its language, either that sentence or its negation is provable. The word completeness has other meanings in logic, so the object being assessed must be specified.\nNeither concept is identical to the number of axioms, computational speed, or the ability of a mathematician. Whether a sentence is provable in a theory depends on its axioms and inference rules. Whether a sentence is true about the intended mathematical objects is also a semantic question that must be considered separately."
          },
          "sources": []
        },
        {
          "id": "foundations-03",
          "kind": "history",
          "ko": {
            "title": "괴델이 보여 준 한계",
            "text": "괴델의 불완전성 정리는 1931년에 발표되었다. 제1불완전성 정리와 그 후속 정교화를 종합하여 말하면, 충분한 산술을 표현하는 효과적으로 공리화된 무모순 형식 이론에는 그 이론 내에서 증명도 반증도 되지 않는 문장이 존재한다. 이 결과에는 조건이 있으므로 논리 체계 일반이 불완전하다거나 모든 명제를 증명할 수 없다는 말과 혼동해서는 안 된다.\n제2불완전성 정리는 적절한 조건을 만족하는 충분히 강한 무모순 형식 이론이 자신의 무모순성을 그 체계 안에서 증명할 수 없다는 결과를 제공한다. 이는 더 강한 이론에서 약한 이론의 무모순성을 증명할 가능성을 부정하지 않는다. 힐베르트의 원래 기획 중 일부 목표가 제한되었으나 기초론의 연구가 끝났거나 수학이 무의미해졌다는 결론은 나오지 않는다."
          },
          "en": {
            "title": "The limits Gödel demonstrated",
            "text": "Gödel published his incompleteness theorems in 1931. In light of the first theorem and subsequent refinements, a consistent, effectively axiomatized formal theory capable of expressing sufficient arithmetic has a sentence neither provable nor refutable within that theory. Conditions matter: this is not a claim that every logical system is incomplete or that nothing can be proved.\nThe second incompleteness theorem shows, under suitable conditions, that a sufficiently strong consistent formal theory cannot prove its own consistency internally. It does not rule out a consistency proof of a weaker theory in a stronger one. Some targets of Hilbert's original program were limited, but foundational research did not end and mathematics did not become meaningless."
          },
          "sources": [
            "HILBERT",
            "GODEL"
          ]
        },
        {
          "id": "foundations-04",
          "kind": "concept",
          "ko": {
            "title": "집합에서 구조, 구조에서 관계로",
            "text": "현대 수학에서는 집합과 그 위에 놓인 연산이나 관계를 통해 다양한 영역을 기술할 수 있다. 부르바키의 구조적 접근은 여러 분야에서 반복적으로 등장하는 대수적·순서적·위상적 구조를 조직하고 비교하려는 방법론적 흐름을 대표한다. 다만 이러한 구조적 체계가 현대 수학의 모든 내용을 하나의 충분한 분류법으로 소진시킨다고 보기에는 주의가 필요하다.\n20세기 중엽 발전한 범주론에서는 대상과 대상 사이의 사상, 사상의 합성, 항등사상 등 관계의 조직을 다룬다. 예를 들어 집합을 대상으로 하고 함수를 사상으로 하는 범주에서 함수 두 개를 합성하면 또 하나의 함수가 된다. 범주론은 다양한 수학 분야 사이의 공통된 구조와 변환을 표현하는 언어가 될 수 있다. 집합론적 기초와 범주론적 기초가 어떻게 관계되는지는 여전히 철학적 논의의 대상이다."
          },
          "en": {
            "title": "From sets to structures and relationships",
            "text": "Modern mathematics can describe diverse fields through sets equipped with operations or relations. Bourbaki's structural approach represents a methodological effort to organize and compare recurring algebraic, order-related and topological structures. One should not assume that such an organization exhaustively classifies all mathematical content.\nCategory theory, developed in the mid-twentieth century, investigates organized relations through objects, morphisms, composition and identity morphisms. In a category of sets and functions, composing two suitably related functions gives another function. Category theory can express common structures and transformations across mathematical fields. The relation between set-theoretic and category-theoretic foundations remains a subject of philosophical discussion."
          },
          "sources": [
            "STRUCT",
            "PHIL-MATH"
          ]
        },
        {
          "id": "foundations-05",
          "kind": "reflection",
          "ko": {
            "title": "발견·발명·구성의 긴장",
            "text": "플라톤주의적 견해는 수학적 대상 또는 진리가 인간의 임의적 결정과 독립적으로 존재한다는 방향을 취할 수 있다. 형식주의의 다양한 형태는 수학의 형식적 규칙과 그 사용에 주목한다. 직관주의나 구성주의적 접근은 수학적 존재를 인정할 때 구성 또는 증명의 조건을 강조한다. 구조주의는 대상의 위치와 관계를 중심으로 보는 여러 견해를 포괄한다. 이것들은 각각 내부에도 다양한 변종이 있어 한 문장으로 완전히 정의할 수 없다.\n괴델의 결과는 체계와 증명에 관한 수학적 정리이며, 그것만으로 인간의 정신이 컴퓨터보다 언제나 우월하다거나 특정 철학적 입장이 참이라고 증명하지는 않는다. 수학의 철학은 수학적 성과에서 출발하되 그 성과를 초과하는 해석적 주장을 검토한다. 이것은 AI 시대의 이해와 판단에 대한 논의에도 그대로 요구되는 구분이다."
          },
          "en": {
            "title": "Discovery, invention and construction",
            "text": "Platonist views may treat mathematical objects or truths as independent of arbitrary human decisions. Various formalisms emphasize formal rules and their use. Intuitionist and constructive approaches emphasize conditions of construction or proof when accepting mathematical existence. Structuralism includes views centered on positions and relations. Each family contains variations that cannot be exhaustively defined in one sentence.\nGödel's results are mathematical theorems about theories and proofs. By themselves they do not prove that human minds must always surpass computers or that a particular philosophy is true. Philosophy of mathematics begins from mathematical achievements but examines interpretations that go beyond them. This distinction is equally necessary for discussions of understanding and judgment in the age of AI."
          },
          "sources": [
            "PHIL-MATH",
            "STRUCT"
          ]
        },
        {
          "id": "foundations-06",
          "kind": "exercise",
          "ko": {
            "title": "직접 해보기",
            "text": "어떤 이론 T에서 명제 P도 ¬P도 증명되지 않는다고 하자. 여기서 T가 무모순이라고 결론 내릴 수 있는가? P가 거짓이라고 결론 내릴 수 있는가?"
          },
          "en": {
            "title": "Try it yourself",
            "text": "Suppose neither P nor ¬P is provable in a theory T. Does it follow that T is consistent? Does it follow that P is false?"
          },
          "sources": []
        },
        {
          "id": "foundations-07",
          "kind": "answer",
          "ko": {
            "title": "해설",
            "text": "표준적인 폭발 원리를 가진 고전 논리의 경우, 모순된 이론에서는 모든 문장이 증명되므로 이러한 독립성이 실제로 확인되었다면 T는 무모순이다. 다만 모든 비고전 논리에 일반화할 수는 없다. P의 참·거짓은 해당 이론의 증명 불가능성만으로 정해지지 않으며, 의도된 해석과 추가 가정이 필요하다."
          },
          "en": {
            "title": "Explanation",
            "text": "In ordinary classical logic with explosion, an inconsistent theory proves every sentence. If this independence is actually established, T is therefore consistent. This does not generalize to every nonclassical logic. The truth or falsity of P cannot be settled by its unprovability alone; an intended interpretation or additional assumptions matter."
          },
          "sources": []
        }
      ]
    },
    {
      "table": {
        "ko": {
          "title": "AI 수학 답변을 다루는 네 단계",
          "columns": [
            "단계",
            "검토할 것"
          ],
          "rows": [
            [
              "문제 해석",
              "정의역·가정·요구사항"
            ],
            [
              "연산·탐색",
              "계산과 후보 결과"
            ],
            [
              "증명 및 확인",
              "추론·조건·반례"
            ],
            [
              "이해와 판단",
              "의미·한계·적용 책임"
            ]
          ]
        },
        "en": {
          "title": "Four stages of assessing an AI mathematical answer",
          "columns": [
            "Stage",
            "What to examine"
          ],
          "rows": [
            [
              "Interpret the problem",
              "Domain, assumptions, requirements"
            ],
            [
              "Compute and search",
              "Operations and candidate results"
            ],
            [
              "Prove and verify",
              "Inference, conditions, counterexamples"
            ],
            [
              "Understand and judge",
              "Meaning, limitations, responsibility for use"
            ]
          ]
        }
      },
      "id": "ai-judgment",
      "number": 12,
      "ko": {
        "title": "AI 시대의 수학적 사고",
        "summary": "계산, 형식 증명, 발견, 이해 및 책임 있는 판단을 구별하며 AI가 수학적 활동에 제기하는 기회와 질문을 탐구한다."
      },
      "en": {
        "title": "Mathematical Thought in the Age of AI",
        "summary": "Distinguish calculation, formal proof, discovery, understanding and responsible judgment while examining AI's opportunities and philosophical questions for mathematics."
      },
      "tags": "인공지능, AI, 형식 증명, 린, Lean, 연산, 판단, 브라이언 캔트웰 스미스, reckoning, judgment, proof assistant, AI",
      "related": [
        "modern",
        "problems",
        "lab",
        "philosophy",
        "notes"
      ],
      "sections": [
        {
          "id": "ai-judgment-01",
          "kind": "concept",
          "ko": {
            "title": "계산에서 더 넓은 수학 활동으로",
            "text": "수학의 역사를 수와 도형에서 구조와 관계로 확장되는 과정으로 보는 것은 유익하지만, 계산이 이제 중요하지 않다는 뜻은 아니다. 계산은 초기 수학뿐 아니라 현대 수학에서도 필수적이다. 수치를 계산하고, 사례를 생성하고, 추측을 세우고, 반례를 찾고, 증명을 검증하는 행위가 서로 다르게 연결된다. 구조를 이해하면 어떤 계산이 적절한지가 분명해지고, 계산을 통해 새로운 구조를 발견할 수도 있다.\n예컨대 첫 백만 개의 자연수에서 소수의 분포를 조사하는 작업은 컴퓨터가 효과적으로 수행할 수 있다. 그 데이터를 통해 새로운 규칙성을 추측할 수 있으나 정해진 범위의 관측만으로 모든 자연수에 대한 정리를 증명하지는 못한다. 유한 실험, 추측, 보편적 논증은 서로 다른 지위를 가져야 한다. 이 책 전체에서 강조한 관찰과 증명의 구분이다."
          },
          "en": {
            "title": "From calculation to broader mathematical practice",
            "text": "Viewing the history of mathematics as an expansion from numbers and figures to structures and relations is useful, but does not make calculation unimportant. Computation is essential in ancient and modern mathematics. Calculating values, generating examples, forming conjectures, finding counterexamples and checking proofs are distinct, connected activities. Structural understanding clarifies which computations are appropriate, while computation can reveal new structures.\nA computer can efficiently study the distribution of primes among the first million integers. The data may suggest a pattern but observations within a fixed range do not prove a theorem about all natural numbers. Finite experiment, conjecture and universal argument have distinct statuses. This is the distinction between observation and proof emphasized throughout this book."
          },
          "sources": []
        },
        {
          "id": "ai-judgment-02",
          "kind": "history",
          "ko": {
            "title": "기계가 확인하는 증명",
            "text": "형식 증명 보조 시스템은 정리의 가정과 결론을 엄밀한 언어로 기술하고, 정당한 추론의 단계가 형식 체계와 일치하는지 검사하도록 돕는다. 예를 들어 Lean과 그 수학 라이브러리 Mathlib는 기존에 형식화된 정의와 정리를 이용하여 새로운 논증을 구성하고 확인할 수 있는 환경을 제공한다.\n검증의 의미는 조건부이다. 형식화된 명제가 우리가 의도한 문제와 정확히 일치하며 사용한 공리와 정의에 비추어 검증기가 올바르게 작동하는지를 함께 고려한다. 형식 검증은 매우 강한 엄밀성의 도구이지만 자연언어의 문제를 올바르게 해석했는지, 모델과 실제 세계가 얼마나 잘 대응하는지까지 자동으로 보장하지 않는다. 또한 형식화의 기술과 수학적 설명을 구분하되 어느 한쪽을 불필요한 것으로 보아서는 안 된다."
          },
          "en": {
            "title": "Machine-checked proofs",
            "text": "Formal proof assistants help specify a theorem's assumptions and conclusion in a precise language and check the compatibility of inference steps with the formal system. Lean and its mathematical library Mathlib, for example, provide an environment for constructing and checking arguments using previously formalized definitions and theorems.\nVerification is conditional: consider whether the formalized statement captures the intended problem and whether the checker functions correctly relative to the adopted axioms and definitions. Formal verification is a powerful tool for rigor but does not automatically guarantee that a natural-language problem has been interpreted correctly or that a model is appropriate to the real world. Formalization skills and mathematical explanation should be distinguished without declaring either unnecessary."
          },
          "sources": [
            "LEAN"
          ]
        },
        {
          "id": "ai-judgment-03",
          "kind": "history",
          "ko": {
            "title": "AI는 수학적 발견에도 기여하는가",
            "text": "생성형 AI가 자연어로 풀이를 작성할 수 있는 것과 실제로 타당한 증명을 제시하는 것은 구별해야 한다. 언어적으로 그럴듯한 설명이 오류를 포함할 수 있기 때문이다. 한편 AI와 형식 증명 시스템을 결합하는 접근은 후보 증명을 탐색하고 검증된 결과를 얻을 가능성을 보여준다.\n공개된 2024년 Google DeepMind의 개발자 보고에 따르면 AlphaProof와 AlphaGeometry 2의 결합 시스템은 그해 국제수학올림피아드 여섯 문제 중 네 문제를 해결하여 은메달에 해당하는 수준의 평가를 받았다. 이 사례는 중요한 역사적 이정표이지만, 문제의 형식 언어 번역 등 별도의 절차가 있었고 해당 시스템의 성과가 수학의 모든 영역으로 자동 일반화되는 것은 아니다. 최신 성능 순위나 모든 AI의 능력을 나타내는 자료로 사용하지 않는다."
          },
          "en": {
            "title": "Can AI contribute to mathematical discovery?",
            "text": "Generating a natural-language solution is distinct from producing a valid proof: plausible prose can contain errors. Conversely, approaches combining AI with formal proof systems demonstrate possibilities for searching candidate arguments and obtaining verified results.\nAccording to Google DeepMind's 2024 developer report, AlphaProof and AlphaGeometry 2 together solved four of six problems from that year's International Mathematical Olympiad, achieving a score at silver-medal level. This is a historical milestone, but it involved additional processes such as translating problems into formal language, and its result does not automatically extend to all mathematical areas. It is not offered here as a current performance ranking or a statement about all AI systems."
          },
          "sources": [
            "ALPHA"
          ]
        },
        {
          "id": "ai-judgment-04",
          "kind": "example",
          "ko": {
            "title": "올바른 계산과 잘못된 문제 이해",
            "text": "어떤 프로그램이 x²=x라는 식의 양변을 x로 나누어 해가 1뿐이라고 답했다고 하자. 나눗셈이라는 조작만 보면 익숙한 절차지만 x≠0이라는 전제가 확인되지 않았다. 원래 식은 x=0과 x=1을 모두 만족시킨다. 수학 문제를 풀 때에는 올바른 연산을 시행하는 것뿐 아니라 무엇이 주어졌는지, 어디까지 허용되는지, 어떠한 예외가 있는지를 확인해야 한다.\n다른 예로 인구를 비교하는 모델이 한 지역의 전체 숫자를 다른 지역보다 크게 계산했다고 하자. 계산이 정확하더라도 어떤 인구를 포함했는지, 관측 날짜가 같은지, 비교의 목적이 무엇인지가 다르면 그 수를 활용한 판단 역시 달라질 수 있다. 수학적 연산의 결과와 현실에 적용하는 판단 사이에는 모델의 의미와 책임이라는 문제가 놓여 있다."
          },
          "en": {
            "title": "Correct calculation, wrong interpretation",
            "text": "Suppose a program divides both sides of x²=x by x and reports one as the only solution. Division is a familiar operation, but the condition x≠0 has not been established. Both x=0 and x=1 satisfy the original equation. Solving mathematics requires not only correct operations but also identifying what is given, what is permitted and what exceptions exist.\nConsider a model calculating a larger population for one region than another. Even if the arithmetic is accurate, the judgment using these values may differ depending on which residents are counted, whether dates match and what purpose the comparison serves. Between mathematical output and its application to reality lie questions of model meaning and responsibility."
          },
          "sources": []
        },
        {
          "id": "ai-judgment-05",
          "kind": "reflection",
          "ko": {
            "title": "연산과 판단: 철학적 확장",
            "text": "브라이언 캔트웰 스미스는 2019년 저서 《The Promise of Artificial Intelligence: Reckoning and Judgment》에서 강력한 계산적 능력과 책임 있는 인간적 판단을 구별하는 철학적 견해를 제시했다. 이 입문서는 그 구분을 하나의 문제 제기로 삼아, 수학에서의 연산·증명·이해가 어떤 관계인지 생각해 본다. 다만 스미스의 철학적 명제를 곧바로 수학적 정리로 받아들이거나, 그가 이 장의 구체적 해석을 모두 주장했다고 보아서는 안 된다.\n한 가지 창조적 확장은 수학에서 정확한 계산, 엄밀한 증명, 개념적 통찰, 문제 선택과 현실 적용에 대한 책임이 서로 다른 층위라는 것이다. 그러나 이를 인간과 AI의 능력을 절대적으로 나누는 경계로 단정할 근거는 부족하다. 강력한 반론은 AI도 전략을 선택하거나 반례를 발견하고, 인간에게 예상하지 못한 논증을 제시할 수 있다는 점에 있다. 동시에 인간 역시 맥락을 오해하고 잘못된 판단을 할 수 있다. 중요한 것은 어떤 시스템의 결과이든 근거와 조건을 확인하고, 오류 가능성을 검토하며, 현실에 적용할 책임을 가볍게 여기지 않는 일이다."
          },
          "en": {
            "title": "Reckoning and judgment: a philosophical extension",
            "text": "In his 2019 book The Promise of Artificial Intelligence: Reckoning and Judgment, Brian Cantwell Smith presents a philosophical distinction between powerful computational ability and responsible human judgment. This introduction takes the distinction as a question through which to consider operations, proof and understanding in mathematics. It should not treat Smith's philosophical claims as mathematical theorems or attribute every specific interpretation in this chapter to him.\nOne creative extension is to treat accurate calculation, rigorous proof, conceptual insight, problem selection and responsibility for application as different levels. There is insufficient reason to declare these an absolute boundary between human and AI capacities. A strong objection is that AI can also choose strategies, discover counterexamples and offer unexpectedly insightful argumentation. Humans, meanwhile, can misunderstand context and judge poorly. What matters is checking the grounds and conditions of results, considering possible errors, and taking responsibility seriously when applying them to reality."
          },
          "sources": [
            "BCS",
            "PHIL-MATH"
          ]
        },
        {
          "id": "ai-judgment-06",
          "kind": "reflection",
          "ko": {
            "title": "수학사의 결론은 새로운 질문이다",
            "text": "이 책은 수와 측정에서 시작해 여러 문명의 계산과 논증, 공간과 변화의 표현, 추상 구조, 무한과 기초론, 기계 증명까지 살펴보았다. 이것은 단순한 발전 사다리라기보다 서로 다른 문제와 표현 방식이 연결되고 다시 분화하는 여정이다. 현대 수학은 구조와 패턴, 관계에 대한 탐구로 이해할 수 있지만 수학의 정체성을 단 하나의 정의로 소진시킬 수는 없다.\n모아마테마를 사용하는 방법도 이러한 생각에 근거한다. 원전을 읽되 출전과 번역을 확인하고, 개념을 탐구하되 실제로 사례를 계산해 보고, AI와 문답하되 답변을 검증하며, 증명을 읽되 전제와 추론의 적절성을 스스로 설명해 보는 것이다. 수학은 답을 끝내는 기술이기도 하지만, 더 나은 질문을 시작하는 방법이기도 하다."
          },
          "en": {
            "title": "The conclusion of mathematical history is another question",
            "text": "This book has moved from number and measurement through calculation and argument across civilizations, representations of space and change, abstract structures, infinity and foundations, to machine-checked proof. It is less a single ladder of progress than a journey in which different problems and representations become connected and diverge again. Modern mathematics can be understood as the study of structures, patterns and relations, but its identity is not exhausted by one definition.\nThis motivates MoaMathema's learning method: read originals while checking sources and translations; explore concepts by calculating examples; question AI while verifying its answers; read proofs while explaining their assumptions and reasoning. Mathematics is a means of completing answers and also of beginning better questions."
          },
          "sources": []
        },
        {
          "id": "ai-judgment-07",
          "kind": "exercise",
          "ko": {
            "title": "직접 해보기",
            "text": "AI에게 '모든 소수가 홀수임을 증명하라'고 질문했다고 가정하자. 답변이 그럴듯하더라도 가장 먼저 무엇을 검사해야 할까? 질문 자체의 문제를 밝히고 바른 명제를 제안하라."
          },
          "en": {
            "title": "Try it yourself",
            "text": "Imagine asking AI to prove that all primes are odd. Even if its answer is plausible, what should you check first? Identify the problem in the question and propose a correct proposition."
          },
          "sources": []
        },
        {
          "id": "ai-judgment-08",
          "kind": "answer",
          "ko": {
            "title": "해설",
            "text": "2는 소수이면서 짝수이므로 주장은 거짓이다. '2보다 큰 모든 소수는 홀수이다'는 참이다. 2보다 큰 짝수는 2로 나누어떨어져 소수가 아니기 때문이다. 답변의 문체보다 전제, 반례, 결론의 타당성이 중요하다."
          },
          "en": {
            "title": "Explanation",
            "text": "Two is both prime and even, so the claim is false. The correct statement is that every prime greater than two is odd, because an even integer greater than two is divisible by two and is not prime. Assumptions, counterexamples and validity matter more than the style of the answer."
          },
          "sources": []
        }
      ]
    }
  ],
  "sources": {
    "AL-KHW": {
      "title": "Al-Khwarizmi",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/"
    },
    "ALPHA": {
      "title": "AI achieves silver-medal standard solving International Mathematical Olympiad problems (2024)",
      "publisher": "Google DeepMind (developer report)",
      "url": "https://deepmind.google/blog/ai-solves-imo-problems-at-silver-medal-level/"
    },
    "BAB-NUM": {
      "title": "Babylonian numerals",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Babylonian_numerals/"
    },
    "BAB-TRIP": {
      "title": "Babylonian Pythagoras",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Babylonian_Pythagoras/"
    },
    "BCS": {
      "title": "The Promise of Artificial Intelligence: Reckoning and Judgment (2019)",
      "publisher": "MIT Press",
      "url": "https://mitpress.mit.edu/9780262043045/the-promise-of-artificial-intelligence/"
    },
    "BELTRAMI": {
      "title": "Eugenio Beltrami",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Beltrami/"
    },
    "BRAHMA": {
      "title": "Brahmagupta",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Brahmagupta/"
    },
    "CALCULUS": {
      "title": "A history of the calculus",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/The_rise_of_calculus/"
    },
    "CANTOR": {
      "title": "Georg Cantor",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/"
    },
    "CHINESE": {
      "title": "Chinese overview",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Chinese_overview/"
    },
    "CHOI": {
      "title": "Choi Seok-jeong",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Choi_Seok-jeong/"
    },
    "CHRON-500": {
      "title": "Chronology for 500–900",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Chronology/4/"
    },
    "DESCARTES": {
      "title": "René Descartes",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Descartes/"
    },
    "DIAGONAL": {
      "title": "Georg Cantor (historical overview, p. 3)",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/SH/cantor_sh.pdf#page=3"
    },
    "EGY-MATH": {
      "title": "Egyptian mathematics",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Egyptian_mathematics/"
    },
    "EGY-NUM": {
      "title": "Egyptian numerals",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Egyptian_numerals/"
    },
    "EGY-PAP": {
      "title": "Egyptian Papyri",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Egyptian_papyri/"
    },
    "EUCLID": {
      "title": "Euclid",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/"
    },
    "GALOIS": {
      "title": "Évariste Galois",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Galois/"
    },
    "GODEL": {
      "title": "Kurt Gödel",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/entries/goedel/"
    },
    "GREEK-SOURCES": {
      "title": "How do we know about Greek mathematics?",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Greek_sources_1/"
    },
    "GROUP": {
      "title": "The development of group theory",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Development_group_theory/"
    },
    "HILBERT": {
      "title": "Hilbert's Program",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/entries/hilbert-program/"
    },
    "LEAN": {
      "title": "Mathlib: A Foundation for Formal Mathematics Research and Verification",
      "publisher": "Lean",
      "url": "https://lean-lang.org/use-cases/mathlib/"
    },
    "LIU": {
      "title": "Liu Hui",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Liu_Hui/"
    },
    "MADHAVA": {
      "title": "Madhava of Sangamagrama",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Madhava/"
    },
    "MATH-OVERVIEW": {
      "title": "An overview of the history of mathematics",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/History_overview/"
    },
    "NINE": {
      "title": "Nine Chapters on the Mathematical Art",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Nine_chapters/"
    },
    "NON-EUCLID": {
      "title": "Non-Euclidean geometry",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Non-Euclidean_geometry/"
    },
    "PHIL-MATH": {
      "title": "Philosophy of Mathematics",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/entries/philosophy-mathematics/"
    },
    "PRIMES": {
      "title": "Prime numbers",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Prime_numbers/"
    },
    "PYTH": {
      "title": "Pythagoras of Samos",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Pythagoras/"
    },
    "STRUCT": {
      "title": "Structuralism in the Philosophy of Mathematics",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/archives/spr2026/entries/structuralism-mathematics/"
    },
    "THALES": {
      "title": "Thales of Miletus",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Thales/"
    }
  }
};
