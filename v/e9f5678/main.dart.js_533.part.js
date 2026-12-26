((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dzY(d){return new B.a4V(d,null)},
d4p(d){var x,w=C.k.aL(new A.aa(Date.now(),0,!1).cb(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a4V:function a4V(d,e){this.d=d
this.a=e},
aK1:function aK1(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
caG:function caG(d,e){this.a=d
this.b=e},
caH:function caH(d,e){this.a=d
this.b=e},
caI:function caI(d){this.a=d},
caL:function caL(d){this.a=d},
caM:function caM(d){this.a=d},
caN:function caN(d){this.a=d},
caO:function caO(d){this.a=d},
caK:function caK(d,e){this.a=d
this.b=e},
caP:function caP(d,e,f){this.a=d
this.b=e
this.c=f},
caQ:function caQ(d,e){this.a=d
this.b=e},
caJ:function caJ(d,e){this.a=d
this.b=e},
aMG:function aMG(d,e,f){this.e=d
this.f=e
this.a=f},
aPy:function aPy(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cx2:function cx2(){},
cwW:function cwW(){},
cwX:function cwX(d,e){this.a=d
this.b=e},
cwY:function cwY(d,e){this.a=d
this.b=e},
cwZ:function cwZ(){},
cx_:function cx_(d){this.a=d},
cx0:function cx0(){},
cx1:function cx1(d){this.a=d},
aXy(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aXy=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.Q()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aG("review_join_request",A.S(["p_request",d,"p_approve",e],y.N,v),v),$async$aXy)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bi(0,A.S(["group_label",f],v,v)).U("id",u),$async$aXy)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aXy,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[250]
B=a.updateHolder(c[49],B)
D=c[326]
B.a4V.prototype={
P(){return new B.aK1(A.aN(y.N))}}
B.aK1.prototype={
Lk(d,e,f){return this.bhN(d,e,f)},
bhN(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$Lk=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gR()
n=o.a_(0,$.hS().gb1(),y.E)
s.p(new B.caG(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aXy(d.a,e,r),$async$Lk)
case 6:o.ai($.R7().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.du6(n,f),$async$Lk)
case 9:case 8:o=d.c
p.a3(A.c3(null,null,null,null,null,C.x,null,A.h(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.caH(s,d))
p.a3(C.dX)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.caI(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Lk,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gR(),f=g.F($.cC(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.l8
else{g=g.F($.R7().$1(d),y.b)
g=g.gu(g)
x=g==null?E.l8:g}g=J.dV(x,new B.caL(i))
w=A.V(g,g.$ti.i("z.E"))
v=A.eJ(new A.a6(w,new B.caM(i),A.a8(w).i("a6<1>")))
if(v==null)v=A.eJ(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.J)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.i5(f.gcq())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.fU,A.AK("Pedidos para entrar",e)],u)
if(t)e.push(new A.cl("Pedidos",h,A.a([A.Tk(A.a([new A.fH("Ver convidados",new B.caN(a0),!0,h)],u),C.fQ,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aPy(v,i.y,i.z,new B.caO(i),new B.caP(i,v,d),new A.dn(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.J)(g),++s){r=g[s]
l=r.f
k=C.k.aL(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAA()
if((j==null?0:j)>0)l.push("traz "+A.o(r.gAA()))
o.push(new A.j8(new B.aMG(r,44,h),r.c,C.e.Z(l,", "),new A.qP("Ver",new B.caQ(i,r),!1,h),!1,h,!1,h))}t.push(new A.cl("Outros pedidos ("+q+")",h,A.a([A.fF(o,0)],u),16,h))}C.e.n(e,t)}return A.cP(h,C.dd,A.nT(C.fd,40,e,h,!0,!1),!0,h)}}
B.aMG.prototype={
b8(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.pe().$1(v),y.m)
x=v.gu(v)}v=x==null?null:x.d
return new A.cc(w.c,this.f,v,!1,!0,null)}}
B.aPy.prototype={
b8(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.pe().$1(a0),y.m)
x=a0.gu(a0)}a0=x==null
w=a0?e:x.gab0()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cx2()
t=d.gAA()
v=A.a5(22)
s=A.aX(C.bd,1)
r=d.c
q=y.p
r=A.a([A.c7(new A.cc(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.h(r,e,e,e,e,C.bX,C.a4,e)],q)
if(w.length!==0)r.push(A.h(w,e,e,e,e,C.J,C.a4,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a95],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a95],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.o(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ae,A.H(p,C.u,C.bI,C.j,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a8(a0)
n=o.c
m=A.cI(a0,0,A.d9(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("bn<1>")
k=0
for(;;){j=new A.bn(a0,0,3,o)
j.ci(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.be(C.t,2,C.ah,-1)
j=a0[k]
l.push(new A.ez(k*22,e,e,e,e,e,A.x(e,new A.cc(j.b,28,j.c,!1,!0,e),C.q,e,e,new A.R(e,e,new A.dF(i,i,i,i),e,e,e,C.ar),e,e,e,e,e,e,e),e));++k}o=A.aA(A.bD(C.aq,l,C.x,C.ax,e),32,32+(m-1)*22)
n=A.cI(a0,0,A.d9(2,"count",p),n)
n=new A.ak(n,new B.cwW(),n.$ti.i("ak<aP.E,c>")).Z(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.eg,C.ae,A.H(A.a([o,C.ad,A.X(A.h("Em comum: "+n+a0,2,e,e,e,C.J,e,e),1)],q),C.u,C.h,C.j,0,e)],q))}a0=d.f
if(d.gaw4()!=null){p=d.gaw4()
p.toString
r.push(new A.iH(p+", "+B.d4p(a0),10,e))}else r.push(new A.iH(B.d4p(a0)[0].toUpperCase()+C.f.bC(B.d4p(a0),1),10,e))
r.push(C.V)
r.push(D.cdy)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bCy[h]
o=p===g
n=o?$.aH:C.ai
o=o?C.t:C.y
a0.push(new A.fP(A.eZ(C.H,A.h(g,e,e,e,e,new A.P(!0,o,e,e,e,e,14,C.F,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aL,new A.cB(n,e,e,e,C.ag),C.fN,e,38,e,C.cm,e),new B.cwX(f,g),g,e))}r.push(A.eC(C.bq,a0,C.q,C.bG,8,8))
if(!a1)r.push(new A.fH("Ver perfil",new B.cwY(a2,d),!0,e))
r.push(C.ae)
a0=f.r
a1=A.X(new A.fH("Recusar",a0?new B.cwZ():new B.cx_(f),!0,e),1)
r.push(A.H(A.a([a1,C.ad,A.X(new A.fH("Aceitar",a0?new B.cx0():new B.cx1(f),!1,e),1)],q),C.u,C.h,C.j,0,e))
return A.x(e,A.w(r,C.C,C.h,C.j),C.q,e,e,new A.R(C.t,e,s,v,e,e,C.z),e,e,C.m5,C.cM,e,e,e)}}
var z=a.updateTypes(["C(pC)"])
B.caG.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.caH.prototype={
$0(){return this.a.x.M(0,this.b.a)},
$S:0}
B.caI.prototype={
$0(){return this.a.z=!1},
$S:0}
B.caL.prototype={
$1(d){return!this.a.x.v(0,d.a)},
$S:z+0}
B.caM.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.caN.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
B.caO.prototype={
$1(d){var x=this.a
return x.p(new B.caK(x,d))},
$S:3}
B.caK.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.caP.prototype={
$1(d){var x=this.c
x.toString
return this.a.Lk(this.b,d,x)},
$S:11}
B.caQ.prototype={
$0(){var x=this.a
return x.p(new B.caJ(x,this.b))},
$S:0}
B.caJ.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cx2.prototype={
$2(d,e){var x=null
return A.w(A.a([A.h(d,x,x,x,x,C.a3,x,x),A.h(e,x,x,x,x,C.bF,x,x)],y.p),C.u,C.h,C.j)},
$S:127}
B.cwW.prototype={
$1(d){return C.e.gI(d.b.split(" "))},
$S:498}
B.cwX.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cwY.prototype={
$0(){return A.af(this.a).ah("/u/"+A.o(this.b.b),null,y.X)},
$S:0}
B.cwZ.prototype={
$0(){},
$S:0}
B.cx_.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cx0.prototype={
$0(){},
$S:0}
B.cx1.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a4V,A.dG)
x(B.aK1,A.dz)
w(A.bR,[B.caG,B.caH,B.caI,B.caN,B.caK,B.caQ,B.caJ,B.cwX,B.cwY,B.cwZ,B.cx_,B.cx0,B.cx1])
w(A.by,[B.caL,B.caM,B.caO,B.caP,B.cwW])
w(A.eR,[B.aMG,B.aPy])
x(B.cx2,A.cz)})()
A.bB(b.typeUniverse,JSON.parse('{"a4V":{"I":[],"e":[],"f":[]},"aK1":{"Z":["a4V"]},"aMG":{"I":[],"e":[],"f":[]},"aPy":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{b:x("av<t<pC>>"),m:x("av<tU?>"),v:x("eH"),E:x("pz"),S:x("r<pC>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("dn<c>"),q:x("dh"),z:x("@"),r:x("u"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bCy=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a95=new A.bK(22,null,null,null)
D.cdy=new A.D("Quem \xe9 para voc\xeas?",null,C.J,null,null,null,null,null,null,null)})()};
(a=>{a["9cgEYfSP77Wp7tnV87F/3ncMrIg="]=a.current})($__dart_deferred_initializers__);