((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dvj(d){return new B.a4y(d,null)},
d_Y(d){var x,w=C.j.aM(new A.aa(Date.now(),0,!1).cd(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a4y:function a4y(d,e){this.d=d
this.a=e},
aJc:function aJc(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
c8X:function c8X(d,e){this.a=d
this.b=e},
c8Y:function c8Y(d,e){this.a=d
this.b=e},
c8Z:function c8Z(d){this.a=d},
c91:function c91(d){this.a=d},
c92:function c92(d){this.a=d},
c93:function c93(d){this.a=d},
c94:function c94(d){this.a=d},
c90:function c90(d,e){this.a=d
this.b=e},
c95:function c95(d,e,f){this.a=d
this.b=e
this.c=f},
c96:function c96(d,e){this.a=d
this.b=e},
c9_:function c9_(d,e){this.a=d
this.b=e},
aLO:function aLO(d,e,f){this.e=d
this.f=e
this.a=f},
aOF:function aOF(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cu3:function cu3(){},
ctX:function ctX(){},
ctY:function ctY(d,e){this.a=d
this.b=e},
ctZ:function ctZ(d,e){this.a=d
this.b=e},
cu_:function cu_(){},
cu0:function cu0(d){this.a=d},
cu1:function cu1(){},
cu2:function cu2(d){this.a=d},
aWp(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aWp=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.O()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aE("review_join_request",A.S(["p_request",d,"p_approve",e],y.N,v),v),$async$aWp)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.R("guests").bg(0,A.S(["group_label",f],v,v)).V("id",u),$async$aWp)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aWp,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[254]
B=a.updateHolder(c[48],B)
D=c[329]
B.a4y.prototype={
P(){return new B.aJc(A.aN(y.N))}}
B.aJc.prototype={
KG(d,e,f){return this.bgi(d,e,f)},
bgi(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$KG=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gS()
n=o.a_(0,$.jl().gb2(),y.E)
s.p(new B.c8X(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aWp(d.a,e,r),$async$KG)
case 6:o.ak($.a0d().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dpr(n,f),$async$KG)
case 9:case 8:o=d.c
p.a3(A.c8(null,null,null,null,null,C.x,null,A.h(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.c8Y(s,d))
p.a3(C.e2)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.c8Z(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$KG,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gS(),f=g.F($.cs(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.oo
else{g=g.F($.a0d().$1(d),y.b)
g=g.gv(g)
x=g==null?E.oo:g}g=J.dQ(x,new B.c91(i))
w=A.V(g,g.$ti.i("A.E"))
v=A.f3(new A.a7(w,new B.c92(i),A.a8(w).i("a7<1>")))
if(v==null)v=A.f3(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.I)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.ik(f.gcO())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.fJ,A.EK("Pedidos para entrar",e)],u)
if(t)e.push(new A.c6("Pedidos",h,A.a([A.Ea(A.a([new A.hi("Ver convidados",new B.c93(a0),!0,h)],u),C.h8,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aOF(v,i.y,i.z,new B.c94(i),new B.c95(i,v,d),new A.di(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.I)(g),++s){r=g[s]
l=r.f
k=C.j.aM(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAm()
if((j==null?0:j)>0)l.push("traz "+A.p(r.gAm()))
o.push(new A.ir(new B.aLO(r,44,h),r.c,C.e.a1(l,", "),new A.kw("Ver",new B.c96(i,r),!1,h),!1,h,!1,h))}t.push(new A.c6("Outros pedidos ("+q+")",h,A.a([A.eR(o,0)],u),16,h))}C.e.n(e,t)}return A.cN(h,C.cQ,A.nR(C.f4,40,e,h,!0,!1),!0,h)}}
B.aLO.prototype={
b7(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.nw().$1(v),y.m)
x=v.gv(v)}v=x==null?null:x.d
return new A.cl(w.c,this.f,v,!1,!0,null)}}
B.aOF.prototype={
b7(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.nw().$1(a0),y.m)
x=a0.gv(a0)}a0=x==null
w=a0?e:x.gaa8()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cu3()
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
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ac,A.K(p,C.u,C.bV,C.k,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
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
l.push(new A.eN(k*22,e,e,e,e,e,A.y(e,new A.cl(j.b,28,j.c,!1,!0,e),C.r,e,e,new A.R(e,e,new A.dx(i,i,i,i),e,e,e,C.ar),e,e,e,e,e,e,e),e));++k}o=A.aF(new A.br(C.au,e,C.az,C.x,l,e),32,32+(m-1)*22)
n=A.dq(a0,0,A.el(2,"count",p),n)
n=new A.al(n,new B.ctX(),n.$ti.i("al<b_.E,c>")).a1(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.S,C.iT,C.ac,A.K(A.a([o,C.ab,A.a2(A.h("Em comum: "+n+a0,2,e,e,e,C.L,e,e),1)],q),C.u,C.h,C.k,0,e)],q))}a0=d.f
if(d.gav2()!=null){p=d.gav2()
p.toString
r.push(new A.fK(p+", "+B.d_Y(a0),10,e))}else r.push(new A.fK(B.d_Y(a0)[0].toUpperCase()+C.f.bD(B.d_Y(a0),1),10,e))
r.push(C.S)
r.push(D.cce)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bCm[h]
o=p===g
n=o?$.ay:C.an
o=o?C.t:C.y
a0.push(new A.i1(A.fo(C.H,A.h(g,e,e,e,e,new A.P(!0,o,e,e,e,e,14,C.F,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aL,new A.dE(n,e,e,e,C.ad),C.fA,e,38,e,C.cz,e),new B.ctY(f,g),g,e))}r.push(A.eq(C.bn,a0,C.r,C.bt,8,8))
if(!a1)r.push(new A.hi("Ver perfil",new B.ctZ(a2,d),!0,e))
r.push(C.ac)
a0=f.r
a1=A.a2(new A.hi("Recusar",a0?new B.cu_():new B.cu0(f),!0,e),1)
r.push(A.K(A.a([a1,C.ab,A.a2(new A.hi("Aceitar",a0?new B.cu1():new B.cu2(f),!1,e),1)],q),C.u,C.h,C.k,0,e))
return A.y(e,A.x(r,C.E,C.h,C.k),C.r,e,e,new A.R(C.t,e,s,v,e,e,C.z),e,e,C.nC,C.cm,e,e,e)}}
var z=a.updateTypes(["C(pu)"])
B.c8X.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.c8Y.prototype={
$0(){return this.a.x.K(0,this.b.a)},
$S:0}
B.c8Z.prototype={
$0(){return this.a.z=!1},
$S:0}
B.c91.prototype={
$1(d){return!this.a.x.u(0,d.a)},
$S:z+0}
B.c92.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.c93.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
B.c94.prototype={
$1(d){var x=this.a
return x.p(new B.c90(x,d))},
$S:3}
B.c90.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.c95.prototype={
$1(d){var x=this.c
x.toString
return this.a.KG(this.b,d,x)},
$S:10}
B.c96.prototype={
$0(){var x=this.a
return x.p(new B.c9_(x,this.b))},
$S:0}
B.c9_.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cu3.prototype={
$2(d,e){var x=null
return A.x(A.a([A.h(d,x,x,x,x,C.a6,x,x),A.h(e,x,x,x,x,C.bm,x,x)],y.p),C.u,C.h,C.k)},
$S:122}
B.ctX.prototype={
$1(d){return C.e.gJ(d.b.split(" "))},
$S:458}
B.ctY.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.ctZ.prototype={
$0(){return A.ae(this.a).ad("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.cu_.prototype={
$0(){},
$S:0}
B.cu0.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cu1.prototype={
$0(){},
$S:0}
B.cu2.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a4y,A.dH)
x(B.aJc,A.dC)
w(A.bQ,[B.c8X,B.c8Y,B.c8Z,B.c93,B.c90,B.c96,B.c9_,B.ctY,B.ctZ,B.cu_,B.cu0,B.cu1,B.cu2])
w(A.bw,[B.c91,B.c92,B.c94,B.c95,B.ctX])
w(A.eQ,[B.aLO,B.aOF])
x(B.cu3,A.cJ)})()
A.bE(b.typeUniverse,JSON.parse('{"a4y":{"H":[],"e":[],"f":[]},"aJc":{"a_":["a4y"]},"aLO":{"H":[],"e":[],"f":[]},"aOF":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{b:x("ax<t<pu>>"),m:x("ax<tR?>"),v:x("ey"),E:x("qK"),S:x("r<pu>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("di<c>"),q:x("dj"),z:x("@"),r:x("v"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bCm=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a8D=new A.bS(22,null,null,null)
D.cce=new A.E("Quem \xe9 para voc\xeas?",null,C.L,null,null,null,null,null,null,null)})()};
(a=>{a["r9M6/wukldG+ppUPbYif+p7Gg+M="]=a.current})($__dart_deferred_initializers__);