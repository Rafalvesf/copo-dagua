((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,C={mT:function mT(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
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
_.db=x},cMc:function cMc(){},Az:function Az(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},cNm:function cNm(){},
dj0(d){var x
if(d.at)return D.bSm
x=d.ax
if(x!=null)return new A.T("DESDE",A.aM(x,!1))
return D.bS7},
dOE(d){var x
switch(d){case"concerto":x=E.hn
break
case"mercado":x=B.vE
break
case"feira":x=B.bR
break
case"festival":x=E.hn
break
case"desporto":x=B.vG
break
case"cultura":x=F.kS
break
default:x=B.bR
break}return x},
JP:function JP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
TJ:function TJ(d,e){this.d=d
this.a=e},
aJg:function aJg(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
c7e:function c7e(d,e){this.a=d
this.b=e},
c7f:function c7f(d,e){this.a=d
this.b=e},
c7g:function c7g(d){this.a=d},
c7h:function c7h(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
B=c[2]
F=c[249]
C=a.updateHolder(c[88],C)
D=c[275]
E=c[253]
C.mT.prototype={
gawZ(){switch(this.c){case"concerto":var x="Concerto"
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
C.Az.prototype={
gfL(d){var x,w,v,u=this,t=u.d
if(t.length!==0){x=B.e.gI(B.f.ez(B.f.B(B.e.gI(t).c),A.aV("\\s+",!0,!1,!1)))
w=u.c-1
return w<=0?x+" tem interesse":x+" e mais "+w+" t\xeam interesse"}t=u.b?1:0
v=u.a-t
if(v<=0)return null
return v===1?"1 pessoa tem interesse":""+v+" t\xeam interesse"}}
C.JP.prototype={
t(d){var x,w=null,v=this.c,u=v.cy
if(u!=null){x=y.p
u=A.a([A.hD(u,w,B.bj,w,w,w,w)],x)
if(this.e&&v.db!=null)B.e.n(u,A.a([D.aqX,A.ca(8,A.h("Foto: "+A.p(v.db),1,B.P,w,w,D.c8R,w,w),w,w,12,60,w,w)],x))
v=A.bH(B.ar,u,B.x,B.dg,w)}else v=A.y(B.H,A.b1(C.dOE(v.c),B.t,w,w,this.d),B.q,B.c8,w,w,w,w,w,w,w,w,w)
return v}}
C.TJ.prototype={
P(){return new C.aJg()}}
C.aJg.prototype={
uz(d){return this.bm9(d)},
bm9(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$uz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}q=!d
r.p(new C.c7e(r,q))
u=4
x=7
return A.d(A.amd(r.a.d,q),$async$uz)
case 7:p=r.gR()
p.aj($.cYq())
p.aj($.d5m().$1(r.a.d))
s.push(6)
x=5
break
case 4:u=3
n=t.pop()
if(r.c!=null){r.p(new C.c7f(r,q))
r.c.O(y.q).f.a3(D.c_j)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.c7g(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$uz,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="Interessado",i=l.gR().F($.d5m().$1(l.a.d),y.D),h=i.gv(i)
if(h==null)h=D.Et
x=l.w
if(x==null)x=h.b
if(x===h.b)i=0
else i=x?1:-1
w=h.d
v=new C.Az(h.a+i,x,h.c,w).gfL(0)
u=A.d_(w,0,A.dP(3,"count",y.S),A.a8(w).c).by(0)
i=x?1:0.96
w=x?B.fp:B.eH
i=A.aYt(A.b1(w,x?B.bQ:B.y,k,k,20),B.kJ,B.jP,i)
w=y.p
i=A.a([i,B.d3,A.h(x?j:"Tenho interesse",k,k,k,k,B.bU,k,k),B.ag,B.c1],w)
t=u.length
if(t!==0){s=A.a([],w)
for(r=A.cZ(u,0,y.s),q=J.ai(r.a),p=r.b,r=new A.bb(q,p,A.u(r).i("bb<1>"));r.q();){o=r.c
o=o>=0?new A.T(p+o,q.gD(q)):A.ah(A.bF())
n=o.b
m=new A.bc(B.t,2,B.ah,-1)
s.push(new A.ez(o.a*16,k,k,k,k,k,A.y(k,new A.cd(n.c,24,n.a,!1,!0,k),B.q,k,k,new A.S(k,k,new A.dD(m,m,m,m),k,k,k,B.aq),k,k,k,k,k,k,k),k))}B.e.n(i,A.a([A.aA(A.bH(B.ar,s,B.x,B.ay,k),24,24+(t-1)*16),B.a9],w))}if(v!=null)i.push(new A.cR(3,B.aU,A.h(v,1,B.P,k,k,B.K,B.cV,k),k))
return A.bq(k,!0,k,A.aF(A.H(i,B.u,B.h,B.k,0,k),new C.c7h(l,x),k),!1,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,j,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,B.a8,k)}}
var z=a.updateTypes(["E<t<mT>>(ar)","E<Az>(ar,+external,id(B,c))"])
C.cMc.prototype={
$1(d){return this.aGC(d)},
aGC(b0){var x=0,w=A.n(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$$1=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a7=new A.aa(Date.now(),0,!1)
a8=""+A.aB(a7)+"-"+B.f.aP(B.j.k(A.ap(a7)),2,"0")+"-"+B.f.aP(B.j.k(A.aw(a7)),2,"0")
u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.S("external_events").cC(0).W("published",!0).Ov("ends_on.gte."+A.p(a8)+",and(ends_on.is.null,starts_on.gte."+A.p(a8)+")").GD(0,"starts_on").ha(60),$async$$1)
case 7:s=b2
r=A.a([],y.b)
for(p=J.bg(s,y.P),o=A.u(p),p=new A.af(p,p.gA(p),o.i("af<U.E>")),o=o.i("U.E");p.q();){n=p.d
q=n==null?o.a(n):n
n=q
m=J.a7(n)
l=A.X(m.h(n,"id"))
k=A.X(m.h(n,"title"))
j=A.x(m.h(n,"category"))
if(j==null)j="festa"
i=A.x(m.h(n,"description"))
h=A.da(A.X(m.h(n,"starts_on")))
g=m.h(n,"ends_on")==null?null:A.da(A.X(m.h(n,"ends_on")))
f=A.x(m.h(n,"time_label"))
e=A.x(m.h(n,"venue"))
d=A.x(m.h(n,"address"))
a0=A.X(m.h(n,"city"))
a1=A.x(m.h(n,"district"))
a2=A.ay(m.h(n,"latitude"))
if(a2==null)a2=null
a3=A.ay(m.h(n,"longitude"))
if(a3==null)a3=null
a4=A.dO(m.h(n,"is_free"))
a5=A.ay(m.h(n,"price_from"))
if(a5==null)a5=null
J.bf(r,new C.mT(l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4!==!1,a5,A.x(m.h(n,"price_note")),A.x(m.h(n,"ticket_url")),A.x(m.h(n,"source_url")),A.x(m.h(n,"organizer")),A.x(m.h(n,"image_url")),A.x(m.h(n,"image_credit"))))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
v=D.FJ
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
C.cNm.prototype={
$2(d,e){return this.aGW(d,e)},
aGW(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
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
if(!p.b(s)){v=D.Et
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
k=A.X(J.i(q,"id"))
j=A.x(J.i(q,"name"))
if(j==null)j=""
J.bf(r,new A.aNX(A.x(J.i(q,"avatar_url")),k,j))}v=new C.Az(o,n,m,r)
x=1
break
u=2
x=6
break
case 4:u=3
h=t.pop()
v=D.Et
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
C.c7e.prototype={
$0(){var x=this.a
x.w=this.b
x.x=!0},
$S:0}
C.c7f.prototype={
$0(){return this.a.w=!this.b},
$S:0}
C.c7g.prototype={
$0(){return this.a.x=!1},
$S:0}
C.c7h.prototype={
$0(){return this.a.uz(this.b)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.O,[C.mT,C.Az])
w(C.cMc,A.bE)
w(C.cNm,A.cN)
w(C.JP,A.G)
w(C.TJ,A.dJ)
w(C.aJg,A.dE)
x(A.bU,[C.c7e,C.c7f,C.c7g,C.c7h])})()
A.bI(b.typeUniverse,JSON.parse('{"JP":{"G":[],"e":[],"f":[]},"TJ":{"J":[],"e":[],"f":[]},"aJg":{"a1":["TJ"]}}'))
var y=(function rtii(){var x=A.C
return{D:x("av<Az>"),u:x("Az"),b:x("r<mT>"),R:x("r<+avatarUrl,id,name(c?,c,c)>"),p:x("r<e>"),K:x("t<mT>"),P:x("a4<c,@>"),f:x("a4<@,@>"),s:x("+avatarUrl,id,name(c?,c,c)"),N:x("c"),q:x("dl"),z:x("@"),S:x("v"),g:x("t<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bDw=x([B.as,B.anS],A.C("r<Z>"))
D.aJk=new A.ku(B.H,B.fe,B.dY,D.bDw,null,null)
D.agy=new A.S(null,null,null,null,null,D.aJk,B.z)
D.aqX=new A.mP(D.agy,B.cz,null,null)
D.CV=new A.a_(0,13,0,13)
D.bA7=x([],y.R)
D.Et=new C.Az(0,!1,0,D.bA7)
D.FJ=x([],y.b)
D.bS7=new A.T("ENTRADA","Paga")
D.bSm=new A.T("ENTRADA","Gr\xe1tis")
D.cfq=new A.D("N\xe3o deu para guardar. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c_j=new A.bL(D.cfq,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c8R=new A.N(!0,B.t,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e26","cYi",()=>A.eh(new C.cMc(),null,!1,null,null,y.K))
x($,"e2v","d5m",()=>B.bu.f8(0,new C.cNm(),y.u,A.C("+external,id(B,c)")))})()};
(a=>{a["+K1oNK/P8dlXyPG/yDHKp1SiLRg="]=a.current})($__dart_deferred_initializers__);