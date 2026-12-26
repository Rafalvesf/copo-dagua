((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dB1(d){return new B.a59(d,null)},
d5q(d){var x,w=C.k.aM(new A.aa(Date.now(),0,!1).cf(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a59:function a59(d,e){this.d=d
this.a=e},
aKr:function aKr(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
cb0:function cb0(d,e){this.a=d
this.b=e},
cb1:function cb1(d,e){this.a=d
this.b=e},
cb2:function cb2(d){this.a=d},
cb5:function cb5(d){this.a=d},
cb6:function cb6(d){this.a=d},
cb7:function cb7(d){this.a=d},
cb8:function cb8(d){this.a=d},
cb4:function cb4(d,e){this.a=d
this.b=e},
cb9:function cb9(d,e,f){this.a=d
this.b=e
this.c=f},
cba:function cba(d,e){this.a=d
this.b=e},
cb3:function cb3(d,e){this.a=d
this.b=e},
aN4:function aN4(d,e,f){this.e=d
this.f=e
this.a=f},
aPZ:function aPZ(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cxM:function cxM(){},
cxF:function cxF(){},
cxG:function cxG(d,e){this.a=d
this.b=e},
cxH:function cxH(d,e){this.a=d
this.b=e},
cxI:function cxI(){},
cxJ:function cxJ(d){this.a=d},
cxK:function cxK(){},
cxL:function cxL(d){this.a=d},
aXY(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aXY=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.Q()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aG("review_join_request",A.S(["p_request",d,"p_approve",e],y.N,v),v),$async$aXY)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bi(0,A.S(["group_label",f],v,v)).U("id",u),$async$aXY)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aXY,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[248]
B=a.updateHolder(c[49],B)
D=c[321]
B.a59.prototype={
P(){return new B.aKr(A.aN(y.N))}}
B.aKr.prototype={
Ls(d,e,f){return this.bi5(d,e,f)},
bi5(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$Ls=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gR()
n=o.a_(0,$.hR().gb1(),y.E)
s.p(new B.cb0(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aXY(d.a,e,r),$async$Ls)
case 6:o.ai($.Rj().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dvb(n,f),$async$Ls)
case 9:case 8:o=d.c
p.a3(A.c1(null,null,null,null,null,C.x,null,A.f(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.cb1(s,d))
p.a3(C.dY)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.cb2(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Ls,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gR(),f=g.F($.cD(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.lb
else{g=g.F($.Rj().$1(d),y.b)
g=g.gu(g)
x=g==null?E.lb:g}g=J.dR(x,new B.cb5(i))
w=A.V(g,g.$ti.i("z.E"))
v=A.eL(new A.a6(w,new B.cb6(i),A.a8(w).i("a6<1>")))
if(v==null)v=A.eL(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.J)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.i5(f.gcq())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.fa,A.AO("Pedidos para entrar",e)],u)
if(t)e.push(new A.ct("Pedidos",h,A.a([A.Tx(A.a([new A.fT("Ver convidados",new B.cb7(a0),!0,h)],u),C.fT,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aPZ(v,i.y,i.z,new B.cb8(i),new B.cb9(i,v,d),new A.dp(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.J)(g),++s){r=g[s]
l=r.f
k=C.k.aM(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAB()
if((j==null?0:j)>0)l.push("traz "+A.o(r.gAB()))
o.push(new A.k3(new B.aN4(r,44,h),r.c,C.e.Z(l,", "),new A.qU("Ver",new B.cba(i,r),!1,h),!1,h,!1,h))}t.push(new A.ct("Outros pedidos ("+q+")",h,A.a([A.ha(o,0)],u),16,h))}C.e.n(e,t)}return A.cE(h,C.dd,A.mn(C.eF,40,e,h,!0,!1),!0,h)}}
B.aN4.prototype={
b8(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.ph().$1(v),y.m)
x=v.gu(v)}v=x==null?null:x.d
return new A.cd(w.c,this.f,v,!1,!0,null)}}
B.aPZ.prototype={
b8(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.ph().$1(a0),y.m)
x=a0.gu(a0)}a0=x==null
w=a0?e:x.gab7()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cxM()
t=d.gAB()
v=A.a4(22)
s=A.aX(C.bi,1)
r=d.c
q=y.p
r=A.a([A.c2(new A.cd(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.f(r,e,e,e,e,C.bY,C.a4,e)],q)
if(w.length!==0)r.push(A.f(w,e,e,e,e,C.J,C.a4,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a9f],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a9f],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.o(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ae,A.G(p,C.t,C.bJ,C.j,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a8(a0)
n=o.c
m=A.cJ(a0,0,A.d9(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("bn<1>")
k=0
for(;;){j=new A.bn(a0,0,3,o)
j.ci(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.be(C.u,2,C.ai,-1)
j=a0[k]
l.push(new A.eB(k*22,e,e,e,e,e,A.x(e,new A.cd(j.b,28,j.c,!1,!0,e),C.p,e,e,new A.R(e,e,new A.dM(i,i,i,i),e,e,e,C.ar),e,e,e,e,e,e,e),e));++k}o=A.aB(A.bz(C.ao,l,C.x,C.ay,e),32,32+(m-1)*22)
n=A.cJ(a0,0,A.d9(2,"count",p),n)
n=new A.am(n,new B.cxF(),n.$ti.i("am<aP.E,c>")).Z(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.el,C.ae,A.G(A.a([o,C.aa,A.W(A.f("Em comum: "+n+a0,2,e,e,e,C.J,e,e),1)],q),C.t,C.h,C.j,0,e)],q))}a0=d.f
if(d.gawd()!=null){p=d.gawd()
p.toString
r.push(new A.j4(p+", "+B.d5q(a0),10,e))}else r.push(new A.j4(B.d5q(a0)[0].toUpperCase()+C.f.bC(B.d5q(a0),1),10,e))
r.push(C.V)
r.push(D.cem)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bCS[h]
o=p===g
n=o?$.aI:C.ah
o=o?C.u:C.y
a0.push(new A.fF(A.eV(C.H,A.f(g,e,e,e,e,new A.O(!0,o,e,e,e,e,14,C.D,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aL,new A.cx(n,e,e,e,C.ag),C.fQ,e,38,e,C.ce,e),new B.cxG(f,g),g,e))}r.push(A.ex(C.bq,a0,C.p,C.bA,8,8))
if(!a1)r.push(new A.fT("Ver perfil",new B.cxH(a2,d),!0,e))
r.push(C.ae)
a0=f.r
a1=A.W(new A.fT("Recusar",a0?new B.cxI():new B.cxJ(f),!0,e),1)
r.push(A.G(A.a([a1,C.aa,A.W(new A.fT("Aceitar",a0?new B.cxK():new B.cxL(f),!1,e),1)],q),C.t,C.h,C.j,0,e))
return A.x(e,A.w(r,C.C,C.h,C.j),C.p,e,e,new A.R(C.u,e,s,v,e,e,C.z),e,e,C.m7,C.cX,e,e,e)}}
var z=a.updateTypes(["B(pE)"])
B.cb0.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.cb1.prototype={
$0(){return this.a.x.M(0,this.b.a)},
$S:0}
B.cb2.prototype={
$0(){return this.a.z=!1},
$S:0}
B.cb5.prototype={
$1(d){return!this.a.x.v(0,d.a)},
$S:z+0}
B.cb6.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.cb7.prototype={
$0(){return A.hP(this.a,!0)},
$S:0}
B.cb8.prototype={
$1(d){var x=this.a
return x.p(new B.cb4(x,d))},
$S:3}
B.cb4.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.cb9.prototype={
$1(d){var x=this.c
x.toString
return this.a.Ls(this.b,d,x)},
$S:10}
B.cba.prototype={
$0(){var x=this.a
return x.p(new B.cb3(x,this.b))},
$S:0}
B.cb3.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cxM.prototype={
$2(d,e){var x=null
return A.w(A.a([A.f(d,x,x,x,x,C.a3,x,x),A.f(e,x,x,x,x,C.by,x,x)],y.p),C.t,C.h,C.j)},
$S:127}
B.cxF.prototype={
$1(d){return C.e.gI(d.b.split(" "))},
$S:490}
B.cxG.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cxH.prototype={
$0(){return A.ad(this.a).ag("/u/"+A.o(this.b.b),null,y.X)},
$S:0}
B.cxI.prototype={
$0(){},
$S:0}
B.cxJ.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cxK.prototype={
$0(){},
$S:0}
B.cxL.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a59,A.dI)
x(B.aKr,A.dB)
w(A.bQ,[B.cb0,B.cb1,B.cb2,B.cb7,B.cb4,B.cba,B.cb3,B.cxG,B.cxH,B.cxI,B.cxJ,B.cxK,B.cxL])
w(A.bA,[B.cb5,B.cb6,B.cb8,B.cb9,B.cxF])
w(A.eT,[B.aN4,B.aPZ])
x(B.cxM,A.cA)})()
A.bC(b.typeUniverse,JSON.parse('{"a59":{"I":[],"e":[],"h":[]},"aKr":{"Z":["a59"]},"aN4":{"I":[],"e":[],"h":[]},"aPZ":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{b:x("au<t<pE>>"),m:x("au<tZ?>"),v:x("eJ"),E:x("pB"),S:x("r<pE>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("dp<c>"),q:x("di"),z:x("@"),r:x("u"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bCS=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a9f=new A.bI(22,null,null,null)
D.cem=new A.C("Quem \xe9 para voc\xeas?",null,C.J,null,null,null,null,null,null,null)})()};
(a=>{a["FKo/cazu0rh+R6f1LQW2tuLTTMc="]=a.current})($__dart_deferred_initializers__);