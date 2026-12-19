((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,C={mQ:function mQ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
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
_.db=x},cLf:function cLf(){},Au:function Au(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},cMo:function cMo(){},
dhV(d){var x
if(d.at)return D.bRS
x=d.ax
if(x!=null)return new A.T("DESDE",A.aM(x,!1))
return D.bRD},
dNr(d){var x
switch(d){case"concerto":x=E.hl
break
case"mercado":x=B.vy
break
case"feira":x=B.bT
break
case"festival":x=E.hl
break
case"desporto":x=B.vA
break
case"cultura":x=F.kP
break
default:x=B.bT
break}return x},
JP:function JP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
TM:function TM(d,e){this.d=d
this.a=e},
aJ0:function aJ0(){var _=this
_.w=null
_.x=!1
_.d=$
_.c=_.a=null},
c6Q:function c6Q(d,e){this.a=d
this.b=e},
c6R:function c6R(d,e){this.a=d
this.b=e},
c6S:function c6S(d){this.a=d},
c6T:function c6T(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
B=c[2]
F=c[247]
C=a.updateHolder(c[87],C)
D=c[273]
E=c[251]
C.mQ.prototype={
gawQ(){switch(this.c){case"concerto":var x="Concerto"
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
C.Au.prototype={
gfL(d){var x,w,v,u=this,t=u.d
if(t.length!==0){x=B.e.gI(B.f.ez(B.f.B(B.e.gI(t).c),A.aU("\\s+",!0,!1,!1)))
w=u.c-1
return w<=0?x+" tem interesse":x+" e mais "+w+" t\xeam interesse"}t=u.b?1:0
v=u.a-t
if(v<=0)return null
return v===1?"1 pessoa tem interesse":""+v+" t\xeam interesse"}}
C.JP.prototype={
t(d){var x,w=null,v=this.c,u=v.cy
if(u!=null){x=y.p
u=A.a([A.iI(u,w,B.bk,w,w,w,w)],x)
if(this.e&&v.db!=null)B.e.n(u,A.a([D.aqI,A.cc(8,A.h("Foto: "+A.p(v.db),1,B.R,w,w,D.c8e,w,w),w,w,12,60,w,w)],x))
v=A.bH(B.au,u,B.x,B.dV,w)}else v=A.x(B.H,A.b1(C.dNr(v.c),B.t,w,w,this.d),B.r,B.c7,w,w,w,w,w,w,w,w,w)
return v}}
C.TM.prototype={
R(){return new C.aJ0()}}
C.aJ0.prototype={
ux(d){return this.blX(d)},
blX(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$ux=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}q=!d
r.p(new C.c6Q(r,q))
u=4
x=7
return A.d(A.am1(r.a.d,q),$async$ux)
case 7:p=r.gP()
p.aj($.cXl())
p.aj($.d4j().$1(r.a.d))
s.push(6)
x=5
break
case 4:u=3
n=t.pop()
if(r.c!=null){r.p(new C.c6R(r,q))
r.c.O(y.q).f.a3(D.bZL)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.c6S(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$ux,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="Interessado",i=l.gP().F($.d4j().$1(l.a.d),y.D),h=i.gv(i)
if(h==null)h=D.Eq
x=l.w
if(x==null)x=h.b
if(x===h.b)i=0
else i=x?1:-1
w=h.d
v=new C.Au(h.a+i,x,h.c,w).gfL(0)
u=A.d2(w,0,A.dU(3,"count",y.S),A.a8(w).c).bz(0)
i=x?1:0.96
w=x?B.fn:B.eI
i=A.aYa(A.b1(w,x?B.bP:B.y,k,k,20),B.kH,B.jO,i)
w=y.p
i=A.a([i,B.de,A.h(x?j:"Tenho interesse",k,k,k,k,B.bR,k,k),B.ag,B.c_],w)
t=u.length
if(t!==0){s=A.a([],w)
for(r=A.d3(u,0,y.s),q=J.al(r.a),p=r.b,r=new A.be(q,p,A.u(r).i("be<1>"));r.q();){o=r.c
o=o>=0?new A.T(p+o,q.gD(q)):A.ah(A.bF())
n=o.b
m=new A.bb(B.t,2,B.ah,-1)
s.push(new A.eI(o.a*16,k,k,k,k,k,A.x(k,new A.cd(n.c,24,n.a,!1,!0,k),B.r,k,k,new A.S(k,k,new A.dD(m,m,m,m),k,k,k,B.aq),k,k,k,k,k,k,k),k))}B.e.n(i,A.a([A.aD(A.bH(B.au,s,B.x,B.ay,k),24,24+(t-1)*16),B.aa],w))}if(v!=null)i.push(new A.d1(3,B.b7,A.h(v,1,B.R,k,k,B.L,B.cU,k),k))
return A.br(k,!0,k,A.aH(A.G(i,B.u,B.h,B.k,0,k),new C.c6T(l,x),k),!1,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,j,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,B.ab,k)}}
var z=a.updateTypes(["E<t<mQ>>(ar)","E<Au>(ar,+external,id(B,c))"])
C.cLf.prototype={
$1(d){return this.aGs(d)},
aGs(b0){var x=0,w=A.n(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$$1=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a7=new A.aa(Date.now(),0,!1)
a8=""+A.aA(a7)+"-"+B.f.aP(B.j.k(A.ap(a7)),2,"0")+"-"+B.f.aP(B.j.k(A.av(a7)),2,"0")
u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.S("external_events").cE(0).W("published",!0).Or("ends_on.gte."+A.p(a8)+",and(ends_on.is.null,starts_on.gte."+A.p(a8)+")").GD(0,"starts_on").h9(60),$async$$1)
case 7:s=b2
r=A.a([],y.b)
for(p=J.bg(s,y.P),o=A.u(p),p=new A.af(p,p.gA(p),o.i("af<U.E>")),o=o.i("U.E");p.q();){n=p.d
q=n==null?o.a(n):n
n=q
m=J.a6(n)
l=A.a_(m.h(n,"id"))
k=A.a_(m.h(n,"title"))
j=A.y(m.h(n,"category"))
if(j==null)j="festa"
i=A.y(m.h(n,"description"))
h=A.da(A.a_(m.h(n,"starts_on")))
g=m.h(n,"ends_on")==null?null:A.da(A.a_(m.h(n,"ends_on")))
f=A.y(m.h(n,"time_label"))
e=A.y(m.h(n,"venue"))
d=A.y(m.h(n,"address"))
a0=A.a_(m.h(n,"city"))
a1=A.y(m.h(n,"district"))
a2=A.az(m.h(n,"latitude"))
if(a2==null)a2=null
a3=A.az(m.h(n,"longitude"))
if(a3==null)a3=null
a4=A.dR(m.h(n,"is_free"))
a5=A.az(m.h(n,"price_from"))
if(a5==null)a5=null
J.bf(r,new C.mQ(l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4!==!1,a5,A.y(m.h(n,"price_note")),A.y(m.h(n,"ticket_url")),A.y(m.h(n,"source_url")),A.y(m.h(n,"organizer")),A.y(m.h(n,"image_url")),A.y(m.h(n,"image_credit"))))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
v=D.FG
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
C.cMo.prototype={
$2(d,e){return this.aGM(d,e)},
aGM(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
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
if(!p.b(s)){v=D.Eq
x=1
break}o=A.az(J.i(s,"total"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=J.o(J.i(s,"mine"),!0)
m=A.az(J.i(s,"friends_count"))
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
k=A.a_(J.i(q,"id"))
j=A.y(J.i(q,"name"))
if(j==null)j=""
J.bf(r,new A.aNG(A.y(J.i(q,"avatar_url")),k,j))}v=new C.Au(o,n,m,r)
x=1
break
u=2
x=6
break
case 4:u=3
h=t.pop()
v=D.Eq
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
C.c6Q.prototype={
$0(){var x=this.a
x.w=this.b
x.x=!0},
$S:0}
C.c6R.prototype={
$0(){return this.a.w=!this.b},
$S:0}
C.c6S.prototype={
$0(){return this.a.x=!1},
$S:0}
C.c6T.prototype={
$0(){return this.a.ux(this.b)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.O,[C.mQ,C.Au])
w(C.cLf,A.bD)
w(C.cMo,A.cM)
w(C.JP,A.H)
w(C.TM,A.dK)
w(C.aJ0,A.dE)
x(A.bZ,[C.c6Q,C.c6R,C.c6S,C.c6T])})()
A.bI(b.typeUniverse,JSON.parse('{"JP":{"H":[],"e":[],"f":[]},"TM":{"J":[],"e":[],"f":[]},"aJ0":{"a2":["TM"]}}'))
var y=(function rtii(){var x=A.C
return{D:x("ax<Au>"),u:x("Au"),b:x("r<mQ>"),R:x("r<+avatarUrl,id,name(c?,c,c)>"),p:x("r<e>"),K:x("t<mQ>"),P:x("a4<c,@>"),f:x("a4<@,@>"),s:x("+avatarUrl,id,name(c?,c,c)"),N:x("c"),q:x("dl"),z:x("@"),S:x("v"),g:x("t<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bD3=x([B.ar,B.anE],A.C("r<Z>"))
D.aIV=new A.kS(B.H,B.fB,B.e5,D.bD3,null,null)
D.agn=new A.S(null,null,null,null,null,D.aIV,B.z)
D.aqI=new A.nA(D.agn,B.cD,null,null)
D.CO=new A.a0(0,13,0,13)
D.bzD=x([],y.R)
D.Eq=new C.Au(0,!1,0,D.bzD)
D.FG=x([],y.b)
D.bRD=new A.T("ENTRADA","Paga")
D.bRS=new A.T("ENTRADA","Gr\xe1tis")
D.ceL=new A.D("N\xe3o deu para guardar. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.bZL=new A.bK(D.ceL,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c8e=new A.P(!0,B.t,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0P","cXd",()=>A.eh(new C.cLf(),null,!1,null,null,y.K))
x($,"e1d","d4j",()=>B.bw.fg(0,new C.cMo(),y.u,A.C("+external,id(B,c)")))})()};
(a=>{a["8brFgoYqwIJ8gMfQ3CWfYy9kU48="]=a.current})($__dart_deferred_initializers__);