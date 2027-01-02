((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,F,B={
dwn(){return new B.DI(null)},
DI:function DI(d){this.a=d},
aFT:function aFT(){var _=this
_.x=_.w=null
_.d=$
_.c=_.a=null},
bOE:function bOE(){},
bOF:function bOF(){},
bOG:function bOG(d){this.a=d},
bOH:function bOH(d){this.a=d},
bOI:function bOI(d){this.a=d},
bOJ:function bOJ(){},
bOK:function bOK(d,e){this.a=d
this.b=e},
bOL:function bOL(d){this.a=d},
bOD:function bOD(d,e){this.a=d
this.b=e},
bOM:function bOM(d){this.a=d},
bOC:function bOC(d,e){this.a=d
this.b=e},
cN9(d,e){var x=0,w=A.n(y.f),v,u,t,s,r
var $async$cN9=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=$.Rk()
s=y.p
r=e.a_(0,t.gaZ(),s).x
if(r==null){x=1
break}x=3
return A.d(E.dlK(d),$async$cN9)
case 3:u=g
if(u==null){x=1
break}e.a_(0,t.gaZ(),s).Mw(new E.hw("",r,u.a,u.b,!1,u.c,null,null,null,C.a6))
case 1:return A.l(v,w)}})
return A.m($async$cN9,w)}},D,E,G
A=c[0]
C=c[2]
F=c[77]
B=a.updateHolder(c[44],B)
D=c[207]
E=c[82]
G=c[92]
B.DI.prototype={
P(){return new B.aFT()}}
B.aFT.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gR().F($.Rk(),y.h).b,h=A.a8(i).i("a6<1>"),g=A.W(new A.a6(i,new B.bOE(),h),h.i("z.E"))
i=A.a8(g)
x=new A.an(g,new B.bOF(),i.i("an<1,aa>")).fa(0)
h=new A.aa(Date.now(),0,!1)
w=A.bo(A.az(h),A.aj(h),A.aw(h))
v=k.w
if(v==null)if(x.v(0,w))v=w
else{h=A.W(x,A.v(x).c)
C.e.jY(h)
h=C.e.hl(h,new B.bOG(w),new B.bOH(w))
v=h}u=k.x
if(u==null)u=A.bo(A.az(v),A.aj(v),1)
i=i.i("a6<1>")
t=A.W(new A.a6(g,new B.bOI(v),i),i.i("z.E"))
C.e.ci(t,new B.bOJ())
s=["Seg","Ter","Qua","Qui","Sex","S\xe1b","Dom"][A.dT(v)-1]
i=C.iB[A.aj(v)-1]
h=y.e
r=A.a([new A.tC(new B.bOK(k,d),"Nova tarefa",j)],h)
i=G.ddx(s+", "+A.aw(v)+" de "+i.toLowerCase())
q=A.a([],h)
p=t.length
if(p===0)q.push(D.aI_)
else for(o=0;o<t.length;t.length===p||(0,A.J)(t),++o){n=t[o]
m=n.f
m.toString
m=A.f(C.f.aP(C.k.k(A.hb(m)),2,"0")+":"+C.f.aP(C.k.k(A.fX(m)),2,"0"),j,j,j,j,C.ep,j,j)
l=n.d
l=l.length===0?j:new A.eD(l,C.eb,j)
q.push(new A.k4(new A.bK(44,j,m,j),n.c,j,l,!1,j,!1,j))}return A.cq(j,C.cB,A.k3(C.dz,40,A.a([new A.pG(r,j),D.aIv,C.bg,new F.a6_(u,v,x,new B.bOL(k),new B.bOM(k),j),i,A.h9(q,0)],h),j,!0,!1),!0,j)}}
var z=a.updateTypes(["B(hw)","aa(hw)","u(hw,hw)"])
B.bOE.prototype={
$1(d){return d.f!=null},
$S:z+0}
B.bOF.prototype={
$1(d){var x=d.f
x.toString
return A.bo(A.az(x),A.aj(x),A.aw(x))},
$S:z+1}
B.bOG.prototype={
$1(d){return!d.f7(this.a)},
$S:99}
B.bOH.prototype={
$0(){return this.a},
$S:224}
B.bOI.prototype={
$1(d){var x=d.f
x.toString
return A.bo(A.az(x),A.aj(x),A.aw(x)).l(0,this.a)},
$S:z+0}
B.bOJ.prototype={
$2(d,e){var x,w=d.f
w.toString
x=e.f
x.toString
return w.bv(0,x)},
$S:z+2}
B.bOK.prototype={
$0(){return B.cN9(this.b,this.a.gR())},
$S:0}
B.bOL.prototype={
$1(d){var x=this.a
return x.p(new B.bOD(x,d))},
$S:127}
B.bOD.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.bOM.prototype={
$1(d){var x=this.a
return x.p(new B.bOC(x,d))},
$S:127}
B.bOC.prototype={
$0(){return this.a.x=this.b},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.DI,A.dI)
x(B.aFT,A.dA)
w(A.bz,[B.bOE,B.bOF,B.bOG,B.bOI,B.bOL,B.bOM])
w(A.bQ,[B.bOH,B.bOK,B.bOD,B.bOC])
x(B.bOJ,A.cy)})()
A.bD(b.typeUniverse,JSON.parse('{"DI":{"I":[],"e":[],"h":[]},"aFT":{"Y":["DI"]}}'))
var y={p:A.D("xj"),h:A.D("v7"),e:A.D("r<e>"),f:A.D("~")};(function constants(){D.aI_=new A.k4(null,"Sem compromissos neste dia.",null,null,!1,null,!1,null)
D.aIv=new A.jN("Calend\xe1rio","As reuni\xf5es e os prazos do vosso evento.",null)})()};
(a=>{a["XjNdGhTxwNCcbilSO37E74fFuBk="]=a.current})($__dart_deferred_initializers__);