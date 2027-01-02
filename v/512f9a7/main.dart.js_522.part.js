((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dBz(d){return new B.a5h(d,null)},
d5Z(d){var x,w=C.k.aO(new A.aa(Date.now(),0,!1).ce(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a5h:function a5h(d,e){this.d=d
this.a=e},
aKD:function aKD(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
cbh:function cbh(d,e){this.a=d
this.b=e},
cbi:function cbi(d,e){this.a=d
this.b=e},
cbj:function cbj(d){this.a=d},
cbm:function cbm(d){this.a=d},
cbn:function cbn(d){this.a=d},
cbo:function cbo(d){this.a=d},
cbp:function cbp(d){this.a=d},
cbl:function cbl(d,e){this.a=d
this.b=e},
cbq:function cbq(d,e,f){this.a=d
this.b=e
this.c=f},
cbr:function cbr(d,e){this.a=d
this.b=e},
cbk:function cbk(d,e){this.a=d
this.b=e},
aNd:function aNd(d,e,f){this.e=d
this.f=e
this.a=f},
aQ7:function aQ7(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cyo:function cyo(){},
cyh:function cyh(){},
cyi:function cyi(d,e){this.a=d
this.b=e},
cyj:function cyj(d,e){this.a=d
this.b=e},
cyk:function cyk(){},
cyl:function cyl(d){this.a=d},
cym:function cym(){},
cyn:function cyn(d){this.a=d},
aY7(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aY7=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.Q()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aG("review_join_request",A.S(["p_request",d,"p_approve",e],y.N,v),v),$async$aY7)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bi(0,A.S(["group_label",f],v,v)).U("id",u),$async$aY7)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aY7,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[249]
B=a.updateHolder(c[49],B)
D=c[324]
B.a5h.prototype={
O(){return new B.aKD(A.aN(y.N))}}
B.aKD.prototype={
Lw(d,e,f){return this.bia(d,e,f)},
bia(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$Lw=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.P(y.q).f
o=s.gR()
n=o.a0(0,$.hT().gaZ(),y.E)
s.p(new B.cbh(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aY7(d.a,e,r),$async$Lw)
case 6:o.ah($.Rn().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dvJ(n,f),$async$Lw)
case 9:case 8:o=d.c
p.a3(A.c0(null,null,null,null,null,C.x,null,A.f(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.cbi(s,d))
p.a3(C.e1)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.cbj(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Lw,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gR(),f=g.F($.cD(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.lg
else{g=g.F($.Rn().$1(d),y.b)
g=g.gu(g)
x=g==null?E.lg:g}g=J.dH(x,new B.cbm(i))
w=A.W(g,g.$ti.i("z.E"))
v=A.eE(new A.a6(w,new B.cbn(i),A.a8(w).i("a6<1>")))
if(v==null)v=A.eE(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.J)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.il(f.gcw())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.dZ,A.vy("Pedidos para entrar",e)],u)
if(t)e.push(new A.ct("Pedidos",h,A.a([A.TA(A.a([new A.fS("Ver convidados",new B.cbo(a0),!0,h)],u),C.fR,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aQ7(v,i.y,i.z,new B.cbp(i),new B.cbq(i,v,d),new A.dq(t,y.O))],u)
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
o.push(new A.k5(new B.aNd(r,44,h),r.c,C.e.Y(l,", "),new A.qV("Ver",new B.cbr(i,r),!1,h),!1,h,!1,h))}t.push(new A.ct("Outros pedidos ("+q+")",h,A.a([A.h9(o,0)],u),16,h))}C.e.n(e,t)}return A.cq(h,C.cD,A.k4(C.dA,40,e,h,!0,!1),!0,h)}}
B.aNd.prototype={
ba(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.ph().$1(v),y.m)
x=v.gu(v)}v=x==null?null:x.d
return new A.ch(w.c,this.f,v,!1,!0,null)}}
B.aQ7.prototype={
ba(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.ph().$1(a0),y.m)
x=a0.gu(a0)}a0=x==null
w=a0?e:x.gabb()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cyo()
t=d.gAE()
v=A.a2(22)
s=A.aX(C.bg,1)
r=d.c
q=y.p
r=A.a([A.c2(new A.ch(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.f(r,e,e,e,e,C.bY,C.a4,e)],q)
if(w.length!==0)r.push(A.f(w,e,e,e,e,C.J,C.a4,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a9r],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a9r],q))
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
l.push(new A.eB(k*22,e,e,e,e,e,A.x(e,new A.ch(j.b,28,j.c,!1,!0,e),C.p,e,e,new A.R(e,e,new A.dN(i,i,i,i),e,e,e,C.ar),e,e,e,e,e,e,e),e));++k}o=A.aC(A.bt(C.am,l,C.x,C.ax,e),32,32+(m-1)*22)
n=A.cP(a0,0,A.df(2,"count",p),n)
n=new A.ao(n,new B.cyh(),n.$ti.i("ao<aQ.E,c>")).Y(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.e6,C.ac,A.F(A.a([o,C.aa,A.V(A.f("Em comum: "+n+a0,2,e,e,e,C.J,e,e),1)],q),C.t,C.h,C.j,0,e)],q))}a0=d.f
if(d.gawj()!=null){p=d.gawj()
p.toString
r.push(new A.j6(p+", "+B.d5Z(a0),10,e))}else r.push(new A.j6(B.d5Z(a0)[0].toUpperCase()+C.f.bB(B.d5Z(a0),1),10,e))
r.push(C.V)
r.push(D.ceK)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bDe[h]
o=p===g
n=o?$.aI:C.ah
o=o?C.u:C.y
a0.push(new A.fA(A.eW(C.H,A.f(g,e,e,e,e,new A.O(!0,o,e,e,e,e,14,C.D,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aL,new A.cA(n,e,e,e,C.ag),C.fO,e,38,e,C.ce,e),new B.cyi(f,g),g,e))}r.push(A.ey(C.bq,a0,C.p,C.bz,8,8))
if(!a1)r.push(new A.fS("Ver perfil",new B.cyj(a2,d),!0,e))
r.push(C.ac)
a0=f.r
a1=A.V(new A.fS("Recusar",a0?new B.cyk():new B.cyl(f),!0,e),1)
r.push(A.F(A.a([a1,C.aa,A.V(new A.fS("Aceitar",a0?new B.cym():new B.cyn(f),!1,e),1)],q),C.t,C.h,C.j,0,e))
return A.x(e,A.w(r,C.B,C.h,C.j),C.p,e,e,new A.R(C.u,e,s,v,e,e,C.z),e,e,C.mb,C.cX,e,e,e)}}
var z=a.updateTypes(["B(pE)"])
B.cbh.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.cbi.prototype={
$0(){return this.a.x.M(0,this.b.a)},
$S:0}
B.cbj.prototype={
$0(){return this.a.z=!1},
$S:0}
B.cbm.prototype={
$1(d){return!this.a.x.v(0,d.a)},
$S:z+0}
B.cbn.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.cbo.prototype={
$0(){return A.hR(this.a,!0)},
$S:0}
B.cbp.prototype={
$1(d){var x=this.a
return x.p(new B.cbl(x,d))},
$S:3}
B.cbl.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.cbq.prototype={
$1(d){var x=this.c
x.toString
return this.a.Lw(this.b,d,x)},
$S:11}
B.cbr.prototype={
$0(){var x=this.a
return x.p(new B.cbk(x,this.b))},
$S:0}
B.cbk.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cyo.prototype={
$2(d,e){var x=null
return A.w(A.a([A.f(d,x,x,x,x,C.a0,x,x),A.f(e,x,x,x,x,C.by,x,x)],y.p),C.t,C.h,C.j)},
$S:115}
B.cyh.prototype={
$1(d){return C.e.gI(d.b.split(" "))},
$S:486}
B.cyi.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cyj.prototype={
$0(){return A.af(this.a).ai("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.cyk.prototype={
$0(){},
$S:0}
B.cyl.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cym.prototype={
$0(){},
$S:0}
B.cyn.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a5h,A.dJ)
x(B.aKD,A.dA)
w(A.bQ,[B.cbh,B.cbi,B.cbj,B.cbo,B.cbl,B.cbr,B.cbk,B.cyi,B.cyj,B.cyk,B.cyl,B.cym,B.cyn])
w(A.bz,[B.cbm,B.cbn,B.cbp,B.cbq,B.cyh])
w(A.eT,[B.aNd,B.aQ7])
x(B.cyo,A.cx)})()
A.bD(b.typeUniverse,JSON.parse('{"a5h":{"I":[],"e":[],"h":[]},"aKD":{"Y":["a5h"]},"aNd":{"I":[],"e":[],"h":[]},"aQ7":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{b:x("av<t<pE>>"),m:x("av<tZ?>"),v:x("eK"),E:x("pB"),S:x("r<pE>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("dq<c>"),q:x("di"),z:x("@"),r:x("u"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bDe=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a9r=new A.bI(22,null,null,null)
D.ceK=new A.C("Quem \xe9 para voc\xeas?",null,C.J,null,null,null,null,null,null,null)})()};
(a=>{a["6nEB0C4fGC7ySOM8wr/ZcduKARI="]=a.current})($__dart_deferred_initializers__);