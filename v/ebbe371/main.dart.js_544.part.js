((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,E,G,H,I,K,L,M,B={a3W:function a3W(d,e,f){this.d=d
this.f=e
this.a=f},aeH:function aeH(){var _=this
_.w=$
_.x=!1
_.d=$
_.c=_.a=null},c67:function c67(d,e){this.a=d
this.b=e},c68:function c68(d,e){this.a=d
this.b=e},c69:function c69(d){this.a=d},
dr0(d){return new B.app(d,null)},
app:function app(d,e){this.e=d
this.a=e},
b27:function b27(d){this.a=d},
b26:function b26(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
b23:function b23(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b24:function b24(){},
b25:function b25(d){this.a=d},
PP:function PP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dpY(d){var x
switch(d.a){case 0:x="Novo"
break
case 1:x="Em an\xe1lise"
break
case 2:x="Aceite \u2014 sinal pendente"
break
case 3:x="Confirmado"
break
case 4:x="Conclu\xeddo"
break
case 5:x="Recusado"
break
default:x=null}return x}},D
J=c[1]
A=c[0]
C=c[2]
F=c[190]
E=c[71]
G=c[132]
H=c[189]
I=c[187]
K=c[114]
L=c[113]
M=c[70]
B=a.updateHolder(c[58],B)
D=c[188]
B.a3W.prototype={
P(){return new B.aeH()}}
B.aeH.prototype={
ga5v(){var x=this.w
return x===$?this.w=this.a.f:x},
So(d){return this.bkx(d)},
bkx(d){var x=0,w=A.n(y.v),v,u=2,t=[],s=this,r,q
var $async$So=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.p(new B.c67(s,d))
u=4
x=7
return A.d(L.aWA(s.a.d,d),$async$So)
case 7:s.gS().aj($.iO())
u=2
x=6
break
case 4:u=3
q=t.pop()
if(s.c==null){x=1
break}s.p(new B.c68(s,d))
s.c.O(y.q).f.a3(I.I0)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.p(new B.c69(s))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$So,w)},
t(d){var x,w,v,u,t=this,s=null,r=A.a5(20),q=t.ga5v()?C.lZ:C.k2
q=A.aY(q,$.ay,s,s,s)
x=y.u
w=A.a2(A.x(A.a([D.cgb,C.aN,A.h(t.ga5v()?"S\xf3 tu v\xeas esta contrata\xe7\xe3o, a conversa e os pagamentos.":"Os outros organizadores (e quem convidares) veem esta contrata\xe7\xe3o.",s,s,s,s,H.ze,s,s)],x),C.G,C.h,C.k),1)
v=t.ga5v()
u=$.ay
return A.y(s,A.K(A.a([q,C.ah,w,A.aBf(s,s,s,u,!1,C.a1,s,s,s,s,s,s,t.x?s:t.gb5q(),s,s,s,s,s,s,s,s,v)],x),C.u,C.h,C.k,0,s),C.r,s,s,new A.R(C.an,s,s,r,s,s,C.z),s,s,s,D.asP,s,s,s)}}
B.app.prototype={
b7(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.F($.rK(),y.y)
d=d.gv(d)
if(d==null)d=C.eW
x=this.e
w=x.w
v=d.jK(w)
u=x.r
d=C.f.aP(C.j.k(A.av(u)),2,"0")
t=C.f.aP(C.j.k(A.ao(u)),2,"0")
s=a1.F($.cs(),y.e).c
r=A.a([],y.x)
for(q=s.length,p=x.b,o=0;o<s.length;s.length===q||(0,A.I)(s),++o){n=s[o]
if(n.a===p){m=n.d
l=m==null||m.length===0
k=n.c
j=C.f.GM(l?k:k+" & "+m)
r.push(j.length===0?j:j[0].toUpperCase()+C.f.bD(j,1))}}i=A.f2(r)
r=x.at
h=r!=null
g=w<=0?0:C.l.ah(x.CW/w,0,1)
w=A.a([],y.p)
q=x.y
if(q!=null){p=x.gMx()?"Pagamento":"Sinal"
m=x.z
if(m==null)m=0
w.push(new A.ahm([q,p,m,x.as,x.gbsw(),x.ga9b()]))}if(h){q=x.ax
if(q==null)q=0
w.push(new A.ahm([r,"Restante",q,x.ay,x.gbuk(),x.ga9V()]))}f=h?"Falta pagar o restante":B.dpY(x.x)
e=x.x
A:{if(C.e5===e||C.h_===e){x=h?C.ik:C.cT
break A}if(C.dJ===e){x=C.aHA
break A}x=C.ik
break A}return A.cN(null,C.bz,A.azi(new B.b26(this,i,new B.b27(v),g,w,a1,f,x,d+"/"+t+"/"+A.az(u)),null),!0,null)}}
B.PP.prototype={
t(d){var x=null,w=this.e?x:C.iH
return A.y(x,A.K(A.a([A.a2(A.h(this.c,x,x,x,x,C.L,x,x),1),A.h(this.d,x,x,x,x,C.bC,x,x)],y.u),C.u,C.h,C.k,0,x),C.r,x,F.ks,new A.R(x,x,w,x,x,x,C.z),x,x,x,x,x,x,x)}}
var z=a.updateTypes(["D<~>(B)","D<lV>()"])
B.c67.prototype={
$0(){var x=this.a
x.x=!0
x.w=this.b},
$S:0}
B.c68.prototype={
$0(){return this.a.w=!this.b},
$S:0}
B.c69.prototype={
$0(){return this.a.x=!1},
$S:0}
B.b27.prototype={
$1(d){return A.aJ(A.jh(d,this.a),!0)},
$S:111}
B.b26.prototype={
$2(a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=A.aS(a9,C.b3,y.A).w,a3=a0.a,a4=a3.e,a5=a4.c,a6=A.iB(a5),a7=A.a([],y.x),a8=a4.f
if(a8!=null)a7.push(a8)
a8=a0.b
if(a8!=null)a7.push(a8)
a6=A.EH(a6,C.e.a2(a7,", "))
a7=a0.c
a8=a4.CW
x=a7.$1(a8)
w=a4.w
v=A.p(a7.$1(w))
u=w-a8
t=C.l.ah(u,0,1/0)>0?"Falta pagar "+A.p(a7.$1(C.l.ah(u,0,1/0))):"Tudo pago"
s=y.u
x=A.a([C.fJ,a6,A.xO(a1,t,"Pago",C.io,a0.d,"de "+v,x)],s)
a6=a0.e
v=a6.length
if(v!==0){t=A.a([],s)
for(a6=A.dD(a6,0,y.w),r=J.an(a6.a),q=a6.b,a6=new A.bu(r,q,A.u(a6).i("bu<1>")),p=a4.e,o=a0.f;a6.q();){n={}
m=a6.c
m=m>=0?new A.W(q+m,r.gD(r)):A.aj(A.bK())
n.a=null
l=m.b
n.a=l.a[0]
k=l.a
j=k[1]
i=k[2]
h=k[3]
g=k[4]
f=k[5]
k=A.a([],s)
if(m.a>0)k.push(C.ac)
m=A.p(a7.$1(i))
if(g)e=h!=null?"at\xe9 "+A.av(h)+"/"+A.ao(h):"Por pagar"
else{f.toString
e="Paga-se a partir de "+(""+A.av(f)+" "+C.b8[A.ao(f)-1])}d=g&&A.I7(h)===C.fw
n=g?new B.b23(n,a3,a9,o):new B.b24()
k.push(new A.xv(new A.cm(a5,44,p,!1,!0,a1),j+", "+m,e,"Pagar",n,d,a1))
C.e.n(t,k)}x.push(new A.c6("Para fazer ("+v+")",a1,t,16,a1))}x.push(new A.c6("A reserva",new A.e_(a0.r,a0.w,a1),A.a([new B.PP("Data",a0.x,!1,a1),new B.PP("Valor total",a7.$1(w),!1,a1),new B.PP("Pago",a7.$1(a8),!1,a1),new B.PP("Falta pagar",a7.$1(C.l.ah(u,0,1/0)),!0,a1),D.aBF],s),16,a1))
x.push(new A.c6("Documentos",a1,A.a([new G.DW("Resumo da reserva",!1,new B.b25(a3),a1)],s),16,a1))
a3=a4.a
x.push(new A.c6("Privacidade e ajuda",a1,A.a([new B.a3W(a3,a4.ch,a1),C.S,E.d5r(a3,!1)],s),16,a1))
if(a4.x===C.h_)x.push(new A.c6("A tua avalia\xe7\xe3o",a1,A.a([new M.a8y(a4,a1)],s),16,a1))
return A.d3(x,b0,new A.a0(20,a2.r.b+12,20,60),a1,a1,!1,!1)},
$S:191}
B.b23.prototype={
$0(){var x=0,w=A.n(y.v),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.d
t=v.b.e
x=2
return A.d(K.uC(v.c,u,t.a,t.c,v.a.a),$async$$0)
case 2:u.aj($.iO())
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.b24.prototype={
$0(){},
$S:0}
B.b25.prototype={
$0(){return E.a_K(this.a.e.a,!1)},
$S:z+1};(function installTearOffs(){var x=a._instance_1u
x(B.aeH.prototype,"gb5q","So",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a3W,A.dH)
x(B.aeH,A.dB)
w(A.bR,[B.c67,B.c68,B.c69,B.b23,B.b24,B.b25])
x(B.app,A.eQ)
x(B.b27,A.by)
x(B.b26,A.cJ)
x(B.PP,A.G)})()
A.bE(b.typeUniverse,JSON.parse('{"a3W":{"H":[],"e":[],"f":[]},"aeH":{"a_":["a3W"]},"app":{"H":[],"e":[],"f":[]},"PP":{"G":[],"e":[],"f":[]}}'))
var y={y:A.C("ax<fr>"),e:A.C("ey"),p:A.C("r<+(c,c,T,ab?,B,ab?)>"),x:A.C("r<c>"),u:A.C("r<e>"),A:A.C("dU"),w:A.C("+(c,c,T,ab?,B,ab?)"),q:A.C("dk"),v:A.C("~")};(function constants(){D.asP=new A.a0(16,12,8,12)
D.aBF=new A.fK("Os valores j\xe1 incluem a taxa de servi\xe7o.",10,null)
D.cgb=new A.E("Surpresa",null,C.bC,null,null,null,null,null,null,null)})()};
(a=>{a["bTrHSqYusGsl/tBFBzVAfaQzEPo="]=a.current})($__dart_deferred_initializers__);