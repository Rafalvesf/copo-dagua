((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dvJ(d){return new B.a4k(d,null)},
d0p(d){var x,w=C.j.aK(new A.aa(Date.now(),0,!1).c1(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a4k:function a4k(d,e){this.d=d
this.a=e},
aJ4:function aJ4(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
c9c:function c9c(d,e){this.a=d
this.b=e},
c9d:function c9d(d,e){this.a=d
this.b=e},
c9e:function c9e(d){this.a=d},
c9h:function c9h(d){this.a=d},
c9i:function c9i(d){this.a=d},
c9j:function c9j(d){this.a=d},
c9k:function c9k(d){this.a=d},
c9g:function c9g(d,e){this.a=d
this.b=e},
c9l:function c9l(d,e,f){this.a=d
this.b=e
this.c=f},
c9m:function c9m(d,e){this.a=d
this.b=e},
c9f:function c9f(d,e){this.a=d
this.b=e},
aLF:function aLF(d,e,f){this.e=d
this.f=e
this.a=f},
aOu:function aOu(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cup:function cup(){},
cui:function cui(){},
cuj:function cuj(d,e){this.a=d
this.b=e},
cuk:function cuk(d,e){this.a=d
this.b=e},
cul:function cul(){},
cum:function cum(d){this.a=d},
cun:function cun(){},
cuo:function cuo(d){this.a=d},
aWc(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aWc=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.Q()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aE("review_join_request",A.R(["p_request",d,"p_approve",e],y.N,v),v),$async$aWc)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bg(0,A.R(["group_label",f],v,v)).W("id",u),$async$aWc)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aWc,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[248]
B=a.updateHolder(c[48],B)
D=c[326]
B.a4k.prototype={
R(){return new B.aJ4(A.aO(y.N))}}
B.aJ4.prototype={
KH(d,e,f){return this.bgl(d,e,f)},
bgl(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$KH=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gP()
n=o.Z(0,$.hS().gaX(),y.E)
s.p(new B.c9c(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aWc(d.a,e,r),$async$KH)
case 6:o.ak($.QL().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dpT(n,f),$async$KH)
case 9:case 8:o=d.c
p.a3(A.c0(null,null,null,null,null,C.x,null,A.h(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.S,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.c9d(s,d))
p.a3(C.e3)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.c9e(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$KH,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gP(),f=g.F($.co(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.kT
else{g=g.F($.QL().$1(d),y.b)
g=g.gv(g)
x=g==null?E.kT:g}g=J.dP(x,new B.c9h(i))
w=A.W(g,g.$ti.i("z.E"))
v=A.eQ(new A.a7(w,new B.c9i(i),A.a8(w).i("a7<1>")))
if(v==null)v=A.eQ(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.H)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.j_(f.gcG())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.hk,A.EH("Pedidos para entrar",e)],u)
if(t)e.push(new A.bU("Pedidos",h,A.a([A.E7(A.a([new A.eX("Ver convidados",new B.c9j(a0),!0,h)],u),C.h9,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aOu(v,i.y,i.z,new B.c9k(i),new B.c9l(i,v,d),new A.dk(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.H)(g),++s){r=g[s]
l=r.f
k=C.j.aK(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAk()
if((j==null?0:j)>0)l.push("traz "+A.p(r.gAk()))
o.push(new A.iV(new B.aLF(r,44,h),r.c,C.e.a1(l,", "),new A.m9("Ver",new B.c9m(i,r),!1,h),!1,h,!1,h))}t.push(new A.bU("Outros pedidos ("+q+")",h,A.a([A.f9(o,0)],u),16,h))}C.e.n(e,t)}return A.cO(h,C.cO,A.nR(C.fa,40,e,h,!0,!1),!0,h)}}
B.aLF.prototype={
b8(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.nx().$1(v),y.m)
x=v.gv(v)}v=x==null?null:x.d
return new A.cc(w.c,this.f,v,!1,!0,null)}}
B.aOu.prototype={
b8(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.nx().$1(a0),y.m)
x=a0.gv(a0)}a0=x==null
w=a0?e:x.gaa8()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cup()
t=d.gAk()
v=A.a5(22)
s=A.b_(C.bg,1)
r=d.c
q=y.p
r=A.a([A.bW(new A.cc(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.h(r,e,e,e,e,C.cc,C.a4,e)],q)
if(w.length!==0)r.push(A.h(w,e,e,e,e,C.L,C.a4,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a8A],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a8A],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.p(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ae,A.I(p,C.u,C.bI,C.k,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a8(a0)
n=o.c
m=A.d2(a0,0,A.dV(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("bn<1>")
k=0
for(;;){j=new A.bn(a0,0,3,o)
j.cf(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.ba(C.t,2,C.ah,-1)
j=a0[k]
l.push(new A.eH(k*22,e,e,e,e,e,A.y(e,new A.cc(j.b,28,j.c,!1,!0,e),C.r,e,e,new A.S(e,e,new A.dD(i,i,i,i),e,e,e,C.aq),e,e,e,e,e,e,e),e));++k}o=A.aB(A.bH(C.at,l,C.x,C.ay,e),32,32+(m-1)*22)
n=A.d2(a0,0,A.dV(2,"count",p),n)
n=new A.am(n,new B.cui(),n.$ti.i("am<aV.E,c>")).a1(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.eV,C.ae,A.I(A.a([o,C.ac,A.X(A.h("Em comum: "+n+a0,2,e,e,e,C.L,e,e),1)],q),C.u,C.h,C.k,0,e)],q))}a0=d.f
if(d.gav1()!=null){p=d.gav1()
p.toString
r.push(new A.fI(p+", "+B.d0p(a0),10,e))}else r.push(new A.fI(B.d0p(a0)[0].toUpperCase()+C.f.bB(B.d0p(a0),1),10,e))
r.push(C.V)
r.push(D.cbX)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bBG[h]
o=p===g
n=o?$.ay:C.al
o=o?C.t:C.y
a0.push(new A.hO(A.eT(C.H,A.h(g,e,e,e,e,new A.P(!0,o,e,e,e,e,14,C.F,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aJ,new A.cR(n,e,e,e,C.af),C.fD,e,38,e,C.cw,e),new B.cuj(f,g),g,e))}r.push(A.eo(C.bk,a0,C.r,C.br,8,8))
if(!a1)r.push(new A.eX("Ver perfil",new B.cuk(a2,d),!0,e))
r.push(C.ae)
a0=f.r
a1=A.X(new A.eX("Recusar",a0?new B.cul():new B.cum(f),!0,e),1)
r.push(A.I(A.a([a1,C.ac,A.X(new A.eX("Aceitar",a0?new B.cun():new B.cuo(f),!1,e),1)],q),C.u,C.h,C.k,0,e))
return A.y(e,A.w(r,C.E,C.h,C.k),C.r,e,e,new A.S(C.t,e,s,v,e,e,C.z),e,e,C.nD,C.cn,e,e,e)}}
var z=a.updateTypes(["C(pw)"])
B.c9c.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.c9d.prototype={
$0(){return this.a.x.K(0,this.b.a)},
$S:0}
B.c9e.prototype={
$0(){return this.a.z=!1},
$S:0}
B.c9h.prototype={
$1(d){return!this.a.x.u(0,d.a)},
$S:z+0}
B.c9i.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.c9j.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
B.c9k.prototype={
$1(d){var x=this.a
return x.p(new B.c9g(x,d))},
$S:3}
B.c9g.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.c9l.prototype={
$1(d){var x=this.c
x.toString
return this.a.KH(this.b,d,x)},
$S:10}
B.c9m.prototype={
$0(){var x=this.a
return x.p(new B.c9f(x,this.b))},
$S:0}
B.c9f.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cup.prototype={
$2(d,e){var x=null
return A.w(A.a([A.h(d,x,x,x,x,C.a5,x,x),A.h(e,x,x,x,x,C.bp,x,x)],y.p),C.u,C.h,C.k)},
$S:122}
B.cui.prototype={
$1(d){return C.e.gJ(d.b.split(" "))},
$S:492}
B.cuj.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cuk.prototype={
$0(){return A.ae(this.a).ad("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.cul.prototype={
$0(){},
$S:0}
B.cum.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cun.prototype={
$0(){},
$S:0}
B.cuo.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a4k,A.dE)
x(B.aJ4,A.dx)
w(A.bS,[B.c9c,B.c9d,B.c9e,B.c9j,B.c9g,B.c9m,B.c9f,B.cuj,B.cuk,B.cul,B.cum,B.cun,B.cuo])
w(A.bu,[B.c9h,B.c9i,B.c9k,B.c9l,B.cui])
w(A.eV,[B.aLF,B.aOu])
x(B.cup,A.cC)})()
A.bF(b.typeUniverse,JSON.parse('{"a4k":{"J":[],"e":[],"f":[]},"aJ4":{"a2":["a4k"]},"aLF":{"J":[],"e":[],"f":[]},"aOu":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{b:x("ax<t<pw>>"),m:x("ax<tQ?>"),v:x("ex"),E:x("pt"),S:x("r<pw>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("dk<c>"),q:x("df"),z:x("@"),r:x("v"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bBG=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a8A=new A.bP(22,null,null,null)
D.cbX=new A.E("Quem \xe9 para voc\xeas?",null,C.L,null,null,null,null,null,null,null)})()};
(a=>{a["S3o5l+1QHU4Cm+kxp6Uq2L+s5C4="]=a.current})($__dart_deferred_initializers__);