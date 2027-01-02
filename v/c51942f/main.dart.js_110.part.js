((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
e7l(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fe(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aSf(w,x)},
d_A(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$d_A=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i5("partner_today",y.z),$async$d_A)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ab(o==null?C.ak:o)
while(o.q()){q=o.gC(o)
if(p.b(q)){n=J.i(q,"event")
n=A.o(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.az(J.i(q,"people"))
l=l==null?null:C.j.H(l)
k=A.az(J.i(q,"arrived"))
k=k==null?null:C.j.H(k)
if(k==null)k=0
J.b6(r,new A.aSM([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.j.H(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.j.H(o)
if(o==null)o=0
v=new B.aAB(r,p,o)
x=1
break
u=2
x=6
break
case 4:u=3
i=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d_A,w)},
aAB:function aAB(d,e,f){this.a=d
this.b=e
this.c=f},
dPl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cw(A.o(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.p(j.h(d,"role"),"organizer")
u=J.p(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.az(J.i(i,"quantity"))
s=s==null?k:C.j.H(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
q=q==null?k:C.j.H(q)
p=j.h(d,"checked_in_at")
p=A.cw(A.o(p==null?"":p))
p=p==null?k:p.ci()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ab(j==null?C.ak:j)
while(j.q()){n=j.gC(j)
if(t.b(n)&&A.cw(A.o(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.o(l==null?"Parceiro":l)
o.push(new A.aS1(A.dl(A.o(m.h(n,"at"))).ci(),l))}}return new B.Wp(h,g,x,w,v,u,r,s,q,p,o)},
d_y(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$d_y=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i5("my_entries",y.z),$async$d_y)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ab(s),o=y.f;p.q();){q=p.gC(p)
if(o.b(q))J.b6(r,B.dPl(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d_y,w)},
e6z(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbj().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.d0O(w)
u=u.ch
u===$&&A.b()
return u.O1(0,"entries-"+w,C.zF).Q_(new B.d0L(d),C.IC,x.$1("user_id"),v,"event_checkins").Q_(new B.d0M(d),C.IC,x.$1("user_id"),v,"booking_arrivals").Q_(new B.d0N(d),C.ID,x.$1("buyer_id"),v,"event_tickets").RS(0)},
Wp:function Wp(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
d0O:function d0O(d){this.a=d},
d0L:function d0L(d){this.a=d},
d0M:function d0M(d){this.a=d},
d0N:function d0N(d){this.a=d},
dLJ(){return new B.Lf(null)},
dxc(d){return C.f.aP(C.l.k(A.fh(d)),2,"0")+":"+C.f.aP(C.l.k(A.f9(d)),2,"0")},
Lf:function Lf(d){this.a=d},
bbJ:function bbJ(){},
aiO:function aiO(d){this.a=d},
aiP:function aiP(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cmK:function cmK(d){this.a=d},
cmJ:function cmJ(d){this.a=d},
cmG:function cmG(d,e){this.a=d
this.b=e},
cmI:function cmI(d){this.a=d},
cmH:function cmH(d,e){this.a=d
this.b=e},
ajw:function ajw(d){this.a=d},
ajx:function ajx(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cta:function cta(d,e){this.a=d
this.b=e},
ctb:function ctb(d){this.a=d},
agM:function agM(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c2r:function c2r(d){this.a=d},
ahP:function ahP(d,e){this.c=d
this.a=e},
alp:function alp(d,e){this.c=d
this.a=e},
and:function and(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
amT:function amT(d,e,f){this.c=d
this.d=e
this.a=f},
aLw:function aLw(d,e){this.c=d
this.a=e},
aeR:function aeR(d){this.a=d},
aeS:function aeS(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bQ3:function bQ3(d){this.a=d},
bQ2:function bQ2(){},
bQ1:function bQ1(d,e){this.a=d
this.b=e},
aYE:function aYE(){},
aZ_:function aZ_(){},
aZ5:function aZ5(){},
Xs:function Xs(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akt:function akt(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.em$=e
_.bD$=f
_.c=_.a=null},
cEB:function cEB(){},
cEA:function cEA(d,e){this.a=d
this.b=e},
cEC:function cEC(d){this.a=d},
ZU:function ZU(d){this.a=d},
aJX:function aJX(d){this.a=d},
aZ9:function aZ9(){},
aoG:function aoG(){},
aud:function aud(d,e,f){this.c=d
this.a=e
this.b=f},
dPb(d,e){},
a7Z:function a7Z(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aOK:function aOK(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cmi:function cmi(d){this.a=d},
cmh:function cmh(d,e){this.a=d
this.b=e},
aYY:function aYY(){},
dP8(d,e){var x=null,w=d===D.asT?250:0
return new B.a81(d,w,e,new A.l4(x,x,y.J),new B.zf(x,C.CC,x,!1,!1,C.aZ,C.jR,1),$.ad())},
a81:function a81(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.W$=0
_.a_$=i
_.aG$=_.bb$=0},
bpH:function bpH(d){this.a=d},
bpI:function bpI(d){this.a=d},
bpJ:function bpJ(d){this.a=d},
bpK:function bpK(d){this.a=d},
zf:function zf(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aDy:function aDy(d){this.a=d},
bJb:function bJb(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bJc:function bJc(){}},D,E,F,G,H,I,K,L,M,N,O
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[304]
E=c[92]
F=c[311]
G=c[310]
H=c[306]
I=c[307]
K=c[132]
L=c[256]
M=c[308]
N=c[305]
O=c[309]
B.aAB.prototype={}
B.Wp.prototype={}
B.Lf.prototype={
b8(d,e){var x=y.E
return e.E(A.cG($.bb(),new B.bbJ(),y.D,x),x)===C.dC?D.cvS:D.cvD}}
B.aiO.prototype={
P(){return new B.aiP()}}
B.aiP.prototype={
ae(){var x=this
x.ap()
$.aD.b3$.push(x)
x.kE()
x.r=B.e6z(new B.cmK(x))},
p(){var x,w,v=this
$.aD.iG(v)
x=v.w
if(x!=null)x.av(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yT(x)}v.a7()},
nv(d){if(d===C.eV)this.kE()},
El(d){return this.bdD(d)},
kE(){return this.El(!1)},
bdD(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$El=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.I(y.N,y.Y)
o=u.e
o=J.ab(o==null?D.bCw:o)
while(o.q()){t=o.gC(o)
p.j(0,t.a,t)}x=3
return A.d(B.d_y(),$async$El)
case 3:s=f
if(u.c==null){x=1
break}u.n(new B.cmG(u,s))
if(!d||s==null){x=1
break}for(o=J.ab(s);o.q();){t=o.gC(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga5(t).b:null}if(q!=null){p=u.c.S(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a2(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.X,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$El,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gEk(),n=q.d,m=n?1:0
if(n)n=D.biw
else{n=y.p
x=A.a([D.cso,C.jG,D.ags,C.av],n)
w=p==null
if(w&&!q.f)x.push(N.aaX)
else if(w)x.push(new B.alp(o,null))
else if(J.dx(p))x.push(D.bOn)
else{w=A.a([],n)
for(v=A.cH(p,0,y.Y),u=J.ab(v.a),t=v.b,v=new A.b1(u,t,A.w(v).i("b1<1>"));v.q();){s=v.c
s=s>=0?new A.S(t+s,u.gC(u)):A.af(A.by())
r=A.a([],n)
if(s.a>0)r.push(D.vW)
r.push(new B.aLw(s.b,null))
C.e.m(w,r)}C.e.m(x,w)}n=x}return new B.agM(o,D.bic,m,new B.cmI(q),n,null)}}
B.ajw.prototype={
P(){return new B.ajx()}}
B.ajx.prototype={
ae(){this.ap()
$.aD.b3$.push(this)
this.kE()},
p(){$.aD.iG(this)
this.a7()},
nv(d){if(d===C.eV)this.kE()},
kE(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kE=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.d_A(),$async$kE)
case 3:t=e
if(u.c==null){x=1
break}u.n(new B.cta(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kE,w)},
SA(){var x=0,w=A.n(y.H),v=this,u
var $async$SA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).ah("/cobrar",null,y.X),$async$SA)
case 2:if(v.c!=null)v.kE()
return A.l(null,w)}})
return A.m($async$SA,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gEk(),k=y.p,j=A.a([D.cut,C.V,new B.Xs(290,!1,l,n),C.jG,H.M1,C.av],k),i=m==null
if(i&&!o.e)j.push(I.aaU)
else if(i)j.push(new B.alp(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bOU)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.o(q)+" pessoas")
r=C.e.Z(r,", ")
q=t[3]
if(q!=null){t=t[0]
q=A.o(q)
q=t>0?""+t+" de "+q+" chegaram":"0 de "+q
p=q
q=t
t=p}else{t=t[0]
q=t===1?"1 chegou":""+t+" chegaram"
p=q
q=t
t=p}C.e.m(i,A.a([D.vW,new B.and(s,r,t,q>0,n,n)],k))}i.push(D.vW)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.and("Cobrado hoje",k,n,!1,E.cZW(m.b),n))
i.push(D.vW)
C.e.m(j,i)}return new B.agM(l,D.bGL,0,new B.ctb(o),j,n)}}
B.agM.prototype={
t(d){var x=this,w=null,v=A.aN(d,C.aO,y.w).w
return A.cu(w,C.br,A.bM(!0,A.CA(A.db(A.a([new A.M(C.iN,new A.d3(C.b6,w,w,A.iZ(C.fO,!1,new B.c2r(d),"Voltar"),w),w),D.bP2,C.af,A.p3(!1,32,20,x.f,x.e,x.d),C.bb,new A.M(C.bI,A.x(x.r,C.C,C.h,C.i),w)],y.p),w,new A.a1(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a3,!1),!0,w)}}
B.ahP.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.J,x,x)}}
B.alp.prototype={
t(d){var x=null
return new A.M(C.rn,A.x(A.a([D.cev,new A.aq(A.d1(C.uk,x,x,this.c,x,x),x)],y.p),C.t,C.h,C.i),x)}}
B.and.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.S,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.J,w,w))
v=A.a([A.U(A.x(u,C.A,C.h,C.i),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.aJ:C.z
v.push(A.v(w,A.f(u,w,w,w,w,C.nx,w,w),C.m,t,w,w,w,w,w,C.e8,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.S,w,w))
return new A.M(C.c8,A.B(v,C.t,C.h,C.i,0,w),w)}}
B.amT.prototype={
t(d){var x=null,w=this.d?$.aJ:C.z
return A.v(x,A.f(this.c,x,x,x,x,C.nx,x,x),C.m,w,x,x,x,x,x,C.e8,x,x,x)}}
B.aLw.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.bZ[A.de(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.o(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.Z(k,", ")
k=m.z
t=k.length===0?n:C.e.ga5(k)
k=m.y
if(k!=null)s=new A.S("Entrou \xe0s "+B.dxc(k),!0)
else if(t!=null){k=new A.S("Chegou \xe0s "+B.dxc(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bX4
else if(x)k=D.bVP
else k=m.f?D.bVj:D.bWC
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.v(C.F,j?D.aGv:A.x(A.a([A.f(""+A.at(l),n,n,n,n,D.c8n,n,n),C.ay,A.f(C.aI[A.aj(l)-1].toUpperCase(),n,n,n,n,C.qk,n,n)],y.p),C.t,C.h,C.I),C.m,C.ab,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.S,n,n)],x)
if(u.length!==0)w.push(new A.M(M.Pf,A.f(u,n,n,n,n,C.J,n,n),n))
return new A.M(C.c4,A.B(A.a([k,C.dA,A.U(A.x(w,C.A,C.h,C.i),1),C.ag,new B.amT(o,q,n)],x),C.t,C.h,C.i,0,n),n)}}
B.aeR.prototype={
P(){return new B.aeS(new A.a9(Date.now(),0,!1),C.mt)}}
B.aeS.prototype={
ae(){var x=this
x.ap()
$.aD.b3$.push(x)
x.kE()
x.as=A.qM(C.hB,new B.bQ3(x))},
p(){var x,w=this
$.aD.iG(w)
x=w.Q
if(x!=null)x.av(0)
x=w.as
if(x!=null)x.av(0)
w.a7()},
nv(d){var x
if(d===C.eV)this.kE()
else if(d===C.nN){x=this.Q
if(x!=null)x.av(0)}},
kE(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kE=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.av(0)
x=3
return A.d(A.b0b(),$async$kE)
case 3:t=e
if(u.c==null){x=1
break}u.n(new B.bQ1(u,t))
s=t==null?null:t.b
if(s==null)s=C.la
u.Q=A.dg(s,u.gEk())
case 1:return A.l(v,w)}})
return A.m($async$kE,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gO().E($.bb(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cf(new A.a9(Date.now(),0,!1)).a
v=x<0?0:C.j.ek(C.l.aQ(x,1000)/1000)
u=C.j.aa(C.l.aQ(x,1000)/C.l.aQ(q.z.a,1000),0,1)
t=C.j.aa(A.aN(d,C.dN,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.B(A.a([new A.co(x,52,s,!1,!0,p),C.a5,A.U(A.x(A.a([A.f(w,1,C.O,p,p,C.bY,p,p),D.cou],r),C.A,C.h,C.i),1)],r),C.t,C.h,C.i,0,p)
m=!m
if(m)x=A.bxG(C.u,A.kG("/q/"+n.a),C.zv,C.zw,C.a3,"C\xf3digo QR da conta",t)
else x=q.x?A.zK(0,t,0,t):A.c3(A.x(A.a([C.aGH,C.av,D.cmt,new A.aq(A.d1(C.uk,p,p,q.gEk(),p,p),p)],r),C.t,C.h,C.I),p,p)
x=A.a([s,C.bb,A.c3(A.aB(x,t,t),p,p)],r)
if(m)C.e.m(x,A.a([C.bu,A.v(C.b6,A.avX(C.F,A.v(p,p,C.m,C.oe,p,p,p,p,p,p,p,p,p),u),C.m,C.be,p,p,p,4,p,p,p,p,p),C.N,A.B(A.a([A.U(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.cbW,p,p),1),D.cxa],r),C.t,C.h,C.i,0,p)],r))
return A.x(x,C.C,C.h,C.i)}}
B.aYE.prototype={}
B.aZ_.prototype={}
B.aZ5.prototype={}
B.Xs.prototype={
P(){return new B.akt(B.dP8(D.asS,D.bvi),null,null)}}
B.akt.prototype={
gMk(){var x,w=this,v=w.e
if(v===$){x=A.ch(null,O.P2,null,null,w)
w.e!==$&&A.aZ()
w.e=x
v=x}return v},
ae(){this.ap()
$.aD.b3$.push(this)},
c_(){var x,w,v=this
v.dN()
x=v.c
x.toString
if(A.aN(x,null,y.w).w.ax)v.gMk().cV(0)
else{x=v.gMk()
w=x.r
if(!(w!=null&&w.a!=null))x.aH0(0,!0)}},
nv(d){if(this.f)return
if(d===C.eV)this.d.jz(0)
else if(d===C.nN)this.d.cV(0)},
p(){var x=this
$.aD.iG(x)
x.gMk().p()
x.d.p()
x.aV3()},
EZ(d){return this.bfQ(d)},
bfQ(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$EZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.e7l(t)
if(p==null){s=u.c.S(y.q).f
s.a_l()
s.a2(D.c3q)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cV(0),$async$EZ)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ah(m,null,y.X),$async$EZ)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jz(0),$async$EZ)
case 5:case 1:return A.l(v,w)}})
return A.m($async$EZ,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.Y(16),s=x.d,r=y.p,q=A.c3(A.aB(A.bo(C.al,A.a([D.bTI,A.eO(x.gMk(),new B.cEA(x,u),w)],r),C.x,C.at,w),u,u),w,w),p=A.Y(999)
r=A.a([A.fb(t,A.aB(A.bo(C.al,A.a([C.ji,new B.a7Z(s,x.gbfP(),new B.cEB(),w),q,A.bZ(16,A.c3(A.v(w,D.cmU,C.m,w,w,new A.N(C.u,w,A.aX(C.be,C.K,1),p,w,w,C.y),w,w,w,C.e8,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.df,w),v,w))],r)
if(x.a.d)r.push(new A.ix(s,new B.cEC(x),w,w,y.n))
return A.x(r,C.C,C.h,C.i)}}
B.ZU.prototype={
t(d){return D.arh}}
B.aJX.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.bc()
m.r=C.u.gu(0)
m.b=C.bN
m.c=4
m.d=C.jI
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cK(n,C.aQ,o,o,A.a([],v))
u.au(new A.eY(2,44))
u.au(new A.cV(2,16))
u.Bi(D.bMU,C.lI)
u.au(new A.cV(44,2))
d.dG(u,m)
u=new A.cK(n,C.aQ,o,o,A.a([],v))
t=x-44
u.au(new A.eY(t,2))
s=x-16
u.au(new A.cV(s,2))
r=x-2
u.Bi(new A.K(r,16),C.lI)
u.au(new A.cV(r,44))
d.dG(u,m)
u=new A.cK(n,C.aQ,o,o,A.a([],v))
q=w-44
u.au(new A.eY(r,q))
p=w-16
u.au(new A.cV(r,p))
r=w-2
u.Bi(new A.K(s,r),C.lI)
u.au(new A.cV(t,r))
d.dG(u,m)
v=new A.cK(n,C.aQ,o,o,A.a([],v))
v.au(new A.eY(44,r))
v.au(new A.cV(16,r))
v.Bi(new A.K(2,p),C.lI)
v.au(new A.cV(2,q))
d.dG(v,m)},
e3(d){return!1}}
B.aZ9.prototype={}
B.aoG.prototype={
p(){var x=this,w=x.bD$
if(w!=null)w.a1(0,x.gh_())
x.bD$=null
x.a7()},
bU(){this.cp()
this.cB()
this.h0()}}
B.aud.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a7Z.prototype={
P(){return new B.aOK()}}
B.aOK.prototype={
bew(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.ix(x,new B.cmi(this),null,null,y.n)},
a_v(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$a_v=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.fO(t,A.w(t).i("fO<1>")).a_K(s.d,!1,B.e6U())
x=2
return A.d(u.jz(0),$async$a_v)
case 2:return A.l(null,w)}})
return A.m($async$a_v,w)},
OH(){var x=0,w=A.n(y.H),v=this,u
var $async$OH=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.av(0)
x=2
return A.d(y.r.b(u)?u:A.dV(u,y.H),$async$OH)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cV(0),$async$OH)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$OH,w)},
ae(){var x,w=this
w.ap()
x=w.a.c
w.d!==$&&A.bJ()
w.d=x
w.a_v()},
p(){this.a7()
this.OH()},
nv(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.z5}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jz(0)
break
case 2:w.cV(0)
break}}}
B.aYY.prototype={}
B.a81.prototype={
bqu(){var x=this
x.CW=$.JK().gazS().a_K(new B.bpH(x),!1,new B.bpI(x))
x.cx=$.JK().gaHF().hg(new B.bpJ(x))
x.cy=$.JK().gaIM().hg(new B.bpK(x))},
beU(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.av(0)
w=x.cx
if(w!=null)w.av(0)
w=x.cy
if(w!=null)w.av(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bzN(!1,w.r===C.jR?C.jR:C.ady))
return!0},
jz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.t(A.ze(C.z4,A.zd(null,null,C.z4.geH(0))))
if(s.a.e){x=1
break}r=C.CC
q=new B.bJb(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bqu()
x=7
return A.d($.JK().lF(0,q),$async$jz)
case 7:p=f
if(!s.db)s.su(0,s.a.bA8(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.aa(l)
if(m instanceof A.uu){o=m
if(!s.db)s.su(0,s.a.bAa(C.CC,o,!0,!1,C.aZ,C.jR,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jz,w)},
cV(d){var x=0,w=A.n(y.H),v=this
var $async$cV=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.beU()?2:3
break
case 2:x=4
return A.d($.JK().cV(0),$async$cV)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cV,w)},
um(){var x=0,w=A.n(y.H),v,u=this,t
var $async$um=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.af(A.ze(C.a3z,A.zd(null,null,C.a3z.geH(0))))
if(u.db)A.af(A.ze(C.z4,A.zd(null,null,C.z4.geH(0))))
if(!t.e){x=1
break}if(t.r===C.jR){x=1
break}x=3
return A.d($.JK().um(),$async$um)
case 3:case 1:return A.l(v,w)}})
return A.m($async$um,w)},
p(){var x=0,w=A.n(y.H),v,u=this
var $async$p=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aK(0)
u.fN()
x=3
return A.d($.JK().p(),$async$p)
case 3:case 1:return A.l(v,w)}})
return A.m($async$p,w)}}
B.zf.prototype={
Oh(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.zf(w,v,f,u,t,s,r,k==null?x.w:k)},
bzN(d,e){var x=null
return this.Oh(x,x,x,x,d,x,e,x)},
bA8(d,e,f,g,h,i){return this.Oh(d,e,null,f,g,h,i,null)},
bAa(d,e,f,g,h,i,j){return this.Oh(null,d,e,f,g,h,i,j)},
bzw(d){var x=null
return this.Oh(x,x,x,x,x,x,x,d)},
bzq(d){var x=null
return this.Oh(x,x,x,x,x,x,d,x)}}
B.aDy.prototype={
t(d){var x=null,w=A.a([D.bO1],y.p)
w.push(A.f(C.kt.geH(0),x,x,x,x,C.acc,x,x))
return A.iB(A.c3(A.x(w,C.t,C.h,C.I),x,x),C.aq,!0)}}
B.bJb.prototype={
a1o(){var x,w,v=this,u=A.I(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,u>")
x=A.W(new A.am(x,new B.bJc(),w),w.i("aU.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:z})","E<~>(nk)","ZU(L,uu,e?)","cv(L,zf,e?)","e(L,zf,e?)","~(O,cc)"])
B.d0O.prototype={
$1(d){return new K.Hb(L.zs,d,this.a)},
$S:1468}
B.d0L.prototype={
$1(d){return this.a.$0()},
$S:163}
B.d0M.prototype={
$1(d){return this.a.$0()},
$S:163}
B.d0N.prototype={
$1(d){return this.a.$0()},
$S:163}
B.bbJ.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:122}
B.cmK.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.av(0)
x.w=A.dg(C.ek,new B.cmJ(x))},
$S:0}
B.cmJ.prototype={
$0(){return this.a.El(!0)},
$S:0}
B.cmG.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cmI.prototype={
$1(d){var x=this.a
return x.n(new B.cmH(x,d))},
$S:9}
B.cmH.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cta.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ctb.prototype={
$1(d){if(d===1)this.a.SA()},
$S:9}
B.c2r.prototype={
$0(){return A.i0(this.a,!1)},
$S:0}
B.bQ3.prototype={
$1(d){var x=this.a
if(x.c!=null)x.n(new B.bQ2())},
$S:55}
B.bQ2.prototype={
$0(){},
$S:0}
B.bQ1.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.a9(w,0,!1).di(v)
u.z=v>3e7?x:C.mt}},
$S:0}
B.cEB.prototype={
$3(d,e,f){return D.csB},
$S:z+3}
B.cEA.prototype={
$2(d,e){var x=null,w=this.a.gMk().x
w===$&&A.b()
return A.bZ(x,A.v(x,x,C.m,C.oe,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:231}
B.cEC.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jR)return C.aa
x=t===C.adz
t=x?C.e3:C.eZ
w=A.Y(999)
v=x?"Ligada":"Desligada"
return new A.M(D.aui,A.bx(u,!0,u,A.fJ(!1,u,!0,A.v(u,A.B(A.a([D.aCJ,A.v(u,A.f(v,u,u,u,u,A.aK(u,u,x?C.e5:C.cd,u,u,u,u,u,u,u,u,12,u,u,C.D,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.m,u,u,new A.N(t,u,u,w,u,u,C.y),u,u,u,C.e8,u,u,u)],y.p),C.t,C.h,C.i,0,u),C.m,u,C.j9,G.v_,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbLY(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.ae,u),u)},
$S:z+4}
B.cmi.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.ari}x=e.c
if(x!=null){w=new B.aDy(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jD(new B.cmh(this.a,e))},
$S:z+5}
B.cmh.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.bew(u,e)
v.a.toString
x=u.f
v=A.ap(1/0,e.a,e.b)
u=A.ap(1/0,e.c,e.d)
w=A.rk(A.HV(A.rx(C.F,A.aB($.JK().azX(),x.b,x.a),C.m,C.bf),new A.ak(v,u)),C.x,null)
return w},
$S:128}
B.bpH.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.D(0,d)},
$S:1469}
B.bpI.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.pq(d)},
$S:75}
B.bpJ.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bzq(d))},
$S:1470}
B.bpK.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bzw(d))},
$S:79}
B.bJc.prototype={
$1(d){return d.c},
$S:1471};(function aliases(){var x=B.aoG.prototype
x.aV3=x.p})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.aiP.prototype,"gEk",0,0,null,["$1$announce","$0"],["El","kE"],1,0,0)
w(B.ajx.prototype,"gEk","kE",0)
w(B.aeS.prototype,"gEk","kE",0)
v(B.akt.prototype,"gbfP","EZ",2)
u(B,"e6U","dPb",6)
var t
w(t=B.a81.prototype,"gbLY","um",0)
w(t,"geR","p",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.aAB,B.Wp,B.zf,B.bJb])
v(A.bt,[B.d0O,B.d0L,B.d0M,B.d0N,B.bbJ,B.cmI,B.ctb,B.bQ3,B.cEB,B.cEC,B.cmi,B.bpH,B.bpI,B.bpJ,B.bpK,B.bJc])
u(B.Lf,A.eu)
v(A.J,[B.aiO,B.ajw,B.Xs,B.a7Z])
v(A.a_,[B.aZ_,B.aZ5,B.aZ9,B.aYY])
u(B.aiP,B.aZ_)
v(A.bN,[B.cmK,B.cmJ,B.cmG,B.cmH,B.cta,B.c2r,B.bQ2,B.bQ1])
u(B.ajx,B.aZ5)
v(A.F,[B.agM,B.ahP,B.alp,B.and,B.amT,B.aLw,B.ZU,B.aDy])
u(B.aeR,A.dH)
u(B.aYE,A.dE)
u(B.aeS,B.aYE)
u(B.aoG,B.aZ9)
u(B.akt,B.aoG)
v(A.cj,[B.cEA,B.cmh])
u(B.aJX,A.tZ)
u(B.aud,A.fk)
u(B.aOK,B.aYY)
u(B.a81,A.cS)
x(B.aYE,A.eG)
x(B.aZ_,A.eG)
x(B.aZ5,A.eG)
x(B.aZ9,A.eG)
w(B.aoG,A.hY)
x(B.aYY,A.eG)})()
A.bw(b.typeUniverse,JSON.parse('{"aiO":{"J":[],"e":[],"h":[]},"ajw":{"J":[],"e":[],"h":[]},"aeR":{"J":[],"e":[],"h":[]},"Lf":{"J":[],"e":[],"h":[]},"aiP":{"a_":["aiO"],"eG":[]},"ajx":{"a_":["ajw"],"eG":[]},"agM":{"F":[],"e":[],"h":[]},"ahP":{"F":[],"e":[],"h":[]},"alp":{"F":[],"e":[],"h":[]},"and":{"F":[],"e":[],"h":[]},"amT":{"F":[],"e":[],"h":[]},"aLw":{"F":[],"e":[],"h":[]},"aeS":{"a_":["aeR"],"eG":[]},"Xs":{"J":[],"e":[],"h":[]},"ZU":{"F":[],"e":[],"h":[]},"akt":{"a_":["Xs"],"eG":[]},"aJX":{"b0":[]},"a7Z":{"J":[],"e":[],"h":[]},"aOK":{"a_":["a7Z"],"eG":[]},"a81":{"cS":["zf"],"b0":[]},"aDy":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cJ"),r:x("E<~>"),k:x("q<lb>"),x:x("q<e6>"),G:x("q<Wp>"),v:x("q<fZ>"),S:x("q<+at,partner(a9,c)>"),I:x("q<+arrived,event,number,people(u,c,c?,u?)>"),s:x("q<c>"),p:x("q<e>"),j:x("r<@>"),f:x("a2<@,@>"),w:x("dz"),Y:x("Wp"),N:x("c"),n:x("ix<zf>"),J:x("l4<nk>"),q:x("dj"),z:x("@"),t:x("r<Wp>?"),g:x("r<@>?"),X:x("O?"),u:x("aAB?"),E:x("tr?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ags=new A.lD("D\xe1 entrada em",null)
D.caX=new A.R(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chA=new A.C("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.caX,C.a6,null,null,null,null,null,null)
D.bOv=new A.M(C.jm,D.chA,null)
D.alZ=new A.eh(C.F,null,null,D.bOv,null)
D.arh=new A.mJ(C.cd,!0,D.alZ,null)
D.ari=new A.mJ(C.aq,!0,null,null)
D.asS=new B.aud(0,0,"noDuplicates")
D.asT=new B.aud(1,1,"normal")
D.vW=new A.kk(0.5,0.5,null,null,C.be,null)
D.aui=new A.a1(0,14,0,0)
D.cnO=new A.C("Lanterna",null,C.c0,null,null,null,null,null,null,null)
D.aCJ=new A.ba(1,C.ac,D.cnO,null)
D.aGv=new A.b_(C.lq,22,C.z,null,null,null)
D.aLr=new A.e6("O meu QR",0,!1,!1)
D.S1=new A.e6("Scannear",0,!1,!1)
D.bic=x([D.aLr,D.S1],y.x)
D.cus=new B.ahP("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bUh=new B.Xs(420,!0,null,null)
D.biw=x([D.cus,C.V,D.bUh],y.p)
D.bvi=x([C.uS],y.k)
D.cxX=x([],y.k)
D.bCw=x([],y.G)
D.aLs=new A.e6("Cobrar",0,!1,!1)
D.bGL=x([D.S1,D.aLs],y.x)
D.bMU=new A.K(16,2)
D.aFb=new A.b7(57911,"MaterialIcons",null,!1)
D.aFC=new A.b_(D.aFb,null,C.u,null,null,null)
D.bO1=new A.M(C.Pc,D.aFC,null)
D.ck6=new A.C("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.c0,null,null,null,null,null,null,null)
D.bOn=new A.M(C.rn,D.ck6,null)
D.coN=new A.C("Sem marca\xe7\xf5es para hoje.",null,C.c0,null,null,null,null,null,null,null)
D.bOU=new A.M(C.c4,D.coN,null)
D.chI=new A.C("Entrada",null,C.hp,null,null,null,null,null,null,null)
D.bP2=new A.M(F.PJ,D.chI,null)
D.cts=new B.aJX(null)
D.asp=new A.tY(D.cts,null,C.aZ,null,null)
D.bTI=new A.er(0,0,0,0,null,null,D.asp,null)
D.bVj=new A.S("Bilhete",!1)
D.bVP=new A.S("Organizas",!1)
D.bWC=new A.S("Por entrar",!1)
D.bX4=new A.S("Sem bilhete pago",!1)
D.cfM=new A.C("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c3q=new A.bL(D.cfM,null,null,null,null,null,null,null,null,null,null,null,null,C.X,!1,null,null,null,C.x,null)
D.c8n=new A.R(!0,C.z,null,null,null,null,20,C.D,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbW=new A.R(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cn,null,null)
D.cev=new A.C("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.c0,C.a6,null,null,null,null,null,null)
D.cmt=new A.C("Sem liga\xe7\xe3o",null,C.J,null,null,null,null,null,null,null)
D.cmU=new A.C("\xc0 procura de um QR\u2026",null,C.ho,null,null,null,null,null,null,null)
D.cou=new A.C("Um QR para todos os eventos",null,C.J,null,null,null,null,null,null,null)
D.cso=new B.aeR(null)
D.csB=new B.ZU(null)
D.cut=new B.ahP("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cvD=new B.aiO(null)
D.cvS=new B.ajw(null)
D.cxa=new B.amT("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["tXURh7cODupRmDBa8ziOhHqOkWU="]=a.current})($__dart_deferred_initializers__);