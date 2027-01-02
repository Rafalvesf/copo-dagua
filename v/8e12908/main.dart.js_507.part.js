((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dwj(d){return new B.a4u(d,null)},
d1_(d){var x,w=C.j.aM(new A.aa(Date.now(),0,!1).c3(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a4u:function a4u(d,e){this.d=d
this.a=e},
aJb:function aJb(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
c92:function c92(d,e){this.a=d
this.b=e},
c93:function c93(d,e){this.a=d
this.b=e},
c94:function c94(d){this.a=d},
c97:function c97(d){this.a=d},
c98:function c98(d){this.a=d},
c99:function c99(d){this.a=d},
c9a:function c9a(d){this.a=d},
c96:function c96(d,e){this.a=d
this.b=e},
c9b:function c9b(d,e,f){this.a=d
this.b=e
this.c=f},
c9c:function c9c(d,e){this.a=d
this.b=e},
c95:function c95(d,e){this.a=d
this.b=e},
aLN:function aLN(d,e,f){this.e=d
this.f=e
this.a=f},
aOD:function aOD(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cuI:function cuI(){},
cuB:function cuB(){},
cuC:function cuC(d,e){this.a=d
this.b=e},
cuD:function cuD(d,e){this.a=d
this.b=e},
cuE:function cuE(){},
cuF:function cuF(d){this.a=d},
cuG:function cuG(){},
cuH:function cuH(d){this.a=d},
aWs(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aWs=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.Q()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aF("review_join_request",A.R(["p_request",d,"p_approve",e],y.N,v),v),$async$aWs)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bi(0,A.R(["group_label",f],v,v)).W("id",u),$async$aWs)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aWs,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[237]
B=a.updateHolder(c[48],B)
D=c[315]
B.a4u.prototype={
R(){return new B.aJb(A.aN(y.N))}}
B.aJb.prototype={
Ld(d,e,f){return this.bhq(d,e,f)},
bhq(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$Ld=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gP()
n=o.a_(0,$.hR().gb0(),y.E)
s.p(new B.c92(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aWs(d.a,e,r),$async$Ld)
case 6:o.aj($.QR().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dqu(n,f),$async$Ld)
case 9:case 8:o=d.c
p.a3(A.c0(null,null,null,null,null,C.x,null,A.h(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.c93(s,d))
p.a3(C.dU)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.c94(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Ld,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gP(),f=g.F($.cy(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.l0
else{g=g.F($.QR().$1(d),y.b)
g=g.gv(g)
x=g==null?E.l0:g}g=J.dY(x,new B.c97(i))
w=A.V(g,g.$ti.i("z.E"))
v=A.eM(new A.a7(w,new B.c98(i),A.a8(w).i("a7<1>")))
if(v==null)v=A.eM(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.I)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.iw(f.gcB())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.hp,A.ED("Pedidos para entrar",e)],u)
if(t)e.push(new A.c2("Pedidos",h,A.a([A.T4(A.a([new A.fl("Ver convidados",new B.c99(a0),!0,h)],u),C.fJ,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aOD(v,i.y,i.z,new B.c9a(i),new B.c9b(i,v,d),new A.dk(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.I)(g),++s){r=g[s]
l=r.f
k=C.j.aM(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAy()
if((j==null?0:j)>0)l.push("traz "+A.p(r.gAy()))
o.push(new A.iY(new B.aLN(r,44,h),r.c,C.e.a1(l,", "),new A.nI("Ver",new B.c9c(i,r),!1,h),!1,h,!1,h))}t.push(new A.c2("Outros pedidos ("+q+")",h,A.a([A.fc(o,0)],u),16,h))}C.e.n(e,t)}return A.cT(h,C.d4,A.op(C.ft,40,e,h,!0,!1),!0,h)}}
B.aLN.prototype={
bb(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.nu().$1(v),y.m)
x=v.gv(v)}v=x==null?null:x.d
return new A.cd(w.c,this.f,v,!1,!0,null)}}
B.aOD.prototype={
bb(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.nu().$1(a0),y.m)
x=a0.gv(a0)}a0=x==null
w=a0?e:x.gaaO()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cuI()
t=d.gAy()
v=A.a5(22)
s=A.b_(C.be,1)
r=d.c
q=y.p
r=A.a([A.c9(new A.cd(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.h(r,e,e,e,e,C.cb,C.a4,e)],q)
if(w.length!==0)r.push(A.h(w,e,e,e,e,C.L,C.a4,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a8T],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a8T],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.p(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ac,A.G(p,C.u,C.bG,C.k,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a8(a0)
n=o.c
m=A.d2(a0,0,A.dU(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("bo<1>")
k=0
for(;;){j=new A.bo(a0,0,3,o)
j.cg(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.bb(C.t,2,C.ah,-1)
j=a0[k]
l.push(new A.eI(k*22,e,e,e,e,e,A.x(e,new A.cd(j.b,28,j.c,!1,!0,e),C.r,e,e,new A.S(e,e,new A.dE(i,i,i,i),e,e,e,C.aq),e,e,e,e,e,e,e),e));++k}o=A.aD(A.bH(C.au,l,C.x,C.ay,e),32,32+(m-1)*22)
n=A.d2(a0,0,A.dU(2,"count",p),n)
n=new A.am(n,new B.cuB(),n.$ti.i("am<aV.E,c>")).a1(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.eC,C.ac,A.G(A.a([o,C.aa,A.a0(A.h("Em comum: "+n+a0,2,e,e,e,C.L,e,e),1)],q),C.u,C.h,C.k,0,e)],q))}a0=d.f
if(d.gavN()!=null){p=d.gavN()
p.toString
r.push(new A.hw(p+", "+B.d1_(a0),10,e))}else r.push(new A.hw(B.d1_(a0)[0].toUpperCase()+C.f.bB(B.d1_(a0),1),10,e))
r.push(C.V)
r.push(D.ccP)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bCa[h]
o=p===g
n=o?$.aB:C.am
o=o?C.t:C.y
a0.push(new A.hf(A.eY(C.H,A.h(g,e,e,e,e,new A.P(!0,o,e,e,e,e,14,C.F,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aJ,new A.cw(n,e,e,e,C.ae),C.fF,e,38,e,C.ct,e),new B.cuC(f,g),g,e))}r.push(A.ep(C.bk,a0,C.r,C.bt,8,8))
if(!a1)r.push(new A.fl("Ver perfil",new B.cuD(a2,d),!0,e))
r.push(C.ac)
a0=f.r
a1=A.a0(new A.fl("Recusar",a0?new B.cuE():new B.cuF(f),!0,e),1)
r.push(A.G(A.a([a1,C.aa,A.a0(new A.fl("Aceitar",a0?new B.cuG():new B.cuH(f),!1,e),1)],q),C.u,C.h,C.k,0,e))
return A.x(e,A.w(r,C.E,C.h,C.k),C.r,e,e,new A.S(C.t,e,s,v,e,e,C.z),e,e,C.lY,C.co,e,e,e)}}
var z=a.updateTypes(["B(pv)"])
B.c92.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.c93.prototype={
$0(){return this.a.x.M(0,this.b.a)},
$S:0}
B.c94.prototype={
$0(){return this.a.z=!1},
$S:0}
B.c97.prototype={
$1(d){return!this.a.x.u(0,d.a)},
$S:z+0}
B.c98.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.c99.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
B.c9a.prototype={
$1(d){var x=this.a
return x.p(new B.c96(x,d))},
$S:3}
B.c96.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.c9b.prototype={
$1(d){var x=this.c
x.toString
return this.a.Ld(this.b,d,x)},
$S:10}
B.c9c.prototype={
$0(){var x=this.a
return x.p(new B.c95(x,this.b))},
$S:0}
B.c95.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cuI.prototype={
$2(d,e){var x=null
return A.w(A.a([A.h(d,x,x,x,x,C.a5,x,x),A.h(e,x,x,x,x,C.bp,x,x)],y.p),C.u,C.h,C.k)},
$S:115}
B.cuB.prototype={
$1(d){return C.e.gI(d.b.split(" "))},
$S:484}
B.cuC.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cuD.prototype={
$0(){return A.ac(this.a).ad("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.cuE.prototype={
$0(){},
$S:0}
B.cuF.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cuG.prototype={
$0(){},
$S:0}
B.cuH.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a4u,A.dK)
x(B.aJb,A.dF)
w(A.bY,[B.c92,B.c93,B.c94,B.c99,B.c96,B.c9c,B.c95,B.cuC,B.cuD,B.cuE,B.cuF,B.cuG,B.cuH])
w(A.bD,[B.c97,B.c98,B.c9a,B.c9b,B.cuB])
w(A.eT,[B.aLN,B.aOD])
x(B.cuI,A.cM)})()
A.bI(b.typeUniverse,JSON.parse('{"a4u":{"J":[],"e":[],"f":[]},"aJb":{"a2":["a4u"]},"aLN":{"J":[],"e":[],"f":[]},"aOD":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{b:x("ax<t<pv>>"),m:x("ax<tP?>"),v:x("eE"),E:x("ps"),S:x("r<pv>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("dk<c>"),q:x("dl"),z:x("@"),r:x("v"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bCa=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a8T=new A.bL(22,null,null,null)
D.ccP=new A.D("Quem \xe9 para voc\xeas?",null,C.L,null,null,null,null,null,null,null)})()};
(a=>{a["jDiHy3GRt6S4iVtRuy4+RRzvCAk="]=a.current})($__dart_deferred_initializers__);