((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
dpW(d,e){return new C.Dr(d,e,null)},
Dr:function Dr(d,e,f){this.d=d
this.e=e
this.a=f},
aEF:function aEF(d,e){var _=this
_.w=null
_.x=d
_.y=e
_.z=!1
_.d=$
_.c=_.a=null},
bPU:function bPU(d){this.a=d},
bPV:function bPV(d){this.a=d},
bQ_:function bQ_(){},
bQ0:function bQ0(d){this.a=d},
bQ1:function bQ1(d){this.a=d},
bQ2:function bQ2(d){this.a=d},
bQ3:function bQ3(){},
bQ7:function bQ7(d){this.a=d},
bQ4:function bQ4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bPZ:function bPZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bPX:function bPX(d,e,f){this.a=d
this.b=e
this.c=f},
bPW:function bPW(d,e,f){this.a=d
this.b=e
this.c=f},
bQ5:function bQ5(d,e,f){this.a=d
this.b=e
this.c=f},
bPY:function bPY(d,e,f){this.a=d
this.b=e
this.c=f},
bQ6:function bQ6(d,e,f){this.a=d
this.b=e
this.c=f},
avw:function avw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aqP:function aqP(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G
J=c[1]
A=c[0]
B=c[2]
E=c[181]
F=c[93]
C=a.updateHolder(c[49],C)
D=c[299]
G=c[170]
C.Dr.prototype={
P(){return new C.aEF(A.aO(y.w),new A.aL(B.at,$.ab()))}}
C.aEF.prototype={
af(){var x,w,v,u,t,s=this
s.au()
x=s.a.e.as
if(x!=null){s.w=A.x(x.h(0,"package_id"))
w=y.d.a(x.h(0,"extras_snapshot"))
w=J.al(w==null?B.ai:w)
v=y.B
u=s.x
while(w.q()){t=w.gD(w)
if(v.b(t)&&typeof J.h(t,"id")=="string")u.C(0,A.X(J.h(t,"id")))}w=A.x(x.h(0,"allergies"))
if(w==null)w=""
s.y.sbv(0,w)}},
m(){var x=this.y
x.a0$=$.ab()
x.X$=0
this.a9()},
CI(d,e){return this.bgD(d,e)},
bgD(a0,a1){var x=0,w=A.n(y.r),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$CI=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:r.p(new C.bPU(r))
u=4
l=r.a.e
k=r.x
k=A.W(k,A.u(k).c)
j=B.f.B(r.y.a.a)
if(j.length===0)j=null
x=7
return A.d(A.aVj(j,l.a,k,a0.a),$async$CI)
case 7:q=a3
k=r.gR()
l=$.CR()
k.ak(l.$1(r.a.d))
j=r.c
if(j==null){s=[1]
x=5
break}p=q.b
if(p==null){j.O(y.v).f.a3(D.bZz)
l=r.c
l.toString
A.i2(l,!0)
s=[1]
x=5
break}j=r.a.e
i=j.y
if(i==null)i=0
h=j.as
h=A.aC(h==null?null:h.h(0,"amount"))
if(h==null)h=null
if(h==null)h=0
x=8
return A.d(A.a_k(k,j.b,i-h+q.a,q.a),$async$CI)
case 8:o=a3
j=r.c
if(j==null){s=[1]
x=5
break}i=r.a.e
h=A.je(q.a,o)
g=q.a
x=9
return A.d(A.ae(j).ag("/pay",new A.os(p,i.c,"guest_share",h,g,null,null,!1,null,null,null,null,null,null,null),y.q),$async$CI)
case 9:k.ak(l.$1(r.a.d))
l=r.c
if(l!=null)A.i2(l,!0)
s.push(6)
x=5
break
case 4:u=3
d=t.pop()
l=A.a9(d)
if(l instanceof A.cQ){n=l
l=r.c
if(l==null){s=[1]
x=5
break}if(B.f.u(n.a,"closed"))e="A escolha j\xe1 fechou."
else e=B.f.u(n.a,"already_paid")?"J\xe1 pagaste a tua parte: n\xe3o d\xe1 para mudar.":"N\xe3o foi poss\xedvel guardar. Tenta outra vez."
m=e
l.O(y.v).f.a3(A.c6(null,null,null,null,null,B.x,null,A.i(m,null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))}else{l=r.c
if(l!=null)l.O(y.v).f.a3(B.e1)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.bPV(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$CI,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gR(),f=g.G($.cVK().$1(i.a.e.b),y.o)
f=f.gv(f)
if(f==null)f=B.Fj
f=J.dN(f,new C.bQ_())
x=A.W(f,f.$ti.i("z.E"))
g=g.G($.cVH().$1(i.a.e.b),y.z)
w=g.gv(g)
if(w==null)w=B.k_
v=A.eU(new A.a7(x,new C.bQ0(i),A.a8(x).i("a7<1>")))
g=v==null
if(g)u=B.k_
else{f=J.dN(w,new C.bQ1(v))
u=A.W(f,f.$ti.i("z.E"))}t=g?0:v.e+new A.a7(u,new C.bQ2(i),A.a8(u).i("a7<1>")).cN(0,0,new C.bQ3())
f=i.a.e
s=f.w
r=y.x
f=A.a([f.c],r)
if(s!=null)f.push("escolhe at\xe9 "+A.dii(s))
q=y.u
f=A.a([B.hg,A.EE("O teu menu",B.e.a2(f,", ")),new A.fp("A carta ("+x.length+")",24,h,!0,h)],q)
for(p=0;p<x.length;++p){o=p===0?0:10
n=x[p]
f.push(new A.Q(new A.Z(0,o,0,0),new C.avw(n,n.a===i.w,new C.bQ4(i,x,p,w),h),h))}if(u.length!==0){o=F.d71("Juntar ao "+v.c)
n=A.a5(22)
m=A.aV(B.bf,1)
l=A.a([],q)
for(k=i.x,p=0;p<u.length;++p){j=u[p]
l.push(new C.aqP(j,k.u(0,j.a),p===u.length-1,new C.bQ5(i,u,p),h))}B.e.n(f,A.a([o,A.y(h,A.w(l,B.u,B.h,B.k),B.r,h,h,new A.R(B.t,h,m,n,h,h,B.z),h,h,h,B.cJ,h,h,h)],q))}f.push(D.aGw)
f.push(G.iq(!1,i.y,h,"Ex.: sem gl\xfaten, marisco",h,h,120,h))
f.push(B.bn)
o=!g
if(o){r=A.a([v.c],r)
n=i.x.a
if(n!==0)r.push("+ "+n+" extra")
f.push(new A.Q(B.eQ,A.K(A.a([A.a0(A.i(B.e.a2(r,", "),h,h,h,h,B.L,h,h),1),A.i(A.aH(t,!1),h,h,h,h,B.ca,h,h)],q),B.u,B.h,B.k,0,h),h))}r=!o||i.z?h:new C.bQ6(i,v,t)
q=A.cc(B.a2,h,h,B.t,B.eq,h,B.ad,h,h,B.eJ)
if(g)g="Escolhe um menu"
else g=i.a.e.e==="each"?"Escolher e pagar "+A.aH(t,!1):"Guardar escolha"
f.push(new A.an(A.bC(A.i(g,h,h,h,h,h,h,h),r,q),h))
f.push(B.M)
f.push(A.i(i.a.e.e==="each"?"Pagas a tua parte na app. A taxa de servi\xe7o \xe9 paga por quem paga.":"Pagam os organizadores. Podes mudar at\xe9 a escolha fechar.",h,h,h,h,B.L,B.a4,h))
return A.cO(h,B.bv,A.nO(B.f5,140,f,new C.bQ7(d),!0,!1),!0,h)}}
C.avw.prototype={
t(d){var x,w=null,v=this.d,u=v?B.t:B.y,t=v?B.t.cc(0.85):B.Z,s=this.c,r=s.f?"desde ":"",q=A.aH(s.e,!1),p=E.Qs(s.y),o=v?new A.R($.ay,w,w,A.a5(22),w,w,B.z):A.lv(22),n=v?B.t:w,m=v?w:A.aV(B.C2,1.5),l=v?A.b_(B.cD,$.ay,w,w,16):w
m=A.y(w,l,B.r,w,w,new A.R(n,w,m,w,w,w,B.aq),w,24,w,w,w,w,24)
n=y.u
p=A.a([A.K(A.a([A.a0(A.i(s.c,w,w,w,w,A.aM(w,w,u,w,w,w,w,w,w,w,w,16,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w),1),B.ae,A.i(r+q+p,w,w,w,w,A.aM(w,w,u,w,w,w,w,w,w,w,w,16,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],n),B.G,B.h,B.k,0,w)],n)
r=B.f.B(s.d)
if(r.length!==0)B.e.n(p,A.a([B.aw,A.i(r,w,w,w,w,A.aM(w,w,t,w,w,w,w,w,w,w,w,13,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),w,w)],n))
if(v&&s.w.length!==0){r=A.a([A.y(w,w,B.r,B.t.cc(0.3),w,w,w,1,B.cr,w,w,w,w),D.chE,B.aw],n)
for(q=s.w,l=q.length,x=0;x<q.length;q.length===l||(0,A.H)(q),++x)r.push(new A.Q(B.q7,A.K(A.a([D.bLa,new A.bG(1,B.ap,A.i(q[x],w,w,w,w,D.c2O,w,w),w)],n),B.G,B.h,B.k,0,w),w))
s=s.x
if(s!=null)B.e.n(r,A.a([B.aC,A.i("N\xc3O INCLUI: "+s,w,w,w,w,A.aM(w,w,t,w,w,w,w,w,w,w,w,12,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],n))
B.e.n(p,r)}return A.bq(w,!0,w,A.aI(A.f9(w,A.K(A.a([m,B.ag,A.a0(A.w(p,B.G,B.h,B.k),1)],n),B.G,B.h,B.k,0,w),w,B.aN,o,B.fB,w,w,w,B.br,w),this.e,w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,B.a6,w)}}
C.aqP.prototype={
t(d){var x,w,v=this,u=null,t=v.d,s=v.e?u:B.fX,r=v.c,q=y.u,p=A.a([A.i(r.c,u,u,u,u,B.a5,u,u)],q),o=r.d
if(o.length!==0)p.push(A.i(B.e.a2(o,", "),u,u,u,u,B.L,u,u))
p=A.a0(A.w(p,B.G,B.h,B.k),1)
r=A.i("+"+A.aH(r.e,!1)+E.Qs(r.f),u,u,u,u,B.bF,u,u)
o=t?$.ay:B.t
x=t?u:A.aV(B.y,1.5)
w=t?B.cD:B.dv
return A.bq(u,!0,u,A.aI(A.y(u,A.K(A.a([p,B.ae,r,B.ae,A.y(u,A.b_(w,t?B.t:B.y,u,u,18),B.r,u,u,new A.R(o,u,x,u,u,u,B.aq),u,36,u,u,u,u,36)],q),B.u,B.h,B.k,0,u),B.r,u,u,new A.R(u,u,s,u,u,u,B.z),u,u,u,B.eR,u,u,u),v.f,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,t,u,u,u,u,u,u,B.a6,u)}}
var z=a.updateTypes([])
C.bPU.prototype={
$0(){return this.a.z=!0},
$S:0}
C.bPV.prototype={
$0(){return this.a.z=!1},
$S:0}
C.bQ_.prototype={
$1(d){return d.y==="person"&&!d.f},
$S:68}
C.bQ0.prototype={
$1(d){return d.a===this.a.w},
$S:68}
C.bQ1.prototype={
$1(d){var x=d.r
return x.length===0||B.e.u(x,this.a.a)},
$S:85}
C.bQ2.prototype={
$1(d){return this.a.x.u(0,d.a)},
$S:85}
C.bQ3.prototype={
$2(d,e){return d+e.e},
$S:257}
C.bQ7.prototype={
$0(){var x=this.a,w=A.ae(x).c
w===$&&A.b()
return w.hu()?A.i2(x,!0):A.ae(x).bQ(0,"/guest-home",null)},
$S:0}
C.bQ4.prototype={
$0(){var x=this,w=x.a
return w.p(new C.bPZ(w,x.b,x.c,x.d))},
$S:0}
C.bPZ.prototype={
$0(){var x=this,w=x.a,v=x.b,u=x.c
w.w=v[u].a
w.x.Da(new C.bPX(x.d,v,u),!0)},
$S:0}
C.bPX.prototype={
$1(d){return!J.mD(this.a,new C.bPW(d,this.b,this.c))},
$S:6}
C.bPW.prototype={
$1(d){var x,w
if(d.a===this.a){x=this.b[this.c]
w=d.r
x=w.length===0||B.e.u(w,x.a)}else x=!1
return x},
$S:85}
C.bQ5.prototype={
$0(){var x=this.a
return x.p(new C.bPY(x,this.b,this.c))},
$S:0}
C.bPY.prototype={
$0(){var x=this.a.x,w=this.b,v=this.c
return x.u(0,w[v].a)?x.K(0,w[v].a):x.C(0,w[v].a)},
$S:0}
C.bQ6.prototype={
$0(){return this.a.CI(this.b,this.c)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Dr,A.dF)
x(C.aEF,A.dB)
w(A.bS,[C.bPU,C.bPV,C.bQ7,C.bQ4,C.bPZ,C.bQ5,C.bPY,C.bQ6])
w(A.bx,[C.bQ_,C.bQ0,C.bQ1,C.bQ2,C.bPX,C.bPW])
x(C.bQ3,A.cI)
w(A.G,[C.avw,C.aqP])})()
A.bF(b.typeUniverse,JSON.parse('{"Dr":{"I":[],"e":[],"f":[]},"aEF":{"a2":["Dr"]},"avw":{"G":[],"e":[],"f":[]},"aqP":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{z:x("ax<t<hM>>"),o:x("ax<t<iw>>"),x:x("r<c>"),u:x("r<e>"),B:x("a4<@,@>"),w:x("c"),v:x("df"),d:x("t<@>?"),q:x("N?"),r:x("~")}})();(function constants(){D.aGw=new A.fp("Alergias",24,null,!0,null)
D.arF=new A.Z(0,7,8,0)
D.ajd=new A.a1d(null,B.t,2.5,null)
D.bLa=new A.Q(D.arF,D.ajd,null)
D.cbG=new A.F("Escolha guardada.",null,null,null,null,null,null,null,null,null)
D.bZz=new A.bK(D.cbG,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c2O=new A.O(!0,B.t,null,null,null,null,13,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c4E=new A.O(!0,B.t,null,null,null,null,12,B.F,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chE=new A.F("INCLUI",null,D.c4E,null,null,null,null,null,null,null)})()};
(a=>{a["UC+QpZPO02+djIgfmuRMldNLYRU="]=a.current})($__dart_deferred_initializers__);