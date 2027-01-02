((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
dtR(d,e){return new C.DB(d,e,null)},
DB:function DB(d,e,f){this.d=d
this.e=e
this.a=f},
aFr:function aFr(d,e){var _=this
_.w=null
_.x=d
_.y=e
_.z=!1
_.d=$
_.c=_.a=null},
bQK:function bQK(d){this.a=d},
bQL:function bQL(d){this.a=d},
bQQ:function bQQ(){},
bQR:function bQR(d){this.a=d},
bQS:function bQS(d){this.a=d},
bQT:function bQT(d){this.a=d},
bQU:function bQU(){},
bQY:function bQY(d){this.a=d},
bQV:function bQV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQP:function bQP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQN:function bQN(d,e,f){this.a=d
this.b=e
this.c=f},
bQM:function bQM(d,e,f){this.a=d
this.b=e
this.c=f},
bQW:function bQW(d,e,f){this.a=d
this.b=e
this.c=f},
bQO:function bQO(d,e,f){this.a=d
this.b=e
this.c=f},
bQX:function bQX(d,e,f){this.a=d
this.b=e
this.c=f},
awm:function awm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
arA:function arA(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G
J=c[1]
A=c[0]
B=c[2]
E=c[181]
F=c[92]
C=a.updateHolder(c[49],C)
D=c[296]
G=c[171]
C.DB.prototype={
P(){return new C.aFr(A.aN(y.w),new A.aJ(B.at,$.ab()))}}
C.aFr.prototype={
af(){var x,w,v,u,t,s=this
s.ar()
x=s.a.e.as
if(x!=null){s.w=A.x(x.h(0,"package_id"))
w=y.d.a(x.h(0,"extras_snapshot"))
w=J.ai(w==null?B.ai:w)
v=y.B
u=s.x
while(w.q()){t=w.gD(w)
if(v.b(t)&&typeof J.i(t,"id")=="string")u.C(0,A.Y(J.i(t,"id")))}w=A.x(x.h(0,"allergies"))
if(w==null)w=""
s.y.sbw(0,w)}},
m(){var x=this.y
x.a_$=$.ab()
x.X$=0
this.a9()},
Dd(d,e){return this.bi9(d,e)},
bi9(a0,a1){var x=0,w=A.n(y.r),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Dd=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:r.p(new C.bQK(r))
u=4
l=r.a.e
k=r.x
k=A.W(k,A.u(k).c)
j=B.f.B(r.y.a.a)
if(j.length===0)j=null
x=7
return A.d(A.aWi(j,l.a,k,a0.a),$async$Dd)
case 7:q=a3
k=r.gR()
l=$.zt()
k.aj(l.$1(r.a.d))
j=r.c
if(j==null){s=[1]
x=5
break}p=q.b
if(p==null){j.O(y.v).f.a3(D.c0s)
l=r.c
l.toString
A.i5(l,!0)
s=[1]
x=5
break}j=r.a.e
i=j.y
if(i==null)i=0
h=j.as
h=A.az(h==null?null:h.h(0,"amount"))
if(h==null)h=null
if(h==null)h=0
x=8
return A.d(A.a_K(k,j.b,i-h+q.a,q.a),$async$Dd)
case 8:o=a3
j=r.c
if(j==null){s=[1]
x=5
break}i=r.a.e
h=A.je(q.a,o)
g=q.a
x=9
return A.d(A.ac(j).ad("/pay",new A.ov(p,i.c,"guest_share",h,g,null,null,!1,null,null,null,null,null,null,null),y.q),$async$Dd)
case 9:k.aj(l.$1(r.a.d))
l=r.c
if(l!=null)A.i5(l,!0)
s.push(6)
x=5
break
case 4:u=3
d=t.pop()
l=A.a9(d)
if(l instanceof A.cP){n=l
l=r.c
if(l==null){s=[1]
x=5
break}if(B.f.u(n.a,"closed"))e="A escolha j\xe1 fechou."
else e=B.f.u(n.a,"already_paid")?"J\xe1 pagaste a tua parte: n\xe3o d\xe1 para mudar.":"N\xe3o foi poss\xedvel guardar. Tenta outra vez."
m=e
l.O(y.v).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h(m,null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))}else{l=r.c
if(l!=null)l.O(y.v).f.a3(B.dW)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.bQL(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Dd,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gR(),f=g.F($.cZl().$1(i.a.e.b),y.o)
f=f.gv(f)
if(f==null)f=B.FE
f=J.dX(f,new C.bQQ())
x=A.W(f,f.$ti.i("z.E"))
g=g.F($.cZi().$1(i.a.e.b),y.z)
w=g.gv(g)
if(w==null)w=B.k3
v=A.eI(new A.a6(x,new C.bQR(i),A.a8(x).i("a6<1>")))
g=v==null
if(g)u=B.k3
else{f=J.dX(w,new C.bQS(v))
u=A.W(f,f.$ti.i("z.E"))}t=g?0:v.e+new A.a6(u,new C.bQT(i),A.a8(u).i("a6<1>")).cW(0,0,new C.bQU())
f=i.a.e
s=f.w
r=y.x
f=A.a([f.c],r)
if(s!=null)f.push("escolhe at\xe9 "+A.dm7(s))
q=y.u
f=A.a([B.fN,A.AF("O teu menu",B.e.a0(f,", ")),new A.f2("A carta ("+x.length+")",24,h,!0,h)],q)
for(p=0;p<x.length;++p){o=p===0?0:10
n=x[p]
f.push(new A.N(new A.X(0,o,0,0),new C.awm(n,n.a===i.w,new C.bQV(i,x,p,w),h),h))}if(u.length!==0){o=F.daG("Juntar ao "+v.c)
n=A.a5(22)
m=A.b_(B.be,1)
l=A.a([],q)
for(k=i.x,p=0;p<u.length;++p){j=u[p]
l.push(new C.arA(j,k.u(0,j.a),p===u.length-1,new C.bQW(i,u,p),h))}B.e.n(f,A.a([o,A.y(h,A.w(l,B.u,B.h,B.k),B.q,h,h,new A.S(B.t,h,m,n,h,h,B.z),h,h,h,B.cJ,h,h,h)],q))}f.push(D.aHG)
f.push(G.iq(!1,i.y,h,"Ex.: sem gl\xfaten, marisco",h,h,120,h))
f.push(B.bo)
o=!g
if(o){r=A.a([v.c],r)
n=i.x.a
if(n!==0)r.push("+ "+n+" extra")
f.push(new A.N(B.eE,A.H(A.a([A.Z(A.h(B.e.a0(r,", "),h,h,h,h,B.K,h,h),1),A.h(A.aM(t,!1),h,h,h,h,B.c6,h,h)],q),B.u,B.h,B.k,0,h),h))}r=!o||i.z?h:new C.bQX(i,v,t)
q=A.c8(B.W,h,h,B.t,B.dw,h,B.af,h,h,B.eP)
if(g)g="Escolhe um menu"
else g=i.a.e.e==="each"?"Escolher e pagar "+A.aM(t,!1):"Guardar escolha"
f.push(new A.ao(A.bB(A.h(g,h,h,h,h,h,h,h),r,q),h))
f.push(B.M)
f.push(A.h(i.a.e.e==="each"?"Pagas a tua parte na app. A taxa de servi\xe7o \xe9 paga por quem paga.":"Pagam os organizadores. Podes mudar at\xe9 a escolha fechar.",h,h,h,h,B.K,B.a4,h))
return A.cS(h,B.bv,A.nQ(B.f9,140,f,new C.bQY(d),!0,!1),!0,h)}}
C.awm.prototype={
t(d){var x,w=null,v=this.d,u=v?B.t:B.y,t=v?B.t.cg(0.85):B.a_,s=this.c,r=s.f?"desde ":"",q=A.aM(s.e,!1),p=E.CW(s.y),o=v?new A.S($.aC,w,w,A.a5(22),w,w,B.z):A.mH(22),n=v?B.t:w,m=v?w:A.b_(B.Ck,1.5),l=v?A.b1(B.cB,$.aC,w,w,16):w
m=A.y(w,l,B.q,w,w,new A.S(n,w,m,w,w,w,B.aq),w,24,w,w,w,w,24)
n=y.u
p=A.a([A.H(A.a([A.Z(A.h(s.c,w,w,w,w,A.aL(w,w,u,w,w,w,w,w,w,w,w,16,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w),1),B.ag,A.h(r+q+p,w,w,w,w,A.aL(w,w,u,w,w,w,w,w,w,w,w,16,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],n),B.G,B.h,B.k,0,w)],n)
r=B.f.B(s.d)
if(r.length!==0)B.e.n(p,A.a([B.aw,A.h(r,w,w,w,w,A.aL(w,w,t,w,w,w,w,w,w,w,w,13,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),w,w)],n))
if(v&&s.w.length!==0){r=A.a([A.y(w,w,B.q,B.t.cg(0.3),w,w,w,1,B.ck,w,w,w,w),D.ck8,B.aw],n)
for(q=s.w,l=q.length,x=0;x<q.length;q.length===l||(0,A.I)(q),++x)r.push(new A.N(B.qy,A.H(A.a([D.bMu,new A.bx(1,B.al,A.h(q[x],w,w,w,w,D.c4Q,w,w),w)],n),B.G,B.h,B.k,0,w),w))
s=s.x
if(s!=null)B.e.n(r,A.a([B.aC,A.h("N\xc3O INCLUI: "+s,w,w,w,w,A.aL(w,w,t,w,w,w,w,w,w,w,w,12,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],n))
B.e.n(p,r)}return A.bq(w,!0,w,A.aF(A.eY(w,A.H(A.a([m,B.ae,A.Z(A.w(p,B.G,B.h,B.k),1)],n),B.G,B.h,B.k,0,w),w,B.aK,o,B.fF,w,w,w,B.bs,w),this.e,w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,B.a9,w)}}
C.arA.prototype={
t(d){var x,w,v=this,u=null,t=v.d,s=v.e?u:B.h4,r=v.c,q=y.u,p=A.a([A.h(r.c,u,u,u,u,B.a3,u,u)],q),o=r.d
if(o.length!==0)p.push(A.h(B.e.a0(o,", "),u,u,u,u,B.K,u,u))
p=A.Z(A.w(p,B.G,B.h,B.k),1)
r=A.h("+"+A.aM(r.e,!1)+E.CW(r.f),u,u,u,u,B.bA,u,u)
o=t?$.aC:B.t
x=t?u:A.b_(B.y,1.5)
w=t?B.cB:B.dr
return A.bq(u,!0,u,A.aF(A.y(u,A.H(A.a([p,B.ag,r,B.ag,A.y(u,A.b1(w,t?B.t:B.y,u,u,18),B.q,u,u,new A.S(o,u,x,u,u,u,B.aq),u,36,u,u,u,u,36)],q),B.u,B.h,B.k,0,u),B.q,u,u,new A.S(u,u,s,u,u,u,B.z),u,u,u,B.eo,u,u,u),v.f,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,t,u,u,u,u,u,u,B.a9,u)}}
var z=a.updateTypes([])
C.bQK.prototype={
$0(){return this.a.z=!0},
$S:0}
C.bQL.prototype={
$0(){return this.a.z=!1},
$S:0}
C.bQQ.prototype={
$1(d){return d.y==="person"&&!d.f},
$S:67}
C.bQR.prototype={
$1(d){return d.a===this.a.w},
$S:67}
C.bQS.prototype={
$1(d){var x=d.r
return x.length===0||B.e.u(x,this.a.a)},
$S:50}
C.bQT.prototype={
$1(d){return this.a.x.u(0,d.a)},
$S:50}
C.bQU.prototype={
$2(d,e){return d+e.e},
$S:207}
C.bQY.prototype={
$0(){var x=this.a,w=A.ac(x).c
w===$&&A.b()
return w.hB()?A.i5(x,!0):A.ac(x).bQ(0,"/guest-home",null)},
$S:0}
C.bQV.prototype={
$0(){var x=this,w=x.a
return w.p(new C.bQP(w,x.b,x.c,x.d))},
$S:0}
C.bQP.prototype={
$0(){var x=this,w=x.a,v=x.b,u=x.c
w.w=v[u].a
w.x.DF(new C.bQN(x.d,v,u),!0)},
$S:0}
C.bQN.prototype={
$1(d){return!J.lD(this.a,new C.bQM(d,this.b,this.c))},
$S:6}
C.bQM.prototype={
$1(d){var x,w
if(d.a===this.a){x=this.b[this.c]
w=d.r
x=w.length===0||B.e.u(w,x.a)}else x=!1
return x},
$S:50}
C.bQW.prototype={
$0(){var x=this.a
return x.p(new C.bQO(x,this.b,this.c))},
$S:0}
C.bQO.prototype={
$0(){var x=this.a.x,w=this.b,v=this.c
return x.u(0,w[v].a)?x.M(0,w[v].a):x.C(0,w[v].a)},
$S:0}
C.bQX.prototype={
$0(){return this.a.Dd(this.b,this.c)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.DB,A.dK)
x(C.aFr,A.dF)
w(A.bU,[C.bQK,C.bQL,C.bQY,C.bQV,C.bQP,C.bQW,C.bQO,C.bQX])
w(A.bE,[C.bQQ,C.bQR,C.bQS,C.bQT,C.bQN,C.bQM])
x(C.bQU,A.cN)
w(A.G,[C.awm,C.arA])})()
A.bI(b.typeUniverse,JSON.parse('{"DB":{"J":[],"e":[],"f":[]},"aFr":{"a1":["DB"]},"awm":{"G":[],"e":[],"f":[]},"arA":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{z:x("av<t<hr>>"),o:x("av<t<iv>>"),x:x("r<c>"),u:x("r<e>"),B:x("a4<@,@>"),w:x("c"),v:x("dl"),d:x("t<@>?"),q:x("P?"),r:x("~")}})();(function constants(){D.aHG=new A.f2("Alergias",24,null,!0,null)
D.asG=new A.X(0,7,8,0)
D.akb=new A.a1H(null,B.t,2.5,null)
D.bMu=new A.N(D.asG,D.akb,null)
D.cdX=new A.D("Escolha guardada.",null,null,null,null,null,null,null,null,null)
D.c0s=new A.bL(D.cdX,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c4Q=new A.O(!0,B.t,null,null,null,null,13,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6H=new A.O(!0,B.t,null,null,null,null,12,B.F,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ck8=new A.D("INCLUI",null,D.c6H,null,null,null,null,null,null,null)})()};
(a=>{a["GqoAUoqlrhBVpnGdFpVCeKe6ogE="]=a.current})($__dart_deferred_initializers__);