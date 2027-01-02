((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,C={mS:function mS(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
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
_.db=x},cLX:function cLX(){},Ax:function Ax(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},cN6:function cN6(){},
diG(d){var x
if(d.at)return D.bS5
x=d.ax
if(x!=null)return new A.T("DESDE",A.aM(x,!1))
return D.bRR},
dOe(d){var x
switch(d){case"concerto":x=E.hn
break
case"mercado":x=B.vz
break
case"feira":x=B.bU
break
case"festival":x=E.hn
break
case"desporto":x=B.vB
break
case"cultura":x=F.kT
break
default:x=B.bU
break}return x},
JQ:function JQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
TL:function TL(d,e){this.d=d
this.a=e},
aJ7:function aJ7(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
c7a:function c7a(d,e){this.a=d
this.b=e},
c7b:function c7b(d,e){this.a=d
this.b=e},
c7c:function c7c(d){this.a=d},
c7d:function c7d(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
B=c[2]
F=c[246]
C=a.updateHolder(c[88],C)
D=c[272]
E=c[250]
C.mS.prototype={
gawY(){switch(this.c){case"concerto":var x="Concerto"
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
if(t.length!==0){x=B.e.gI(B.f.ez(B.f.B(B.e.gI(t).c),A.aV("\\s+",!0,!1,!1)))
w=u.c-1
return w<=0?x+" tem interesse":x+" e mais "+w+" t\xeam interesse"}t=u.b?1:0
v=u.a-t
if(v<=0)return null
return v===1?"1 pessoa tem interesse":""+v+" t\xeam interesse"}}
C.JQ.prototype={
t(d){var x,w=null,v=this.c,u=v.cy
if(u!=null){x=y.p
u=A.a([A.hP(u,w,B.bj,w,w,w,w)],x)
if(this.e&&v.db!=null)B.e.n(u,A.a([D.aqL,A.cb(8,A.h("Foto: "+A.p(v.db),1,B.Q,w,w,D.c8y,w,w),w,w,12,60,w,w)],x))
v=A.bH(B.at,u,B.x,B.dF,w)}else v=A.x(B.H,A.b1(C.dOe(v.c),B.t,w,w,this.d),B.q,B.c8,w,w,w,w,w,w,w,w,w)
return v}}
C.TL.prototype={
R(){return new C.aJ7()}}
C.aJ7.prototype={
uy(d){return this.bm6(d)},
bm6(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$uy=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}q=!d
r.p(new C.c7a(r,q))
u=4
x=7
return A.d(A.am8(r.a.d,q),$async$uy)
case 7:p=r.gP()
p.aj($.cY7())
p.aj($.d54().$1(r.a.d))
s.push(6)
x=5
break
case 4:u=3
n=t.pop()
if(r.c!=null){r.p(new C.c7b(r,q))
r.c.O(y.q).f.a3(D.c_2)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.c7c(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$uy,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="Interessado",i=l.gP().F($.d54().$1(l.a.d),y.D),h=i.gv(i)
if(h==null)h=D.Ep
x=l.w
if(x==null)x=h.b
if(x===h.b)i=0
else i=x?1:-1
w=h.d
v=new C.Ax(h.a+i,x,h.c,w).gfL(0)
u=A.d0(w,0,A.dR(3,"count",y.S),A.a8(w).c).bz(0)
i=x?1:0.96
w=x?B.fn:B.eH
i=A.aYl(A.b1(w,x?B.bQ:B.y,k,k,20),B.kK,B.jP,i)
w=y.p
i=A.a([i,B.d2,A.h(x?j:"Tenho interesse",k,k,k,k,B.bT,k,k),B.ag,B.c1],w)
t=u.length
if(t!==0){s=A.a([],w)
for(r=A.cZ(u,0,y.s),q=J.aj(r.a),p=r.b,r=new A.bc(q,p,A.u(r).i("bc<1>"));r.q();){o=r.c
o=o>=0?new A.T(p+o,q.gD(q)):A.ah(A.bF())
n=o.b
m=new A.bb(B.t,2,B.ah,-1)
s.push(new A.eI(o.a*16,k,k,k,k,k,A.x(k,new A.cd(n.c,24,n.a,!1,!0,k),B.q,k,k,new A.S(k,k,new A.dD(m,m,m,m),k,k,k,B.aq),k,k,k,k,k,k,k),k))}B.e.n(i,A.a([A.aB(A.bH(B.at,s,B.x,B.ay,k),24,24+(t-1)*16),B.aa],w))}if(v!=null)i.push(new A.cQ(3,B.aU,A.h(v,1,B.Q,k,k,B.K,B.cV,k),k))
return A.br(k,!0,k,A.aH(A.G(i,B.u,B.h,B.k,0,k),new C.c7d(l,x),k),!1,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,j,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,B.ab,k)}}
var z=a.updateTypes(["E<t<mS>>(at)","E<Ax>(at,+external,id(B,c))"])
C.cLX.prototype={
$1(d){return this.aGA(d)},
aGA(b0){var x=0,w=A.n(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$$1=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a7=new A.aa(Date.now(),0,!1)
a8=""+A.aA(a7)+"-"+B.f.aP(B.j.k(A.ap(a7)),2,"0")+"-"+B.f.aP(B.j.k(A.av(a7)),2,"0")
u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.S("external_events").cE(0).W("published",!0).Ow("ends_on.gte."+A.p(a8)+",and(ends_on.is.null,starts_on.gte."+A.p(a8)+")").GE(0,"starts_on").ha(60),$async$$1)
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
J.bf(r,new C.mS(l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4!==!1,a5,A.y(m.h(n,"price_note")),A.y(m.h(n,"ticket_url")),A.y(m.h(n,"source_url")),A.y(m.h(n,"organizer")),A.y(m.h(n,"image_url")),A.y(m.h(n,"image_credit"))))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
v=D.FF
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
C.cN6.prototype={
$2(d,e){return this.aGU(d,e)},
aGU(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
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
if(!p.b(s)){v=D.Ep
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
J.bf(r,new A.aNO(A.y(J.i(q,"avatar_url")),k,j))}v=new C.Ax(o,n,m,r)
x=1
break
u=2
x=6
break
case 4:u=3
h=t.pop()
v=D.Ep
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
C.c7a.prototype={
$0(){var x=this.a
x.w=this.b
x.x=!0},
$S:0}
C.c7b.prototype={
$0(){return this.a.w=!this.b},
$S:0}
C.c7c.prototype={
$0(){return this.a.x=!1},
$S:0}
C.c7d.prototype={
$0(){return this.a.uy(this.b)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[C.mS,C.Ax])
w(C.cLX,A.bE)
w(C.cN6,A.cS)
w(C.JQ,A.H)
w(C.TL,A.dJ)
w(C.aJ7,A.dE)
x(A.bY,[C.c7a,C.c7b,C.c7c,C.c7d])})()
A.bI(b.typeUniverse,JSON.parse('{"JQ":{"H":[],"e":[],"f":[]},"TL":{"J":[],"e":[],"f":[]},"aJ7":{"a2":["TL"]}}'))
var y=(function rtii(){var x=A.D
return{D:x("aw<Ax>"),u:x("Ax"),b:x("r<mS>"),R:x("r<+avatarUrl,id,name(c?,c,c)>"),p:x("r<e>"),K:x("t<mS>"),P:x("a4<c,@>"),f:x("a4<@,@>"),s:x("+avatarUrl,id,name(c?,c,c)"),N:x("c"),q:x("dl"),z:x("@"),S:x("v"),g:x("t<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bDh=x([B.ar,B.anH],A.D("r<a0>"))
D.aJ7=new A.kT(B.H,B.fC,B.e5,D.bDh,null,null)
D.agp=new A.S(null,null,null,null,null,D.aJ7,B.z)
D.aqL=new A.nA(D.agp,B.cG,null,null)
D.CP=new A.X(0,13,0,13)
D.bzR=x([],y.R)
D.Ep=new C.Ax(0,!1,0,D.bzR)
D.FF=x([],y.b)
D.bRR=new A.T("ENTRADA","Paga")
D.bS5=new A.T("ENTRADA","Gr\xe1tis")
D.cf6=new A.C("N\xe3o deu para guardar. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c_2=new A.bL(D.cf6,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c8y=new A.O(!0,B.t,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1F","cY_",()=>A.eh(new C.cLX(),null,!1,null,null,y.K))
x($,"e23","d54",()=>B.bw.fg(0,new C.cN6(),y.u,A.D("+external,id(B,c)")))})()};
(a=>{a["hAnMBWdrNbUiEp3hLp3dLcA0w1M="]=a.current})($__dart_deferred_initializers__);