/* 연구실 장면 — 편마다 하나씩 움직이는 그림. canvas[data-scene] + data-cast(그림 폴더) */
(function(){
'use strict';
var C={g:'#16795a',a:'#d98a00',b:'#2f6fd0',r:'#d0342c',p:'#b83275',v:'#7a4fc9',i:'#1f2937',m:'#6b7480',l:'#cfd6de',f:'#e9eef4',w:'#ffffff',y:'#fff1c9'};
var G,W,H,S,IMG={},BASE='';
function cl(v,a,b){return v<a?a:v>b?b:v}
function L(t,a,b){var u=cl((t-a)/(b-a),0,1);return u*u*(3-2*u)}
function mix(a,b,u){return a+(b-a)*u}
function fmt(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,',')}
function R(x,y,w,h,c,r,s){G.beginPath();if(G.roundRect)G.roundRect(x,y,Math.max(0,w),Math.max(0,h),r||0);else G.rect(x,y,w,h);if(c){G.fillStyle=c;G.fill()}if(s){G.strokeStyle=s;G.lineWidth=2;G.stroke()}}
function O(x,y,r,c,s){G.beginPath();G.arc(x,y,Math.max(0,r),0,7);if(c){G.fillStyle=c;G.fill()}if(s){G.strokeStyle=s;G.lineWidth=2;G.stroke()}}
function Ln(x,y,X,Y,c,w,d){G.beginPath();G.moveTo(x,y);G.lineTo(X,Y);G.strokeStyle=c;G.lineWidth=w||2;G.setLineDash(d||[]);G.stroke();G.setLineDash([])}
function Ar(x,y,X,Y,c,w){Ln(x,y,X,Y,c,w);var a=Math.atan2(Y-y,X-x);G.beginPath();G.moveTo(X,Y);G.lineTo(X-9*Math.cos(a-.5),Y-9*Math.sin(a-.5));G.lineTo(X-9*Math.cos(a+.5),Y-9*Math.sin(a+.5));G.fillStyle=c;G.fill()}
/* 외국어: scenes.<언어>.js 가 window.LAB_T 를 채운다. 숫자는 {0},{1}…, 만 단위 수는 {X0}(풀어 쓴 수)·{M0}(백만 단위) */
var TR=window.LAB_T||null,KO=/[가-힣]/;
function tr(s){if(!TR||!KO.test(s))return s;if(TR[s])return TR[s];var n=[],k=s.replace(/\d[\d,]*(?:\.\d+)?/g,function(m){n.push(m);return'{'+(n.length-1)+'}'}),v=TR[k];if(!v){(window.LAB_MISS=window.LAB_MISS||{})[k]=1;return s}
 return v.replace(/\{([XM]?)(\d)\}/g,function(_,f,i){var a=n[+i];if(!f)return a;a=+a.replace(/,/g,'');return f==='X'?fmt(a*1e4):String(Math.round(a)/100)})}
function T(s,x,y,z,c,al,b){var o=String(s);s=tr(o);if(s!==o)z=fit(o,s,x,z,al,b);G.font=(b?'700 ':'500 ')+z+'px "IBM Plex Sans KR",Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';G.fillStyle=c||C.i;G.textAlign=al||'left';G.textBaseline='middle';G.fillText(s,x,y)}
function fit(o,s,x,z,al,b){var f=(b?'700 ':'500 ')+z+'px "IBM Plex Sans KR",Pretendard,sans-serif';G.font=f;var k=G.measureText(o).width*(N()?1.15:1.4)+8,w=G.measureText(s).width,e=al==='center'?2*Math.min(x,W-x)-6:al==='right'?x-4:W-x-4,m=Math.min(k,e);return w<=m?z:Math.max(Math.min(z,N()?9:11),z*m/w)}
function P(x,y,w,h,c,n,s){R(x,y,w,h,c||C.w,3,s||C.l);for(var i=0;i<(n||0);i++)Ln(x+5,y+8+i*7,x+w-5-(i%2)*6,y+8+i*7,C.l,2)}
function A(u,f){G.save();G.globalAlpha*=u;f();G.restore()}
function Im(k,x,y,h,hop){var m=IMG[k];if(!m){m=IMG[k]=new Image();m.onload=function(){LIVE.forEach(function(s){if(!s.on)s.paint()})};m.src=BASE+k+'.webp'}if(m.complete&&m.naturalWidth){var w=m.naturalWidth*h/m.naturalHeight;G.imageSmoothingEnabled=false;G.drawImage(m,x-w/2,y-h-(hop||0),w,h)}}
function hop(t,p){return Math.abs(Math.sin(t*4+(p||0)))*5}
function rnd(s){return function(){s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff}}
function N(){return W<560}
var SC={};
/* 1-1 창 */
SC['1_1']={d:12,c:[[0,'초록 틀이 창이에요. 모델은 틀 안의 날만 봅니다.'],[4,'별표는 단체 주문이 있던 날이에요. 틀 안에 있으면 보여요.'],[7.5,'틀이 지나가면 별표 날은 모델에게 없는 날이 됩니다.']],f:function(t){
 var n=24,x0=20,w=(W-40)/n,pos=mix(3,16,L(t,1,10.5)),r=rnd(7),by=H-96;
 for(var i=0;i<n;i++){var h=40+30*Math.sin(i*.9)+r()*34;if(i===8)h=140;var on=i>=pos-.3&&i<=pos+6.3;R(x0+i*w+2,by-h,w-4,h,on?(i===8?C.a:C.g):C.l,3);if(i===8)T('★',x0+i*w+w/2,by-h-12,17,on?C.a:C.m,'center',1)}
 Ln(16,by+1,W-16,by+1,C.m,2);R(x0+pos*w,24,w*7,by-18,null,8,C.g);T('창 (7일)',x0+pos*w+w*3.5,13,14,C.g,'center',1);
 var see=8>=pos-.3&&8<=pos+6.3;Im(see?'sia_e07':'sia_e09',50,H-4,78);Im(see?'x1_e01':'x1_e09',W-44,H-4,66,see?hop(t):0);T(see?'별표 날이 보여요':'별표 날이 안 보여요',W/2,H-42,N()?16:19,see?C.g:C.r,'center',1)}};
/* 1-2 메아리 */
SC['1_2']={d:10,c:[[0,'오늘 일이 내일에 얼마나 남는지 동그라미 크기로 그렸어요. (요일 흐름을 뺀 값)'],[4,'하루 뒤 0.48, 이틀 뒤 0.26, 사흘 뒤 0.15로 작아집니다.'],[7,'일주일 뒤에는 거의 0이에요. 금방 꺼지는 메아리죠.']],f:function(t){
 var v=[1,.48,.26,.15,.02],lab=['오늘','1일 뒤','2일 뒤','3일 뒤','7일 뒤'],y=118,m=Math.min(66,W/9);
 for(var i=0;i<5;i++){var x=W*(.13+i*.185),u=L(t,i*1.4,i*1.4+1);if(!u)continue;A(u,function(){for(var k=0;k<3;k++){var q=((t*.5+k/3)%1);A(1-q,function(){O(x,y,m*v[i]*(.6+q*.7),null,C.a)})}O(x,y,Math.max(3,m*v[i]*u*.8),i?C.y:C.a,C.a);T(lab[i],x,y+m+22,N()?13:16,C.i,'center',1);T(i===4?'0에 가까움':i?v[i].toFixed(2):'1',x,y+m+44,N()?12:17,C.a,'center',1)})}
 Im('moa_e04',W*.3,H-2,76);Im('x3_e09',W*.7,H-2,66,t>7?hop(t):0)}};
/* 1-3 두 강 */
SC['1_3']={d:11,c:[[0,'두 강에 같은 크기의 물결을 일으켰어요.'],[3,'강 B의 메아리는 금방 사라져요. 50일 뒤에는 0.00입니다.'],[6.5,'강 A의 메아리는 천천히 줄어요. 50일 뒤 0.31, 100일 뒤에도 0.27이 남아요.']],n:'물결 모양은 이해를 돕는 그림이고, 적힌 숫자는 본문의 이론값입니다.',f:function(t){
 var x0=70,x1=W-16,u=L(t,.5,9),D=120;[['강 A',80,C.b],['강 B',190,C.p]].forEach(function(k,j){var y=k[1];T(k[0],12,y,17,k[2],'left',1);Ln(x0,y,x1,y,C.l,1);G.beginPath();for(var x=x0;x<=mix(x0,x1,u);x+=2){var d=(x-x0)/(x1-x0)*D,a=j?Math.exp(-d/7):Math.min(1,.678*Math.pow(Math.max(d,.15),-.2));G.lineTo(x,y-a*44*Math.cos(d*.75-t*2))}G.strokeStyle=k[2];G.lineWidth=3;G.stroke()});
 [[50,'50일','0.31','0.00'],[100,'100일','0.27','']].forEach(function(m){var x=x0+(x1-x0)*m[0]/D;if(u*D<m[0])return;Ln(x,24,x,236,C.m,1,[4,4]);T(m[1],x,14,14,C.m,'center',1);R(x-25,28,50,24,C.w,6,C.b);T(m[2],x,41,15,C.b,'center',1);if(m[3]){R(x-25,210,50,24,C.w,6,C.p);T(m[3],x,223,15,C.p,'center',1)}});
 Im('sia_e08',W*.25,H-2,76);Im('x2_e04',W*.6,H-2,64,t>6.5?hop(t):0);Im('x3_e01',W*.8,H-2,62)}};
/* 1-4 메모 */
SC['1_4']={d:12,c:[[0,'새 숫자가 올 때마다 옛 메모의 0.9와 새 값의 0.1을 섞어요.'],[4,'어제 값은 메모의 10%를 차지해요. 10일 전 값은 3.9%로 줄고요.'],[8,'50일 전 값은 0.06%뿐이에요. 지운 적은 없는데 흐려졌어요.']],f:function(t){
 var n=50,x0=20,bw=(W-40)/n,by=214,s=(t*2.2)%1;T('옛날',x0,by+18,14,C.m);T('오늘',W-20,by+18,14,C.m,'right');
 for(var k=1;k<=n;k++){var h=150*Math.pow(.9,k-1),x=W-20-k*bw;A(L(t,0,1.5),function(){R(x+1,by-h,bw-2,h,k===1?C.a:k===10?C.b:C.f,2,k===1||k===10?null:C.l)})}
 var xk=function(k){return W-20-(k-.5)*bw};Ln(16,by,W-16,by,C.m,2);
 if(t>4){T('1일 전 10%',W-24,48,16,C.a,'right',1);T('10일 전 3.9%',xk(10)-4,by-150*Math.pow(.9,9)-16,16,C.b,'center',1)}if(t>8){R(x0-2,by-44,112,26,C.w,6,C.r);T('50일 전 0.06%',x0+54,by-31,14,C.r,'center',1)}
 P(mix(W*.5,W*.5,s),H-70,64,50,C.y,0,C.a);T('메모',W*.5+32,H-45,16,C.a,'center',1);Im('moa_e07',W*.5-46,H-2,78);Im('x1_e01',W*.18,H-2,62);Im('x2_e09',W*.85,H-2,62,t>8?hop(t):0)}};
/* 1-5 지우개와 펜 */
SC['1_5']={d:13,c:[[0,'두 메모장에 똑같이 10을 적고 잡음 속에서 한 자리씩 나아가요.'],[4,'위는 지우개 1, 펜 0. 옛 메모를 그대로 두고 잡음을 적지 않아요.'],[9,'50개 자리 뒤, 위는 10 그대로이고 지우개 0.9인 아래는 0.06만 남았어요.']],f:function(t){
 var n=Math.round(mix(0,50,L(t,1,10.5))),r=rnd(3);[['지우개 1 · 펜 0',66,10,C.g],['지우개 0.9 · 펜 0',172,10*Math.pow(.9,Math.max(0,n-1)),C.r]].forEach(function(k){var y=k[1],x=mix(40,W-76,n/50);T(k[0],20,y-46,16,k[3],'left',1);Ln(20,y+30,W-20,y+30,C.l,3);
  for(var i=0;i<9;i++){var q=(t*.35+r())%1;A(.55*(1-q),function(){T('잡음',x+70+q*60-130*r(),y-40+r()*66,12,C.m,'center')})}
  R(x-32,y-24,72,48,C.w,8,k[3]);T(k[2]>=1?k[2].toFixed(k[2]===10?0:1):k[2].toFixed(2),x+4,y,22,k[3],'center',1)});
 T(n+'개 자리째',W/2,226,16,C.i,'center',1);Im('sia_e12',W*.16,H-2,74);Im('moa_e04',W*.84,H-2,74);Im('x3_e15',W*.5,H-2,60,hop(t))}};
/* 1-6 성적표 */
SC['1_6']={d:10,c:[[0,'같은 기억 방식들을 두 기록에서 겨뤄 봤어요. 빗나간 크기라서 짧을수록 좋아요.'],[3.5,'매출 기록의 1등은 요일 평균표 + 어제 하나예요.'],[6.5,'강 A로 바꾸니 1등이 20일 창으로 바뀌어요. 기록이 승자를 정합니다.']],f:function(t){
 [['매출 기록','요일 평균표 + 어제','2.51만 원',0,C.a,2.51],['강 A','20일 창','2.29cm',3.5,C.b,2.29],['','메모 세 자리','2.31cm',4.5,C.m,2.31]].forEach(function(k,i){var y=[52,138,190][i],u=L(t,k[3],k[3]+1.5),w=(W-(N()?110:150))*k[5]/2.6*.82;if(k[0])T(k[0],20,y-30,16,C.i,'left',1);R(20,y-15,w*u,34,k[4],8);if(u>.6){T(k[1],32,y+2,N()?14:17,C.w,'left',1);T(k[2],28+w*u+6,y+2,N()?14:18,k[4],'left',1);if(i<2)T('1등',W-14,y-30,16,k[4],'right',1)}});
 Im('moa_e12',W*.2,H-2,76,t>6.5?hop(t):0);Im('sia_e16',W*.45,H-2,76);Im('x3_e16',W*.66,H-2,62);Im('x2_e04',W*.86,H-2,62)}};
/* 2-1 다시 읽기 */
SC['2_1']={d:12,c:[[0,'한 번 말할 때마다 40조각씩 늘어요. 모델은 매번 처음부터 다시 읽습니다.'],[5,'열 번째 요청에는 400조각, 서른 번째에는 1,200조각을 읽어요.'],[9,'서른 번 동안 읽은 것을 다 더하면 18,600조각이에요.']],f:function(t){
 var n=Math.max(1,Math.round(mix(1,30,L(t,.5,9)))),q=(t*1.1)%1,bw=(W-160)/30;T(n+'번째 요청',20,24,18,C.i,'left',1);
 for(var i=0;i<n;i++)R(20+i*bw,48,bw-2,46,i===n-1?C.a:'#bcd3f5',3);var rx=20+q*n*bw;Ln(rx,42,rx,100,C.g,4);T('읽는 중 →',cl(rx,40,W-170),114,14,C.g,'center',1);
 R(W-118,48,104,54,C.w,12,C.g);T('모델',W-66,75,18,C.g,'center',1);
 T('이번에 읽는 글',20,150,15,C.m);T(fmt(n*40)+'조각',20,178,24,C.b,'left',1);T('지금까지 읽은 글',W*.5,150,15,C.m);T(fmt(40*n*(n+1)/2)+'조각',W*.5,178,24,C.r,'left',1);
 Im('sia_e04',W*.18,H-2,78);Im('moa_e08',W*.42,H-2,78);Im('x1_e15',W*.66,H-2,64);Im('x3_e04',W*.86,H-2,64,t>9?hop(t):0)}};
/* 2-2 쌍 */
SC['2_2']={d:11,c:[[0,'창 안의 조각은 서로 하나하나 견줘야 해요. 그 수를 네모 넓이로 그렸어요.'],[4,'글을 1,000조각에서 3,600조각으로 늘려요. 3.6배예요.'],[7.5,'견줄 쌍은 100만에서 1,296만으로, 약 13배가 됩니다.']],f:function(t){
 var u=L(t,3,8),n=mix(1000,3600,u),s=mix(52,187,u),x=N()?W-196:W*.5,y=20;R(x,y,s,s,'#dbe8fb',0,C.b);var k=Math.round(n/200);for(var i=1;i<k;i++){Ln(x+s*i/k,y,x+s*i/k,y+s,'#a9c6f0',1);Ln(x,y+s*i/k,x+s,y+s*i/k,'#a9c6f0',1)}R(x,y,52,52,null,0,C.a);
 T('글',20,40,15,C.m);T(fmt(n)+'조각',20,68,23,C.a,'left',1);T((n/1000).toFixed(1)+'배',20,94,17,C.a,'left',1);T('견줄 쌍',20,132,15,C.m);T(fmt(n*n/1e4)+'만 쌍',20,160,N()?20:23,C.b,'left',1);T(Math.round(n*n/1e6)+'배',20,186,17,C.b,'left',1);
 Im(u>.8?'moa_e24':'moa_e13',W*.14,H-2,78);Im('sia_e07',W*.38,H-2,78);Im('x2_e13',W*.64,H-2,62);Im('x1_e24',W*.86,H-2,62,u>.8?hop(t):0)}};
/* 2-3 서랍 셋 */
SC['2_3']={d:12,c:[[0,'기억은 세 곳에 있어요. 모델 속, 창 안, 그리고 바깥 서랍이에요.'],[3,'거래처가 바뀌었어요. 바깥 서랍은 그 자리에서 새 쪽지로 고칩니다.'],[6,'모델 속 숫자는 다시 학습할 때까지 옛 거래처를 말해요.'],[9.5,'다시 학습하고 나서야 모델 속도 새것이 됩니다.']],f:function(t){
 var w=(W-56)/3,bx=L(t,3,4),ml=t>9.5;[['모델 속',ml?'새 거래처':'옛 거래처',ml?C.g:(t>3?C.r:C.m)],['창 안',t>3?'새 거래처':'옛 거래처',t>3?C.g:C.m],['바깥 서랍',t>3?'새 거래처':'옛 거래처',t>3?C.g:C.m]].forEach(function(k,i){var x=14+i*(w+14);R(x,26,w,172,C.f,12,C.l);T(k[0],x+w/2,46,N()?15:18,C.i,'center',1);P(x+w*.1,72,w*.8,50,C.w,0,k[2]);T(k[1],x+w/2,97,N()?13:17,k[2],'center',1);T((N()?['다시 학습해야','새로 넣어 줘야','바로 고침']:['다시 학습해야 바뀜','새로 넣어 줘야 바뀜','바로 고침'])[i],x+w/2,150,N()?13:14,C.m,'center');if(i===0&&t>6&&!ml)T('낡은 답',x+w/2,178,16,C.r,'center',1);if(i===0&&ml)T('다시 학습 끝',x+w/2,178,N()?13:16,C.g,'center',1)});
 if(t>3&&t<6)A(1-L(t,5,6),function(){Ar(W-40,214,W-60,126,C.g,4)});Im('sia_e08',W*.16,H-2,76);Im('moa_e01',W*.84,H-2,76,t>3&&t<5?hop(t):0);Im('x3_e01',W*.4,H-2,62);Im('x2_e16',W*.6,H-2,62)}};
/* 2-4 거듭 요약 */
SC['2_4']={d:12,c:[[0,'첫날의 말을 적은 종이예요. 한 번 요약할 때마다 80%만 남는다고 쳐요.'],[4,'세 번 요약하면 0.51, 절반쯤 남아요.'],[8,'여섯 번이면 0.26이에요. 넷 중 셋은 사라졌어요.']],f:function(t){
 var k=cl(Math.floor((t-.6)/1.5),0,6),keep=Math.pow(.8,k),tot=50,show=Math.round(tot*keep),cw=Math.min(300,W*.56),x=20,y=18;R(x,y,cw,200,C.w,8,C.l);var r=rnd(5),o=[];for(var i=0;i<tot;i++)o.push([r(),i]);o.sort(function(a,b){return a[0]-b[0]});var on={};o.slice(0,show).forEach(function(q){on[q[1]]=1});
 for(i=0;i<tot;i++){var c=i%5,q=Math.floor(i/5);R(x+14+c*(cw-28)/5,y+14+q*18,(cw-28)/5-6,9,on[i]?C.b:C.f,3)}
 var X=x+cw+18;T('요약 '+k+'번',X,50,20,C.i,'left',1);T('남은 내용',X,96,15,C.m);T(keep.toFixed(2),X,130,36,keep<.5?C.r:C.b,'left',1);R(X,160,W-X-16,14,C.f,7);R(X,160,(W-X-16)*keep,14,keep<.5?C.r:C.b,7);
 Im(k>4?'moa_e02':'moa_e13',W*.18,H-2,78);Im('sia_e09',W*.42,H-2,78);Im(k>4?'x1_e02':'x1_e13',W*.66,H-2,62);Im('x3_e04',W*.86,H-2,62)}};
/* 2-5 찾기 */
SC['2_5']={d:13,c:[[0,'서랍에 쪽지가 열두 장 있어요. 적힌 말과 다른 말로 물어볼게요.'],[2.5,'같은 낱말이 있는지로 찾으면 한 장도 걸리지 않아요. 10개 중 0개예요.'],[7.5,'뜻이 가까운 쪽지를 찾으면 말이 달라도 찾아요. 10개 중 10개예요.']],f:function(t){
 var cw=(W-40)/6,mean=t>7.5;for(var i=0;i<12;i++){var x=20+(i%6)*cw,y=70+Math.floor(i/6)*68,hit=mean&&i===8&&t>9,sc=!mean&&t>2.5&&Math.floor((t-2.5)*3)%12===i;P(x+4,y-(hit?8:0),cw-10,54,hit?'#dff5ea':sc?'#fde7e5':C.w,4,hit?C.g:sc?C.r:C.l)}
 var qx=mix(W/2,20+2.5*cw,L(t,8,9.2));var qh=N()?54:82;R(W/2-qh,10,qh*2,36,C.y,18,C.a);T(N()?'다른 말 질문':'다른 말로 질문',W/2,28,N()?14:16,C.i,'center',1);if(mean){A(L(t,7.5,8.5),function(){Ar(W/2,48,mix(W/2,qx,1),mix(60,128,L(t,8,9.2)),C.g,4)})}
 T(mean?'뜻으로 찾기':'낱말로 찾기',20,28,N()?13:17,mean?C.g:C.r,'left',1);if(t>5)T(mean?(t>9.5?'10 / 10':''):'0 / 10',W-20,28,N()?17:22,mean?C.g:C.r,'right',1);
 Im(mean?'sia_e01':'sia_e09',W*.16,H-2,76);Im('moa_e12',W*.4,H-2,76,t>9.5?hop(t):0);Im('x1_e04',W*.64,H-2,62);Im('x3_e01',W*.85,H-2,62)}};
/* 2-6 읽는 양 */
SC['2_6']={d:10,c:[[0,'요청 하나에 읽는 글의 양을 방법마다 견줘요.'],[4,'전부 넣으면 3,600조각, 요약하며 가면 720조각이에요.'],[6.5,'섞어 쓰기는 660조각, 꺼내 읽기만 쓰면 60조각이에요. 대신 잘 찾아야 해요.']],f:function(t){
 [['전부 넣기',3600,C.b],['요약하며 가기',720,C.p],['섞어 쓰기',660,C.g],['꺼내 읽기',60,C.a]].forEach(function(k,i){var y=32+i*50,u=L(t,i*1.5,i*1.5+1.6),x=N()?112:156,w=(W-x-(N()?58:80))*k[1]/3600;T(k[0],14,y,N()?13.5:17,C.i,'left',1);R(x,y-15,Math.max(3,w)*u,30,k[2],6);if(u>.5)T(fmt(k[1]*u),x+w*u+8,y,N()?14:18,k[2],'left',1)});
 T('단위: 조각',W-14,226,13,C.m,'right');Im('moa_e07',W*.18,H-2,76);Im('sia_e10',W*.42,H-2,76);Im('x2_e16',W*.66,H-2,62);Im('x1_e01',W*.86,H-2,62,t>6.5?hop(t):0)}};
/* 3-1 고르기 */
SC['3_1']={d:13,c:[[0,'한 달 대화 120문장 가운데 쓸모 있는 말은 12개뿐이에요.'],[4,'쓸모 있는 말을 사실, 경험, 하는 법으로 나눠 담아요.'],[9,'나머지 108개는 적지 않고 흘려보내요. 그래야 나중에 찾기 쉬워요.']],f:function(t){
 var r=rnd(9),bw=(W-60)/3,cs=[C.b,C.a,C.g],nm=['사실','경험','하는 법'],cnt=[0,0,0];for(var b=0;b<3;b++){R(15+b*(bw+15),166,bw,54,C.w,10,cs[b])}
 for(var i=0;i<120;i++){var use=i%10===4,st=i*.075,u=cl((t-st)/2.4,0,1),x=20+r()*(W-40),y0=-10;if(u<=0)continue;if(use){var k=Math.floor(i/10)%3,j=Math.floor(i/30),X=15+k*(bw+15)+bw-(N()?10:20)-j*(N()?10:15);if(u>=1)cnt[k]++;O(mix(x,X,u*u),mix(y0,N()?209:193,u),N()?4:6,cs[k])}else A(1-u,function(){O(x,mix(0,150,u),4,C.l)})}
 for(b=0;b<3;b++)T(nm[b],15+b*(bw+15)+12,N()?186:193,N()?14:18,cs[b],'left',1);T('적은 쪽지 '+(cnt[0]+cnt[1]+cnt[2])+'장',W/2,148,16,C.i,'center',1);
 Im('sia_e07',W*.16,H-2,74);Im('moa_e09',W*.4,H-2,74);Im('x2_e13',W*.64,H-2,62);Im('x3_e15',W*.85,H-2,62,hop(t))}};
/* 3-2 언제 적나 */
SC['3_2']={d:12,c:[[0,'위는 대화 중에 적기, 아래는 대화가 끝난 뒤에 적기예요.'],[4,'대화 중에 적으면 한 번 주고받을 때마다 1.5초씩 더 기다려요.'],[8,'열 번이면 15초예요. 끝나고 적으면 기다림은 0초지만, 바로 다음 대화가 모를 수 있어요.']],f:function(t){
 var k=Math.min(10,Math.floor(L(t,.5,8.5)*10.01)),x0=20,w=(W-40)/10;[['대화 중에 적기',64,C.a],['대화 뒤에 적기',160,C.b]].forEach(function(q,j){T(q[0],20,q[1]-34,17,q[2],'left',1);for(var i=0;i<10;i++){var on=i<k;R(x0+i*w+1,q[1]-14,w*(j?.9:.58),30,on?'#dbe8fb':C.f,5);if(!j)R(x0+i*w+1+w*.6,q[1]-14,w*.32,30,on?C.a:C.f,5)}T(j?'기다림 0초':'기다림 +'+(k*1.5).toFixed(1)+'초',W-20,q[1]-34,17,j?C.g:C.r,'right',1)});
 if(t>9){A(L(t,9,10),function(){R(W*.5-90,186,180,30,C.b,8);T('끝난 뒤 몰아서 적기',W*.5,203,15,C.w,'center',1)})}
 Im(t<8?'moa_e17':'moa_e04',W*.16,H-2,76);Im('sia_e08',W*.4,H-2,76);Im('x3_e01',W*.64,H-2,62);Im('x2_e09',W*.85,H-2,62)}};
/* 3-3 돌보기 */
SC['3_3']={d:12,c:[[0,'서랍 두 개가 있어요. 하나는 쌓기만 하고, 하나는 낡은 쪽지에 표시를 해요.'],[5,'쌓기만 한 서랍은 12주 뒤 정답이 70%로 떨어져요.'],[9,'20주 뒤에는 50%예요. 표시해 둔 서랍은 계속 100%입니다.']],n:'본문의 설명용 모형에서 계산한 값입니다.',f:function(t){
 var x0=48,x1=W-20,y0=24,y1=196,wk=20*L(t,.8,10),X=function(w){return x0+(x1-x0)*w/20},Y=function(p){return y1-(y1-y0)*(p-40)/60};[50,70,100].forEach(function(p){Ln(x0,Y(p),x1,Y(p),C.l,1,[4,4]);T(p+'%',x0-6,Y(p),13,C.m,'right')});[0,12,20].forEach(function(w){T(w+'주',X(w),y1+16,14,C.m,w?'center':'left')});
 Ln(X(0),Y(100),X(wk),Y(100),C.g,5);Ln(X(0),Y(100),X(wk),Y(100-2.5*wk),C.r,5);O(X(wk),Y(100),8,C.g);O(X(wk),Y(100-2.5*wk),8,C.r);T('표시해 둔 서랍',X(10),Y(100)+20,15,C.g,'center',1);T('쌓기만 한 서랍',X(N()?6:5),Y(64),15,C.r,'center',1);T(Math.round(100-2.5*wk)+'%',cl(X(wk),60,W-34),Y(100-2.5*wk)-20,20,C.r,'center',1);
 Im('sia_e12',W*.16,H-2,74);Im(t>9?'moa_e10':'moa_e09',W*.4,H-2,74);Im('x2_e04',W*.64,H-2,60);Im('x3_e09',W*.85,H-2,60)}};
/* 3-4 16개 */
SC['3_4']={d:12,c:[[0,'서랍 안 문서 조각은 67,385개예요. (논문의 한 시험, 저자 보고값)'],[3,'질문을 먼저 읽은 기억 토큰 16개가 문서 전체를 훑어요.'],[8,'모델은 문서 대신 이 16개와 질문만 받습니다.']],f:function(t){
 var r=rnd(4),gx=W*.5,gs=N()?22:30,q=L(t,2.5,8);for(var i=0;i<150;i++){var x=16+r()*W*.28,y=46+r()*150,k=i%16,X=gx+(k%4)*gs,Y=66+Math.floor(k/4)*gs,ph=(t*.45+r())%1;R(x,y,6,8,C.l,1);if(t>3&&t<9)A((1-Math.abs(ph-.5)*2)*.8,function(){O(mix(x,X,ph),mix(y,Y,ph),2.5,C.g)})}
 for(i=0;i<16;i++)O(gx+(i%4)*gs,66+Math.floor(i/4)*gs,gs*.4,q*16>i?C.g:C.f,C.g);T('문서 67,385조각',16,24,N()?13:17,C.m,'left',1);T('기억 토큰 16개',gx+gs*1.5,24,N()?13:17,C.g,'center',1);
 var mx=W-(N()?74:130);A(L(t,8,9),function(){Ar(gx+gs*3.7,66+gs*1.5,mx-6,66+gs*1.5,C.g,4)});R(mx,66+gs*1.5-30,N()?64:112,60,C.w,12,t>8?C.g:C.l);T('모델',mx+(N()?32:56),66+gs*1.5,18,t>8?C.g:C.m,'center',1);
 Im('moa_e19',W*.16,H-2,76,t>8?hop(t):0);Im('sia_e09',W*.4,H-2,76);Im('x1_e04',W*.64,H-2,62);Im('x2_e01',W*.85,H-2,62)}};
/* 3-5 미로: 실제로 한 판을 돌린 걸음 */
var MZ=(function(){var n=6,r=rnd(21),D=[[1,0],[-1,0],[0,1],[0,-1]],E={},se={'0,0':1},st=[[0,0]];function k(a){return a[0]+','+a[1]}while(st.length){var c=st[st.length-1],nb=D.map(function(d){return[c[0]+d[0],c[1]+d[1]]}).filter(function(q){return q[0]>=0&&q[1]>=0&&q[0]<n&&q[1]<n&&!se[k(q)]});if(!nb.length){st.pop();continue}var q=nb[Math.floor(r()*nb.length)];(E[k(c)]=E[k(c)]||[]).push(q);(E[k(q)]=E[k(q)]||[]).push(c);se[k(q)]=1;st.push(q)}
 var goal=[4,3];function run(mem){var p=[0,0],path=[p],vis={'0,0':1},back=[];for(var i=0;i<50&&k(p)!==k(goal);i++){var o=E[k(p)],nx;if(mem){var f=o.filter(function(q){return!vis[k(q)]});if(f.length){back.push(p);nx=f[Math.floor(r()*f.length)]}else nx=back.pop()}else nx=o[Math.floor(r()*o.length)];p=nx;vis[k(p)]=1;path.push(p)}return path}
 return{n:n,E:E,goal:goal,a:run(0),b:run(1),k:k}})();
SC['3_5']={d:14,c:[[0,'똑같은 미로예요. 왼쪽은 기억 없이, 오른쪽은 가 본 방을 적으며 걸어요.'],[5,'기억이 없으면 이미 온 방을 또 지나가요.'],[10,'200판을 돌리면 50턴 안에 찾은 비율이 27.5% 대 95.5%예요.']],n:'그림은 방 36개 미로에서 돌린 한 판의 예이고, 비율은 본문의 200판 실험값입니다.',f:function(t){
 var n=MZ.n,cs=Math.min(31,(W/2-26)/n),step=Math.floor(t*4.2);[[MZ.a,W*.25,'기억 없음',C.r,'x1'],[MZ.b,W*.75,'가 본 방 기억',C.g,'x3']].forEach(function(k){var x0=k[1]-n*cs/2,y0=34,i=Math.min(step,k[0].length-1),X=function(c){return x0+c[0]*cs+cs/2},Y=function(c){return y0+c[1]*cs+cs/2};T(k[2],k[1],18,N()?14:17,k[3],'center',1);R(x0-3,y0-3,n*cs+6,n*cs+6,C.i,6);
  Object.keys(MZ.E).forEach(function(s){var c=s.split(',').map(Number);MZ.E[s].forEach(function(q){Ln(X(c),Y(c),X(q),Y(q),C.w,cs*.66)});R(X(c)-cs*.33,Y(c)-cs*.33,cs*.66,cs*.66,C.w)});var cn={};for(var j=0;j<=i;j++){var q=MZ.k(k[0][j]);cn[q]=(cn[q]||0)+1}Object.keys(cn).forEach(function(s){var c=s.split(',').map(Number);A(Math.min(.85,.22*cn[s]),function(){R(X(c)-cs*.33,Y(c)-cs*.33,cs*.66,cs*.66,k[3])})});T('★',X(MZ.goal),Y(MZ.goal),cs*.7,C.a,'center',1);Im(k[4]+(i===k[0].length-1&&MZ.k(k[0][i])===MZ.k(MZ.goal)?'_e01':'_e13'),X(k[0][i]),Y(k[0][i])+cs*.48,cs*.98);
  var ok=i===k[0].length-1&&MZ.k(k[0][i])===MZ.k(MZ.goal);T(ok?i+'턴 만에 도착':i>=50?'50턴, 못 찾음':i+'턴째',k[1],y0+n*cs+20,N()?14:17,ok?C.g:k[3],'center',1)});
 Im('sia_e07',W*.14,H-2,72);Im('moa_e12',W*.86,H-2,72,t>10?hop(t):0);if(t>10)A(L(t,10,11),function(){T('27.5%',W*.34,H-34,N()?18:24,C.r,'center',1);T('대',W*.5,H-34,16,C.m,'center');T('95.5%',W*.66,H-34,N()?18:24,C.g,'center',1)})}};
/* 3-6 네 층 */
SC['3_6']={d:12,c:[[0,'기억을 한 가지로 해결하지 않고 층층이 쌓아요.'],[3,'최근 대화는 원문 그대로, 중요한 값은 요점으로 적어요.'],[6,'오래된 것은 찾아서 꺼내고, 낡은 것은 표시해 둬요.'],[9,'네 층을 다 켜면 760조각만 읽고 열두 질문을 모두 맞혀요. (설명용 모형)']],f:function(t){
 [['최근 대화 원문',C.b],['요점 적어 두기',C.a],['필요할 때 꺼내 읽기',C.g],['낡은 기억 돌보기',C.v]].forEach(function(k,i){var u=L(t,.5+i*2,1.5+i*2),w=Math.min(W-40,460)-i*34,x=W/2-w/2,y=170-i*44;if(!u)return;A(u,function(){R(x,y-(1-u)*50,w,38,k[1],9);T(k[0],W/2,y+19-(1-u)*50,N()?15:18,C.w,'center',1)})});
 if(t>9)A(L(t,9,10),function(){T('760조각 · 12문제 모두 정답',W/2,20,N()?15:19,C.g,'center',1)});Im('moa_e01',W*.14,H-2,76,t>9?hop(t,1):0);Im('sia_e01',W*.86,H-2,76,t>9?hop(t):0);Im('x1_e01',W*.34,H-2,62,t>9?hop(t,2):0);Im('x2_e16',W*.5,H-2,62);Im('x3_e01',W*.66,H-2,62,t>9?hop(t,3):0)}};
/* 스웜 구조 셋 */
SC.swarm={d:15,c:[[0,'공용 게시판: 워커가 게시판에 올리고, 서로에게 바로 쪽지를 보내요.'],[5,'떨어진 워커: 저마다 따로 일하고, 결과는 지휘자에게만 보내요.'],[10,'동적 작업흐름: 지휘자가 짠 프로그램이 워커를 불렀다가 끝나면 내보내요.']],n:'원문의 세 구조를 단순하게 그린 그림입니다. 워커 수는 실제와 다릅니다.',f:function(t){
 var m=Math.floor(t/5)%3,s=t%5,cx=W/2,nm=['공용 게시판','떨어진 워커','동적 작업흐름'];for(var i=0;i<3;i++){var tw=(W-40)/3;R(14+i*(tw+6),8,tw,30,i===m?C.g:C.f,15);T(nm[i],14+i*(tw+6)+tw/2,23,N()?12.5:16,i===m?C.w:C.m,'center',1)}
 var ws=[['sia_e07',.14],['moa_e07',.38],['x1_e13',.62],['x2_e13',.86]],wy=H-10,top=92;function pk(x,y,X,Y,p,c){p=p%1;if(p<0)p+=1;A(Math.sin(p*Math.PI),function(){R(mix(x,X,p)-8,mix(y,Y,p)-6,16,12,c,2);})}
 if(m===0){R(cx-110,62,220,64,C.w,8,C.a);T('공용 게시판',cx,76,14,C.a,'center',1);for(i=0;i<Math.min(8,Math.floor(s*2.2)+1);i++)P(cx-98+i*25,90,20,26,C.y,2,C.a);ws.forEach(function(w,j){Im(w[0],W*w[1],wy,76);pk(W*w[1],wy-84,cx-80+j*50,120,s*.6+j*.25,C.a);if(j<3){Ln(W*w[1]+34,wy-34,W*ws[j+1][1]-34,wy-34,C.g,3,[5,5]);pk(W*w[1]+34,wy-34,W*ws[j+1][1]-34,wy-34,(j%2?1:-1)*s*.7+j*.3,C.g)}})}
 else{Im('doc_e07',cx,136,86);T('지휘자',cx+66,70,15,C.i,'left',1);ws.forEach(function(w,j){var X=W*w[1];if(m===1){R(X-W*.1,wy-88,W*.2,92,null,10,C.l);Im(w[0],X,wy,74);Ln(X,wy-92,cx,142,C.l,2,[4,4]);pk(X,wy-92,cx,142,s*.45+j*.25,C.b)}else{var wave=s<2.5?0:1,on=(j%2===wave),u=on?L(s%2.5,0,.5)*(1-L(s%2.5,2,2.5)):0;Ln(cx,142,X,wy-92,C.l,2,[4,4]);A(u,function(){Im(w[0],X,wy,74);pk(cx,142,X,wy-92,cl((s%2.5)/.8,0,1),C.v);pk(X,wy-92,cx,142,cl((s%2.5-1.3)/.8,0,1),C.v)});if(u<.1)A(.5,function(){O(X,wy-34,18,null,C.l)})}});if(m===2){R(cx-158,62,96,58,C.i,8);['1. 부르기','2. 모으기'].forEach(function(q,j){T(q,cx-148,80+j*22,13,(s<2.5?0:1)===j?'#ffd978':'#cfd6de','left',1)})}}}};
/* 나눠 읽기 */
SC.split={d:10,c:[[0,'1,000조각을 창 하나에 넣으면 견줄 쌍이 100만 쌍이에요.'],[4,'200조각씩 다섯이 나눠 읽으면 한 명이 4만 쌍, 모두 20만 쌍이에요.'],[7,'대신 읽은 것을 서로 전하는 일이 새로 생겨요. 그 값은 여기 넣지 않았어요.']],f:function(t){
 var u=L(t,3,5),s=150,x=W/2-s/2,y=30,ss=30,names=['sia_e07','moa_e07','x1_e13','x2_e13','x3_e13'];A(1-u,function(){R(x,y,s,s,'#dbe8fb',4,C.b);T('1,000 × 1,000',W/2,y+62,16,C.b,'center',1);T('100만 쌍',W/2,y+90,20,C.b,'center',1)});
 for(var i=0;i<5;i++){var X=W*(.1+i*.2);A(u,function(){R(mix(W/2,X,u)-ss,96,ss*2,ss*2,'#dff5ea',4,C.g);T('4만',mix(W/2,X,u),126,N()?15:18,C.g,'center',1)});Im(names[i],X,H-2,i<2?76:64);if(t>7&&i<4){var p=(t*.8+i*.3)%1;Ln(X+26,H-50,X+W*.2-26,H-50,C.a,2,[4,4]);A(Math.sin(p*3.14),function(){R(mix(X+26,X+W*.2-26,p)-7,H-56,14,11,C.a,2)})}}
 if(u>.5)T('4만 × 5 = 모두 20만 쌍',W/2,50,N()?17:21,C.g,'center',1)}};
var LIVE=[];
function init(c){var sc=SC[c.getAttribute('data-scene')];if(!sc)return;BASE=c.getAttribute('data-cast')||BASE;var box=c.closest('.ls'),btn=box.querySelector('button'),rg=box.querySelector('input'),cap=box.querySelector('.ls-cap'),s={on:false,t:0,last:0,ci:-1,vis:false},red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;s.want=!red;rg.max=sc.d;rg.step=.05;
 s.paint=function(){var cw=c.clientWidth||700;W=cw<560?380:760;H=320;S=cw/W;var d=Math.min(2,window.devicePixelRatio||1);var pw=Math.round(cw*d),ph=Math.round(H*S*d);if(c.width!==pw||c.height!==ph){c.width=pw;c.height=ph;c.style.height=H*S+'px'}G=c.getContext('2d');G.setTransform(S*d,0,0,S*d,0,0);G.clearRect(0,0,W,H);sc.f(s.t);var i=0;sc.c.forEach(function(q,j){if(s.t>=q[0])i=j});if(i!==s.ci){s.ci=i;cap.textContent=tr(sc.c[i][1])}};
 function lab(){btn.textContent=tr(s.want?'멈추기':'움직이기');btn.setAttribute('aria-pressed',s.want?'true':'false')}
 function fr(n){if(!s.on)return;s.t+=Math.min(.1,(n-s.last)/1000);s.last=n;if(s.t>sc.d+1.5)s.t=0;var k=s.t;s.t=Math.min(s.t,sc.d-.01);s.paint();s.t=k;rg.value=Math.min(k,sc.d);requestAnimationFrame(fr)}
 s.sync=function(){var go=s.want&&s.vis&&!document.hidden;if(go&&!s.on){s.on=true;s.last=performance.now();requestAnimationFrame(fr)}else if(!go)s.on=false};
 btn.addEventListener('click',function(){s.want=!s.want;lab();s.sync()});rg.addEventListener('input',function(){s.want=false;lab();s.sync();s.t=Math.min(+rg.value,sc.d-.01);s.paint()});
 if(window.IntersectionObserver)new IntersectionObserver(function(e){s.vis=e[0].isIntersecting;s.sync()},{threshold:.15}).observe(c);else s.vis=true;document.addEventListener('visibilitychange',s.sync);window.addEventListener('resize',s.paint);LIVE.push(s);if(red)s.t=sc.d-.01;lab();s.paint();c._s=s;if(document.fonts&&document.fonts.ready)document.fonts.ready.then(s.paint);s.sync()}
function go(){document.querySelectorAll('canvas[data-scene]').forEach(init)}
window.LabScenes=SC;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
