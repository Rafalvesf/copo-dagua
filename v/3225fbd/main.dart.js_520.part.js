((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
dsn(d,e){return new C.Dw(d,e,null)},
Dw:function Dw(d,e,f){this.d=d
this.e=e
this.a=f},
aF9:function aF9(d,e){var _=this
_.w=null
_.x=d
_.y=e
_.z=!1
_.d=$
_.c=_.a=null},
bQY:function bQY(d){this.a=d},
bQZ:function bQZ(d){this.a=d},
bR3:function bR3(){},
bR4:function bR4(d){this.a=d},
bR5:function bR5(d){this.a=d},
bR6:function bR6(d){this.a=d},
bR7:function bR7(){},
bRb:function bRb(d){this.a=d},
bR8:function bR8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bR2:function bR2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bR0:function bR0(d,e,f){this.a=d
this.b=e
this.c=f},
bR_:function bR_(d,e,f){this.a=d
this.b=e
this.c=f},
bR9:function bR9(d,e,f){this.a=d
this.b=e
this.c=f},
bR1:function bR1(d,e,f){this.a=d
this.b=e
this.c=f},
bRa:function bRa(d,e,f){this.a=d
this.b=e
this.c=f},
aw0:function aw0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
arh:function arh(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G
J=c[1]
A=c[0]
B=c[2]
E=c[184]
F=c[94]
C=a.updateHolder(c[49],C)
D=c[303]
G=c[173]
C.Dw.prototype={
R(){return new C.aF9(A.aN(y.w),new A.aK(B.as,$.ab()))}}
C.aF9.prototype={
ag(){var x,w,v,u,t,s=this
s.av()
x=s.a.e.as
if(x!=null){s.w=A.x(x.h(0,"package_id"))
w=y.d.a(x.h(0,"extras_snapshot"))
w=J.al(w==null?B.ai:w)
v=y.B
u=s.x
while(w.q()){t=w.gD(w)
if(v.b(t)&&typeof J.i(t,"id")=="string")u.C(0,A.Z(J.i(t,"id")))}w=A.x(x.h(0,"allergies"))
if(w==null)w=""
s.y.sbw(0,w)}},
m(){var x=this.y
x.a_$=$.ab()
x.X$=0
this.a9()},
D6(d,e){return this.bi_(d,e)},
bi_(a0,a1){var x=0,w=A.n(y.r),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$D6=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:r.p(new C.bQY(r))
u=4
l=r.a.e
k=r.x
k=A.W(k,A.u(k).c)
j=B.f.B(r.y.a.a)
if(j.length===0)j=null
x=7
return A.d(A.aVU(j,l.a,k,a0.a),$async$D6)
case 7:q=a3
k=r.gP()
l=$.CX()
k.ak(l.$1(r.a.d))
j=r.c
if(j==null){s=[1]
x=5
break}p=q.b
if(p==null){j.O(y.v).f.a3(D.c_Q)
l=r.c
l.toString
A.i3(l,!0)
s=[1]
x=5
break}j=r.a.e
i=j.y
if(i==null)i=0
h=j.as
h=A.ay(h==null?null:h.h(0,"amount"))
if(h==null)h=null
if(h==null)h=0
x=8
return A.d(A.a_D(k,j.b,i-h+q.a,q.a),$async$D6)
case 8:o=a3
j=r.c
if(j==null){s=[1]
x=5
break}i=r.a.e
h=A.jh(q.a,o)
g=q.a
x=9
return A.d(A.ad(j).ae("/pay",new A.ox(p,i.c,"guest_share",h,g,null,null,!1,null,null,null,null,null,null,null),y.q),$async$D6)
case 9:k.ak(l.$1(r.a.d))
l=r.c
if(l!=null)A.i3(l,!0)
s.push(6)
x=5
break
case 4:u=3
d=t.pop()
l=A.a9(d)
if(l instanceof A.cR){n=l
l=r.c
if(l==null){s=[1]
x=5
break}if(B.f.u(n.a,"closed"))e="A escolha j\xe1 fechou."
else e=B.f.u(n.a,"already_paid")?"J\xe1 pagaste a tua parte: n\xe3o d\xe1 para mudar.":"N\xe3o foi poss\xedvel guardar. Tenta outra vez."
m=e
l.O(y.v).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h(m,null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))}else{l=r.c
if(l!=null)l.O(y.v).f.a3(B.e5)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.bQZ(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$D6,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gP(),f=g.F($.cY6().$1(i.a.e.b),y.o)
f=f.gv(f)
if(f==null)f=B.Fz
f=J.dQ(f,new C.bR3())
x=A.W(f,f.$ti.i("z.E"))
g=g.F($.cY3().$1(i.a.e.b),y.z)
w=g.gv(g)
if(w==null)w=B.k2
v=A.eQ(new A.a7(x,new C.bR4(i),A.a8(x).i("a7<1>")))
g=v==null
if(g)u=B.k2
else{f=J.dQ(w,new C.bR5(v))
u=A.W(f,f.$ti.i("z.E"))}t=g?0:v.e+new A.a7(u,new C.bR6(i),A.a8(u).i("a7<1>")).cC(0,0,new C.bR7())
f=i.a.e
s=f.w
r=y.x
f=A.a([f.c],r)
if(s!=null)f.push("escolhe at\xe9 "+A.dkJ(s))
q=y.u
f=A.a([B.fP,A.EJ("O teu menu",B.e.a2(f,", ")),new A.f3("A carta ("+x.length+")",24,h,!0,h)],q)
for(p=0;p<x.length;++p){o=p===0?0:10
n=x[p]
f.push(new A.O(new A.a0(0,o,0,0),new C.aw0(n,n.a===i.w,new C.bR8(i,x,p,w),h),h))}if(u.length!==0){o=F.d9q("Juntar ao "+v.c)
n=A.a5(22)
m=A.b_(B.be,1)
l=A.a([],q)
for(k=i.x,p=0;p<u.length;++p){j=u[p]
l.push(new C.arh(j,k.u(0,j.a),p===u.length-1,new C.bR9(i,u,p),h))}B.e.n(f,A.a([o,A.y(h,A.w(l,B.u,B.h,B.k),B.r,h,h,new A.S(B.t,h,m,n,h,h,B.z),h,h,h,B.cJ,h,h,h)],q))}f.push(D.aH9)
f.push(G.iq(!1,i.y,h,"Ex.: sem gl\xfaten, marisco",h,h,120,h))
f.push(B.bn)
o=!g
if(o){r=A.a([v.c],r)
n=i.x.a
if(n!==0)r.push("+ "+n+" extra")
f.push(new A.O(B.eX,A.I(A.a([A.X(A.h(B.e.a2(r,", "),h,h,h,h,B.L,h,h),1),A.h(A.aI(t,!1),h,h,h,h,B.cc,h,h)],q),B.u,B.h,B.k,0,h),h))}r=!o||i.z?h:new C.bRa(i,v,t)
q=A.c8(B.a0,h,h,B.t,B.dT,h,B.af,h,h,B.eO)
if(g)g="Escolhe um menu"
else g=i.a.e.e==="each"?"Escolher e pagar "+A.aI(t,!1):"Guardar escolha"
f.push(new A.an(A.bD(A.h(g,h,h,h,h,h,h,h),r,q),h))
f.push(B.M)
f.push(A.h(i.a.e.e==="each"?"Pagas a tua parte na app. A taxa de servi\xe7o \xe9 paga por quem paga.":"Pagam os organizadores. Podes mudar at\xe9 a escolha fechar.",h,h,h,h,B.L,B.a5,h))
return A.cQ(h,B.bv,A.n5(B.eJ,140,f,new C.bRb(d),!0,!1),!0,h)}}
C.aw0.prototype={
t(d){var x,w=null,v=this.d,u=v?B.t:B.y,t=v?B.t.ce(0.85):B.Y,s=this.c,r=s.f?"desde ":"",q=A.aI(s.e,!1),p=E.QD(s.y),o=v?new A.S($.aA,w,w,A.a5(22),w,w,B.z):A.lx(22),n=v?B.t:w,m=v?w:A.b_(B.Ce,1.5),l=v?A.aX(B.cE,$.aA,w,w,16):w
m=A.y(w,l,B.r,w,w,new A.S(n,w,m,w,w,w,B.ar),w,24,w,w,w,w,24)
n=y.u
p=A.a([A.I(A.a([A.X(A.h(s.c,w,w,w,w,A.aL(w,w,u,w,w,w,w,w,w,w,w,16,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w),1),B.ae,A.h(r+q+p,w,w,w,w,A.aL(w,w,u,w,w,w,w,w,w,w,w,16,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],n),B.G,B.h,B.k,0,w)],n)
r=B.f.B(s.d)
if(r.length!==0)B.e.n(p,A.a([B.av,A.h(r,w,w,w,w,A.aL(w,w,t,w,w,w,w,w,w,w,w,13,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),w,w)],n))
if(v&&s.w.length!==0){r=A.a([A.y(w,w,B.r,B.t.ce(0.3),w,w,w,1,B.cn,w,w,w,w),D.cjc,B.av],n)
for(q=s.w,l=q.length,x=0;x<q.length;q.length===l||(0,A.G)(q),++x)r.push(new A.O(B.qq,A.I(A.a([D.bLW,new A.bA(1,B.am,A.h(q[x],w,w,w,w,D.c4b,w,w),w)],n),B.G,B.h,B.k,0,w),w))
s=s.x
if(s!=null)B.e.n(r,A.a([B.aC,A.h("N\xc3O INCLUI: "+s,w,w,w,w,A.aL(w,w,t,w,w,w,w,w,w,w,w,12,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],n))
B.e.n(p,r)}return A.br(w,!0,w,A.aH(A.eT(w,A.I(A.a([m,B.ag,A.X(A.w(p,B.G,B.h,B.k),1)],n),B.G,B.h,B.k,0,w),w,B.aJ,o,B.fF,w,w,w,B.bt,w),this.e,w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,B.a6,w)}}
C.arh.prototype={
t(d){var x,w,v=this,u=null,t=v.d,s=v.e?u:B.h4,r=v.c,q=y.u,p=A.a([A.h(r.c,u,u,u,u,B.a4,u,u)],q),o=r.d
if(o.length!==0)p.push(A.h(B.e.a2(o,", "),u,u,u,u,B.L,u,u))
p=A.X(A.w(p,B.G,B.h,B.k),1)
r=A.h("+"+A.aI(r.e,!1)+E.QD(r.f),u,u,u,u,B.bI,u,u)
o=t?$.aA:B.t
x=t?u:A.b_(B.y,1.5)
w=t?B.cE:B.dl
return A.br(u,!0,u,A.aH(A.y(u,A.I(A.a([p,B.ae,r,B.ae,A.y(u,A.aX(w,t?B.t:B.y,u,u,18),B.r,u,u,new A.S(o,u,x,u,u,u,B.ar),u,36,u,u,u,u,36)],q),B.u,B.h,B.k,0,u),B.r,u,u,new A.S(u,u,s,u,u,u,B.z),u,u,u,B.ec,u,u,u),v.f,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,t,u,u,u,u,u,u,B.a6,u)}}
var z=a.updateTypes([])
C.bQY.prototype={
$0(){return this.a.z=!0},
$S:0}
C.bQZ.prototype={
$0(){return this.a.z=!1},
$S:0}
C.bR3.prototype={
$1(d){return d.y==="person"&&!d.f},
$S:68}
C.bR4.prototype={
$1(d){return d.a===this.a.w},
$S:68}
C.bR5.prototype={
$1(d){var x=d.r
return x.length===0||B.e.u(x,this.a.a)},
$S:92}
C.bR6.prototype={
$1(d){return this.a.x.u(0,d.a)},
$S:92}
C.bR7.prototype={
$2(d,e){return d+e.e},
$S:276}
C.bRb.prototype={
$0(){var x=this.a,w=A.ad(x).c
w===$&&A.b()
return w.hA()?A.i3(x,!0):A.ad(x).bR(0,"/guest-home",null)},
$S:0}
C.bR8.prototype={
$0(){var x=this,w=x.a
return w.p(new C.bR2(w,x.b,x.c,x.d))},
$S:0}
C.bR2.prototype={
$0(){var x=this,w=x.a,v=x.b,u=x.c
w.w=v[u].a
w.x.Dy(new C.bR0(x.d,v,u),!0)},
$S:0}
C.bR0.prototype={
$1(d){return!J.mH(this.a,new C.bR_(d,this.b,this.c))},
$S:7}
C.bR_.prototype={
$1(d){var x,w
if(d.a===this.a){x=this.b[this.c]
w=d.r
x=w.length===0||B.e.u(w,x.a)}else x=!1
return x},
$S:92}
C.bR9.prototype={
$0(){var x=this.a
return x.p(new C.bR1(x,this.b,this.c))},
$S:0}
C.bR1.prototype={
$0(){var x=this.a.x,w=this.b,v=this.c
return x.u(0,w[v].a)?x.M(0,w[v].a):x.C(0,w[v].a)},
$S:0}
C.bRa.prototype={
$0(){return this.a.D6(this.b,this.c)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Dw,A.dF)
x(C.aF9,A.dx)
w(A.bS,[C.bQY,C.bQZ,C.bRb,C.bR8,C.bR2,C.bR9,C.bR1,C.bRa])
w(A.by,[C.bR3,C.bR4,C.bR5,C.bR6,C.bR0,C.bR_])
x(C.bR7,A.cD)
w(A.H,[C.aw0,C.arh])})()
A.bF(b.typeUniverse,JSON.parse('{"Dw":{"J":[],"e":[],"f":[]},"aF9":{"a2":["Dw"]},"aw0":{"H":[],"e":[],"f":[]},"arh":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{z:x("ax<t<hP>>"),o:x("ax<t<iw>>"),x:x("r<c>"),u:x("r<e>"),B:x("a4<@,@>"),w:x("c"),v:x("dg"),d:x("t<@>?"),q:x("N?"),r:x("~")}})();(function constants(){D.aH9=new A.f3("Alergias",24,null,!0,null)
D.asd=new A.a0(0,7,8,0)
D.ajR=new A.a1w(null,B.t,2.5,null)
D.bLW=new A.O(D.asd,D.ajR,null)
D.cda=new A.E("Escolha guardada.",null,null,null,null,null,null,null,null,null)
D.c_Q=new A.bL(D.cda,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c4b=new A.P(!0,B.t,null,null,null,null,13,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c62=new A.P(!0,B.t,null,null,null,null,12,B.F,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjc=new A.E("INCLUI",null,D.c62,null,null,null,null,null,null,null)})()};
(a=>{a["e4iQqAp5/ptxVAwnTz5/v+RhF4M="]=a.current})($__dart_deferred_initializers__);