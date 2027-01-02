((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,C={n1:function n1(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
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
_.db=x},cQc:function cQc(){},AS:function AS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},cRn:function cRn(){},
dnz(d){var x
if(d.at)return D.bTe
x=d.ax
if(x!=null)return new A.T("DESDE",A.aD(x,!1))
return D.bT_},
dTx(d){var x
switch(d){case"concerto":x=E.hw
break
case"mercado":x=B.EF
break
case"feira":x=B.bQ
break
case"festival":x=E.hw
break
case"desporto":x=G.EH
break
case"cultura":x=F.l0
break
default:x=B.bQ
break}return x},
Ke:function Ke(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Um:function Um(d,e){this.d=d
this.a=e},
aKw:function aKw(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
c9p:function c9p(d,e){this.a=d
this.b=e},
c9q:function c9q(d,e){this.a=d
this.b=e},
c9r:function c9r(d){this.a=d},
c9s:function c9s(d,e){this.a=d
this.b=e}},D,G,E
J=c[1]
A=c[0]
B=c[2]
F=c[258]
C=a.updateHolder(c[89],C)
D=c[286]
G=c[262]
E=c[263]
C.n1.prototype={
gXc(){switch(this.c){case"concerto":var x="Concerto"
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
C.AS.prototype={
gfN(d){var x,w,v,u=this,t=u.d
if(t.length!==0){x=B.e.gI(B.f.ev(B.f.B(B.e.gI(t).c),A.aV("\\s+",!0,!1,!1)))
w=u.c-1
return w<=0?x+" tem interesse":x+" e mais "+w+" t\xeam interesse"}t=u.b?1:0
v=u.a-t
if(v<=0)return null
return v===1?"1 pessoa tem interesse":""+v+" t\xeam interesse"}}
C.Ke.prototype={
t(d){var x,w=null,v=this.c,u=v.cy
if(u!=null){x=y.p
u=A.a([A.hu(u,w,B.bk,w,w,w,w)],x)
if(this.e&&v.db!=null)B.e.n(u,A.a([D.arw,A.c9(8,A.f("Foto: "+A.p(v.db),1,B.N,w,w,D.caa,w,w),w,w,12,60,w,w)],x))
v=A.bu(B.an,u,B.x,B.db,w)}else v=A.x(B.F,A.b2(C.dTx(v.c),B.u,w,w,this.d),B.o,B.cb,w,w,w,w,w,w,w,w,w)
return v}}
C.Um.prototype={
O(){return new C.aKw()}}
C.aKw.prototype={
rK(d){return this.bmP(d)},
bmP(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$rK=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}q=!d
r.p(new C.c9p(r,q))
u=4
x=7
return A.d(A.anr(r.a.d,q),$async$rK)
case 7:p=r.gR()
p.ah($.d1Q())
p.ah($.d9U().$1(r.a.d))
s.push(6)
x=5
break
case 4:u=3
n=t.pop()
if(r.c!=null){r.p(new C.c9q(r,q))
r.c.P(y.q).f.a3(D.c0n)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.c9r(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rK,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="Interessado",i=l.gR().F($.d9U().$1(l.a.d),y.D),h=i.gu(i)
if(h==null)h=D.EM
x=l.w
if(x==null)x=h.b
if(x===h.b)i=0
else i=x?1:-1
w=h.d
v=new C.AS(h.a+i,x,h.c,w).gfN(0)
u=A.cP(w,0,A.df(3,"count",y.S),A.a8(w).c).bz(0)
i=x?1:0.96
w=x?B.fa:B.eC
i=A.aZV(A.b2(w,x?B.bJ:B.y,k,k,20),B.kN,B.jV,i)
w=y.p
i=A.a([i,B.dp,A.f(x?j:"Tenho interesse",k,k,k,k,B.bT,k,k),B.af,B.c3],w)
t=u.length
if(t!==0){s=A.a([],w)
for(r=A.d_(u,0,y.s),q=J.ag(r.a),p=r.b,r=new A.b8(q,p,A.v(r).i("b8<1>"));r.q();){o=r.c
o=o>=0?new A.T(p+o,q.gD(q)):A.ah(A.bE())
n=o.b
m=new A.be(B.u,2,B.ai,-1)
s.push(new A.eG(o.a*16,k,k,k,k,k,A.x(k,new A.ch(n.c,24,n.a,!1,!0,k),B.o,k,k,new A.R(k,k,new A.dO(m,m,m,m),k,k,k,B.ar),k,k,k,k,k,k,k),k))}B.e.n(i,A.a([A.az(A.bu(B.an,s,B.x,B.ay,k),24,24+(t-1)*16),B.a7],w))}if(v!=null)i.push(new A.cZ(3,B.b4,A.f(v,1,B.N,k,k,B.J,B.d1,k),k))
return A.br(k,!0,k,A.ay(A.F(i,B.t,B.h,B.j,0,k),new C.c9s(l,x),k),!1,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,j,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,B.aa,k)}}
var z=a.updateTypes(["E<t<n1>>(aq)","E<AS>(aq,+external,id(B,c))"])
C.cQc.prototype={
$1(d){return this.aH3(d)},
aH3(b0){var x=0,w=A.n(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$$1=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a7=new A.aa(Date.now(),0,!1)
a8=""+A.aC(a7)+"-"+B.f.aP(B.k.k(A.aj(a7)),2,"0")+"-"+B.f.aP(B.k.k(A.aw(a7)),2,"0")
u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.S("external_events").cD(0).U("published",!0).ON("ends_on.gte."+A.p(a8)+",and(ends_on.is.null,starts_on.gte."+A.p(a8)+")").BY(0,"starts_on").ha(60),$async$$1)
case 7:s=b2
r=A.a([],y.b)
for(p=J.bg(s,y.P),o=A.v(p),p=new A.ac(p,p.gA(p),o.i("ac<X.E>")),o=o.i("X.E");p.q();){n=p.d
q=n==null?o.a(n):n
n=q
m=J.a7(n)
l=A.a_(m.h(n,"id"))
k=A.a_(m.h(n,"title"))
j=A.y(m.h(n,"category"))
if(j==null)j="festa"
i=A.y(m.h(n,"description"))
h=A.de(A.a_(m.h(n,"starts_on")))
g=m.h(n,"ends_on")==null?null:A.de(A.a_(m.h(n,"ends_on")))
f=A.y(m.h(n,"time_label"))
e=A.y(m.h(n,"venue"))
d=A.y(m.h(n,"address"))
a0=A.a_(m.h(n,"city"))
a1=A.y(m.h(n,"district"))
a2=A.aB(m.h(n,"latitude"))
if(a2==null)a2=null
a3=A.aB(m.h(n,"longitude"))
if(a3==null)a3=null
a4=A.dR(m.h(n,"is_free"))
a5=A.aB(m.h(n,"price_from"))
if(a5==null)a5=null
J.bd(r,new C.n1(l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4!==!1,a5,A.y(m.h(n,"price_note")),A.y(m.h(n,"ticket_url")),A.y(m.h(n,"source_url")),A.y(m.h(n,"organizer")),A.y(m.h(n,"image_url")),A.y(m.h(n,"image_credit"))))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
v=D.xY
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
C.cRn.prototype={
$2(d,e){return this.aHo(d,e)},
aHo(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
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
if(!p.b(s)){v=D.EM
x=1
break}o=A.aB(J.i(s,"total"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=J.o(J.i(s,"mine"),!0)
m=A.aB(J.i(s,"friends_count"))
m=m==null?null:B.l.G(m)
if(m==null)m=0
r=A.a([],y.R)
l=y.g.a(J.i(s,"friends"))
p=J.bg(l==null?B.aj:l,p)
l=A.v(p)
p=new A.ac(p,p.gA(p),l.i("ac<X.E>"))
l=l.i("X.E")
while(p.q()){k=p.d
q=k==null?l.a(k):k
k=A.a_(J.i(q,"id"))
j=A.y(J.i(q,"name"))
if(j==null)j=""
J.bd(r,new A.aPe(A.y(J.i(q,"avatar_url")),k,j))}v=new C.AS(o,n,m,r)
x=1
break
u=2
x=6
break
case 4:u=3
h=t.pop()
v=D.EM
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
C.c9p.prototype={
$0(){var x=this.a
x.w=this.b
x.x=!0},
$S:0}
C.c9q.prototype={
$0(){return this.a.w=!this.b},
$S:0}
C.c9r.prototype={
$0(){return this.a.x=!1},
$S:0}
C.c9s.prototype={
$0(){return this.a.rK(this.b)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[C.n1,C.AS])
w(C.cQc,A.bz)
w(C.cRn,A.cx)
w(C.Ke,A.G)
w(C.Um,A.dK)
w(C.aKw,A.dB)
x(A.bQ,[C.c9p,C.c9q,C.c9r,C.c9s])})()
A.bC(b.typeUniverse,JSON.parse('{"Ke":{"G":[],"e":[],"h":[]},"Um":{"I":[],"e":[],"h":[]},"aKw":{"Y":["Um"]}}'))
var y=(function rtii(){var x=A.D
return{D:x("av<AS>"),u:x("AS"),b:x("r<n1>"),R:x("r<+avatarUrl,id,name(c?,c,c)>"),p:x("r<e>"),K:x("t<n1>"),P:x("a4<c,@>"),f:x("a4<@,@>"),s:x("+avatarUrl,id,name(c?,c,c)"),N:x("c"),q:x("di"),z:x("@"),S:x("u"),g:x("t<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bEl=x([B.av,B.aoy],A.D("r<a3>"))
D.aJY=new A.jP(B.F,B.eL,B.dE,D.bEl,null,null)
D.ah8=new A.R(null,null,null,null,null,D.aJY,B.z)
D.arw=new A.lR(D.ah8,B.cn,null,null)
D.D9=new A.Z(0,13,0,13)
D.bAU=x([],y.R)
D.EM=new C.AS(0,!1,0,D.bAU)
D.xY=x([],y.b)
D.bT_=new A.T("ENTRADA","Paga")
D.bTe=new A.T("ENTRADA","Gr\xe1tis")
D.ch0=new A.C("N\xe3o deu para guardar. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c0n=new A.bK(D.ch0,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.caa=new A.O(!0,B.u,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e78","aZ4",()=>A.eo(new C.cQc(),null,!1,null,null,y.K))
x($,"e7y","d9U",()=>B.bp.f3(0,new C.cRn(),y.u,A.D("+external,id(B,c)")))})()};
(a=>{a["3H4V3p11mKmhcB8wstm/NyX/zu0="]=a.current})($__dart_deferred_initializers__);