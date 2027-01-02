((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dC4(d){return new B.a5i(d,null)},
d6s(d){var x,w=C.k.aO(new A.aa(Date.now(),0,!1).ce(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a5i:function a5i(d,e){this.d=d
this.a=e},
aKI:function aKI(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
cbL:function cbL(d,e){this.a=d
this.b=e},
cbM:function cbM(d,e){this.a=d
this.b=e},
cbN:function cbN(d){this.a=d},
cbQ:function cbQ(d){this.a=d},
cbR:function cbR(d){this.a=d},
cbS:function cbS(d){this.a=d},
cbT:function cbT(d){this.a=d},
cbP:function cbP(d,e){this.a=d
this.b=e},
cbU:function cbU(d,e,f){this.a=d
this.b=e
this.c=f},
cbV:function cbV(d,e){this.a=d
this.b=e},
cbO:function cbO(d,e){this.a=d
this.b=e},
aNi:function aNi(d,e,f){this.e=d
this.f=e
this.a=f},
aQc:function aQc(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cyT:function cyT(){},
cyM:function cyM(){},
cyN:function cyN(d,e){this.a=d
this.b=e},
cyO:function cyO(d,e){this.a=d
this.b=e},
cyP:function cyP(){},
cyQ:function cyQ(d){this.a=d},
cyR:function cyR(){},
cyS:function cyS(d){this.a=d},
aYb(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aYb=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.Q()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aG("review_join_request",A.S(["p_request",d,"p_approve",e],y.N,v),v),$async$aYb)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bi(0,A.S(["group_label",f],v,v)).U("id",u),$async$aYb)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aYb,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[250]
B=a.updateHolder(c[49],B)
D=c[326]
B.a5i.prototype={
O(){return new B.aKI(A.aN(y.N))}}
B.aKI.prototype={
Lx(d,e,f){return this.bii(d,e,f)},
bii(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$Lx=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.P(y.q).f
o=s.gR()
n=o.a0(0,$.hU().gaZ(),y.E)
s.p(new B.cbL(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aYb(d.a,e,r),$async$Lx)
case 6:o.ah($.Rp().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dwe(n,f),$async$Lx)
case 9:case 8:o=d.c
p.a3(A.c2(null,null,null,null,null,C.x,null,A.f(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.cbM(s,d))
p.a3(C.e3)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.cbN(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Lx,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gR(),f=g.F($.cE(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.lh
else{g=g.F($.Rp().$1(d),y.b)
g=g.gu(g)
x=g==null?E.lh:g}g=J.dy(x,new B.cbQ(i))
w=A.W(g,g.$ti.i("z.E"))
v=A.eD(new A.a6(w,new B.cbR(i),A.a8(w).i("a6<1>")))
if(v==null)v=A.eD(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.J)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.ik(f.gcw())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.e0,A.vz("Pedidos para entrar",e)],u)
if(t)e.push(new A.ct("Pedidos",h,A.a([A.TC(A.a([new A.fS("Ver convidados",new B.cbS(a0),!0,h)],u),C.fR,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aQc(v,i.y,i.z,new B.cbT(i),new B.cbU(i,v,d),new A.dq(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.J)(g),++s){r=g[s]
l=r.f
k=C.k.aO(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAF()
if((j==null?0:j)>0)l.push("traz "+A.p(r.gAF()))
o.push(new A.k5(new B.aNi(r,44,h),r.c,C.e.Y(l,", "),new A.qU("Ver",new B.cbV(i,r),!1,h),!1,h,!1,h))}t.push(new A.ct("Outros pedidos ("+q+")",h,A.a([A.h9(o,0)],u),16,h))}C.e.n(e,t)}return A.cq(h,C.cD,A.k4(C.dC,40,e,h,!0,!1),!0,h)}}
B.aNi.prototype={
ba(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.ph().$1(v),y.m)
x=v.gu(v)}v=x==null?null:x.d
return new A.ch(w.c,this.f,v,!1,!0,null)}}
B.aQc.prototype={
ba(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.ph().$1(a0),y.m)
x=a0.gu(a0)}a0=x==null
w=a0?e:x.gabf()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cyT()
t=d.gAF()
v=A.a1(22)
s=A.aX(C.bg,1)
r=d.c
q=y.p
r=A.a([A.c1(new A.ch(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.f(r,e,e,e,e,C.bY,C.a4,e)],q)
if(w.length!==0)r.push(A.f(w,e,e,e,e,C.J,C.a4,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a9C],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a9C],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.p(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ac,A.F(p,C.t,C.bH,C.j,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a8(a0)
n=o.c
m=A.cP(a0,0,A.df(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("bn<1>")
k=0
for(;;){j=new A.bn(a0,0,3,o)
j.cj(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.be(C.u,2,C.ai,-1)
j=a0[k]
l.push(new A.eG(k*22,e,e,e,e,e,A.x(e,new A.ch(j.b,28,j.c,!1,!0,e),C.o,e,e,new A.R(e,e,new A.dO(i,i,i,i),e,e,e,C.ar),e,e,e,e,e,e,e),e));++k}o=A.az(A.bu(C.an,l,C.x,C.ay,e),32,32+(m-1)*22)
n=A.cP(a0,0,A.df(2,"count",p),n)
n=new A.ao(n,new B.cyM(),n.$ti.i("ao<aQ.E,c>")).Y(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.dX,C.ac,A.F(A.a([o,C.a7,A.U(A.f("Em comum: "+n+a0,2,e,e,e,C.J,e,e),1)],q),C.t,C.h,C.j,0,e)],q))}a0=d.f
if(d.gawq()!=null){p=d.gawq()
p.toString
r.push(new A.j7(p+", "+B.d6s(a0),10,e))}else r.push(new A.j7(B.d6s(a0)[0].toUpperCase()+C.f.bB(B.d6s(a0),1),10,e))
r.push(C.V)
r.push(D.ceZ)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bDr[h]
o=p===g
n=o?$.aI:C.ag
o=o?C.u:C.y
a0.push(new A.fA(A.eX(C.F,A.f(g,e,e,e,e,new A.O(!0,o,e,e,e,e,14,C.D,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aL,new A.cA(n,e,e,e,C.ah),C.fO,e,38,e,C.ce,e),new B.cyN(f,g),g,e))}r.push(A.ey(C.bq,a0,C.o,C.bA,8,8))
if(!a1)r.push(new A.fS("Ver perfil",new B.cyO(a2,d),!0,e))
r.push(C.ac)
a0=f.r
a1=A.U(new A.fS("Recusar",a0?new B.cyP():new B.cyQ(f),!0,e),1)
r.push(A.F(A.a([a1,C.a7,A.U(new A.fS("Aceitar",a0?new B.cyR():new B.cyS(f),!1,e),1)],q),C.t,C.h,C.j,0,e))
return A.x(e,A.w(r,C.B,C.h,C.j),C.o,e,e,new A.R(C.u,e,s,v,e,e,C.z),e,e,C.mc,C.cZ,e,e,e)}}
var z=a.updateTypes(["B(pE)"])
B.cbL.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.cbM.prototype={
$0(){return this.a.x.M(0,this.b.a)},
$S:0}
B.cbN.prototype={
$0(){return this.a.z=!1},
$S:0}
B.cbQ.prototype={
$1(d){return!this.a.x.v(0,d.a)},
$S:z+0}
B.cbR.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.cbS.prototype={
$0(){return A.hS(this.a,!0)},
$S:0}
B.cbT.prototype={
$1(d){var x=this.a
return x.p(new B.cbP(x,d))},
$S:3}
B.cbP.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.cbU.prototype={
$1(d){var x=this.c
x.toString
return this.a.Lx(this.b,d,x)},
$S:11}
B.cbV.prototype={
$0(){var x=this.a
return x.p(new B.cbO(x,this.b))},
$S:0}
B.cbO.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cyT.prototype={
$2(d,e){var x=null
return A.w(A.a([A.f(d,x,x,x,x,C.a0,x,x),A.f(e,x,x,x,x,C.bz,x,x)],y.p),C.t,C.h,C.j)},
$S:129}
B.cyM.prototype={
$1(d){return C.e.gI(d.b.split(" "))},
$S:502}
B.cyN.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cyO.prototype={
$0(){return A.af(this.a).ai("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.cyP.prototype={
$0(){},
$S:0}
B.cyQ.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cyR.prototype={
$0(){},
$S:0}
B.cyS.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a5i,A.dK)
x(B.aKI,A.dB)
w(A.bQ,[B.cbL,B.cbM,B.cbN,B.cbS,B.cbP,B.cbV,B.cbO,B.cyN,B.cyO,B.cyP,B.cyQ,B.cyR,B.cyS])
w(A.bz,[B.cbQ,B.cbR,B.cbT,B.cbU,B.cyM])
w(A.eQ,[B.aNi,B.aQc])
x(B.cyT,A.cx)})()
A.bC(b.typeUniverse,JSON.parse('{"a5i":{"I":[],"e":[],"h":[]},"aKI":{"Y":["a5i"]},"aNi":{"I":[],"e":[],"h":[]},"aQc":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{b:x("av<t<pE>>"),m:x("av<u_?>"),v:x("eL"),E:x("pB"),S:x("r<pE>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("dq<c>"),q:x("di"),z:x("@"),r:x("u"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bDr=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a9C=new A.bH(22,null,null,null)
D.ceZ=new A.C("Quem \xe9 para voc\xeas?",null,C.J,null,null,null,null,null,null,null)})()};
(a=>{a["h/4ntY6WtBnRvIxUxYmcYd37TAE="]=a.current})($__dart_deferred_initializers__);