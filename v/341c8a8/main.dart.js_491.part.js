((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
dpo(d,e){return new C.Dl(d,e,null)},
Dl:function Dl(d,e,f){this.d=d
this.e=e
this.a=f},
aEE:function aEE(d,e){var _=this
_.w=null
_.x=d
_.y=e
_.z=!1
_.d=$
_.c=_.a=null},
bQb:function bQb(d){this.a=d},
bQc:function bQc(d){this.a=d},
bQh:function bQh(){},
bQi:function bQi(d){this.a=d},
bQj:function bQj(d){this.a=d},
bQk:function bQk(d){this.a=d},
bQl:function bQl(){},
bQp:function bQp(d){this.a=d},
bQm:function bQm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQg:function bQg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQe:function bQe(d,e,f){this.a=d
this.b=e
this.c=f},
bQd:function bQd(d,e,f){this.a=d
this.b=e
this.c=f},
bQn:function bQn(d,e,f){this.a=d
this.b=e
this.c=f},
bQf:function bQf(d,e,f){this.a=d
this.b=e
this.c=f},
bQo:function bQo(d,e,f){this.a=d
this.b=e
this.c=f},
avx:function avx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aqV:function aqV(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G
J=c[1]
A=c[0]
B=c[2]
E=c[175]
F=c[93]
C=a.updateHolder(c[49],C)
D=c[293]
G=c[167]
C.Dl.prototype={
P(){return new C.aEE(A.aN(y.w),new A.aI(B.ao,$.ab()))}}
C.aEE.prototype={
ae(){var x,w,v,u,t,s=this
s.aq()
x=s.a.e.as
if(x!=null){s.w=A.w(x.h(0,"package_id"))
w=y.d.a(x.h(0,"extras_snapshot"))
w=J.ao(w==null?B.ah:w)
v=y.B
u=s.x
while(w.q()){t=w.gE(w)
if(v.b(t)&&typeof J.i(t,"id")=="string")u.B(0,A.Z(J.i(t,"id")))}w=A.w(x.h(0,"allergies"))
if(w==null)w=""
s.y.sbu(0,w)}},
m(){var x=this.y
x.a_$=$.ab()
x.X$=0
this.a7()},
CL(d,e){return this.bgA(d,e)},
bgA(a0,a1){var x=0,w=A.n(y.r),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$CL=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:r.p(new C.bQb(r))
u=4
l=r.a.e
k=r.x
k=A.U(k,A.u(k).c)
j=B.f.C(r.y.a.a)
if(j.length===0)j=null
x=7
return A.d(A.aVg(j,l.a,k,a0.a),$async$CL)
case 7:q=a3
k=r.gS()
l=$.CL()
k.ak(l.$1(r.a.d))
j=r.c
if(j==null){s=[1]
x=5
break}p=q.b
if(p==null){j.O(y.v).f.a4(D.bZe)
l=r.c
l.toString
A.iK(l,!0)
s=[1]
x=5
break}j=r.a.e
i=j.y
if(i==null)i=0
h=j.as
h=A.aF(h==null?null:h.h(0,"amount"))
if(h==null)h=null
if(h==null)h=0
x=8
return A.d(A.a_q(k,j.b,i-h+q.a,q.a),$async$CL)
case 8:o=a3
j=r.c
if(j==null){s=[1]
x=5
break}i=r.a.e
h=A.je(q.a,o)
g=q.a
x=9
return A.d(A.ae(j).ag("/pay",new A.nV(p,i.c,"guest_share",h,g,null,null,!1,null,null,null,null,null,null,null),y.q),$async$CL)
case 9:k.ak(l.$1(r.a.d))
l=r.c
if(l!=null)A.iK(l,!0)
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
l.O(y.v).f.a4(A.c7(null,null,null,null,null,B.y,null,A.h(m,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))}else{l=r.c
if(l!=null)l.O(y.v).f.a4(B.dY)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.bQc(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$CL,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gS(),f=g.F($.cVe().$1(i.a.e.b),y.o)
f=f.gv(f)
if(f==null)f=B.Fk
f=J.dO(f,new C.bQh())
x=A.U(f,f.$ti.i("z.E"))
g=g.F($.cVb().$1(i.a.e.b),y.z)
w=g.gv(g)
if(w==null)w=B.k0
v=A.f7(new A.a7(x,new C.bQi(i),A.a8(x).i("a7<1>")))
g=v==null
if(g)u=B.k0
else{f=J.dO(w,new C.bQj(v))
u=A.U(f,f.$ti.i("z.E"))}t=g?0:v.e+new A.a7(u,new C.bQk(i),A.a8(u).i("a7<1>")).cR(0,0,new C.bQl())
f=i.a.e
s=f.w
r=y.x
f=A.a([f.c],r)
if(s!=null)f.push("escolhe at\xe9 "+A.d0l(s))
q=y.u
f=A.a([B.fE,A.Ez("O teu menu",B.e.a1(f,", ")),new A.fp("A carta ("+x.length+")",24,h,!0,h)],q)
for(p=0;p<x.length;++p){o=p===0?0:10
n=x[p]
f.push(new A.S(new A.a2(0,o,0,0),new C.avx(n,n.a===i.w,new C.bQm(i,x,p,w),h),h))}if(u.length!==0){o=F.d6C("Juntar ao "+v.c)
n=A.a3(22)
m=A.aW(B.bb,1)
l=A.a([],q)
for(k=i.x,p=0;p<u.length;++p){j=u[p]
l.push(new C.aqV(j,k.u(0,j.a),p===u.length-1,new C.bQn(i,u,p),h))}B.e.n(f,A.a([o,A.A(h,A.x(l,B.u,B.h,B.l),B.r,h,h,new A.Q(B.t,h,m,n,h,h,B.z),h,h,h,B.cO,h,h,h)],q))}f.push(D.aGv)
f.push(G.io(!1,i.y,h,"Ex.: sem gl\xfaten, marisco",h,h,120,h))
f.push(B.br)
o=!g
if(o){r=A.a([v.c],r)
n=i.x.a
if(n!==0)r.push("+ "+n+" extra")
f.push(new A.S(B.eR,A.N(A.a([A.a4(A.h(B.e.a1(r,", "),h,h,h,h,B.L,h,h),1),A.h(A.aL(t,!1),h,h,h,h,B.cb,h,h)],q),B.u,B.h,B.l,0,h),h))}r=!o||i.z?h:new C.bQo(i,v,t)
q=A.cd(B.x,h,h,B.t,B.e9,h,B.aa,h,h,B.eI)
if(g)g="Escolhe um menu"
else g=i.a.e.e==="each"?"Escolher e pagar "+A.aL(t,!1):"Guardar escolha"
f.push(new A.am(A.bD(A.h(g,h,h,h,h,h,h,h),r,q),h))
f.push(B.M)
f.push(A.h(i.a.e.e==="each"?"Pagas a tua parte na app. A taxa de servi\xe7o \xe9 paga por quem paga.":"Pagam os organizadores. Podes mudar at\xe9 a escolha fechar.",h,h,h,h,B.L,B.a3,h))
return A.cO(h,B.bA,A.nR(B.f_,140,f,new C.bQp(d),!0,!1),!0,h)}}
C.avx.prototype={
t(d){var x,w=null,v=this.d,u=v?B.t:B.x,t=v?B.t.c3(0.85):B.X,s=this.c,r=s.f?"desde ":"",q=A.aL(s.e,!1),p=E.Qs(s.y),o=v?new A.Q($.ax,w,w,A.a3(22),w,w,B.z):A.l9(22),n=v?B.t:w,m=v?w:A.aW(B.BZ,1.5),l=v?A.b1(B.cP,$.ax,w,w,16):w
m=A.A(w,l,B.r,w,w,new A.Q(n,w,m,w,w,w,B.ap),w,24,w,w,w,w,24)
n=y.u
p=A.a([A.N(A.a([A.a4(A.h(s.c,w,w,w,w,A.aH(w,w,u,w,w,w,w,w,w,w,w,16,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w),1),B.af,A.h(r+q+p,w,w,w,w,A.aH(w,w,u,w,w,w,w,w,w,w,w,16,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],n),B.G,B.h,B.l,0,w)],n)
r=B.f.C(s.d)
if(r.length!==0)B.e.n(p,A.a([B.an,A.h(r,w,w,w,w,A.aH(w,w,t,w,w,w,w,w,w,w,w,13,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),w,w)],n))
if(v&&s.w.length!==0){r=A.a([A.A(w,w,B.r,B.t.c3(0.3),w,w,w,1,B.cm,w,w,w,w),D.chk,B.an],n)
for(q=s.w,l=q.length,x=0;x<q.length;q.length===l||(0,A.I)(q),++x)r.push(new A.S(B.uT,A.N(A.a([D.bL1,new A.bI(1,B.at,A.h(q[x],w,w,w,w,D.c2p,w,w),w)],n),B.G,B.h,B.l,0,w),w))
s=s.x
if(s!=null)B.e.n(r,A.a([B.aD,A.h("N\xc3O INCLUI: "+s,w,w,w,w,A.aH(w,w,t,w,w,w,w,w,w,w,w,12,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],n))
B.e.n(p,r)}return A.bj(w,!0,w,A.aO(A.fv(w,A.N(A.a([m,B.aj,A.a4(A.x(p,B.G,B.h,B.l),1)],n),B.G,B.h,B.l,0,w),w,B.aM,o,B.fy,w,w,w,B.bu,w),this.e,w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,B.a4,w)}}
C.aqV.prototype={
t(d){var x,w,v=this,u=null,t=v.d,s=v.e?u:B.fU,r=v.c,q=y.u,p=A.a([A.h(r.c,u,u,u,u,B.ab,u,u)],q),o=r.d
if(o.length!==0)p.push(A.h(B.e.a1(o,", "),u,u,u,u,B.L,u,u))
p=A.a4(A.x(p,B.G,B.h,B.l),1)
r=A.h("+"+A.aL(r.e,!1)+E.Qs(r.f),u,u,u,u,B.bJ,u,u)
o=t?$.ax:B.t
x=t?u:A.aW(B.x,1.5)
w=t?B.cP:B.dJ
return A.bj(u,!0,u,A.aO(A.A(u,A.N(A.a([p,B.af,r,B.af,A.A(u,A.b1(w,t?B.t:B.x,u,u,18),B.r,u,u,new A.Q(o,u,x,u,u,u,B.ap),u,36,u,u,u,u,36)],q),B.u,B.h,B.l,0,u),B.r,u,u,new A.Q(u,u,s,u,u,u,B.z),u,u,u,B.h_,u,u,u),v.f,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,t,u,u,u,u,u,u,B.a4,u)}}
var z=a.updateTypes([])
C.bQb.prototype={
$0(){return this.a.z=!0},
$S:0}
C.bQc.prototype={
$0(){return this.a.z=!1},
$S:0}
C.bQh.prototype={
$1(d){return d.y==="person"&&!d.f},
$S:68}
C.bQi.prototype={
$1(d){return d.a===this.a.w},
$S:68}
C.bQj.prototype={
$1(d){var x=d.r
return x.length===0||B.e.u(x,this.a.a)},
$S:83}
C.bQk.prototype={
$1(d){return this.a.x.u(0,d.a)},
$S:83}
C.bQl.prototype={
$2(d,e){return d+e.e},
$S:217}
C.bQp.prototype={
$0(){var x=this.a,w=A.ae(x).c
w===$&&A.b()
return w.hr()?A.iK(x,!0):A.ae(x).bQ(0,"/guest-home",null)},
$S:0}
C.bQm.prototype={
$0(){var x=this,w=x.a
return w.p(new C.bQg(w,x.b,x.c,x.d))},
$S:0}
C.bQg.prototype={
$0(){var x=this,w=x.a,v=x.b,u=x.c
w.w=v[u].a
w.x.Df(new C.bQe(x.d,v,u),!0)},
$S:0}
C.bQe.prototype={
$1(d){return!J.mC(this.a,new C.bQd(d,this.b,this.c))},
$S:7}
C.bQd.prototype={
$1(d){var x,w
if(d.a===this.a){x=this.b[this.c]
w=d.r
x=w.length===0||B.e.u(w,x.a)}else x=!1
return x},
$S:83}
C.bQn.prototype={
$0(){var x=this.a
return x.p(new C.bQf(x,this.b,this.c))},
$S:0}
C.bQf.prototype={
$0(){var x=this.a.x,w=this.b,v=this.c
return x.u(0,w[v].a)?x.K(0,w[v].a):x.B(0,w[v].a)},
$S:0}
C.bQo.prototype={
$0(){return this.a.CL(this.b,this.c)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Dl,A.dE)
x(C.aEE,A.dz)
w(A.bX,[C.bQb,C.bQc,C.bQp,C.bQm,C.bQg,C.bQn,C.bQf,C.bQo])
w(A.bC,[C.bQh,C.bQi,C.bQj,C.bQk,C.bQe,C.bQd])
x(C.bQl,A.cM)
w(A.H,[C.avx,C.aqV])})()
A.bE(b.typeUniverse,JSON.parse('{"Dl":{"G":[],"e":[],"f":[]},"aEE":{"a0":["Dl"]},"avx":{"H":[],"e":[],"f":[]},"aqV":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{z:x("ay<t<hP>>"),o:x("ay<t<iu>>"),x:x("r<c>"),u:x("r<e>"),B:x("a5<@,@>"),w:x("c"),v:x("dq"),d:x("t<@>?"),q:x("M?"),r:x("~")}})();(function constants(){D.aGv=new A.fp("Alergias",24,null,!0,null)
D.arV=new A.a2(0,7,8,0)
D.ajB=new A.a1i(null,B.t,2.5,null)
D.bL1=new A.S(D.arV,D.ajB,null)
D.cbn=new A.F("Escolha guardada.",null,null,null,null,null,null,null,null,null)
D.bZe=new A.bH(D.cbn,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c2p=new A.O(!0,B.t,null,null,null,null,13,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c4m=new A.O(!0,B.t,null,null,null,null,12,B.F,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chk=new A.F("INCLUI",null,D.c4m,null,null,null,null,null,null,null)})()};
(a=>{a["oKmDYiPbKy0CVs5yvaIub0k+Up8="]=a.current})($__dart_deferred_initializers__);