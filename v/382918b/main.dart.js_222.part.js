((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,C={n0:function n0(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=u
_.cx=v
_.cy=w
_.db=x},cP7:function cP7(){},AK:function AK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},cQi:function cQi(){},
dmg(d){var x
if(d.at)return D.bSC
x=d.ax
if(x!=null)return new A.T("DESDE",A.aD(x,!1))
return D.bSn},
dSb(d){var x
switch(d){case"concerto":x=E.hx
break
case"mercado":x=B.vV
break
case"feira":x=B.bQ
break
case"festival":x=E.hx
break
case"desporto":x=B.Ey
break
case"cultura":x=F.kX
break
default:x=B.bQ
break}return x},
K5:function K5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Uf:function Uf(d,e){this.d=d
this.a=e},
aK9:function aK9(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
c8A:function c8A(d,e){this.a=d
this.b=e},
c8B:function c8B(d,e){this.a=d
this.b=e},
c8C:function c8C(d){this.a=d},
c8D:function c8D(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
B=c[2]
F=c[256]
C=a.updateHolder(c[90],C)
D=c[282]
E=c[260]
C.n0.prototype={
gaxf(){switch(this.c){case"concerto":var x="Concerto"
break
case"mercado":x="Mercado"
break
case"feira":x="Feira"
break
case"festival":x="Festival"
break
case"festa":x="Festa"
break
case"desporto":x="Desporto"
break
case"cultura":x="Cultura"
break
default:x="Evento"
break}return x}}
C.AK.prototype={
gfM(d){var x,w,v,u=this,t=u.d
if(t.length!==0){x=B.e.gI(B.f.ew(B.f.B(B.e.gI(t).c),A.aV("\\s+",!0,!1,!1)))
w=u.c-1
return w<=0?x+" tem interesse":x+" e mais "+w+" t\xeam interesse"}t=u.b?1:0
v=u.a-t
if(v<=0)return null
return v===1?"1 pessoa tem interesse":""+v+" t\xeam interesse"}}
C.K5.prototype={
t(d){var x,w=null,v=this.c,u=v.cy
if(u!=null){x=y.p
u=A.a([A.hr(u,w,B.bf,w,w,w,w)],x)
if(this.e&&v.db!=null)B.e.n(u,A.a([D.ar2,A.c8(8,A.f("Foto: "+A.o(v.db),1,B.N,w,w,D.c9y,w,w),w,w,12,60,w,w)],x))
v=A.bz(B.ao,u,B.x,B.d9,w)}else v=A.x(B.H,A.b2(C.dSb(v.c),B.u,w,w,this.d),B.q,B.ca,w,w,w,w,w,w,w,w,w)
return v}}
C.Uf.prototype={
P(){return new C.aK9()}}
C.aK9.prototype={
uy(d){return this.bmz(d)},
bmz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$uy=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}q=!d
r.p(new C.c8A(r,q))
u=4
x=7
return A.d(A.an6(r.a.d,q),$async$uy)
case 7:p=r.gR()
p.ai($.d0E())
p.ai($.d8D().$1(r.a.d))
s.push(6)
x=5
break
case 4:u=3
n=t.pop()
if(r.c!=null){r.p(new C.c8B(r,q))
r.c.O(y.q).f.a3(D.c_P)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.c8C(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$uy,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="Interessado",i=l.gR().F($.d8D().$1(l.a.d),y.D),h=i.gu(i)
if(h==null)h=D.ED
x=l.w
if(x==null)x=h.b
if(x===h.b)i=0
else i=x?1:-1
w=h.d
v=new C.AK(h.a+i,x,h.c,w).gfM(0)
u=A.cJ(w,0,A.d9(3,"count",y.S),A.a8(w).c).bz(0)
i=x?1:0.96
w=x?B.fA:B.eS
i=A.aZF(A.b2(w,x?B.bP:B.y,k,k,20),B.kN,B.jR,i)
w=y.p
i=A.a([i,B.dl,A.f(x?j:"Tenho interesse",k,k,k,k,B.bT,k,k),B.af,B.c2],w)
t=u.length
if(t!==0){s=A.a([],w)
for(r=A.cZ(u,0,y.s),q=J.ag(r.a),p=r.b,r=new A.b9(q,p,A.v(r).i("b9<1>"));r.q();){o=r.c
o=o>=0?new A.T(p+o,q.gD(q)):A.ai(A.bF())
n=o.b
m=new A.be(B.u,2,B.ai,-1)
s.push(new A.eA(o.a*16,k,k,k,k,k,A.x(k,new A.cd(n.c,24,n.a,!1,!0,k),B.q,k,k,new A.R(k,k,new A.dM(m,m,m,m),k,k,k,B.ar),k,k,k,k,k,k,k),k))}B.e.n(i,A.a([A.aB(A.bz(B.ao,s,B.x,B.ay,k),24,24+(t-1)*16),B.aa],w))}if(v!=null)i.push(new A.cX(3,B.b1,A.f(v,1,B.N,k,k,B.J,B.d0,k),k))
return A.bs(k,!0,k,A.az(A.G(i,B.t,B.h,B.j,0,k),new C.c8D(l,x),k),!1,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,j,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,B.a9,k)}}
var z=a.updateTypes(["E<t<n0>>(aq)","E<AK>(aq,+external,id(B,c))"])
C.cP7.prototype={
$1(d){return this.aGS(d)},
aGS(b0){var x=0,w=A.n(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$$1=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a7=new A.aa(Date.now(),0,!1)
a8=""+A.aA(a7)+"-"+B.f.aP(B.k.k(A.ak(a7)),2,"0")+"-"+B.f.aP(B.k.k(A.aw(a7)),2,"0")
u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.S("external_events").cD(0).U("published",!0).OG("ends_on.gte."+A.o(a8)+",and(ends_on.is.null,starts_on.gte."+A.o(a8)+")").BS(0,"starts_on").ha(60),$async$$1)
case 7:s=b2
r=A.a([],y.b)
for(p=J.bf(s,y.P),o=A.v(p),p=new A.ab(p,p.gA(p),o.i("ab<X.E>")),o=o.i("X.E");p.q();){n=p.d
q=n==null?o.a(n):n
n=q
m=J.a7(n)
l=A.a_(m.h(n,"id"))
k=A.a_(m.h(n,"title"))
j=A.y(m.h(n,"category"))
if(j==null)j="festa"
i=A.y(m.h(n,"description"))
h=A.d6(A.a_(m.h(n,"starts_on")))
g=m.h(n,"ends_on")==null?null:A.d6(A.a_(m.h(n,"ends_on")))
f=A.y(m.h(n,"time_label"))
e=A.y(m.h(n,"venue"))
d=A.y(m.h(n,"address"))
a0=A.a_(m.h(n,"city"))
a1=A.y(m.h(n,"district"))
a2=A.ay(m.h(n,"latitude"))
if(a2==null)a2=null
a3=A.ay(m.h(n,"longitude"))
if(a3==null)a3=null
a4=A.dP(m.h(n,"is_free"))
a5=A.ay(m.h(n,"price_from"))
if(a5==null)a5=null
J.bc(r,new C.n0(l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4!==!1,a5,A.y(m.h(n,"price_note")),A.y(m.h(n,"ticket_url")),A.y(m.h(n,"source_url")),A.y(m.h(n,"organizer")),A.y(m.h(n,"image_url")),A.y(m.h(n,"image_credit"))))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
v=D.FU
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0}
C.cQi.prototype={
$2(d,e){return this.aHc(d,e)},
aHc(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$$2=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=e.a
n=o?null:e.b
o=o?e.b:null
m=y.z
x=7
return A.d(p.aG("event_interest_summary",A.S(["p_event",n,"p_external",o],y.N,m),m),$async$$2)
case 7:s=g
p=y.f
if(!p.b(s)){v=D.ED
x=1
break}o=A.ay(J.i(s,"total"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=J.p(J.i(s,"mine"),!0)
m=A.ay(J.i(s,"friends_count"))
m=m==null?null:B.l.G(m)
if(m==null)m=0
r=A.a([],y.R)
l=y.g.a(J.i(s,"friends"))
p=J.bf(l==null?B.aj:l,p)
l=A.v(p)
p=new A.ab(p,p.gA(p),l.i("ab<X.E>"))
l=l.i("X.E")
while(p.q()){k=p.d
q=k==null?l.a(k):k
k=A.a_(J.i(q,"id"))
j=A.y(J.i(q,"name"))
if(j==null)j=""
J.bc(r,new A.aOV(A.y(J.i(q,"avatar_url")),k,j))}v=new C.AK(o,n,m,r)
x=1
break
u=2
x=6
break
case 4:u=3
h=t.pop()
v=D.ED
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$2,w)},
$S:z+1}
C.c8A.prototype={
$0(){var x=this.a
x.w=this.b
x.x=!0},
$S:0}
C.c8B.prototype={
$0(){return this.a.w=!this.b},
$S:0}
C.c8C.prototype={
$0(){return this.a.x=!1},
$S:0}
C.c8D.prototype={
$0(){return this.a.uy(this.b)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[C.n0,C.AK])
w(C.cP7,A.bA)
w(C.cQi,A.cz)
w(C.K5,A.F)
w(C.Uf,A.dI)
w(C.aK9,A.dB)
x(A.bQ,[C.c8A,C.c8B,C.c8C,C.c8D])})()
A.bD(b.typeUniverse,JSON.parse('{"K5":{"F":[],"e":[],"h":[]},"Uf":{"I":[],"e":[],"h":[]},"aK9":{"Z":["Uf"]}}'))
var y=(function rtii(){var x=A.C
return{D:x("av<AK>"),u:x("AK"),b:x("r<n0>"),R:x("r<+avatarUrl,id,name(c?,c,c)>"),p:x("r<e>"),K:x("t<n0>"),P:x("a5<c,@>"),f:x("a5<@,@>"),s:x("+avatarUrl,id,name(c?,c,c)"),N:x("c"),q:x("dj"),z:x("@"),S:x("u"),g:x("t<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bDM=x([B.au,B.ao6],A.C("r<a2>"))
D.aJr=new A.kx(B.H,B.fq,B.e0,D.bDM,null,null)
D.agQ=new A.R(null,null,null,null,null,D.aJr,B.z)
D.ar2=new A.mW(D.agQ,B.cz,null,null)
D.D6=new A.Y(0,13,0,13)
D.bAj=x([],y.R)
D.ED=new C.AK(0,!1,0,D.bAj)
D.FU=x([],y.b)
D.bSn=new A.T("ENTRADA","Paga")
D.bSC=new A.T("ENTRADA","Gr\xe1tis")
D.cgh=new A.D("N\xe3o deu para guardar. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c_P=new A.bJ(D.cgh,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9y=new A.O(!0,B.u,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e5N","d0w",()=>A.ei(new C.cP7(),null,!1,null,null,y.K))
x($,"e6c","d8D",()=>B.bn.f2(0,new C.cQi(),y.u,A.C("+external,id(B,c)")))})()};
(a=>{a["mN0WCBQ/VlPU/al0iaKlt+xt1SI="]=a.current})($__dart_deferred_initializers__);