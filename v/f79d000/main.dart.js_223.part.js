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
_.db=x},cPL:function cPL(){},AP:function AP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},cQW:function cQW(){},
dn3(d){var x
if(d.at)return D.bSM
x=d.ax
if(x!=null)return new A.T("DESDE",A.aD(x,!1))
return D.bSx},
dT3(d){var x
switch(d){case"concerto":x=E.hy
break
case"mercado":x=B.vZ
break
case"feira":x=B.bQ
break
case"festival":x=E.hy
break
case"desporto":x=B.Ez
break
case"cultura":x=F.kY
break
default:x=B.bQ
break}return x},
Ke:function Ke(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Un:function Un(d,e){this.d=d
this.a=e},
aKm:function aKm(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
c8O:function c8O(d,e){this.a=d
this.b=e},
c8P:function c8P(d,e){this.a=d
this.b=e},
c8Q:function c8Q(d){this.a=d},
c8R:function c8R(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
B=c[2]
F=c[255]
C=a.updateHolder(c[89],C)
D=c[281]
E=c[259]
C.n0.prototype={
gaxh(){switch(this.c){case"concerto":var x="Concerto"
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
C.AP.prototype={
gfM(d){var x,w,v,u=this,t=u.d
if(t.length!==0){x=B.e.gI(B.f.ew(B.f.B(B.e.gI(t).c),A.aV("\\s+",!0,!1,!1)))
w=u.c-1
return w<=0?x+" tem interesse":x+" e mais "+w+" t\xeam interesse"}t=u.b?1:0
v=u.a-t
if(v<=0)return null
return v===1?"1 pessoa tem interesse":""+v+" t\xeam interesse"}}
C.Ke.prototype={
t(d){var x,w=null,v=this.c,u=v.cy
if(u!=null){x=y.p
u=A.a([A.hr(u,w,B.bh,w,w,w,w)],x)
if(this.e&&v.db!=null)B.e.n(u,A.a([D.ar6,A.c9(8,A.f("Foto: "+A.o(v.db),1,B.N,w,w,D.c9K,w,w),w,w,12,60,w,w)],x))
v=A.bx(B.ao,u,B.x,B.da,w)}else v=A.x(B.H,A.b2(C.dT3(v.c),B.u,w,w,this.d),B.p,B.ca,w,w,w,w,w,w,w,w,w)
return v}}
C.Un.prototype={
R(){return new C.aKm()}}
C.aKm.prototype={
uB(d){return this.bmH(d)},
bmH(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$uB=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}q=!d
r.p(new C.c8O(r,q))
u=4
x=7
return A.d(A.ane(r.a.d,q),$async$uB)
case 7:p=r.gP()
p.ai($.d1p())
p.ai($.d9q().$1(r.a.d))
s.push(6)
x=5
break
case 4:u=3
n=t.pop()
if(r.c!=null){r.p(new C.c8P(r,q))
r.c.O(y.q).f.a3(D.c_Z)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.c8Q(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$uB,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="Interessado",i=l.gP().F($.d9q().$1(l.a.d),y.D),h=i.gu(i)
if(h==null)h=D.EE
x=l.w
if(x==null)x=h.b
if(x===h.b)i=0
else i=x?1:-1
w=h.d
v=new C.AP(h.a+i,x,h.c,w).gfM(0)
u=A.cJ(w,0,A.d9(3,"count",y.S),A.a8(w).c).bz(0)
i=x?1:0.96
w=x?B.fB:B.eU
i=A.aZR(A.b2(w,x?B.bP:B.y,k,k,20),B.kN,B.jT,i)
w=y.p
i=A.a([i,B.dl,A.f(x?j:"Tenho interesse",k,k,k,k,B.bT,k,k),B.af,B.c3],w)
t=u.length
if(t!==0){s=A.a([],w)
for(r=A.cZ(u,0,y.s),q=J.ag(r.a),p=r.b,r=new A.b9(q,p,A.v(r).i("b9<1>"));r.q();){o=r.c
o=o>=0?new A.T(p+o,q.gD(q)):A.ai(A.bF())
n=o.b
m=new A.be(B.u,2,B.ai,-1)
s.push(new A.eB(o.a*16,k,k,k,k,k,A.x(k,new A.ce(n.c,24,n.a,!1,!0,k),B.p,k,k,new A.R(k,k,new A.dN(m,m,m,m),k,k,k,B.ar),k,k,k,k,k,k,k),k))}B.e.n(i,A.a([A.aB(A.bx(B.ao,s,B.x,B.ay,k),24,24+(t-1)*16),B.a9],w))}if(v!=null)i.push(new A.cX(3,B.b1,A.f(v,1,B.N,k,k,B.J,B.d1,k),k))
return A.bs(k,!0,k,A.az(A.G(i,B.t,B.h,B.j,0,k),new C.c8R(l,x),k),!1,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,j,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,B.ab,k)}}
var z=a.updateTypes(["E<t<n0>>(aq)","E<AP>(aq,+external,id(B,c))"])
C.cPL.prototype={
$1(d){return this.aGW(d)},
aGW(b0){var x=0,w=A.n(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$$1=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a7=new A.aa(Date.now(),0,!1)
a8=""+A.aA(a7)+"-"+B.f.aP(B.k.k(A.ak(a7)),2,"0")+"-"+B.f.aP(B.k.k(A.aw(a7)),2,"0")
u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.S("external_events").cD(0).U("published",!0).OK("ends_on.gte."+A.o(a8)+",and(ends_on.is.null,starts_on.gte."+A.o(a8)+")").BW(0,"starts_on").ha(60),$async$$1)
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
a4=A.dQ(m.h(n,"is_free"))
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
v=D.FV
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
C.cQW.prototype={
$2(d,e){return this.aHg(d,e)},
aHg(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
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
if(!p.b(s)){v=D.EE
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
J.bc(r,new A.aP7(A.y(J.i(q,"avatar_url")),k,j))}v=new C.AP(o,n,m,r)
x=1
break
u=2
x=6
break
case 4:u=3
h=t.pop()
v=D.EE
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
C.c8O.prototype={
$0(){var x=this.a
x.w=this.b
x.x=!0},
$S:0}
C.c8P.prototype={
$0(){return this.a.w=!this.b},
$S:0}
C.c8Q.prototype={
$0(){return this.a.x=!1},
$S:0}
C.c8R.prototype={
$0(){return this.a.uB(this.b)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[C.n0,C.AP])
w(C.cPL,A.bA)
w(C.cQW,A.cB)
w(C.Ke,A.F)
w(C.Un,A.dI)
w(C.aKm,A.dB)
x(A.bQ,[C.c8O,C.c8P,C.c8Q,C.c8R])})()
A.bD(b.typeUniverse,JSON.parse('{"Ke":{"F":[],"e":[],"h":[]},"Un":{"I":[],"e":[],"h":[]},"aKm":{"Z":["Un"]}}'))
var y=(function rtii(){var x=A.D
return{D:x("au<AP>"),u:x("AP"),b:x("r<n0>"),R:x("r<+avatarUrl,id,name(c?,c,c)>"),p:x("r<e>"),K:x("t<n0>"),P:x("a5<c,@>"),f:x("a5<@,@>"),s:x("+avatarUrl,id,name(c?,c,c)"),N:x("c"),q:x("di"),z:x("@"),S:x("u"),g:x("t<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bDW=x([B.aw,B.ao8],A.D("r<a3>"))
D.aJz=new A.ky(B.H,B.fq,B.e3,D.bDW,null,null)
D.agU=new A.R(null,null,null,null,null,D.aJz,B.z)
D.ar6=new A.mW(D.agU,B.cB,null,null)
D.D7=new A.Y(0,13,0,13)
D.bAt=x([],y.R)
D.EE=new C.AP(0,!1,0,D.bAt)
D.FV=x([],y.b)
D.bSx=new A.T("ENTRADA","Paga")
D.bSM=new A.T("ENTRADA","Gr\xe1tis")
D.cgA=new A.C("N\xe3o deu para guardar. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c_Z=new A.bJ(D.cgA,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9K=new A.O(!0,B.u,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e6G","d1h",()=>A.ej(new C.cPL(),null,!1,null,null,y.K))
x($,"e75","d9q",()=>B.bn.f2(0,new C.cQW(),y.u,A.D("+external,id(B,c)")))})()};
(a=>{a["I+VInA5d2PnxG1jvRNT1JfWOIbU="]=a.current})($__dart_deferred_initializers__);