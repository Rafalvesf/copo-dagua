((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dvm(d){return new B.a4h(d,null)},
d03(d){var x,w=C.j.aK(new A.aa(Date.now(),0,!1).c1(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a4h:function a4h(d,e){this.d=d
this.a=e},
aJ2:function aJ2(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
c8T:function c8T(d,e){this.a=d
this.b=e},
c8U:function c8U(d,e){this.a=d
this.b=e},
c8V:function c8V(d){this.a=d},
c8Y:function c8Y(d){this.a=d},
c8Z:function c8Z(d){this.a=d},
c9_:function c9_(d){this.a=d},
c90:function c90(d){this.a=d},
c8X:function c8X(d,e){this.a=d
this.b=e},
c91:function c91(d,e,f){this.a=d
this.b=e
this.c=f},
c92:function c92(d,e){this.a=d
this.b=e},
c8W:function c8W(d,e){this.a=d
this.b=e},
aLD:function aLD(d,e,f){this.e=d
this.f=e
this.a=f},
aOs:function aOs(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cu5:function cu5(){},
ctZ:function ctZ(){},
cu_:function cu_(d,e){this.a=d
this.b=e},
cu0:function cu0(d,e){this.a=d
this.b=e},
cu1:function cu1(){},
cu2:function cu2(d){this.a=d},
cu3:function cu3(){},
cu4:function cu4(d){this.a=d},
aWa(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aWa=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.Q()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aE("review_join_request",A.R(["p_request",d,"p_approve",e],y.N,v),v),$async$aWa)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bg(0,A.R(["group_label",f],v,v)).W("id",u),$async$aWa)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aWa,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[247]
B=a.updateHolder(c[48],B)
D=c[323]
B.a4h.prototype={
R(){return new B.aJ2(A.aO(y.N))}}
B.aJ2.prototype={
KC(d,e,f){return this.bga(d,e,f)},
bga(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$KC=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gP()
n=o.a_(0,$.iN().gb1(),y.E)
s.p(new B.c8T(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aWa(d.a,e,r),$async$KC)
case 6:o.ak($.QK().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dpw(n,f),$async$KC)
case 9:case 8:o=d.c
p.a3(A.c7(null,null,null,null,null,C.x,null,A.h(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.c8U(s,d))
p.a3(C.e1)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.c8V(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$KC,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gP(),f=g.F($.co(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.kT
else{g=g.F($.QK().$1(d),y.b)
g=g.gv(g)
x=g==null?E.kT:g}g=J.dN(x,new B.c8Y(i))
w=A.W(g,g.$ti.i("z.E"))
v=A.eW(new A.a7(w,new B.c8Z(i),A.a8(w).i("a7<1>")))
if(v==null)v=A.eW(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.H)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.j_(f.gcG())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.hj,A.EG("Pedidos para entrar",e)],u)
if(t)e.push(new A.bU("Pedidos",h,A.a([A.E6(A.a([new A.eV("Ver convidados",new B.c9_(a0),!0,h)],u),C.h8,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aOs(v,i.y,i.z,new B.c90(i),new B.c91(i,v,d),new A.dj(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.H)(g),++s){r=g[s]
l=r.f
k=C.j.aK(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAj()
if((j==null?0:j)>0)l.push("traz "+A.p(r.gAj()))
o.push(new A.iV(new B.aLD(r,44,h),r.c,C.e.a2(l,", "),new A.m9("Ver",new B.c92(i,r),!1,h),!1,h,!1,h))}t.push(new A.bU("Outros pedidos ("+q+")",h,A.a([A.f9(o,0)],u),16,h))}C.e.n(e,t)}return A.cO(h,C.cO,A.nQ(C.f7,40,e,h,!0,!1),!0,h)}}
B.aLD.prototype={
b8(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.nw().$1(v),y.m)
x=v.gv(v)}v=x==null?null:x.d
return new A.cg(w.c,this.f,v,!1,!0,null)}}
B.aOs.prototype={
b8(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.nw().$1(a0),y.m)
x=a0.gv(a0)}a0=x==null
w=a0?e:x.gaa3()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cu5()
t=d.gAj()
v=A.a5(22)
s=A.b_(C.bg,1)
r=d.c
q=y.p
r=A.a([A.bW(new A.cg(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.h(r,e,e,e,e,C.cc,C.a4,e)],q)
if(w.length!==0)r.push(A.h(w,e,e,e,e,C.L,C.a4,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a8u],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a8u],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.p(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ad,A.J(p,C.u,C.bI,C.k,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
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
l.push(new A.eH(k*22,e,e,e,e,e,A.y(e,new A.cg(j.b,28,j.c,!1,!0,e),C.r,e,e,new A.S(e,e,new A.dB(i,i,i,i),e,e,e,C.aq),e,e,e,e,e,e,e),e));++k}o=A.aB(A.bG(C.as,l,C.x,C.ay,e),32,32+(m-1)*22)
n=A.d2(a0,0,A.dV(2,"count",p),n)
n=new A.am(n,new B.ctZ(),n.$ti.i("am<aV.E,c>")).a2(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.fh,C.ad,A.J(A.a([o,C.ac,A.Z(A.h("Em comum: "+n+a0,2,e,e,e,C.L,e,e),1)],q),C.u,C.h,C.k,0,e)],q))}a0=d.f
if(d.gauX()!=null){p=d.gauX()
p.toString
r.push(new A.fI(p+", "+B.d03(a0),10,e))}else r.push(new A.fI(B.d03(a0)[0].toUpperCase()+C.f.bB(B.d03(a0),1),10,e))
r.push(C.V)
r.push(D.cbQ)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bBB[h]
o=p===g
n=o?$.ay:C.al
o=o?C.t:C.y
a0.push(new A.hO(A.eZ(C.H,A.h(g,e,e,e,e,new A.P(!0,o,e,e,e,e,14,C.F,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aJ,new A.cT(n,e,e,e,C.ag),C.fC,e,38,e,C.cw,e),new B.cu_(f,g),g,e))}r.push(A.eo(C.bk,a0,C.r,C.br,8,8))
if(!a1)r.push(new A.eV("Ver perfil",new B.cu0(a2,d),!0,e))
r.push(C.ad)
a0=f.r
a1=A.Z(new A.eV("Recusar",a0?new B.cu1():new B.cu2(f),!0,e),1)
r.push(A.J(A.a([a1,C.ac,A.Z(new A.eV("Aceitar",a0?new B.cu3():new B.cu4(f),!1,e),1)],q),C.u,C.h,C.k,0,e))
return A.y(e,A.w(r,C.E,C.h,C.k),C.r,e,e,new A.S(C.t,e,s,v,e,e,C.z),e,e,C.nz,C.cn,e,e,e)}}
var z=a.updateTypes(["C(pt)"])
B.c8T.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.c8U.prototype={
$0(){return this.a.x.K(0,this.b.a)},
$S:0}
B.c8V.prototype={
$0(){return this.a.z=!1},
$S:0}
B.c8Y.prototype={
$1(d){return!this.a.x.u(0,d.a)},
$S:z+0}
B.c8Z.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.c9_.prototype={
$0(){return A.i1(this.a,!0)},
$S:0}
B.c90.prototype={
$1(d){var x=this.a
return x.p(new B.c8X(x,d))},
$S:3}
B.c8X.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.c91.prototype={
$1(d){var x=this.c
x.toString
return this.a.KC(this.b,d,x)},
$S:10}
B.c92.prototype={
$0(){var x=this.a
return x.p(new B.c8W(x,this.b))},
$S:0}
B.c8W.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cu5.prototype={
$2(d,e){var x=null
return A.w(A.a([A.h(d,x,x,x,x,C.a5,x,x),A.h(e,x,x,x,x,C.bp,x,x)],y.p),C.u,C.h,C.k)},
$S:114}
B.ctZ.prototype={
$1(d){return C.e.gJ(d.b.split(" "))},
$S:510}
B.cu_.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cu0.prototype={
$0(){return A.ae(this.a).ad("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.cu1.prototype={
$0(){},
$S:0}
B.cu2.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cu3.prototype={
$0(){},
$S:0}
B.cu4.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a4h,A.dF)
x(B.aJ2,A.dC)
w(A.bS,[B.c8T,B.c8U,B.c8V,B.c9_,B.c8X,B.c92,B.c8W,B.cu_,B.cu0,B.cu1,B.cu2,B.cu3,B.cu4])
w(A.bx,[B.c8Y,B.c8Z,B.c90,B.c91,B.ctZ])
w(A.eT,[B.aLD,B.aOs])
x(B.cu5,A.cG)})()
A.bH(b.typeUniverse,JSON.parse('{"a4h":{"I":[],"e":[],"f":[]},"aJ2":{"a2":["a4h"]},"aLD":{"I":[],"e":[],"f":[]},"aOs":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{b:x("ax<t<pt>>"),m:x("ax<tQ?>"),v:x("ex"),E:x("qI"),S:x("r<pt>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("dj<c>"),q:x("dk"),z:x("@"),r:x("v"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bBB=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a8u=new A.bP(22,null,null,null)
D.cbQ=new A.F("Quem \xe9 para voc\xeas?",null,C.L,null,null,null,null,null,null,null)})()};
(a=>{a["e+2IikA4unj+Mh0hHCQF33L+9Z0="]=a.current})($__dart_deferred_initializers__);