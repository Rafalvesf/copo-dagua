((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dvo(d){return new B.a4z(d,null)},
d02(d){var x,w=C.j.aM(new A.aa(Date.now(),0,!1).cd(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a4z:function a4z(d,e){this.d=d
this.a=e},
aJf:function aJf(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
c95:function c95(d,e){this.a=d
this.b=e},
c96:function c96(d,e){this.a=d
this.b=e},
c97:function c97(d){this.a=d},
c9a:function c9a(d){this.a=d},
c9b:function c9b(d){this.a=d},
c9c:function c9c(d){this.a=d},
c9d:function c9d(d){this.a=d},
c99:function c99(d,e){this.a=d
this.b=e},
c9e:function c9e(d,e,f){this.a=d
this.b=e
this.c=f},
c9f:function c9f(d,e){this.a=d
this.b=e},
c98:function c98(d,e){this.a=d
this.b=e},
aLR:function aLR(d,e,f){this.e=d
this.f=e
this.a=f},
aOI:function aOI(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cua:function cua(){},
cu3:function cu3(){},
cu4:function cu4(d,e){this.a=d
this.b=e},
cu5:function cu5(d,e){this.a=d
this.b=e},
cu6:function cu6(){},
cu7:function cu7(d){this.a=d},
cu8:function cu8(){},
cu9:function cu9(d){this.a=d},
aWr(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aWr=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.O()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aE("review_join_request",A.S(["p_request",d,"p_approve",e],y.N,v),v),$async$aWr)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.R("guests").bg(0,A.S(["group_label",f],v,v)).V("id",u),$async$aWr)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aWr,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[255]
B=a.updateHolder(c[48],B)
D=c[329]
B.a4z.prototype={
P(){return new B.aJf(A.aN(y.N))}}
B.aJf.prototype={
KF(d,e,f){return this.bgi(d,e,f)},
bgi(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$KF=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gS()
n=o.a_(0,$.jk().gb2(),y.E)
s.p(new B.c95(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aWr(d.a,e,r),$async$KF)
case 6:o.ak($.a0e().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dpw(n,f),$async$KF)
case 9:case 8:o=d.c
p.a3(A.c8(null,null,null,null,null,C.x,null,A.h(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.c96(s,d))
p.a3(C.e3)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.c97(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$KF,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gS(),f=g.F($.cs(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.oo
else{g=g.F($.a0e().$1(d),y.b)
g=g.gv(g)
x=g==null?E.oo:g}g=J.dQ(x,new B.c9a(i))
w=A.V(g,g.$ti.i("A.E"))
v=A.eX(new A.a7(w,new B.c9b(i),A.a8(w).i("a7<1>")))
if(v==null)v=A.eX(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.H)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.iB(f.gcO())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.hi,A.EK("Pedidos para entrar",e)],u)
if(t)e.push(new A.c5("Pedidos",h,A.a([A.Ea(A.a([new A.h5("Ver convidados",new B.c9c(a0),!0,h)],u),C.h8,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aOI(v,i.y,i.z,new B.c9d(i),new B.c9e(i,v,d),new A.dh(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.H)(g),++s){r=g[s]
l=r.f
k=C.j.aM(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAm()
if((j==null?0:j)>0)l.push("traz "+A.p(r.gAm()))
o.push(new A.iq(new B.aLR(r,44,h),r.c,C.e.a2(l,", "),new A.m9("Ver",new B.c9f(i,r),!1,h),!1,h,!1,h))}t.push(new A.c5("Outros pedidos ("+q+")",h,A.a([A.eQ(o,0)],u),16,h))}C.e.n(e,t)}return A.cN(h,C.cQ,A.nR(C.f4,40,e,h,!0,!1),!0,h)}}
B.aLR.prototype={
b7(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.nv().$1(v),y.m)
x=v.gv(v)}v=x==null?null:x.d
return new A.cl(w.c,this.f,v,!1,!0,null)}}
B.aOI.prototype={
b7(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.nv().$1(a0),y.m)
x=a0.gv(a0)}a0=x==null
w=a0?e:x.gaa8()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cua()
t=d.gAm()
v=A.a5(22)
s=A.aV(C.bg,1)
r=d.c
q=y.p
r=A.a([A.bX(new A.cl(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.h(r,e,e,e,e,C.cd,C.a3,e)],q)
if(w.length!==0)r.push(A.h(w,e,e,e,e,C.L,C.a3,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a8D],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a8D],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.p(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ac,A.J(p,C.u,C.bV,C.k,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a8(a0)
n=o.c
m=A.dq(a0,0,A.el(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("bo<1>")
k=0
for(;;){j=new A.bo(a0,0,3,o)
j.cf(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.ba(C.t,2,C.ag,-1)
j=a0[k]
l.push(new A.eN(k*22,e,e,e,e,e,A.y(e,new A.cl(j.b,28,j.c,!1,!0,e),C.r,e,e,new A.R(e,e,new A.du(i,i,i,i),e,e,e,C.ar),e,e,e,e,e,e,e),e));++k}o=A.aF(new A.bq(C.au,e,C.az,C.x,l,e),32,32+(m-1)*22)
n=A.dq(a0,0,A.el(2,"count",p),n)
n=new A.al(n,new B.cu3(),n.$ti.i("al<b_.E,c>")).a2(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.S,C.iV,C.ac,A.J(A.a([o,C.ab,A.a2(A.h("Em comum: "+n+a0,2,e,e,e,C.L,e,e),1)],q),C.u,C.h,C.k,0,e)],q))}a0=d.f
if(d.gav2()!=null){p=d.gav2()
p.toString
r.push(new A.fK(p+", "+B.d02(a0),10,e))}else r.push(new A.fK(B.d02(a0)[0].toUpperCase()+C.f.bC(B.d02(a0),1),10,e))
r.push(C.S)
r.push(D.ccb)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bCl[h]
o=p===g
n=o?$.ay:C.an
o=o?C.t:C.y
a0.push(new A.i1(A.fo(C.H,A.h(g,e,e,e,e,new A.P(!0,o,e,e,e,e,14,C.F,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aL,new A.dE(n,e,e,e,C.ad),C.fB,e,38,e,C.cs,e),new B.cu4(f,g),g,e))}r.push(A.eq(C.bm,a0,C.r,C.bt,8,8))
if(!a1)r.push(new A.h5("Ver perfil",new B.cu5(a2,d),!0,e))
r.push(C.ac)
a0=f.r
a1=A.a2(new A.h5("Recusar",a0?new B.cu6():new B.cu7(f),!0,e),1)
r.push(A.J(A.a([a1,C.ab,A.a2(new A.h5("Aceitar",a0?new B.cu8():new B.cu9(f),!1,e),1)],q),C.u,C.h,C.k,0,e))
return A.y(e,A.x(r,C.E,C.h,C.k),C.r,e,e,new A.R(C.t,e,s,v,e,e,C.z),e,e,C.nB,C.cm,e,e,e)}}
var z=a.updateTypes(["B(pw)"])
B.c95.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.c96.prototype={
$0(){return this.a.x.K(0,this.b.a)},
$S:0}
B.c97.prototype={
$0(){return this.a.z=!1},
$S:0}
B.c9a.prototype={
$1(d){return!this.a.x.u(0,d.a)},
$S:z+0}
B.c9b.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.c9c.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
B.c9d.prototype={
$1(d){var x=this.a
return x.p(new B.c99(x,d))},
$S:3}
B.c99.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.c9e.prototype={
$1(d){var x=this.c
x.toString
return this.a.KF(this.b,d,x)},
$S:10}
B.c9f.prototype={
$0(){var x=this.a
return x.p(new B.c98(x,this.b))},
$S:0}
B.c98.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cua.prototype={
$2(d,e){var x=null
return A.x(A.a([A.h(d,x,x,x,x,C.a6,x,x),A.h(e,x,x,x,x,C.bl,x,x)],y.p),C.u,C.h,C.k)},
$S:120}
B.cu3.prototype={
$1(d){return C.e.gJ(d.b.split(" "))},
$S:477}
B.cu4.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cu5.prototype={
$0(){return A.ae(this.a).ad("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.cu6.prototype={
$0(){},
$S:0}
B.cu7.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cu8.prototype={
$0(){},
$S:0}
B.cu9.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a4z,A.dH)
x(B.aJf,A.dC)
w(A.bR,[B.c95,B.c96,B.c97,B.c9c,B.c99,B.c9f,B.c98,B.cu4,B.cu5,B.cu6,B.cu7,B.cu8,B.cu9])
w(A.bw,[B.c9a,B.c9b,B.c9d,B.c9e,B.cu3])
w(A.eV,[B.aLR,B.aOI])
x(B.cua,A.cG)})()
A.bG(b.typeUniverse,JSON.parse('{"a4z":{"I":[],"e":[],"f":[]},"aJf":{"a_":["a4z"]},"aLR":{"I":[],"e":[],"f":[]},"aOI":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{b:x("ax<t<pw>>"),m:x("ax<tS?>"),v:x("ey"),E:x("qK"),S:x("r<pw>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("dh<c>"),q:x("di"),z:x("@"),r:x("v"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bCl=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a8D=new A.bS(22,null,null,null)
D.ccb=new A.E("Quem \xe9 para voc\xeas?",null,C.L,null,null,null,null,null,null,null)})()};
(a=>{a["lm35VtGJCWcqWh+vDNCT08V/5QQ="]=a.current})($__dart_deferred_initializers__);