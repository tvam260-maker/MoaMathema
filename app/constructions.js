'use strict';
// Original schematic reconstructions of Euclid I.1–10 (not historical facsimiles).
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
      step('같은 쪽 조건과 두 원','Same-side condition and two circles','현대적 보조 관점: 두 원은 C와 반대쪽 대칭점 C′에서 만난다. AB의 같은 쪽에는 C 하나뿐이다. C′는 원전의 새로운 보조 그림 기호다.','Modern supplementary view: the circles meet at C and its reflection C′ on the other side of AB. There is only one intersection on the chosen side. C′ is a new schematic label.',['I.prop.7'])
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
  const control=id=>id==='i-prop-9'?'angle':'length';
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
    }
    return {id,index:i,length,steps:steps.length,points,lines,circles,labels,bounds,measure,measurement,arcs,fills,description:steps[i]};
  }
  return {catalog,min,max,initial,geometry,distance,angle,control};
});
