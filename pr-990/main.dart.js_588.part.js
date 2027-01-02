((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dJc(d){return new B.a5L(d,null)},
ddS(d){var x,w=C.l.aM(new A.a8(Date.now(),0,!1).cp(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a5L:function a5L(d,e){this.d=d
this.a=e},
aLp:function aLp(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
cds:function cds(d,e){this.a=d
this.b=e},
cdt:function cdt(d,e){this.a=d
this.b=e},
cdu:function cdu(d){this.a=d},
cdx:function cdx(d){this.a=d},
cdy:function cdy(d){this.a=d},
cdz:function cdz(d){this.a=d},
cdA:function cdA(d){this.a=d},
cdw:function cdw(d,e){this.a=d
this.b=e},
cdB:function cdB(d,e,f){this.a=d
this.b=e
this.c=f},
cdC:function cdC(d,e){this.a=d
this.b=e},
cdv:function cdv(d,e){this.a=d
this.b=e},
aO2:function aO2(d,e,f){this.e=d
this.f=e
this.a=f},
aR4:function aR4(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cCq:function cCq(){},
cCj:function cCj(){},
cCk:function cCk(d,e){this.a=d
this.b=e},
cCl:function cCl(d,e){this.a=d
this.b=e},
cCm:function cCm(){},
cCn:function cCn(d){this.a=d},
cCo:function cCo(){},
cCp:function cCp(d){this.a=d},
aZe(d,e,f){var x=0,w=A.m(y.H),v,u,t,s
var $async$aZe=A.i(function(g,h){if(g===1)return A.j(h,w)
for(;;)switch(x){case 0:t=$.M()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.az("review_join_request",A.U(["p_request",d,"p_approve",e],y.N,v),v),$async$aZe)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bd(0,A.U(["group_label",f],v,v)).V("id",u),$async$aZe)
case 5:case 4:return A.k(null,w)}})
return A.l($async$aZe,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[283]
B=a.updateHolder(c[50],B)
D=c[368]
B.a5L.prototype={
R(){return new B.aLp(A.aM(y.N))}}
B.aLp.prototype={
LX(d,e,f){return this.bm9(d,e,f)},
bm9(d,e,f){var x=0,w=A.m(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$LX=A.i(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.T(y.q).f
o=s.gO()
n=o.Y(0,$.hV().gaW(),y.E)
s.m(new B.cds(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aZe(d.a,e,r),$async$LX)
case 6:o.a9($.a1l().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dDt(n,f),$async$LX)
case 9:case 8:o=d.c
p.a2(A.c2(null,null,null,null,null,C.x,null,A.f(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.m(new B.cdt(s,d))
p.a2(C.eF)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.m(new B.cdu(s))
x=t.pop()
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$LX,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gO(),f=g.E($.cI(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.lA
else{g=g.E($.a1l().$1(d),y.b)
g=g.gu(g)
x=g==null?E.lA:g}g=J.dl(x,new B.cdx(i))
w=A.Z(g,g.$ti.i("D.E"))
v=A.dy(new A.a2(w,new B.cdy(i),A.a7(w).i("a2<1>")))
if(v==null)v=A.dy(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.G)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.fD(f.gcq())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.dr,A.q1("Pedidos para entrar",e)],u)
if(t)e.push(new A.cH("Pedidos",h,A.a([A.U3(A.a([new A.fZ("Ver convidados",new B.cdz(a0),!0,h)],u),C.fQ,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aR4(v,i.y,i.z,new B.cdA(i),new B.cdB(i,v,d),new A.d4(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.G)(g),++s){r=g[s]
l=r.f
k=C.l.aM(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAX()
if((j==null?0:j)>0)l.push("traz "+A.n(r.gAX()))
o.push(new A.ke(new B.aO2(r,44,h),r.c,C.e.a_(l,", "),new A.ri("Ver",new B.cdC(i,r),!1,h),!1,h,!1,h))}t.push(new A.cH("Outros pedidos ("+q+")",h,A.a([A.hh(o,0)],u),16,h))}C.e.n(e,t)}return A.cu(h,C.cG,A.jw(C.dl,40,e,h,!0,!1),!0,h)}}
B.aO2.prototype={
b3(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.E($.pA().$1(v),y.m)
x=v.gu(v)}v=x==null?null:x.d
return new A.cm(w.c,this.f,v,!1,!0,null)}}
B.aR4.prototype={
b3(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.E($.pA().$1(a0),y.m)
x=a0.gu(a0)}a0=x==null
w=a0?e:x.gacq()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cCq()
t=d.gAX()
v=A.V(22)
s=A.aO(C.b9,C.K,1)
r=d.c
q=y.p
r=A.a([A.bX(new A.cm(r,76,a0?e:x.d,!1,!0,e),e,e),C.O,A.f(r,e,e,e,e,e,C.bZ,C.a4,e)],q)
if(w.length!==0)r.push(A.f(w,e,e,e,e,e,C.G,C.a4,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.aan],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.aan],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.n(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ag,A.y(p,C.r,e,C.bC,C.i,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a7(a0)
n=o.c
m=A.cL(a0,0,A.d8(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("bw<1>")
k=0
for(;;){j=new A.bw(a0,0,3,o)
j.cm(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.bc(C.u,2,C.K,-1)
j=a0[k]
l.push(new A.ee(k*22,e,e,e,e,e,A.t(e,new A.cm(j.b,28,j.c,!1,!0,e),C.m,e,e,new A.J(e,e,new A.dw(i,i,i,i),e,e,e,C.as),e,e,e,e,e,e,e),e));++k}o=A.ay(A.bb(C.aj,l,C.x,C.ao,e),32,32+(m-1)*22)
n=A.cL(a0,0,A.d8(2,"count",p),n)
n=new A.av(n,new B.cCj(),n.$ti.i("av<aS.E,c>")).a_(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.R,C.cv,C.ag,A.y(A.a([o,C.a7,A.S(A.f("Em comum: "+n+a0,e,2,e,e,e,C.G,e,e),1)],q),C.r,e,C.h,C.i,0,e)],q))}a0=d.f
if(d.gay5()!=null){p=d.gay5()
p.toString
r.push(new A.iG(p+", "+B.ddS(a0),10,e))}else r.push(new A.iG(B.ddS(a0)[0].toUpperCase()+C.f.b5(B.ddS(a0),1),10,e))
r.push(C.R)
r.push(D.cia)
r.push(C.O)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bF3[h]
o=p===g
n=o?$.aJ:C.ab
o=o?C.u:C.z
a0.push(new A.ew(A.ei(C.E,A.f(g,e,e,e,e,e,new A.N(!0,o,e,e,e,e,14,C.C,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aH,new A.cB(n,e,e,e,C.am),C.eM,e,38,e,C.c9,e),new B.cCk(f,g),g,e))}r.push(A.ez(C.br,a0,C.m,C.bE,8,8))
if(!a1)r.push(new A.fZ("Ver perfil",new B.cCl(a2,d),!0,e))
r.push(C.ag)
a0=f.r
a1=A.S(new A.fZ("Recusar",a0?new B.cCm():new B.cCn(f),!0,e),1)
r.push(A.y(A.a([a1,C.a7,A.S(new A.fZ("Aceitar",a0?new B.cCo():new B.cCp(f),!1,e),1)],q),C.r,e,C.h,C.i,0,e))
return A.t(e,A.u(r,C.B,e,C.h,C.i),C.m,e,e,new A.J(C.u,e,s,v,e,e,C.y),e,e,C.mr,C.de,e,e,e)}}
var z=a.updateTypes(["B(pX)"])
B.cds.prototype={
$0(){var x=this.a
x.z=!0
x.x.D(0,this.b.a)
x.w=null},
$S:0}
B.cdt.prototype={
$0(){return this.a.x.L(0,this.b.a)},
$S:0}
B.cdu.prototype={
$0(){return this.a.z=!1},
$S:0}
B.cdx.prototype={
$1(d){return!this.a.x.v(0,d.a)},
$S:z+0}
B.cdy.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.cdz.prototype={
$0(){return A.hT(this.a,!0)},
$S:0}
B.cdA.prototype={
$1(d){var x=this.a
return x.m(new B.cdw(x,d))},
$S:3}
B.cdw.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.cdB.prototype={
$1(d){var x=this.c
x.toString
return this.a.LX(this.b,d,x)},
$S:11}
B.cdC.prototype={
$0(){var x=this.a
return x.m(new B.cdv(x,this.b))},
$S:0}
B.cdv.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cCq.prototype={
$2(d,e){var x=null
return A.u(A.a([A.f(d,x,x,x,x,x,C.Q,x,x),A.f(e,x,x,x,x,x,C.bJ,x,x)],y.p),C.r,x,C.h,C.i)},
$S:133}
B.cCj.prototype={
$1(d){return C.e.gI(d.b.split(" "))},
$S:492}
B.cCk.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cCl.prototype={
$0(){return A.aa(this.a).ae("/u/"+A.n(this.b.b),null,y.X)},
$S:0}
B.cCm.prototype={
$0(){},
$S:0}
B.cCn.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cCo.prototype={
$0(){},
$S:0}
B.cCp.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a5L,A.dC)
x(B.aLp,A.dx)
w(A.bN,[B.cds,B.cdt,B.cdu,B.cdz,B.cdw,B.cdC,B.cdv,B.cCk,B.cCl,B.cCm,B.cCn,B.cCo,B.cCp])
w(A.bo,[B.cdx,B.cdy,B.cdA,B.cdB,B.cCj])
w(A.eq,[B.aO2,B.aR4])
x(B.cCq,A.cf)})()
A.bp(b.typeUniverse,JSON.parse('{"a5L":{"I":[],"e":[]},"aLp":{"a_":["a5L"]},"aO2":{"I":[],"e":[]},"aR4":{"I":[],"e":[]}}'))
var y=(function rtii(){var x=A.A
return{b:x("aq<r<pX>>"),m:x("aq<ut?>"),v:x("eQ"),E:x("oC"),S:x("o<pX>"),s:x("o<c>"),p:x("o<e>"),N:x("c"),O:x("d4<c>"),q:x("de"),z:x("@"),r:x("w"),X:x("R?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bF3=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.aan=new A.bz(22,null,null,null)
D.cia=new A.z("Quem \xe9 para voc\xeas?",null,C.G,null,null,null,null,null,null,null)})()};
(a=>{a["qzCRavnYKD7rQ/vtdt/p/uypSks="]=a.current})($__dart_deferred_initializers__);