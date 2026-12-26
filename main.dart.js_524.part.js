((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dBq(d){return new B.a5f(d,null)},
d5S(d){var x,w=C.k.aO(new A.aa(Date.now(),0,!1).ce(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a5f:function a5f(d,e){this.d=d
this.a=e},
aKC:function aKC(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
cbc:function cbc(d,e){this.a=d
this.b=e},
cbd:function cbd(d,e){this.a=d
this.b=e},
cbe:function cbe(d){this.a=d},
cbh:function cbh(d){this.a=d},
cbi:function cbi(d){this.a=d},
cbj:function cbj(d){this.a=d},
cbk:function cbk(d){this.a=d},
cbg:function cbg(d,e){this.a=d
this.b=e},
cbl:function cbl(d,e,f){this.a=d
this.b=e
this.c=f},
cbm:function cbm(d,e){this.a=d
this.b=e},
cbf:function cbf(d,e){this.a=d
this.b=e},
aNc:function aNc(d,e,f){this.e=d
this.f=e
this.a=f},
aQ6:function aQ6(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cyh:function cyh(){},
cya:function cya(){},
cyb:function cyb(d,e){this.a=d
this.b=e},
cyc:function cyc(d,e){this.a=d
this.b=e},
cyd:function cyd(){},
cye:function cye(d){this.a=d},
cyf:function cyf(){},
cyg:function cyg(d){this.a=d},
aY5(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aY5=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.Q()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aG("review_join_request",A.S(["p_request",d,"p_approve",e],y.N,v),v),$async$aY5)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bi(0,A.S(["group_label",f],v,v)).U("id",u),$async$aY5)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aY5,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[249]
B=a.updateHolder(c[49],B)
D=c[323]
B.a5f.prototype={
O(){return new B.aKC(A.aN(y.N))}}
B.aKC.prototype={
Lw(d,e,f){return this.bib(d,e,f)},
bib(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$Lw=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.P(y.q).f
o=s.gR()
n=o.a_(0,$.hS().gaZ(),y.E)
s.p(new B.cbc(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aY5(d.a,e,r),$async$Lw)
case 6:o.ah($.Rm().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dvA(n,f),$async$Lw)
case 9:case 8:o=d.c
p.a3(A.c0(null,null,null,null,null,C.x,null,A.f(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.cbd(s,d))
p.a3(C.e0)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.cbe(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Lw,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gR(),f=g.F($.cD(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.ld
else{g=g.F($.Rm().$1(d),y.b)
g=g.gu(g)
x=g==null?E.ld:g}g=J.dG(x,new B.cbh(i))
w=A.W(g,g.$ti.i("z.E"))
v=A.eD(new A.a6(w,new B.cbi(i),A.a8(w).i("a6<1>")))
if(v==null)v=A.eD(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.J)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.i5(f.gcq())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.dY,A.vy("Pedidos para entrar",e)],u)
if(t)e.push(new A.cv("Pedidos",h,A.a([A.Tz(A.a([new A.fS("Ver convidados",new B.cbj(a0),!0,h)],u),C.fR,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aQ6(v,i.y,i.z,new B.cbk(i),new B.cbl(i,v,d),new A.dp(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.J)(g),++s){r=g[s]
l=r.f
k=C.k.aO(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAE()
if((j==null?0:j)>0)l.push("traz "+A.p(r.gAE()))
o.push(new A.k4(new B.aNc(r,44,h),r.c,C.e.Z(l,", "),new A.qU("Ver",new B.cbm(i,r),!1,h),!1,h,!1,h))}t.push(new A.cv("Outros pedidos ("+q+")",h,A.a([A.h9(o,0)],u),16,h))}C.e.n(e,t)}return A.cq(h,C.cB,A.k3(C.dA,40,e,h,!0,!1),!0,h)}}
B.aNc.prototype={
ba(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.ph().$1(v),y.m)
x=v.gu(v)}v=x==null?null:x.d
return new A.cf(w.c,this.f,v,!1,!0,null)}}
B.aQ6.prototype={
ba(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.ph().$1(a0),y.m)
x=a0.gu(a0)}a0=x==null
w=a0?e:x.gabb()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cyh()
t=d.gAE()
v=A.a3(22)
s=A.aX(C.bg,1)
r=d.c
q=y.p
r=A.a([A.c2(new A.cf(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.f(r,e,e,e,e,C.bY,C.a4,e)],q)
if(w.length!==0)r.push(A.f(w,e,e,e,e,C.J,C.a4,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a9l],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a9l],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.p(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ac,A.F(p,C.t,C.bJ,C.j,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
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
l.push(new A.eA(k*22,e,e,e,e,e,A.x(e,new A.cf(j.b,28,j.c,!1,!0,e),C.p,e,e,new A.R(e,e,new A.dN(i,i,i,i),e,e,e,C.ar),e,e,e,e,e,e,e),e));++k}o=A.aC(A.bu(C.an,l,C.x,C.ax,e),32,32+(m-1)*22)
n=A.cP(a0,0,A.df(2,"count",p),n)
n=new A.ao(n,new B.cya(),n.$ti.i("ao<aQ.E,c>")).Z(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.el,C.ac,A.F(A.a([o,C.aa,A.V(A.f("Em comum: "+n+a0,2,e,e,e,C.J,e,e),1)],q),C.t,C.h,C.j,0,e)],q))}a0=d.f
if(d.gawj()!=null){p=d.gawj()
p.toString
r.push(new A.j5(p+", "+B.d5S(a0),10,e))}else r.push(new A.j5(B.d5S(a0)[0].toUpperCase()+C.f.bC(B.d5S(a0),1),10,e))
r.push(C.V)
r.push(D.cer)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bCZ[h]
o=p===g
n=o?$.aI:C.ah
o=o?C.u:C.y
a0.push(new A.fF(A.eW(C.H,A.f(g,e,e,e,e,new A.P(!0,o,e,e,e,e,14,C.D,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aL,new A.cA(n,e,e,e,C.ag),C.fO,e,38,e,C.ce,e),new B.cyb(f,g),g,e))}r.push(A.ex(C.bq,a0,C.p,C.bz,8,8))
if(!a1)r.push(new A.fS("Ver perfil",new B.cyc(a2,d),!0,e))
r.push(C.ac)
a0=f.r
a1=A.V(new A.fS("Recusar",a0?new B.cyd():new B.cye(f),!0,e),1)
r.push(A.F(A.a([a1,C.aa,A.V(new A.fS("Aceitar",a0?new B.cyf():new B.cyg(f),!1,e),1)],q),C.t,C.h,C.j,0,e))
return A.x(e,A.w(r,C.C,C.h,C.j),C.p,e,e,new A.R(C.u,e,s,v,e,e,C.z),e,e,C.m8,C.cX,e,e,e)}}
var z=a.updateTypes(["B(pE)"])
B.cbc.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.cbd.prototype={
$0(){return this.a.x.M(0,this.b.a)},
$S:0}
B.cbe.prototype={
$0(){return this.a.z=!1},
$S:0}
B.cbh.prototype={
$1(d){return!this.a.x.v(0,d.a)},
$S:z+0}
B.cbi.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.cbj.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
B.cbk.prototype={
$1(d){var x=this.a
return x.p(new B.cbg(x,d))},
$S:3}
B.cbg.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.cbl.prototype={
$1(d){var x=this.c
x.toString
return this.a.Lw(this.b,d,x)},
$S:10}
B.cbm.prototype={
$0(){var x=this.a
return x.p(new B.cbf(x,this.b))},
$S:0}
B.cbf.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cyh.prototype={
$2(d,e){var x=null
return A.w(A.a([A.f(d,x,x,x,x,C.a0,x,x),A.f(e,x,x,x,x,C.by,x,x)],y.p),C.t,C.h,C.j)},
$S:120}
B.cya.prototype={
$1(d){return C.e.gI(d.b.split(" "))},
$S:502}
B.cyb.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cyc.prototype={
$0(){return A.af(this.a).ai("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.cyd.prototype={
$0(){},
$S:0}
B.cye.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cyf.prototype={
$0(){},
$S:0}
B.cyg.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a5f,A.dI)
x(B.aKC,A.dA)
w(A.bQ,[B.cbc,B.cbd,B.cbe,B.cbj,B.cbg,B.cbm,B.cbf,B.cyb,B.cyc,B.cyd,B.cye,B.cyf,B.cyg])
w(A.bz,[B.cbh,B.cbi,B.cbk,B.cbl,B.cya])
w(A.eT,[B.aNc,B.aQ6])
x(B.cyh,A.cy)})()
A.bD(b.typeUniverse,JSON.parse('{"a5f":{"I":[],"e":[],"h":[]},"aKC":{"Y":["a5f"]},"aNc":{"I":[],"e":[],"h":[]},"aQ6":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{b:x("av<t<pE>>"),m:x("av<tZ?>"),v:x("eJ"),E:x("pB"),S:x("r<pE>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("dp<c>"),q:x("di"),z:x("@"),r:x("u"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bCZ=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a9l=new A.bK(22,null,null,null)
D.cer=new A.C("Quem \xe9 para voc\xeas?",null,C.J,null,null,null,null,null,null,null)})()};
(a=>{a["aAfgkY1bGkIGt6fbn/eIo7M03OE="]=a.current})($__dart_deferred_initializers__);