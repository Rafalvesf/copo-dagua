((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dBh(d){return new B.a5d(d,null)},
d5J(d){var x,w=C.k.aO(new A.aa(Date.now(),0,!1).ce(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a5d:function a5d(d,e){this.d=d
this.a=e},
aKz:function aKz(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
cb9:function cb9(d,e){this.a=d
this.b=e},
cba:function cba(d,e){this.a=d
this.b=e},
cbb:function cbb(d){this.a=d},
cbe:function cbe(d){this.a=d},
cbf:function cbf(d){this.a=d},
cbg:function cbg(d){this.a=d},
cbh:function cbh(d){this.a=d},
cbd:function cbd(d,e){this.a=d
this.b=e},
cbi:function cbi(d,e,f){this.a=d
this.b=e
this.c=f},
cbj:function cbj(d,e){this.a=d
this.b=e},
cbc:function cbc(d,e){this.a=d
this.b=e},
aN9:function aN9(d,e,f){this.e=d
this.f=e
this.a=f},
aQ3:function aQ3(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cy9:function cy9(){},
cy2:function cy2(){},
cy3:function cy3(d,e){this.a=d
this.b=e},
cy4:function cy4(d,e){this.a=d
this.b=e},
cy5:function cy5(){},
cy6:function cy6(d){this.a=d},
cy7:function cy7(){},
cy8:function cy8(d){this.a=d},
aY2(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aY2=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.Q()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aG("review_join_request",A.S(["p_request",d,"p_approve",e],y.N,v),v),$async$aY2)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bi(0,A.S(["group_label",f],v,v)).U("id",u),$async$aY2)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aY2,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[249]
B=a.updateHolder(c[49],B)
D=c[323]
B.a5d.prototype={
P(){return new B.aKz(A.aN(y.N))}}
B.aKz.prototype={
Lw(d,e,f){return this.bi9(d,e,f)},
bi9(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$Lw=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gR()
n=o.a_(0,$.hS().gaZ(),y.E)
s.p(new B.cb9(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aY2(d.a,e,r),$async$Lw)
case 6:o.ah($.Rl().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dvr(n,f),$async$Lw)
case 9:case 8:o=d.c
p.a3(A.c0(null,null,null,null,null,C.x,null,A.f(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.cba(s,d))
p.a3(C.e0)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.cbb(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Lw,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gR(),f=g.F($.cD(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.lc
else{g=g.F($.Rl().$1(d),y.b)
g=g.gu(g)
x=g==null?E.lc:g}g=J.dG(x,new B.cbe(i))
w=A.W(g,g.$ti.i("z.E"))
v=A.eD(new A.a6(w,new B.cbf(i),A.a8(w).i("a6<1>")))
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
e=A.a([C.dY,A.vx("Pedidos para entrar",e)],u)
if(t)e.push(new A.cv("Pedidos",h,A.a([A.Ty(A.a([new A.fR("Ver convidados",new B.cbg(a0),!0,h)],u),C.fR,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aQ3(v,i.y,i.z,new B.cbh(i),new B.cbi(i,v,d),new A.dp(t,y.O))],u)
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
o.push(new A.k4(new B.aN9(r,44,h),r.c,C.e.Z(l,", "),new A.qU("Ver",new B.cbj(i,r),!1,h),!1,h,!1,h))}t.push(new A.cv("Outros pedidos ("+q+")",h,A.a([A.h9(o,0)],u),16,h))}C.e.n(e,t)}return A.cq(h,C.cB,A.k3(C.dA,40,e,h,!0,!1),!0,h)}}
B.aN9.prototype={
ba(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.ph().$1(v),y.m)
x=v.gu(v)}v=x==null?null:x.d
return new A.cf(w.c,this.f,v,!1,!0,null)}}
B.aQ3.prototype={
ba(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.ph().$1(a0),y.m)
x=a0.gu(a0)}a0=x==null
w=a0?e:x.gaba()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cy9()
t=d.gAE()
v=A.a3(22)
s=A.aX(C.bf,1)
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
l.push(new A.eA(k*22,e,e,e,e,e,A.x(e,new A.cf(j.b,28,j.c,!1,!0,e),C.p,e,e,new A.R(e,e,new A.dN(i,i,i,i),e,e,e,C.ar),e,e,e,e,e,e,e),e));++k}o=A.aB(A.bu(C.an,l,C.x,C.ax,e),32,32+(m-1)*22)
n=A.cP(a0,0,A.df(2,"count",p),n)
n=new A.an(n,new B.cy2(),n.$ti.i("an<aQ.E,c>")).Z(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.el,C.ac,A.F(A.a([o,C.aa,A.V(A.f("Em comum: "+n+a0,2,e,e,e,C.J,e,e),1)],q),C.t,C.h,C.j,0,e)],q))}a0=d.f
if(d.gawi()!=null){p=d.gawi()
p.toString
r.push(new A.j5(p+", "+B.d5J(a0),10,e))}else r.push(new A.j5(B.d5J(a0)[0].toUpperCase()+C.f.bC(B.d5J(a0),1),10,e))
r.push(C.V)
r.push(D.cep)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bCX[h]
o=p===g
n=o?$.aI:C.ah
o=o?C.u:C.y
a0.push(new A.fF(A.eV(C.H,A.f(g,e,e,e,e,new A.P(!0,o,e,e,e,e,14,C.D,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aL,new A.cA(n,e,e,e,C.ag),C.fO,e,38,e,C.ce,e),new B.cy3(f,g),g,e))}r.push(A.ex(C.bq,a0,C.p,C.bz,8,8))
if(!a1)r.push(new A.fR("Ver perfil",new B.cy4(a2,d),!0,e))
r.push(C.ac)
a0=f.r
a1=A.V(new A.fR("Recusar",a0?new B.cy5():new B.cy6(f),!0,e),1)
r.push(A.F(A.a([a1,C.aa,A.V(new A.fR("Aceitar",a0?new B.cy7():new B.cy8(f),!1,e),1)],q),C.t,C.h,C.j,0,e))
return A.x(e,A.w(r,C.C,C.h,C.j),C.p,e,e,new A.R(C.u,e,s,v,e,e,C.z),e,e,C.m8,C.cX,e,e,e)}}
var z=a.updateTypes(["B(pE)"])
B.cb9.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.cba.prototype={
$0(){return this.a.x.M(0,this.b.a)},
$S:0}
B.cbb.prototype={
$0(){return this.a.z=!1},
$S:0}
B.cbe.prototype={
$1(d){return!this.a.x.v(0,d.a)},
$S:z+0}
B.cbf.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.cbg.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
B.cbh.prototype={
$1(d){var x=this.a
return x.p(new B.cbd(x,d))},
$S:3}
B.cbd.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.cbi.prototype={
$1(d){var x=this.c
x.toString
return this.a.Lw(this.b,d,x)},
$S:10}
B.cbj.prototype={
$0(){var x=this.a
return x.p(new B.cbc(x,this.b))},
$S:0}
B.cbc.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cy9.prototype={
$2(d,e){var x=null
return A.w(A.a([A.f(d,x,x,x,x,C.a0,x,x),A.f(e,x,x,x,x,C.by,x,x)],y.p),C.t,C.h,C.j)},
$S:125}
B.cy2.prototype={
$1(d){return C.e.gI(d.b.split(" "))},
$S:502}
B.cy3.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cy4.prototype={
$0(){return A.af(this.a).ai("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.cy5.prototype={
$0(){},
$S:0}
B.cy6.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cy7.prototype={
$0(){},
$S:0}
B.cy8.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a5d,A.dI)
x(B.aKz,A.dA)
w(A.bQ,[B.cb9,B.cba,B.cbb,B.cbg,B.cbd,B.cbj,B.cbc,B.cy3,B.cy4,B.cy5,B.cy6,B.cy7,B.cy8])
w(A.bz,[B.cbe,B.cbf,B.cbh,B.cbi,B.cy2])
w(A.eT,[B.aN9,B.aQ3])
x(B.cy9,A.cy)})()
A.bD(b.typeUniverse,JSON.parse('{"a5d":{"I":[],"e":[],"h":[]},"aKz":{"Y":["a5d"]},"aN9":{"I":[],"e":[],"h":[]},"aQ3":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{b:x("av<t<pE>>"),m:x("av<tZ?>"),v:x("eJ"),E:x("pB"),S:x("r<pE>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("dp<c>"),q:x("di"),z:x("@"),r:x("u"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bCX=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a9l=new A.bK(22,null,null,null)
D.cep=new A.C("Quem \xe9 para voc\xeas?",null,C.J,null,null,null,null,null,null,null)})()};
(a=>{a["2wjG7kROolBgr1HXUvsbcVIpQZ0="]=a.current})($__dart_deferred_initializers__);