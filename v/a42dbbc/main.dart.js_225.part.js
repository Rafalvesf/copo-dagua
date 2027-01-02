((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,C={mR:function mR(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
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
_.db=x},cLJ:function cLJ(){},Ax:function Ax(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},cMT:function cMT(){},
dit(d){var x
if(d.at)return D.bS2
x=d.ax
if(x!=null)return new A.T("DESDE",A.aM(x,!1))
return D.bRO},
dO_(d){var x
switch(d){case"concerto":x=E.hm
break
case"mercado":x=B.vz
break
case"feira":x=B.bT
break
case"festival":x=E.hm
break
case"desporto":x=B.vB
break
case"cultura":x=F.kR
break
default:x=B.bT
break}return x},
JR:function JR(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
TN:function TN(d,e){this.d=d
this.a=e},
aJ4:function aJ4(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
c71:function c71(d,e){this.a=d
this.b=e},
c72:function c72(d,e){this.a=d
this.b=e},
c73:function c73(d){this.a=d},
c74:function c74(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
B=c[2]
F=c[246]
C=a.updateHolder(c[87],C)
D=c[272]
E=c[250]
C.mR.prototype={
gawX(){switch(this.c){case"concerto":var x="Concerto"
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
C.Ax.prototype={
gfL(d){var x,w,v,u=this,t=u.d
if(t.length!==0){x=B.e.gI(B.f.ez(B.f.B(B.e.gI(t).c),A.aU("\\s+",!0,!1,!1)))
w=u.c-1
return w<=0?x+" tem interesse":x+" e mais "+w+" t\xeam interesse"}t=u.b?1:0
v=u.a-t
if(v<=0)return null
return v===1?"1 pessoa tem interesse":""+v+" t\xeam interesse"}}
C.JR.prototype={
t(d){var x,w=null,v=this.c,u=v.cy
if(u!=null){x=y.p
u=A.a([A.iu(u,w,B.bk,w,w,w,w)],x)
if(this.e&&v.db!=null)B.e.n(u,A.a([D.aqK,A.cb(8,A.h("Foto: "+A.p(v.db),1,B.Q,w,w,D.c8t,w,w),w,w,12,60,w,w)],x))
v=A.bH(B.at,u,B.x,B.dE,w)}else v=A.x(B.H,A.b1(C.dO_(v.c),B.t,w,w,this.d),B.q,B.c8,w,w,w,w,w,w,w,w,w)
return v}}
C.TN.prototype={
R(){return new C.aJ4()}}
C.aJ4.prototype={
ux(d){return this.bm3(d)},
bm3(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$ux=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}q=!d
r.p(new C.c71(r,q))
u=4
x=7
return A.d(A.am5(r.a.d,q),$async$ux)
case 7:p=r.gP()
p.aj($.cXT())
p.aj($.d4R().$1(r.a.d))
s.push(6)
x=5
break
case 4:u=3
n=t.pop()
if(r.c!=null){r.p(new C.c72(r,q))
r.c.O(y.q).f.a3(D.bZZ)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.c73(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$ux,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="Interessado",i=l.gP().F($.d4R().$1(l.a.d),y.D),h=i.gv(i)
if(h==null)h=D.Es
x=l.w
if(x==null)x=h.b
if(x===h.b)i=0
else i=x?1:-1
w=h.d
v=new C.Ax(h.a+i,x,h.c,w).gfL(0)
u=A.d3(w,0,A.dU(3,"count",y.S),A.a8(w).c).bz(0)
i=x?1:0.96
w=x?B.fo:B.eI
i=A.aYg(A.b1(w,x?B.bQ:B.y,k,k,20),B.kI,B.jO,i)
w=y.p
i=A.a([i,B.de,A.h(x?j:"Tenho interesse",k,k,k,k,B.bS,k,k),B.ag,B.c1],w)
t=u.length
if(t!==0){s=A.a([],w)
for(r=A.cZ(u,0,y.s),q=J.aj(r.a),p=r.b,r=new A.bc(q,p,A.u(r).i("bc<1>"));r.q();){o=r.c
o=o>=0?new A.T(p+o,q.gD(q)):A.ah(A.bF())
n=o.b
m=new A.bb(B.t,2,B.ah,-1)
s.push(new A.eI(o.a*16,k,k,k,k,k,A.x(k,new A.cd(n.c,24,n.a,!1,!0,k),B.q,k,k,new A.S(k,k,new A.dD(m,m,m,m),k,k,k,B.aq),k,k,k,k,k,k,k),k))}B.e.n(i,A.a([A.aD(A.bH(B.at,s,B.x,B.ay,k),24,24+(t-1)*16),B.aa],w))}if(v!=null)i.push(new A.cP(3,B.aU,A.h(v,1,B.Q,k,k,B.K,B.cV,k),k))
return A.br(k,!0,k,A.aH(A.G(i,B.u,B.h,B.k,0,k),new C.c74(l,x),k),!1,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,j,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,B.ab,k)}}
var z=a.updateTypes(["E<t<mR>>(at)","E<Ax>(at,+external,id(B,c))"])
C.cLJ.prototype={
$1(d){return this.aGz(d)},
aGz(b0){var x=0,w=A.n(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$$1=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a7=new A.aa(Date.now(),0,!1)
a8=""+A.aA(a7)+"-"+B.f.aP(B.j.k(A.ap(a7)),2,"0")+"-"+B.f.aP(B.j.k(A.av(a7)),2,"0")
u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.S("external_events").cE(0).W("published",!0).Ou("ends_on.gte."+A.p(a8)+",and(ends_on.is.null,starts_on.gte."+A.p(a8)+")").GE(0,"starts_on").ha(60),$async$$1)
case 7:s=b2
r=A.a([],y.b)
for(p=J.bg(s,y.P),o=A.u(p),p=new A.af(p,p.gA(p),o.i("af<U.E>")),o=o.i("U.E");p.q();){n=p.d
q=n==null?o.a(n):n
n=q
m=J.a6(n)
l=A.Z(m.h(n,"id"))
k=A.Z(m.h(n,"title"))
j=A.y(m.h(n,"category"))
if(j==null)j="festa"
i=A.y(m.h(n,"description"))
h=A.da(A.Z(m.h(n,"starts_on")))
g=m.h(n,"ends_on")==null?null:A.da(A.Z(m.h(n,"ends_on")))
f=A.y(m.h(n,"time_label"))
e=A.y(m.h(n,"venue"))
d=A.y(m.h(n,"address"))
a0=A.Z(m.h(n,"city"))
a1=A.y(m.h(n,"district"))
a2=A.ay(m.h(n,"latitude"))
if(a2==null)a2=null
a3=A.ay(m.h(n,"longitude"))
if(a3==null)a3=null
a4=A.dQ(m.h(n,"is_free"))
a5=A.ay(m.h(n,"price_from"))
if(a5==null)a5=null
J.bf(r,new C.mR(l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4!==!1,a5,A.y(m.h(n,"price_note")),A.y(m.h(n,"ticket_url")),A.y(m.h(n,"source_url")),A.y(m.h(n,"organizer")),A.y(m.h(n,"image_url")),A.y(m.h(n,"image_credit"))))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
v=D.FI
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
C.cMT.prototype={
$2(d,e){return this.aGT(d,e)},
aGT(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$$2=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=e.a
n=o?null:e.b
o=o?e.b:null
m=y.z
x=7
return A.d(p.aF("event_interest_summary",A.R(["p_event",n,"p_external",o],y.N,m),m),$async$$2)
case 7:s=g
p=y.f
if(!p.b(s)){v=D.Es
x=1
break}o=A.ay(J.i(s,"total"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=J.o(J.i(s,"mine"),!0)
m=A.ay(J.i(s,"friends_count"))
m=m==null?null:B.l.G(m)
if(m==null)m=0
r=A.a([],y.R)
l=y.g.a(J.i(s,"friends"))
p=J.bg(l==null?B.ai:l,p)
l=A.u(p)
p=new A.af(p,p.gA(p),l.i("af<U.E>"))
l=l.i("U.E")
while(p.q()){k=p.d
q=k==null?l.a(k):k
k=A.Z(J.i(q,"id"))
j=A.y(J.i(q,"name"))
if(j==null)j=""
J.bf(r,new A.aNK(A.y(J.i(q,"avatar_url")),k,j))}v=new C.Ax(o,n,m,r)
x=1
break
u=2
x=6
break
case 4:u=3
h=t.pop()
v=D.Es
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
C.c71.prototype={
$0(){var x=this.a
x.w=this.b
x.x=!0},
$S:0}
C.c72.prototype={
$0(){return this.a.w=!this.b},
$S:0}
C.c73.prototype={
$0(){return this.a.x=!1},
$S:0}
C.c74.prototype={
$0(){return this.a.ux(this.b)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[C.mR,C.Ax])
w(C.cLJ,A.bE)
w(C.cMT,A.cS)
w(C.JR,A.H)
w(C.TN,A.dJ)
w(C.aJ4,A.dE)
x(A.bY,[C.c71,C.c72,C.c73,C.c74])})()
A.bI(b.typeUniverse,JSON.parse('{"JR":{"H":[],"e":[],"f":[]},"TN":{"J":[],"e":[],"f":[]},"aJ4":{"a2":["TN"]}}'))
var y=(function rtii(){var x=A.D
return{D:x("aw<Ax>"),u:x("Ax"),b:x("r<mR>"),R:x("r<+avatarUrl,id,name(c?,c,c)>"),p:x("r<e>"),K:x("t<mR>"),P:x("a4<c,@>"),f:x("a4<@,@>"),s:x("+avatarUrl,id,name(c?,c,c)"),N:x("c"),q:x("dl"),z:x("@"),S:x("v"),g:x("t<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bDe=x([B.ar,B.anG],A.D("r<a0>"))
D.aJ4=new A.kT(B.H,B.fC,B.e5,D.bDe,null,null)
D.agp=new A.S(null,null,null,null,null,D.aJ4,B.z)
D.aqK=new A.nA(D.agp,B.cF,null,null)
D.CR=new A.X(0,13,0,13)
D.bzO=x([],y.R)
D.Es=new C.Ax(0,!1,0,D.bzO)
D.FI=x([],y.b)
D.bRO=new A.T("ENTRADA","Paga")
D.bS2=new A.T("ENTRADA","Gr\xe1tis")
D.cf1=new A.C("N\xe3o deu para guardar. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.bZZ=new A.bK(D.cf1,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c8t=new A.O(!0,B.t,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1q","cXL",()=>A.eh(new C.cLJ(),null,!1,null,null,y.K))
x($,"e1P","d4R",()=>B.bw.fg(0,new C.cMT(),y.u,A.D("+external,id(B,c)")))})()};
(a=>{a["e58Tcptj807eCzhrxQODxEdeQSo="]=a.current})($__dart_deferred_initializers__);