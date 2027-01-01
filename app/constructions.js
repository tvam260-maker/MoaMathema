'use strict';
// Original schematic reconstructions of Euclid I.1–25 (not historical facsimiles).
// Geometry uses ordinary Euclidean coordinates; numerical checks illustrate, not prove.
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.MOA_CONSTRUCTIONS=api;
})(typeof window!=='undefined'?window:this,()=>{
  const min=65,max=125,initial=100;
  const step=(ko,en,koText,enText,refs)=>({title:{ko,en},text:{ko:koText,en:enText},refs});
  const catalog={
    'i-prop-1':[
      step('주어진 선분 AB','Given segment AB','서로 다른 두 점 A, B와 선분 AB가 주어진다. 길이는 아래에서 바꿀 수 있다.','Two distinct points A, B and segment AB are given. Change its length below.',['I.prop.1']),
      step('A 중심의 원','Circle centred at A','중심 A, 반지름 AB인 원을 그린다. B는 원 위에 있다.','Draw a circle with centre A and radius AB. B lies on the circle.',['I.post.3']),
      step('B 중심의 원, 교점 C','Circle centred at B; intersection C','중심 B, 반지름 BA인 원을 그린다. 두 교점 중 위쪽 C를 택한다. 교점 존재는 고전 작도의 전제다.','Draw a circle with centre B and radius BA. Choose the upper intersection C. The classical construction presupposes the intersection.',['I.post.3','I.def.15']),
      step('CA와 CB를 연결','Join CA and CB','점 C를 A, B에 각각 곧게 연결하여 삼각형 ABC를 만든다.','Join C to A and B by straight segments to form triangle ABC.',['I.post.1']),
      step('세 변의 같음','Equality of the three sides','AC=AB이고 BC=BA이다. 같은 것과 같은 것들은 서로 같으므로 세 변이 같은 정삼각형이다.','AC=AB and BC=BA. Equality to the same quantity gives three equal sides, so the triangle is equilateral.',['I.def.15','I.comm_not.1','I.def.20'])
    ],
    'i-prop-2':[
      step('주어진 점 A와 선분 BC','Given point A and segment BC','점 A에서 시작하여 주어진 선분 BC와 같은 길이를 만드는 것이 목표다. 이 도형은 A와 B가 서로 다른 예를 보여 준다.','The aim is to lay off a segment at A equal in length to BC. This example uses distinct points A and B.',['I.prop.2']),
      step('AB와 정삼각형 DAB','AB and equilateral triangle DAB','A와 B를 연결하고, 그 위에 명제 1의 작도로 정삼각형 DAB를 만든다.','Join A and B, then use Proposition 1 to construct equilateral triangle DAB on AB.',['I.post.1','I.prop.1']),
      step('DA와 DB 연장','Extend DA and DB','D에서 A와 B를 지나는 두 반직선을 각각 그 너머로 연장한다. E와 F는 연장 방향을 나타낸다.','Extend DA and DB beyond A and B. E and F mark the directions of extension.',['I.post.2']),
      step('B 중심의 원, 교점 G','Circle centred at B; point G','중심 B, 반지름 BC인 원과 DB의 연장선이 B 너머에서 만나는 점 G를 택한다. BG=BC이다.','Draw the circle centred at B with radius BC; choose its intersection G beyond B on the extended DB. BG=BC.',['I.post.3','I.def.15']),
      step('D 중심의 원, 교점 L','Circle centred at D; point L','중심 D, 반지름 DG인 원과 DA의 연장선이 A 너머에서 만나는 점 L을 택한다. DL=DG이다.','Draw the circle centred at D with radius DG; choose its intersection L beyond A on the extended DA. DL=DG.',['I.post.3','I.def.15']),
      step('AL=BG=BC','AL=BG=BC','DA=DB, DL=DG이므로 같은 양을 빼면 AL=BG이다. BG=BC이므로 AL=BC이다.','DA=DB and DL=DG; subtracting equals gives AL=BG. Since BG=BC, AL=BC.',['I.comm_not.3','I.comm_not.1'])
    ],
    'i-prop-3':[
      step('긴 선분 AB와 짧은 선분 C','Long segment AB and shorter segment C','길이 AB보다 짧은 선분 C가 주어진다. 아래 조절 범위에서도 C<AB를 유지한다.','A shorter segment C is given, with length less than AB. The control below preserves C<AB.',['I.prop.3']),
      step('점 A에 길이 AD 옮기기','Transfer length AD to A','명제 2를 이용하여 점 A에서 시작하는 선분 AD를 C와 같은 길이로 잡는다.','Use Proposition 2 to lay off segment AD at A equal in length to C.',['I.prop.2']),
      step('A 중심의 원, 교점 E','Circle centred at A; point E','중심 A, 반지름 AD인 원을 그리면 AB 위의 교점 E를 얻는다. 이 도형에서 E는 A와 B 사이에 있다.','Draw a circle centred at A with radius AD and choose intersection E on AB. Here E lies between A and B.',['I.post.3','I.def.15']),
      step('AE=C','AE=C','AE=AD이고 AD=C이므로 AE=C이다. 긴 선분 AB에서 짧은 선분 C와 같은 길이를 잘라 냈다.','AE=AD and AD=C, hence AE=C. The shorter length has been cut off from AB.',['I.comm_not.1'])
    ],
    'i-prop-4':[
      step('두 삼각형과 대응 변','Two triangles and corresponding sides','두 삼각형 ABC, DEF에서 AB=DE, AC=DF, ∠BAC=∠EDF라고 하자. 첫 번째 대응 변의 길이를 바꿀 수 있다.','Let AB=DE, AC=DF and angle BAC=EDF in triangles ABC and DEF. The first corresponding side length is adjustable.',['I.prop.4']),
      step('두 변과 끼인각','Two sides and included angle','대응하는 두 변과 그 사이의 각을 표시한다. 현대적으로 SAS 합동에 해당한다.','Mark the two corresponding sides and the included angles. This corresponds to modern SAS congruence.',['I.prop.4']),
      step('A를 D에 옮기기','Translate A to D','ABC를 평행이동하여 A와 D를 겹친다. 두 방향은 아직 다르다. 원전의 포개기를 현대의 강체 이동으로 모식화한 단계다.','Translate ABC so A coincides with D. The directions still differ. This is a modern rigid-motion model of historical superposition.',['I.prop.4']),
      step('회전하여 겹치기','Rotate to coincide','AB를 DE 방향으로 회전시키면 B=E, C=F로 겹치고 BC=EF가 된다. 포개기 논증은 현대 합동 공리와 구별한다.','Rotate AB to the direction of DE. B coincides with E, C with F, and BC=EF. Historical superposition is distinct from modern congruence axioms.',['I.comm_not.7','I.comm_not.9','I.prop.4'])
    ],
    'i-prop-5':[
      step('이등변삼각형과 두 연장선','Isosceles triangle and extended sides','AB=AC인 삼각형 ABC의 두 변을 각각 D, E 방향으로 연장한다.','Extend the equal sides AB and AC of triangle ABC toward D and E respectively.',['I.def.20','I.post.2']),
      step('F와 G를 잡고 보조선 연결','Choose F and G, join auxiliary segments','연장선 BD에서 F를 잡고 AE에서 AF와 같은 AG를 취한다. FC와 GB를 연결한다.','Choose F on BD and cut off AG equal to AF on AE. Join FC and GB.',['I.prop.3','I.post.1']),
      step('첫 번째 SAS: AFC와 AGB','First SAS: AFC and AGB','AF=AG, AC=AB이며 두 삼각형의 끼인각은 같다. 명제 4에 의해 FC=GB와 대응각의 같음을 얻는다.','AF=AG, AC=AB and the included angles are equal. Proposition 4 gives FC=GB and equality of the corresponding angles.',['I.prop.4']),
      step('두 번째 SAS: BFC와 CGB','Second SAS: BFC and CGB','같은 길이를 빼면 BF=CG이다. FC=GB와 F, G에서의 같은 끼인각을 이용하여 다시 명제 4를 적용한다.','Subtracting equals gives BF=CG. With FC=GB and the equal included angles at F and G, apply Proposition 4 again.',['I.comm_not.3','I.prop.4']),
      step('밑각과 밑변 아래 각의 같음','Equality of base and exterior angles','대응하는 전체 각에서 같은 부분 각을 빼면 ∠ABC=∠ACB이다. ∠FBC=∠GCB도 같다.','Subtracting equal parts from equal whole angles yields ABC=ACB. The exterior angles FBC and GCB are also equal.',['I.comm_not.3','I.prop.5'])
    ],
    'i-prop-6':[
      step('두 밑각이 같은 조건','Given equal base angles','∠ABC=∠ACB라는 조건을 만족하는 예를 보여 준다. 목표는 AB=AC임을 보이는 것이다.','An example satisfying angle ABC=ACB is shown. The aim is to establish AB=AC.',['I.prop.6']),
      step('귀류법의 임시 가정','Temporary assumption for contradiction','AB>AC라고 가정하자. 그림은 길이 불일치만 보여 주는 모식도이며, 이 그림의 두 밑각은 실제로 같지 않다. 두 조건을 동시에 실현할 수 없다.','Assume AB>AC. The sketch illustrates unequal sides only; its base angles are not actually equal. Both hypotheses cannot be realized simultaneously.',['I.prop.6']),
      step('DB=AC가 되도록 자르기','Cut off DB equal to AC','더 긴 AB에서 DB=AC인 D를 잡아 DC를 연결한다. D는 A와 B 사이에 놓인다.','On the greater AB choose D so DB=AC and join DC. D lies between A and B.',['I.prop.3','I.post.1']),
      step('작은 삼각형과 큰 삼각형','Smaller versus larger triangle','원래 가정의 각이 같다면 DB=AC, BC 공통과 같아야 할 끼인각으로 SAS가 성립한다. 그러나 DBC는 ABC의 진부분이다. 그림은 이 포함 관계만 나타낸다.','If the originally assumed angles were equal, DB=AC, common BC and equal included angles would give SAS. But DBC is a proper part of ABC. The sketch shows this inclusion only.',['I.prop.4','I.comm_not.8']),
      step('귀류를 끝내고 AB=AC','Discharge the assumption: AB=AC','모순이므로 변들이 같지 않다는 가정을 버린다. 처음의 같은 밑각 조건에서는 AB=AC이다.','The unequal-side assumption leads to contradiction. Under the original equal-angle condition, AB=AC.',['I.prop.6'])
    ],
    'i-prop-7':[
      step('공통 밑변과 두 길이','Common base and two lengths','AB의 한쪽에서 점 C를 잡는다. 목표는 같은 두 거리 AC, BC를 갖는 다른 같은 쪽 점이 없음을 보이는 것이다.','Choose C on one side of AB. The aim is to show that no other point on that side has the same distances AC and BC.',['I.prop.7']),
      step('다른 점 D를 가정','Suppose a different point D','AC=AD인 원 위에 다른 후보 D를 표시한다. 이 예의 BC와 BD는 같지 않다. 두 등식을 동시에 만족하는 후보를 실제로 그린 것은 아니다.','Mark another candidate D on the circle AC=AD. In this illustration BC and BD are not equal; it is not a realization of both alleged equalities.',['I.def.15','I.prop.7']),
      step('원전의 모순 비교','The original angle contradiction','AC=AD에서 각 ACD=ADC. 원전의 위치 관계에서는 ∠CDB가 ∠DCB보다 크다. 만일 BC=BD라면 명제 5로 그 두 각은 같아야 하므로 모순이다.','AC=AD gives ACD=ADC. In the original configuration CDB is greater than DCB. If BC=BD, Proposition 5 would make the two angles equal: a contradiction.',['I.prop.5','I.prop.7']),
      step('같은 쪽 조건과 두 원','Same-side condition and two circles','현대적 보조 관점: 두 원은 C와 반대쪽 대칭점 C′에서 만난다. AB의 같은 쪽에는 C 하나뿐이다. C′는 원전에는 없는 현대적 보조 그림 기호다.','Modern supplementary view: the circles meet at C and its reflection C′ on the other side of AB. There is only one intersection on the chosen side. C′ is a new schematic label.',['I.prop.7'])
    ],
    'i-prop-8':[
      step('세 변의 대응','Three corresponding sides','두 삼각형 ABC와 DEF에서 AB=DE, AC=DF, BC=EF라고 하자. 목표는 각 BAC와 EDF의 같음이다.','Let AB=DE, AC=DF and BC=EF in the two triangles. The goal is equality of angles BAC and EDF.',['I.prop.8']),
      step('밑변 BC와 EF를 맞추기','Align bases BC and EF','같은 길이의 밑변을 표시한다. 다음 단계에서 B를 E, C를 F에 맞추어 두 삼각형을 같은 쪽에 놓는다.','Mark the equal bases. In the next stage superpose B on E and C on F, placing the triangles on the same side.',['I.prop.8']),
      step('다른 꼭짓점 G의 가능성','Could there be a different apex G?','만일 A가 D와 맞지 않고 G에 놓인다면 명제 7의 유일성에 어긋난다. G는 두 같은 거리를 모두 만족하지 않는 가상 후보 표시다.','If A failed to coincide with D and lay at G, this would contradict Proposition 7. G is an illustrative candidate that does not satisfy both equal-distance conditions.',['I.prop.7']),
      step('끼인각이 같다','The included angles are equal','A와 D가 겹쳐 맞으므로 각 BAC=EDF이다. 이는 현대 SSS 합동과 연결된다.','A and D must coincide, so angle BAC=EDF. This is related to modern SSS congruence.',['I.prop.8'])
    ],
    'i-prop-9':[
      step('주어진 각 BAC','Given angle BAC','두 직선으로 이루어진 각을 잡는다. 조절막대로 각의 크기를 바꿀 수 있다.','Take a given rectilinear angle. The slider changes its size.',['I.prop.9']),
      step('AD=AE인 점','Choose AD=AE','AB에서 D를 잡고 AC에서 AD와 같은 AE를 잘라 낸다.','Choose D on AB and cut off AE equal to AD on AC.',['I.prop.3']),
      step('DE 위에 정삼각형 DEF','Equilateral triangle DEF on DE','DE를 잇고 A와 반대쪽으로 정삼각형 DEF를 작도한다.','Join DE and construct equilateral triangle DEF on the side opposite A.',['I.post.1','I.prop.1']),
      step('AF를 연결','Join AF','A와 F를 잇는다. DA=EA, DF=EF, AF 공통인 두 삼각형을 비교한다.','Join A and F. Compare triangles with DA=EA, DF=EF, and common AF.',['I.post.1','I.prop.8']),
      step('각의 이등분','Angle bisection','명제 8로 각 DAF와 각 EAF가 같다. 따라서 AF가 각 BAC를 이등분한다.','By Proposition 8 angles DAF and EAF are equal, so AF bisects angle BAC.',['I.prop.8','I.prop.9'])
    ],
    'i-prop-10':[
      step('주어진 선분 AB','Given finite segment AB','이 선분을 서로 같은 두 부분으로 나누는 것이 목표다.','The goal is to split the given segment into two equal parts.',['I.prop.10']),
      step('정삼각형 ABC','Equilateral triangle ABC','명제 1로 선분 AB 위에 정삼각형 ABC를 만든다.','Use Proposition 1 to construct equilateral triangle ABC on AB.',['I.prop.1']),
      step('꼭짓점 C의 각 이등분','Bisect the angle at C','명제 9로 각 ACB를 이등분한다. 그 이등분선이 AB와 만나는 점을 D라고 한다.','Use Proposition 9 to bisect angle ACB. Call the intersection of the bisector with AB point D.',['I.prop.9']),
      step('AD=DB','AD=DB','AC=BC, CD 공통, 두 끼인각이 같으므로 명제 4를 적용하면 AD=DB이다. 좌표 모식도에서 중점을 그린 것은 이 논증의 대체가 아니다.','Since AC=BC, CD is common and the included angles are equal, Proposition 4 gives AD=DB. The drawn coordinate midpoint does not substitute for this argument.',['I.prop.4','I.prop.10'])
    ],
    'i-prop-11':[
      step('직선 AB와 그 위의 점 C','Given line AB and point C on it','직선 위의 점 C에서 직각을 이루는 직선을 작도한다.','Construct a line at right angles to AB at its given point C.',['I.prop.11']),
      step('CD와 CE를 같은 길이로','Choose CD equal to CE','AC에서 D를 잡고 C의 반대쪽에서 CE=CD인 E를 잡는다. 조절막대로 이 길이를 바꿀 수 있다.','Choose D on AC, and E on the other side of C so CE=CD. The control adjusts this length.',['I.prop.3']),
      step('정삼각형 FDE','Equilateral triangle FDE','DE를 밑변으로 하여 명제 1의 정삼각형 FDE를 구성한다.','Construct equilateral triangle FDE on DE by Proposition 1.',['I.prop.1']),
      step('FC를 연결하고 SSS 비교','Join FC and compare by SSS','DC=CE, DF=EF, CF 공통이므로 명제 8에 따라 인접각 DCF와 FCE가 같다.','DC=CE, DF=EF and CF is common. Proposition 8 gives equal adjacent angles DCF and FCE.',['I.post.1','I.prop.8']),
      step('두 인접각은 직각','Both adjacent angles are right','같은 인접각은 정의 10에 의해 직각이다. 따라서 CF는 AB에 수직이다.','By Definition 10 each equal adjacent angle is right; CF is perpendicular to AB.',['I.def.10','I.prop.11'])
    ],
    'i-prop-12':[
      step('직선 밖의 점 C','Point C outside the line','무한 직선 AB의 일부와 그 위에 있지 않은 점 C를 표시한다. C의 높이를 조절할 수 있다.','Show a finite portion of unlimited line AB and a point C not on it. Adjust the height of C.',['I.prop.12']),
      step('반대쪽 점 D와 원 EFG','Opposite-side D and circle EFG','D를 직선의 반대쪽에 잡아 C 중심, 반지름 CD인 원을 그린다. E와 G는 직선과의 두 교점이며 F는 원 위의 보조 표지다.','Choose D on the opposite side and draw a circle centred at C with radius CD. E and G are intersections with the line; F names a point on the circle.',['I.post.3','I.def.15']),
      step('현 EG의 중점 H','Midpoint H of chord EG','명제 10으로 EG를 H에서 이등분한다.','Bisect EG at H by Proposition 10.',['I.prop.10']),
      step('CG, CH, CE를 연결','Join CG, CH and CE','GH=HE, CG=CE, CH 공통이므로 명제 8에 따라 각 CHG와 EHC가 같다.','GH=HE, CG=CE and CH is common, so Proposition 8 gives equal angles CHG and EHC.',['I.post.1','I.prop.8']),
      step('수선 CH','Perpendicular CH','정의 10에 따라 두 각은 직각이다. CH는 C에서 AB에 내린 수선이다.','By Definition 10 both angles are right; CH is the perpendicular from C to AB.',['I.def.10','I.prop.12'])
    ],
    'i-prop-13':[
      step('한 직선 위의 두 인접각','Two adjacent angles on a line','AB가 CD 위에 서 있다. 각 CBA의 크기를 바꾸면서 인접각 ABD와 비교한다.','AB stands on CD. Adjust angle CBA and compare it with adjacent angle ABD.',['I.prop.13']),
      step('직각 또는 보조 수직선 BE','Right angles or auxiliary perpendicular BE','두 각이 같으면 이미 직각이다. 다르면 명제 11로 BE를 세운다. 90도에서는 A와 E의 방향이 일치한다.','If the angles are equal, they are right. Otherwise erect BE by Proposition 11. At 90 degrees A and E lie on the same ray.',['I.def.10','I.prop.11']),
      step('같은 각들의 합 비교','Compare sums of the same angles','BE가 한쪽 각을 둘로 나누므로 두 직각의 합과 원래 두 각의 합은 같은 세 각의 합이다. 반대쪽 기울기는 원전 배치의 대칭이다.','BE partitions one angle, so the two right angles and the original two angles equal the same three parts. The reflected tilt is analogous to the original configuration.',['I.comm_not.1','I.comm_not.2']),
      step('두 직각과 같은 합','Sum equals two right angles','각 CBA와 ABD의 합은 두 직각과 같다. 현대 도 단위로는 180도이다.','Angles CBA and ABD together equal two right angles, or 180 degrees in modern units.',['I.prop.13'])
    ],
    'i-prop-14':[
      step('인접각 합이 두 직각인 조건','Given adjacent angles totaling two right angles','각 ABC와 ABD의 합이 두 직각인 실제 예를 표시한다. BC와 BD는 AB의 서로 다른 쪽에 있다.','Show a realization of the given adjacent angles totaling two right angles. BC and BD are on different sides of AB.',['I.prop.14']),
      step('직선이 아니라고 가정','Suppose the rays are not collinear','BD가 곧은 연장이 아니라고 가정하고 CB의 곧은 연장 BE를 표시한다. 이 가상 D는 인접각 합 180도 조건을 실제로 충족하지 않는다.','Suppose BD is not the straight continuation and mark BE as the continuation of CB. This hypothetical D does not actually satisfy the 180-degree sum.',['I.prop.14']),
      step('공통각을 빼는 귀류법','Contradiction by subtracting the common angle','명제 13으로 ∠ABC+∠ABE=180도이다. 원래 조건이 가상 D에도 성립한다면 공통각 ABC를 빼서 ∠ABE=∠ABD가 되지만, 그림처럼 다른 방향에서는 크기가 다르다.','By Proposition 13 ABC plus ABE equals 180 degrees. If the premise held for hypothetical D as well, subtracting ABC would give ABE=ABD, yet distinct directions here give unequal angles.',['I.prop.13','I.comm_not.3','I.comm_not.8']),
      step('CB와 BD가 한 직선','CB and BD form a straight line','모순이므로 다른 방향이라는 가정을 버린다. 인접각 합이 두 직각이면 CB와 BD는 하나의 직선 위에 놓인다.','Discharge the non-collinear assumption. If the adjacent sum equals two right angles, CB and BD form a straight line.',['I.prop.14'])
    ],
    'i-prop-15':[
      step('두 직선과 교점 E','Intersecting lines at E','직선 AB와 CD가 E에서 교차한다. 각 AEC의 크기를 조절할 수 있다.','Lines AB and CD meet at E. Adjust angle AEC.',['I.prop.15']),
      step('직선 CD 위의 인접각','Adjacent angles on CD','AE가 직선 CD 위에 서므로 각 CEA와 AED의 합은 두 직각이다.','AE stands on CD, so angles CEA and AED together equal two right angles.',['I.prop.13']),
      step('직선 AB 위의 인접각','Adjacent angles on AB','DE가 직선 AB 위에 서므로 각 AED와 DEB의 합도 두 직각이다.','DE stands on AB, so angles AED and DEB together also equal two right angles.',['I.prop.13']),
      step('공통각 AED를 빼기','Subtract common angle AED','두 합에서 공통각 AED를 빼면 CEA=DEB이다. 다른 두 맞꼭지각도 마찬가지다.','Subtract common angle AED from both sums to obtain CEA=DEB. The other vertical pair follows similarly.',['I.comm_not.3']),
      step('두 쌍의 맞꼭지각','Two pairs of vertical angles','각 AEC=DEB이고 CEB=AED이다. 네 각의 수치 합은 360도이며 원전의 삭제 표시된 따름정리와 구별해 읽는다.','AEC=DEB and CEB=AED. The numerical total is 360 degrees; read this separately from the edition’s deleted corollary.',['I.prop.15'])
    ],
    'i-prop-16':[
      step('삼각형과 외각 ACD','Triangle and exterior angle ACD','삼각형 ABC의 BC를 D까지 연장한다. 꼭짓점 A의 높이를 바꿀 수 있다. 목표는 외각 ACD가 각 A와 B 각각보다 큼을 보이는 것이다.','Extend BC to D in triangle ABC. Adjust the height of A. The aim is to show that exterior ACD is greater than each of angles A and B.',['I.post.2','I.prop.16']),
      step('AC의 중점 E','Midpoint E of AC','명제 10으로 AC를 E에서 이등분하고 BE를 잇는다.','Bisect AC at E by Proposition 10 and join BE.',['I.prop.10','I.post.1']),
      step('BE를 F까지 연장하고 FC 연결','Extend BE to F and join FC','EF=BE가 되게 BE를 연장하고 FC를 잇고 AC를 G까지 연장한다.','Extend BE to F so EF=BE, join FC, and extend AC to G.',['I.post.2','I.prop.3','I.post.1']),
      step('합동에서 외각의 부분 비교','Congruence and part of exterior angle','AE=EC, BE=EF, 맞꼭지각 AEB=FEC로 두 삼각형은 합동이다. ∠BAE=∠ECF이고 ∠ECF는 외각 ACD의 진부분이므로 ∠ACD>∠BAC이다.','AE=EC, BE=EF and vertical angles AEB=FEC give congruence. BAE=ECF, a proper part of exterior ACD, so ACD exceeds BAC.',['I.prop.15','I.prop.4','I.comm_not.8']),
      step('BC의 중점으로 두 번째 비교','Second comparison with midpoint of BC','원전의 두 번째 논증을 펼쳐 그린다. BC의 중점 M을 지나 A를 반대쪽 N으로 옮겨 AM=MN으로 둔다. ∠ABC=∠BCN이고 BCG가 BCN보다 크다. M과 N은 현대 보조 기호다.','Expand the original second argument: let M bisect BC, reflect A through M to N so AM=MN. ABC=BCN and BCG exceeds BCN. M and N are modern supplementary labels.',['I.prop.10','I.prop.15','I.prop.4','I.comm_not.8']),
      step('외각은 마주 보는 두 내각 각각보다 크다','Exterior exceeds each remote interior angle','맞꼭지각 BCG=ACD이므로 외각 ACD는 각 BAC와 ABC 각각보다 크다. 이 단계에서는 외각과 두 내각의 합이 같다는 후속 명제를 전제하지 않는다.','Since vertical angles BCG=ACD, exterior ACD exceeds each of BAC and ABC. The later exterior-angle sum theorem is not assumed.',['I.prop.15','I.prop.16'])
    ],
    'i-prop-17':[
      step('삼각형의 임의의 두 각','Any two triangle angles','삼각형 ABC에서 어느 두 각을 택하더라도 그 합이 두 직각보다 작음을 보인다.','Show that any two angles of triangle ABC have a sum less than two right angles.',['I.prop.17']),
      step('BC를 D까지 연장','Extend BC to D','BC를 D까지 연장한다. 명제 16에 의해 외각 ACD는 내각 ABC보다 크다.','Extend BC to D. Proposition 16 gives exterior ACD greater than interior ABC.',['I.post.2','I.prop.16']),
      step('양쪽에 공통각 ACB를 더하기','Add common angle ACB to both sides','ACD>ABC에 같은 각 ACB를 더한다. 외각 ACD와 ACB는 두 직각과 같으므로 ABC와 ACB의 합은 180도보다 작다.','Add the same angle ACB to ACD>ABC. Since ACD and ACB sum to two right angles, ABC and ACB total less than 180 degrees.',['I.comm_not.2','I.prop.13']),
      step('세 가지 각 쌍의 합','Sums of all three angle pairs','다른 쌍도 삼각형의 다른 변을 연장해 같은 방법으로 증명한다. 수치로 각 쌍의 합이 두 직각보다 작음을 비교한다.','For the other pairs extend the corresponding side and reason similarly. Numerically compare each pair with two right angles.',['I.prop.17'])
    ],
    'i-prop-18':[
      step('변 AC가 AB보다 긴 삼각형','Triangle with AC greater than AB','AC>AB인 예를 표시한다. 높이를 바꾸어도 이 조건은 유지된다.','Show an example with AC>AB. This condition is preserved when the height is adjusted.',['I.prop.18']),
      step('AC 위에 AD=AB인 점 D','Point D on AC with AD=AB','긴 변 AC에서 AB와 같은 AD를 잘라 내고 BD를 잇는다.','Cut off AD equal to AB on the longer side AC and join BD.',['I.prop.3','I.post.1']),
      step('이등변삼각형 ABD','Isosceles triangle ABD','AB=AD이므로 명제 5에 의해 ∠ABD=∠ADB이다.','Since AB=AD, Proposition 5 gives ABD=ADB.',['I.prop.5']),
      step('외각 ADB와 각 DCB 비교','Compare exterior ADB with DCB','삼각형 BCD의 외각 ADB는 명제 16에 의해 DCB보다 크다. 따라서 ABD도 ACB보다 크다.','By Proposition 16 the exterior ADB of triangle BCD exceeds DCB. Thus ABD also exceeds ACB.',['I.prop.16','I.prop.5']),
      step('긴 변과 큰 각','Greater side and greater angle','∠ABC는 ∠ABD보다 크므로 ∠ABC>∠ACB이다. AC>AB인 조건과 마주 보는 각의 순서를 확인한다.','Since ABC exceeds ABD, ABC exceeds ACB. Compare the given AC>AB and the corresponding opposite angles.',['I.comm_not.8','I.prop.18'])
    ],
    'i-prop-19':[
      step('각 ABC가 ACB보다 큰 조건','Given ABC greater than ACB','각 ABC>ACB인 실제 삼각형을 표시한다. 목표는 AC>AB를 보이는 것이다.','Show an actual triangle with ABC>ACB. The goal is AC>AB.',['I.prop.19']),
      step('AC=AB라고 가정하는 경우','Suppose AC=AB','이등변인 가상 예에서는 명제 5에 의해 ∠ABC=∠ACB이다. 따라서 이 가상 그림은 처음의 각 조건을 충족하지 않는다.','In the hypothetical isosceles case Proposition 5 gives ABC=ACB. This sketch does not satisfy the initial strict angle condition.',['I.prop.5','I.prop.19']),
      step('AC가 AB보다 짧다고 가정하는 경우','Suppose AC<AB','이 가상 예에서는 명제 18에 의해 ∠ABC<∠ACB이다. 처음의 각 조건과 반대이므로 이 경우도 배제한다.','In this hypothetical example Proposition 18 gives ABC<ACB, the reverse of the premise. Exclude this case as well.',['I.prop.18','I.prop.19']),
      step('큰 각과 마주 보는 변이 더 길다','Greater angle subtends the greater side','같음과 작음이 모두 불가능하므로 AC>AB이다. 다시 원래 각 조건을 만족하는 예로 돌아와 측정값을 확인한다.','Equality and lesser length are excluded, so AC>AB. Return to the example satisfying the given angle condition and compare measurements.',['I.prop.19'])
    ],
    'i-prop-20':[
      step('삼각형 ABC','Given triangle ABC','비퇴화 삼각형 ABC에서 어느 두 변의 길이 합도 나머지 변보다 큼을 보인다. 높이를 바꿔 비교할 수 있다.','For non-degenerate triangle ABC show that any two sides together exceed the third. Adjust its height.',['I.prop.20']),
      step('BA의 연장선에서 AD=AC','Extend BA so AD=AC','BA를 A 너머 D까지 연장하고 AD=AC로 둔다. DC를 잇는다.','Extend BA beyond A to D with AD=AC, then join DC.',['I.post.2','I.prop.3','I.post.1']),
      step('이등변삼각형 ADC','Isosceles triangle ADC','명제 5로 ∠ADC=∠ACD이다. ∠BCD는 ∠ACD를 진부분으로 포함하므로 ∠BCD가 ∠BDC보다 크다.','Proposition 5 gives ADC=ACD. BCD properly contains ACD, so BCD exceeds BDC.',['I.prop.5','I.comm_not.8']),
      step('큰 각에 마주 보는 변','Side opposite the greater angle','삼각형 DCB에서 ∠BCD>∠BDC이므로 명제 19로 DB>BC이다. DB=BA+AD=BA+AC이다.','In triangle DCB, BCD>BDC, so Proposition 19 gives DB>BC. Since DB=BA+AD=BA+AC, the first inequality follows.',['I.prop.19','I.comm_not.1']),
      step('세 가지 삼각부등식','All three triangle inequalities','변의 역할을 바꾸면 다른 두 부등식도 성립한다. 세 변 길이와 각 두 변의 합을 수치로 비교한다. 퇴화한 일직선은 이 명제의 삼각형에 포함하지 않는다.','Permuting side roles gives the other two inequalities. Compare the lengths and each pairwise sum numerically. Degenerate collinear triples are excluded.',['I.prop.20'])
    ],
    'i-prop-21':[
      step('삼각형 내부의 점 D','Point D inside the triangle','삼각형 ABC의 내부에 B와 C에서 이어지는 두 선분 BD, DC를 둔다. 꼭짓점 A의 높이를 바꾸어도 D는 내부에 있다.','Join B and C to an interior point D of triangle ABC. Adjust the height of A; D remains strictly inside.',['I.prop.21']),
      step('BD를 AC 위의 E까지 연장','Extend BD to E on AC','BD를 AC와 만나는 E까지 연장한다. 따라서 B,D,E 및 A,E,C가 각각 같은 직선 위에 놓인다.','Extend BD to meet AC at E. Thus B,D,E and A,E,C are respectively collinear.',['I.post.2']),
      step('두 번의 삼각부등식','Apply triangle inequality twice','AB+AE>BE에 EC를 더하고 CE+ED>CD에 DB를 더한다. 따라서 BA+AC>BE+EC>BD+DC이다.','Add EC to AB+AE>BE and DB to CE+ED>CD. Thus BA+AC>BE+EC>BD+DC.',['I.prop.20','I.comm_not.2']),
      step('두 외각 비교','Compare two exterior angles','삼각형 CDE의 외각 BDC는 CED보다 크고, 삼각형 ABE의 외각 CEB는 BAC보다 크다. ∠CED=∠CEB이다.','Exterior BDC of triangle CDE exceeds CED, and exterior CEB of triangle ABE exceeds BAC. CED equals CEB.',['I.prop.16']),
      step('내부 경로와 끼인각','Interior path and included angle','BD+DC<BA+AC이고 ∠BDC>∠BAC이다. 두 부등식은 D가 엄밀한 내부 점일 때 성립한다.','BD+DC<BA+AC and BDC>BAC. The inequalities are strict for an interior point D.',['I.prop.21'])
    ],
    'i-prop-22':[
      step('세 길이 A, B, C','Three given lengths A, B, C','양의 세 길이는 어느 두 길이의 합도 나머지 길이보다 커야 한다. A를 조절해도 이 조건은 유지된다.','Three positive lengths must satisfy all strict triangle inequalities. Adjust A while preserving them.',['I.prop.20','I.prop.22']),
      step('직선에 세 길이를 차례로 놓기','Lay off three lengths in a row','D에서 E 방향으로 DF=A, FG=B, GH=C를 차례로 표시한다.','On the line from D toward E, lay off DF=A, FG=B and GH=C.',['I.prop.3','I.post.2']),
      step('두 원의 교점','Intersection of two circles','F 중심 반지름 FD, G 중심 반지름 GH인 원을 그린다. 엄격한 삼각부등식 덕분에 두 교점 K,L이 있다. 좌표 모형에서 위쪽 K를 택한다.','Draw circles centred at F and G with radii FD and GH. Strict triangle inequalities ensure two intersections K,L; the coordinate model chooses upper K.',['I.post.3','I.prop.22']),
      step('KF와 KG 연결','Join KF and KG','K를 F와 G에 연결한다. 원의 반지름이므로 KF=FD, KG=GH이다.','Join K to F and G. As radii, KF=FD and KG=GH.',['I.post.1','I.def.15']),
      step('세 길이와 일치하는 삼각형','Triangle with the three prescribed lengths','KF=A, FG=B, KG=C인 삼각형 KFG가 완성된다. 두 원 교점의 존재는 원전에서 별도로 증명하지 않는다.','Triangle KFG has KF=A, FG=B and KG=C. The historical text does not separately prove that the two circles intersect.',['I.prop.22'])
    ],
    'i-prop-23':[
      step('주어진 각 DCE와 직선 AB','Given angle DCE and line AB','점 A에서 각 DCE를 옮겨 만들 목표를 표시한다. 원각을 65–125도 사이에서 바꿀 수 있다.','The goal is to copy DCE at A on AB. Adjust the original angle from 65 to 125 degrees.',['I.prop.23']),
      step('D와 E를 연결해 삼각형 구성','Join D and E to make a triangle','각의 두 변 위에 D와 E를 잡고 DE를 잇는다.','Choose D and E on the two rays and join DE.',['I.post.1']),
      step('AF=CD를 AB 위에 놓기','Lay off AF=CD on AB','AF가 CD와 같도록 직선 AB 위에 F를 놓는다.','Mark F on AB such that AF equals CD.',['I.prop.3']),
      step('세 변으로 삼각형 AFG 작도','Construct triangle AFG from three sides','A 중심 반지름 CE, F 중심 반지름 DE인 두 원에서 교점 G를 선택하고 잇는다. 원전은 명제 22를 적용한다.','Choose G at an intersection of circles centred at A and F with radii CE and DE, then join. The text applies Proposition 22.',['I.prop.22','I.post.3']),
      step('두 각의 같음','Equality of the two angles','CD=AF, CE=AG, DE=FG이므로 명제 8에 의해 ∠DCE=∠FAG이다.','CD=AF, CE=AG and DE=FG; Proposition 8 gives DCE=FAG.',['I.prop.8','I.prop.23'])
    ],
    'i-prop-24':[
      step('두 변이 같고 각 BAC가 더 크다','Two equal side pairs; BAC is larger','AB=DE, AC=DF이며 각 BAC>EDF인 두 삼각형이다. 큰 각을 65–125도에서 조절한다.','The triangles have AB=DE, AC=DF and BAC>EDF. Adjust the larger angle from 65 to 125 degrees.',['I.prop.24']),
      step('큰 각을 D로 옮기기','Copy the larger angle at D','명제 23으로 각 EDG를 BAC와 같게 만들고 DG=AC=DF로 놓는다. EG와 FG를 잇는다.','Copy BAC as EDG by Proposition 23, lay off DG=AC=DF, and join EG and FG.',['I.prop.23','I.prop.3','I.post.1']),
      step('SAS로 BC=EG','SAS gives BC=EG','AB=DE, AC=DG, ∠BAC=∠EDG이므로 명제 4로 BC=EG이다.','AB=DE, AC=DG and BAC=EDG, so Proposition 4 gives BC=EG.',['I.prop.4']),
      step('이등변과 부분각 비교','Isosceles triangle and angle containment','DF=DG이므로 ∠DFG=∠DGF이다. 이 배치에서 DGF가 EGF보다 크고 EFG가 DFG보다 크므로 ∠EFG>∠EGF이다.','DF=DG gives DFG=DGF. In this configuration DGF exceeds EGF and EFG exceeds DFG, hence EFG>EGF.',['I.prop.5','I.comm_not.8']),
      step('큰 끼인각과 긴 밑변','Greater included angle and longer base','명제 19로 EG>EF이고 BC=EG이므로 BC>EF이다. 모식도는 원전의 부분각 비교가 성립하는 배치다.','Proposition 19 gives EG>EF; BC=EG, so BC>EF. The schematic uses a configuration where the historical angle containment holds.',['I.prop.19','I.prop.24'])
    ],
    'i-prop-25':[
      step('두 변이 같고 밑변 BC가 더 길다','Two equal side pairs; BC is longer','AB=DE, AC=DF, BC>EF인 실제 예에서 각 BAC>EDF임을 보인다.','In an actual example with AB=DE, AC=DF and BC>EF, show that BAC>EDF.',['I.prop.25']),
      step('끼인각이 같다고 가정','Suppose included angles are equal','가상 예에서 끼인각이 같으면 명제 4로 밑변도 같다. 이 그림은 최초의 BC>EF 조건을 만족하지 않는다.','If included angles are equal, Proposition 4 gives equal bases. This hypothetical sketch does not satisfy the initial BC>EF premise.',['I.prop.4','I.prop.25']),
      step('끼인각이 더 작다고 가정','Suppose the included angle is smaller','가상 예에서 BAC가 EDF보다 작으면 명제 24로 BC<EF이다. 처음 조건과 반대이므로 이 경우도 배제된다.','If BAC<EDF, Proposition 24 gives BC<EF. This hypothetical case contradicts the initial premise and is excluded.',['I.prop.24','I.prop.25']),
      step('긴 밑변과 큰 끼인각','Longer base and greater included angle','같음과 작음이 모두 배제된다. 원래 BC>EF인 예로 돌아오면 ∠BAC>∠EDF이다.','Equality and a smaller angle have been excluded. Return to the example with BC>EF, which gives BAC>EDF.',['I.prop.25'])
    ]
  };
  const point=(x,y)=>({x,y});
  const add=(p,q)=>point(p.x+q.x,p.y+q.y);
  const mul=(p,k)=>point(p.x*k,p.y*k);
  const sub=(p,q)=>point(p.x-q.x,p.y-q.y);
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const unit=(a,b)=>mul(sub(b,a),1/distance(a,b));
  const rot=(p,a)=>point(p.x*Math.cos(a)-p.y*Math.sin(a),p.x*Math.sin(a)+p.y*Math.cos(a));
  function angle(a,v,b){const u=sub(a,v),w=sub(b,v);const x=(u.x*w.x+u.y*w.y)/(Math.hypot(u.x,u.y)*Math.hypot(w.x,w.y));return Math.acos(Math.max(-1,Math.min(1,x)))*180/Math.PI;}
  const control=id=>['i-prop-9','i-prop-13','i-prop-14','i-prop-15','i-prop-23','i-prop-24','i-prop-25'].includes(id)?'angle':'length';
  function geometry(id,raw=0,value=initial){
    if(!Object.hasOwn(catalog,id))return null;const steps=catalog[id];
    const i=Math.max(0,Math.min(steps.length-1,Number.isFinite(Number(raw))?Math.trunc(Number(raw)):0));
    const length=Math.max(min,Math.min(max,Number.isFinite(Number(value))?Math.round(Number(value)):initial))/100;
    const points={},lines=[],circles=[],labels=[],arcs=[],fills=[];let bounds,measure=[],measurement='length';
    // Points carry label offsets in logical canvas units, not world units.
    function P(name,p,dx=8,dy=-7){points[name]=p;labels.push({name,p,dx,dy});return p;}
    function S(a,b,style='given'){lines.push({a,b,style});}
    function C(center,r,style){circles.push({center,r,style});}
    function tri(a,b,c,style){S(a,b,style);S(b,c,style);S(c,a,style);}
    function A(a,v,b,style,r=21){arcs.push({a,v,b,style,r});}
    function dual(n,m,p,dx,dy){points[n]=points[m]=p;labels.push({name:n+'/'+m,p,dx,dy});}
    if(id==='i-prop-1'){
      const a=P('A',point(-length/2,0),-13,15),b=P('B',point(length/2,0),8,15);
      const c=point(0,Math.sqrt(3)*length/2);
      bounds=[-2.04,-1.42,2.04,1.52];S(a,b,i===4?'result':'given');
      if(i>=1)C(a,length,'circleA');if(i>=2){C(b,length,'circleB');P('C',c,0,-11);}
      if(i>=3){S(a,c,i===4?'result':'built');S(b,c,i===4?'result':'built');}
      if(i===4)measure=[['AB',distance(a,b)],['AC',distance(a,c)],['BC',distance(b,c)]];
    }else if(id==='i-prop-2'){
      const a=P('A',point(-.75,0),-15,-8),b=P('B',point(.75,0),-5,-10),c=P('C',point(.75+length,0),9,-8);
      const d=point(0,Math.sqrt(3)*.75);
      const ua=unit(d,a),ub=unit(d,b),g=add(b,mul(ub,length)),l=add(a,mul(ua,length));
      const e=add(l,mul(ua,.24)),f=add(g,mul(ub,.24));
      bounds=[-3.0,-1.8,3.0,4.2];
      S(b,c,i===5?'result':'given');
      if(i>=1){P('D',d,9,-10);S(a,b,'built');S(d,a,'built');S(d,b,'built');}
      if(i>=2){P('E',e,-15,13);P('F',f,9,12);S(a,e,'extension');S(b,f,'extension');}
      if(i>=3){C(b,length,'circleB');P('G',g,9,-9);S(b,g,i===5?'result':'built');}
      if(i>=4){C(d,distance(d,g),'circleA');P('L',l,-17,-3);S(a,l,i===5?'result':'built');}
      if(i===5)measure=[['AL',distance(a,l)],['BG',distance(b,g)],['BC',distance(b,c)]];
    }else if(id==='i-prop-3'){
      const a=P('A',point(-1.3,0),-15,-8),b=P('B',point(1.3,0),8,-8);
      const c1=point(-.45-length/2,1.55),c2=point(-.45+length/2,1.55);
      points.C1=c1;points.C2=c2;labels.push({name:'C',p:mul(add(c1,c2),.5),dx:-5,dy:-10});
      const d=add(a,point(length*.5,-length*Math.sqrt(3)/2)),e=add(a,point(length,0));
      bounds=[-2.85,-1.5,1.65,1.95];S(a,b,'given');S(c1,c2,i===3?'result':'given');
      if(i>=1){P('D',d,9,13);S(a,d,'built');}
      if(i>=2){C(a,length,'circleA');P('E',e,5,-10);S(a,e,i===3?'result':'built');}
      if(i===3)measure=[['AB',distance(a,b)],['AE',distance(a,e)],['C',distance(c1,c2)]];
    }else if(id==='i-prop-4'){
      const a0=point(-1.7,-.55),u=point(length,0),v=point(1.15*Math.cos(.95),1.15*Math.sin(.95)),d=point(.57,-.55);
      const e=add(d,rot(u,.5)),f=add(d,rot(v,.5));
      const a=i>=2?d:a0,b=i===3?e:add(a,u),c=i===3?f:add(a,v);
      bounds=[-2.1,-1.0,2.05,1.15];
      if(i===3){dual('A','D',d,-18,14);dual('B','E',e,8,8);dual('C','F',f,6,-12);}
      else{
        if(i!==2)P('D',d,8,18);P('E',e,9,5);P('F',f,6,-10);
        if(i===2)dual('A','D',a,-23,-12);else P('A',a,-14,12);
        if(i===2){P('B',b,8,14);P('C',c,10,-10);}else{P('B',b,6,14);P('C',c,0,-11);}
      }
      tri(d,e,f,i===3?'result':i===1?'built':'given');
      if(i!==3)tri(a,b,c,i===2?'extension':'given');
      if(i===1){S(a,b,'result');S(a,c,'result');S(d,e,'result');S(d,f,'result');A(b,a,c,'result');A(e,d,f,'result');}
      if(i===3){A(e,d,f,'result');measure=[['BC',distance(b,c)],['EF',distance(e,f)],['∠BAC',angle(b,a,c),'°'],['∠EDF',angle(e,d,f),'°']];measurement='mixed';}
    }else if(id==='i-prop-5'){
      const a=P('A',point(0,1.2),7,-10),b=P('B',point(-length*.55,0),-17,-7),c=P('C',point(length*.55,0),8,-7);
      const f=add(a,mul(sub(b,a),1.46)),g=add(a,mul(sub(c,a),1.46)),d=add(a,mul(sub(b,a),1.72)),e=add(a,mul(sub(c,a),1.72));
      bounds=[-1.55,-1.0,1.55,1.48];tri(a,b,c,'given');
      P('D',d,-14,13);P('E',e,8,13);S(b,d,'extension');S(c,e,'extension');
      if(i>=1){P('F',f,-15,0);P('G',g,9,0);S(f,c,'built');S(g,b,'built');}
      if(i===2){S(a,f,'result');S(a,g,'result');S(f,c,'result');S(g,b,'result');A(f,a,g,'result');}
      if(i===3){S(b,f,'result');S(c,g,'result');S(f,c,'result');S(g,b,'result');A(b,f,c,'result');A(c,g,b,'result');}
      if(i===4){A(a,b,c,'result',22);A(a,c,b,'result',22);A(f,b,c,'built',30);A(g,c,b,'built',30);measure=[['∠ABC',angle(a,b,c),'°'],['∠ACB',angle(a,c,b),'°'],['∠FBC',angle(f,b,c),'°'],['∠GCB',angle(g,c,b),'°']];measurement='angle';}
    }else if(id==='i-prop-6'){
      const b=P('B',point(-length/2,0),-16,13),c=P('C',point(length/2,0),8,13);
      const a=P('A',point(i===0||i===4?0:.33,1.13),7,-10);
      bounds=[-1.05,-.3,1.05,1.42];tri(a,b,c,i===4?'result':'given');
      if(i===0||i===4){A(a,b,c,'result');A(a,c,b,'result');}
      if(i>=2&&i<=3){const d=P('D',add(b,mul(unit(b,a),distance(a,c))),-19,0);S(d,c,'built');S(d,b,'result');S(a,c,'result');
        if(i===3){fills.push({vertices:[a,b,c],style:'circleA'},{vertices:[d,b,c],style:'built'});A(d,b,c,'built');A(a,c,b,'built');}}
      if(i===4)measure=[['AB',distance(a,b)],['AC',distance(a,c)]];
    }else if(id==='i-prop-7'){
      const a=P('A',point(-length/2,0),-17,13),b=P('B',point(length/2,0),9,13),c=P('C',point(.12,.9),0,-12);
      const d=add(a,rot(sub(c,a),-.4)),mirror=point(c.x,-c.y),r=distance(a,c),s=distance(b,c);
      bounds=[-1.92,-1.42,1.92,1.42];S(a,b,'given');S(a,c,'given');S(b,c,'given');
      if(i===1||i===2){C(a,r,'circleA');P('D',d,9,-8);S(a,d,'built');S(b,d,'extension');
        if(i===2){S(c,d,'built');A(a,c,d,'built',18);A(a,d,c,'built',18);A(c,d,b,'result',27);A(d,c,b,'result',27);}}
      if(i===3){C(a,r,'circleA');C(b,s,'circleB');P('C′',mirror,5,14);S(a,c,'result');S(b,c,'result');S(a,mirror,'extension');S(b,mirror,'extension');measure=[['AC',distance(a,c)],['BC',distance(b,c)],['AC′',distance(a,mirror)],['BC′',distance(b,mirror)]];}
    }else if(id==='i-prop-8'){
      const base=point(length,0),apex=point(.35*length,1.02),b0=point(-1.64,-.55),e=point(.53,-.55),f=add(e,rot(base,.22)),d=add(e,rot(apex,.22));
      const b=i>=2?e:b0,c=i>=2?f:add(b,base),a=i>=2?d:add(b,apex);
      bounds=[-2.0,-.98,2.08,1.08];
      if(i>=2){dual('B','E',e,-21,14);dual('C','F',f,8,7);dual('A','D',d,-17,-13);}
      else{P('A',a,0,-12);P('B',b,-14,13);P('C',c,8,13);P('D',d,0,-12);P('E',e,-14,13);P('F',f,8,13);}
      tri(d,e,f,i===3?'result':'given');if(i<2)tri(a,b,c,'given');
      if(i===1){S(b,c,'result');S(e,f,'result');}
      if(i===2){const g=P('G',add(d,point(.36,.19)),9,-7);S(e,g,'extension');S(f,g,'extension');S(e,f,'result');}
      if(i===3){A(e,d,f,'result');measure=[['∠BAC',angle(b,a,c),'°'],['∠EDF',angle(e,d,f),'°']];measurement='angle';}
    }else if(id==='i-prop-9'){
      const theta=length*100*Math.PI/180,half=theta/2,h=.95,bLen=1.45;
      const a=P('A',point(0,-.72),-6,17),l=point(-Math.sin(half),Math.cos(half)),r=point(Math.sin(half),Math.cos(half));
      const b=P('B',add(a,mul(l,bLen)),-15,-10),c=P('C',add(a,mul(r,bLen)),8,-10);
      const d=add(a,mul(l,h)),e=add(a,mul(r,h)),f=point(0,d.y+Math.sqrt(3)*distance(d,e)/2);
      bounds=[-1.57,-1.0,1.57,1.8];S(a,b,'given');S(a,c,'given');
      if(i>=1){P('D',d,-15,9);P('E',e,8,9);S(a,d,'built');S(a,e,'built');}
      if(i>=2){P('F',f,8,-11);tri(d,e,f,'built');}
      if(i>=3)S(a,f,i===4?'result':'built');
      if(i===4){A(d,a,f,'result',24);A(f,a,e,'result',24);measure=[['∠BAC',angle(b,a,c),'°'],['∠DAF',angle(d,a,f),'°'],['∠EAF',angle(e,a,f),'°']];measurement='angle';}
    }else if(id==='i-prop-10'){
      const a=P('A',point(-length/2,-.35),-15,13),b=P('B',point(length/2,-.35),8,13);
      const c=point(0,-.35+Math.sqrt(3)*length/2),d=point(0,-.35);
      bounds=[-1.05,-.65,1.05,1.08];S(a,b,'given');
      if(i>=1){P('C',c,8,-10);S(a,c,'built');S(b,c,'built');}
      if(i>=2){P('D',d,-6,14);S(c,d,'built');A(a,c,d,'result',23);A(d,c,b,'result',23);}
      if(i===3){S(a,d,'result');S(d,b,'result');measure=[['AB',distance(a,b)],['AD',distance(a,d)],['DB',distance(d,b)]];}
    }else if(id==='i-prop-11'){
      const a=P('A',point(-1.62,0),-15,14),b=P('B',point(1.62,0),8,14),c=P('C',point(0,0),-6,17);
      const d=point(-length,0),e=point(length,0),f=point(0,Math.sqrt(3)*length);
      bounds=[-1.93,-.3,1.93,2.44];S(a,b,'given');
      if(i>=1){P('D',d,-8,15);P('E',e,5,15);S(d,c,'built');S(c,e,'built');}
      if(i>=2){P('F',f,8,-10);S(d,f,'built');S(e,f,'built');}
      if(i>=3){S(c,f,i===4?'result':'built');A(d,c,f,'result',23);A(f,c,e,'result',23);}
      if(i===4){measure=[['∠DCF',angle(d,c,f),'°'],['∠FCE',angle(f,c,e),'°']];measurement='angle';}
    }else if(id==='i-prop-12'){
      const a=P('A',point(-1.93,0),-15,14),b=P('B',point(1.93,0),8,14),c=P('C',point(0,length),7,-10);
      const d=point(.3,-.35),r=distance(c,d),x=Math.sqrt(r*r-length*length),e=point(x,0),g=point(-x,0),f=point(0,length+r),h=point(0,0);
      bounds=[-2.15,-.73,2.15,3.1];S(a,b,'given');
      if(i>=1){P('D',d,11,13);P('E',e,7,14);P('G',g,-14,14);P('F',f,7,-12);C(c,r,'circleA');S(c,d,'extension');}
      if(i>=2){P('H',h,-7,15);S(g,h,'built');S(h,e,'built');}
      if(i>=3){S(c,g,'built');S(c,e,'built');S(c,h,i===4?'result':'built');A(c,h,g,'result',23);A(e,h,c,'result',23);}
      if(i===4){measure=[['GH',distance(g,h)],['HE',distance(h,e)],['∠CHG',angle(c,h,g),'°'],['∠EHC',angle(e,h,c),'°']];measurement='mixed';}
    }else if(id==='i-prop-13'){
      const theta=length*100*Math.PI/180,b=P('B',point(0,0),-7,17),c=P('C',point(-1.52,0),-15,13),d=P('D',point(1.52,0),8,13);
      const a=P('A',point(-1.33*Math.cos(theta),1.33*Math.sin(theta)),8,-10),e=point(0,.99);
      bounds=[-1.82,-.35,1.82,1.63];S(c,d,'given');S(b,a,'given');
      if(i===1||i===2){P('E',e,-18,-3);S(b,e,'extension');A(c,b,e,'built',23);A(e,b,d,'built',23);if(i===2&&Math.abs(a.x)>1e-9){A(a,b,e,'result',32);}}
      if(i===0||i===3){A(c,b,a,'result',26);A(a,b,d,'result',26);}
      if(i===3){measure=[['∠CBA',angle(c,b,a),'°'],['∠ABD',angle(a,b,d),'°'],['Σ',angle(c,b,a)+angle(a,b,d),'°']];measurement='angle';}
    }else if(id==='i-prop-14'){
      const theta=length*100*Math.PI/180,b=P('B',point(0,0),-7,17),a=P('A',point(-1.22*Math.cos(theta),1.22*Math.sin(theta)),8,-10),c=P('C',point(-1.48,0),-15,13);
      const falseCase=i===1||i===2,e=point(1.48,0),d=P('D',falseCase?point(1.48*Math.cos(.34),-1.48*Math.sin(.34)):e,8,13);
      bounds=[-1.82,-.8,1.82,1.53];S(b,a,'given');S(c,b,'given');S(b,d,falseCase?'extension':'given');
      if(falseCase){P('E',e,8,-12);S(b,e,'built');if(i===2){A(c,b,a,'built',24);A(a,b,e,'built',24);A(a,b,d,'result',37);}}
      else{A(c,b,a,'result',24);A(a,b,d,'result',24);if(i===3){S(c,b,'result');S(b,d,'result');measure=[['∠ABC',angle(a,b,c),'°'],['∠ABD',angle(a,b,d),'°'],['Σ',angle(a,b,c)+angle(a,b,d),'°']];measurement='angle';}}
    }else if(id==='i-prop-15'){
      const theta=length*100*Math.PI/180,e=P('E',point(0,0),9,-9),a=P('A',point(-1.45,0),-16,13),b=P('B',point(1.45,0),8,13);
      const c=P('C',point(-1.3*Math.cos(theta),1.3*Math.sin(theta)),7,-11),d=P('D',mul(c,-1),7,15);
      bounds=[-1.8,-1.59,1.8,1.59];S(a,b,'given');S(c,d,'given');
      if(i===1){A(c,e,a,'built',25);A(a,e,d,'result',25);}
      if(i===2){A(a,e,d,'result',25);A(d,e,b,'built',25);}
      if(i===3||i===4){A(c,e,a,'result',25);A(d,e,b,'result',25);if(i===4){A(c,e,b,'built',35);A(a,e,d,'built',35);measure=[['∠AEC',angle(a,e,c),'°'],['∠DEB',angle(d,e,b),'°'],['∠CEB',angle(c,e,b),'°'],['∠AED',angle(a,e,d),'°'],['Σ',angle(a,e,c)+angle(d,e,b)+angle(c,e,b)+angle(a,e,d),'°']];measurement='angle';}}

    }else if(id==='i-prop-16'){
      const a=P('A',point(-.32,length),-8,-12),b=P('B',point(-.95,0),-16,15),c=P('C',point(.9,0),-5,17),d=P('D',point(1.85,0),7,15);
      const e=mul(add(a,c),.5),f=sub(mul(e,2),b),g=add(c,mul(unit(a,c),.55)),m=mul(add(b,c),.5),n=sub(mul(m,2),a);
      bounds=[-1.23,-1.55,2.13,1.68];tri(a,b,c,'given');S(c,d,'extension');
      if(i===1||i===2||i===3){P('E',e,-17,-11);S(b,e,'built');}
      if(i===2||i===3){P('F',f,9,-10);P('G',g,7,13);S(e,f,'built');S(f,c,'built');S(c,g,'extension');}
      if(i===0){A(a,c,d,'result',29);}
      if(i===3){S(a,b,'result');S(c,f,'result');A(b,a,e,'result',22);A(e,c,f,'result',22);A(e,c,d,'built',35);}
      if(i===4){P('M',m,-7,15);P('N',n,8,14);P('G',g,7,13);S(a,m,'built');S(m,n,'built');S(n,c,'built');S(c,g,'extension');A(a,b,c,'result',23);A(b,c,n,'result',23);A(b,c,g,'built',36);}
      if(i===5){A(b,a,c,'built',22);A(a,b,c,'built',22);A(a,c,d,'result',33);measure=[['∠ACD',angle(a,c,d),'°'],['∠BAC',angle(b,a,c),'°'],['∠ABC',angle(a,b,c),'°']];measurement='angle';}
    }else if(id==='i-prop-17'){
      const a=P('A',point(-.32,length),-8,-12),b=P('B',point(-.95,0),-16,15),c=P('C',point(.9,0),7,15),d=point(1.8,0);
      bounds=[-1.22,-.36,2.07,1.57];tri(a,b,c,'given');
      if(i===1||i===2){P('D',d,7,15);S(c,d,'extension');A(a,c,d,'result',31);A(a,b,c,'built',23);if(i===2)A(a,c,b,'built',23);}
      if(i===3){A(b,a,c,'result',23);A(a,b,c,'result',23);A(a,c,b,'result',23);const aa=angle(b,a,c),bb=angle(a,b,c),cc=angle(a,c,b);measure=[['∠B+∠C',bb+cc,'°'],['∠A+∠C',aa+cc,'°'],['∠A+∠B',aa+bb,'°']];measurement='angle';}
    }else if(id==='i-prop-18'){
      const a=P('A',point(-.32,length),-8,-12),b=P('B',point(-.95,0),-16,14),c=P('C',point(.9,0),7,14),d=add(a,mul(unit(a,c),distance(a,b)));
      bounds=[-1.23,-.34,1.19,1.6];tri(a,b,c,'given');
      if(i===0){S(a,c,'result');S(a,b,'built');}
      if(i>=1&&i<=3){P('D',d,9,-5);S(b,d,'built');if(i===2){S(a,b,'result');S(a,d,'result');A(a,b,d,'result',26);A(a,d,b,'result',26);}if(i===3){A(a,d,b,'result',26);A(d,c,b,'built',23);A(a,b,d,'result',26);}}
      if(i===4){S(a,c,'result');S(a,b,'built');A(a,b,c,'result',30);A(a,c,b,'built',25);measure=[['AC',distance(a,c)],['AB',distance(a,b)],['∠ABC',angle(a,b,c),'°'],['∠ACB',angle(a,c,b),'°']];measurement='mixed';}
    }else if(id==='i-prop-19'){
      const a=P('A',point(i===1?-.025:i===2?.36:-.32,length),-8,-12),b=P('B',point(-.95,0),-16,14),c=P('C',point(.9,0),7,14);
      bounds=[-1.24,-.35,1.22,1.6];tri(a,b,c,'given');
      A(a,b,c,i===2?'built':'result',26);A(a,c,b,i===2?'result':'built',26);
      if(i===1){S(a,b,'built');S(a,c,'built');}
      if(i===2){S(a,b,'result');S(a,c,'extension');}
      if(i===3){S(a,c,'result');S(a,b,'built');measure=[['∠ABC',angle(a,b,c),'°'],['∠ACB',angle(a,c,b),'°'],['AC',distance(a,c)],['AB',distance(a,b)]];measurement='mixed';}
    }else if(id==='i-prop-20'){
      const a=P('A',point(-.25,length),-17,3),b=P('B',point(-1,0),-16,14),c=P('C',point(1,0),7,14),d=add(a,mul(unit(b,a),distance(a,c)));
      bounds=[-1.3,-.36,1.4,3.1];tri(a,b,c,'given');
      if(i>=1&&i<=3){P('D',d,8,-10);S(a,d,'built');S(d,c,'built');if(i===2){S(a,d,'result');S(a,c,'result');A(a,d,c,'result',22);A(a,c,d,'result',22);A(b,c,d,'built',34);}if(i===3){A(b,c,d,'result',32);A(b,d,c,'built',25);S(b,a,'result');S(a,d,'result');S(b,c,'built');}}
      if(i===4){const ab=distance(a,b),ac=distance(a,c),bc=distance(b,c);S(a,b,'result');S(a,c,'result');S(b,c,'result');measure=[['AB+AC',ab+ac],['BC',bc],['AB+BC',ab+bc],['AC',ac],['BC+AC',bc+ac],['AB',ab]];}

    }else if(id==='i-prop-21'){
      const a=P('A',point(-.25,length),-10,-12),b=P('B',point(-1,0),-16,14),c=P('C',point(1,0),8,14);
      const e=add(a,mul(sub(c,a),.55)),d=P('D',add(b,mul(sub(e,b),.55)),0,15);
      bounds=[-1.26,-.35,1.25,1.55];tri(a,b,c,'given');S(b,d,'built');S(d,c,'built');
      if(i>=1&&i<=3){P('E',e,11,-8);S(d,e,'extension');}
      if(i===2){S(b,a,'result');S(a,c,'result');S(b,e,'extension');S(e,c,'extension');}
      if(i===3){A(b,d,c,'result',28);A(c,e,b,'built',24);A(b,a,c,'built',24);}
      if(i===4){S(b,d,'built');S(d,c,'built');S(b,a,'result');S(a,c,'result');A(b,d,c,'result',29);A(b,a,c,'built',24);measure=[['BD+DC',distance(b,d)+distance(d,c)],['BA+AC',distance(b,a)+distance(a,c)],['∠BDC',angle(b,d,c),'°'],['∠BAC',angle(b,a,c),'°']];measurement='mixed';}
    }else if(id==='i-prop-22'){
      const lenA=length,lenB=1.4,lenC=1.05;
      const f=point(-.7,0),g=point(.7,0),d=point(f.x-lenA,0),h=point(g.x+lenC,0),e=point(2.3,0);
      const x=(lenA*lenA-lenC*lenC+lenB*lenB)/(2*lenB),y=Math.sqrt(lenA*lenA-x*x),k=point(f.x+x,y),l=point(f.x+x,-y);
      bounds=[-2.17,-1.48,2.49,2.09];
      for(const [name,start,len] of [['A',-2,lenA],['B',-.52,lenB],['C',1.14,lenC]]){const p=point(start,1.7),q=point(start+len,1.7);points[name+'1']=p;points[name+'2']=q;S(p,q,'given');labels.push({name,p:mul(add(p,q),.5),dx:-4,dy:-9});}
      if(i>=1){P('D',d,-15,14);P('F',f,-9,15);P('G',g,0,15);P('H',h,5,15);P('E',e,7,14);S(d,f,'built');S(f,g,'built');S(g,h,'built');S(h,e,'extension');}
      if(i>=2&&i<=3){C(f,lenA,'circleA');C(g,lenC,'circleB');P('L',l,5,13);}
      if(i>=2){P('K',k,5,-12);if(i>=3){S(k,f,i===4?'result':'built');S(k,g,i===4?'result':'built');}}
      if(i===4){S(f,g,'result');measure=[['A',lenA],['KF',distance(k,f)],['B',lenB],['FG',distance(f,g)],['C',lenC],['KG',distance(k,g)]];}
    }else if(id==='i-prop-23'){
      const theta=length*100*Math.PI/180,cd=1.05,ce=.85;
      const c=P('C',point(-2.05,-.38),-14,15),d=P('D',add(c,point(cd,0)),4,14),e=P('E',add(c,point(ce*Math.cos(theta),ce*Math.sin(theta))),5,-10);
      const a=P('A',point(.78,-.38),-14,15),b=P('B',point(2.32,-.38),8,15),f=add(a,point(cd,0)),x=(ce*ce-distance(d,e)**2+cd*cd)/(2*cd),g=add(a,point(x,Math.sqrt(ce*ce-x*x)));
      bounds=i===3?[-2.82,-2.17,3.61,1.62]:[-2.82,-.75,2.62,1.04];S(c,d,'given');S(c,e,'given');S(a,b,'given');A(d,c,e,'result');
      if(i>=1)S(d,e,'built');
      if(i>=2){P('F',f,-3,15);S(a,f,'built');}
      if(i===3){C(a,ce,'circleA');C(f,distance(d,e),'circleB');}
      if(i>=3){P('G',g,6,-11);S(a,g,'built');S(f,g,'built');}
      if(i===4){A(f,a,g,'result');S(d,e,'result');S(f,g,'result');measure=[['CD',distance(c,d)],['AF',distance(a,f)],['CE',distance(c,e)],['AG',distance(a,g)],['DE',distance(d,e)],['FG',distance(f,g)],['∠DCE',angle(d,c,e),'°'],['∠FAG',angle(f,a,g),'°']];measurement='mixed';}
    }else if(id==='i-prop-24'||id==='i-prop-25'){
      const big=length*100*Math.PI/180,small=40*Math.PI/180,first=id==='i-prop-25'&&i===1?small:id==='i-prop-25'&&i===2?25*Math.PI/180:big;
      const a=P('A',point(-2.0,-.4),-12,15),b=P('B',add(a,point(1.45,0)),5,15),c=P('C',add(a,point(.85*Math.cos(first),.85*Math.sin(first))),-7,-12);
      const d=P('D',point(.35,-.4),-13,15),e=P('E',add(d,point(1.45,0)),6,15),f=P('F',add(d,point(.85*Math.cos(small),.85*Math.sin(small))),8,-8);
      const g=add(d,point(.85*Math.cos(big),.85*Math.sin(big)));
      bounds=[-2.79,-.78,2.07,.84];tri(a,b,c,'given');tri(d,e,f,'given');
      A(b,a,c,'result',24);A(e,d,f,'built',23);
      if(id==='i-prop-24'&&i>=1){P('G',g,-12,-12);S(d,g,'built');S(e,g,'built');S(f,g,'built');A(e,d,g,'result',33);}
      if(id==='i-prop-24'&&i===2){S(b,c,'result');S(e,g,'result');S(a,b,'result');S(d,e,'result');S(a,c,'result');S(d,g,'result');}
      if(id==='i-prop-24'&&i===3){A(d,f,g,'built',20);A(d,g,f,'built',22);A(e,f,g,'result',29);A(e,g,f,'result',34);}
      if(id==='i-prop-24'&&i===4||id==='i-prop-25'&&i===3){S(b,c,'result');S(e,f,'built');measure=[['∠BAC',angle(b,a,c),'°'],['∠EDF',angle(e,d,f),'°'],['BC',distance(b,c)],['EF',distance(e,f)]];if(id==='i-prop-24'){S(e,g,'result');measure.push(['EG',distance(e,g)]);}measurement='mixed';}
      if(id==='i-prop-25'&&i<3){S(b,c,i===2?'extension':'result');S(e,f,'result');}

    }
    return {id,index:i,length,steps:steps.length,points,lines,circles,labels,bounds,measure,measurement,arcs,fills,description:steps[i]};
  }
  return {catalog,min,max,initial,geometry,distance,angle,control};
});
