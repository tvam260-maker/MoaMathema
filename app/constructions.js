'use strict';
// Original schematic reconstructions of Euclid I.1–3 (not historical facsimiles).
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
    ]
  };
  const point=(x,y)=>({x,y});
  const add=(p,q)=>point(p.x+q.x,p.y+q.y);
  const mul=(p,k)=>point(p.x*k,p.y*k);
  const sub=(p,q)=>point(p.x-q.x,p.y-q.y);
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const unit=(a,b)=>mul(sub(b,a),1/distance(a,b));
  function geometry(id,raw=0,value=initial){
    if(!Object.hasOwn(catalog,id))return null;const steps=catalog[id];
    const i=Math.max(0,Math.min(steps.length-1,Number.isFinite(Number(raw))?Math.trunc(Number(raw)):0));
    const length=Math.max(min,Math.min(max,Number.isFinite(Number(value))?Math.round(Number(value)):initial))/100;
    const points={},lines=[],circles=[],labels=[];let bounds,measure=[];
    // Points carry label offsets in logical canvas units, not world units.
    function P(name,p,dx=8,dy=-7){points[name]=p;labels.push({name,p,dx,dy});return p;}
    function S(a,b,style='given'){lines.push({a,b,style});}
    function C(center,r,style){circles.push({center,r,style});}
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
    }else{
      const a=P('A',point(-1.3,0),-15,-8),b=P('B',point(1.3,0),8,-8);
      const c1=point(-.45-length/2,1.55),c2=point(-.45+length/2,1.55);
      points.C1=c1;points.C2=c2;labels.push({name:'C',p:mul(add(c1,c2),.5),dx:-5,dy:-10});
      const d=add(a,point(length*.5,-length*Math.sqrt(3)/2)),e=add(a,point(length,0));
      bounds=[-2.85,-1.5,1.65,1.95];S(a,b,'given');S(c1,c2,i===3?'result':'given');
      if(i>=1){P('D',d,9,13);S(a,d,'built');}
      if(i>=2){C(a,length,'circleA');P('E',e,5,-10);S(a,e,i===3?'result':'built');}
      if(i===3)measure=[['AB',distance(a,b)],['AE',distance(a,e)],['C',distance(c1,c2)]];
    }
    return {id,index:i,length,steps:steps.length,points,lines,circles,labels,bounds,measure,description:steps[i]};
  }
  return {catalog,min,max,initial,geometry,distance};
});
