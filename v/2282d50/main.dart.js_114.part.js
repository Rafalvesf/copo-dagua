((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dQl(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fv(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNC(w,x)},
cMb(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cMb=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("partner_today",y.z),$async$cMb)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.aj(o==null?C.ai:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.ay(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.ay(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bf(r,new A.aO3([k,n,m,l]))}}p=A.ay(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.ay(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.aws(r,p,o)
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
return A.m($async$cMb,w)},
aws:function aws(d,e,f){this.a=d
this.b=e
this.c=f},
dxZ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cP(A.p(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.ay(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.ay(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cP(A.p(p==null?"":p))
p=p==null?k:p.cY()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.aj(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cP(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aNp(A.da(A.p(m.h(n,"at"))).cY(),l))}}return new B.Un(h,g,x,w,v,u,r,s,q,p,o)},
cM9(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cM9=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("my_entries",y.z),$async$cM9)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.aj(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.dxZ(q))}v=r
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
return A.m($async$cM9,w)},
dPD(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbr().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cNm(w)
u=u.ch
u===$&&A.b()
return u.MA(0,"entries-"+w,C.yv).Ou(new B.cNj(d),C.H4,x.$1("user_id"),v,"event_checkins").Ou(new B.cNk(d),C.H4,x.$1("user_id"),v,"booking_arrivals").Ou(new B.cNl(d),C.H5,x.$1("buyer_id"),v,"event_tickets").Qh(0)},
Un:function Un(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cNm:function cNm(d){this.a=d},
cNj:function cNj(d){this.a=d},
cNk:function cNk(d){this.a=d},
cNl:function cNl(d){this.a=d},
dux(){return new B.JB(null)},
dgI(d){return C.f.aP(C.j.k(A.hq(d)),2,"0")+":"+C.f.aP(C.j.k(A.hc(d)),2,"0")},
JB:function JB(d){this.a=d},
b64:function b64(){},
afw:function afw(d){this.a=d},
afx:function afx(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cce:function cce(d){this.a=d},
ccd:function ccd(d){this.a=d},
cca:function cca(d,e){this.a=d
this.b=e},
ccc:function ccc(d){this.a=d},
ccb:function ccb(d,e){this.a=d
this.b=e},
agc:function agc(d){this.a=d},
agd:function agd(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cig:function cig(d,e){this.a=d
this.b=e},
cih:function cih(d){this.a=d},
adL:function adL(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bVZ:function bVZ(d){this.a=d},
aeG:function aeG(d,e){this.c=d
this.a=e},
ai_:function ai_(d,e){this.c=d
this.a=e},
ajG:function ajG(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajo:function ajo(d,e,f){this.c=d
this.d=e
this.a=f},
aHc:function aHc(d,e){this.c=d
this.a=e},
ac_:function ac_(d){this.a=d},
ac0:function ac0(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bII:function bII(d){this.a=d},
bIH:function bIH(){},
bIG:function bIG(d,e){this.a=d
this.b=e},
aTM:function aTM(){},
aU7:function aU7(){},
aUc:function aUc(){},
Vm:function Vm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ah4:function ah4(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ea$=e
_.bF$=f
_.c=_.a=null},
csC:function csC(){},
csB:function csB(d,e){this.a=d
this.b=e},
csD:function csD(d){this.a=d},
XJ:function XJ(d){this.a=d},
aFF:function aFF(d){this.a=d},
aUg:function aUg(){},
al1:function al1(){},
aqi:function aqi(d,e,f){this.c=d
this.a=e
this.b=f},
dxP(d,e){},
a5g:function a5g(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aKc:function aKc(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cbN:function cbN(d){this.a=d},
cbM:function cbM(d,e){this.a=d
this.b=e},
aU5:function aU5(){},
dxM(d,e){var x=null,w=d===D.aqO?250:0
return new B.a5j(d,w,e,new A.lq(x,x,y.J),new B.xX(x,C.Br,x,!1,!1,C.aW,C.jx,1),$.ab())},
a5j:function a5j(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.Z$=i
_.aE$=_.b7$=0},
bj2:function bj2(d){this.a=d},
bj3:function bj3(d){this.a=d},
bj4:function bj4(d){this.a=d},
bj5:function bj5(d){this.a=d},
xX:function xX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
azo:function azo(d){this.a=d},
bCv:function bCv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bCw:function bCw(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[264]
B=a.updateHolder(c[13],B)
D=c[261]
G=c[82]
E=c[267]
H=c[263]
I=c[119]
K=c[217]
L=c[265]
M=c[262]
N=c[266]
B.aws.prototype={}
B.Un.prototype={}
B.JB.prototype={
ba(d,e){var x=y.E
return e.F(A.cO($.be(),new B.b64(),y.D,x),x)===C.dy?D.cpX:D.cpI}}
B.afw.prototype={
R(){return new B.afx()}}
B.afx.prototype={
ah(){var x=this
x.av()
$.az.b_$.push(x)
x.kk()
x.r=B.dPD(new B.cce(x))},
m(){var x,w,v=this
$.az.iw(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yh(x)}v.a9()},
ne(d){if(d===C.ev)this.kk()},
Du(d){return this.b8g(d)},
kk(){return this.Du(!1)},
b8g(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Du=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.aj(o==null?D.bzz:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cM9(),$async$Du)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cca(u,s))
if(!d||s==null){x=1
break}for(o=J.aj(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Du,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDt(),n=q.d,m=n?1:0
if(n)n=D.bfT
else{n=y.p
x=A.a([D.cmO,C.jm,D.aew,C.aC],n)
w=p==null
if(w&&!q.f)x.push(M.a97)
else if(w)x.push(new B.ai_(o,null))
else if(J.dB(p))x.push(D.bL5)
else{w=A.a([],n)
for(v=A.cZ(p,0,y.Y),u=J.aj(v.a),t=v.b,v=new A.bc(u,t,A.u(v).i("bc<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ah(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.uU)
r.push(new B.aHc(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adL(o,D.bxA,m,new B.ccc(q),n,null)}}
B.agc.prototype={
R(){return new B.agd()}}
B.agd.prototype={
ah(){this.av()
$.az.b_$.push(this)
this.kk()},
m(){$.az.iw(this)
this.a9()},
ne(d){if(d===C.ev)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cMb(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cig(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
R1(){var x=0,w=A.n(y.H),v=this,u
var $async$R1=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).ad("/cobrar",null,y.X),$async$R1)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$R1,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDt(),k=y.p,j=A.a([D.coC,C.V,new B.Vm(290,!1,l,n),C.jm,D.aeu,C.aC],k),i=m==null
if(i&&!o.e)j.push(H.a94)
else if(i)j.push(new B.ai_(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLx)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.a0(r,", ")
q=t[3]
if(q!=null){t=t[0]
q=A.p(q)
q=t>0?""+t+" de "+q+" chegaram":"0 de "+q
p=q
q=t
t=p}else{t=t[0]
q=t===1?"1 chegou":""+t+" chegaram"
p=q
q=t
t=p}C.e.n(i,A.a([D.uU,new B.ajG(s,r,t,q>0,n,n)],k))}i.push(D.uU)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajG("Cobrado hoje",k,n,!1,G.cLx(m.b),n))
i.push(D.uU)
C.e.n(j,i)}return new B.adL(l,D.bya,0,new B.cih(o),j,n)}}
B.adL.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b2,y.w).w
return A.cT(w,C.bv,A.bG(!0,A.FT(A.db(A.a([new A.N(C.il,new A.dn(C.bk,w,w,A.kb(C.fm,!1,new B.bVZ(d),"Voltar"),w),w),D.bLG,C.ac,A.EH(!1,x.f,x.e,x.d),C.bn,new A.N(C.bD,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.X(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a_,!1),!0,w)}}
B.aeG.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.K,x,x)}}
B.ai_.prototype={
t(d){var x=null
return new A.N(C.qs,A.w(A.a([D.c9W,new A.ao(A.cU(C.tn,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajG.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a3,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.K,w,w))
v=A.a([A.Y(A.w(u,C.G,C.h,C.k),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.aC:C.y
v.push(A.x(w,A.h(u,w,w,w,w,C.zj,w,w),C.q,t,w,w,w,w,w,C.dS,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a3,w,w))
return new A.N(C.cd,A.G(v,C.u,C.h,C.k,0,w),w)}}
B.ajo.prototype={
t(d){var x=null,w=this.d?$.aC:C.y
return A.x(x,A.h(this.c,x,x,x,x,C.zj,x,x),C.q,w,x,x,x,x,x,C.dS,x,x,x)}}
B.aHc.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cl[A.e2(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a0(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.dgI(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dgI(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bTp
else if(x)k=D.bSc
else k=m.f?D.bRH:D.bSY
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aEd:A.w(A.a([A.h(""+A.av(l),n,n,n,n,D.c41,n,n),C.aJ,A.h(C.b7[A.ap(l)-1].toUpperCase(),n,n,n,n,F.tk,n,n)],y.p),C.u,C.h,C.I),C.q,C.am,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a3,n,n)],x)
if(u.length!==0)w.push(new A.N(L.Nx,A.h(u,n,n,n,n,C.K,n,n),n))
return new A.N(C.eC,A.G(A.a([k,C.d2,A.Y(A.w(w,C.G,C.h,C.k),1),C.ag,new B.ajo(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.ac_.prototype={
R(){return new B.ac0(new A.aa(Date.now(),0,!1),C.lX)}}
B.ac0.prototype={
ah(){var x=this
x.av()
$.az.b_$.push(x)
x.kk()
x.as=A.ru(C.hK,new B.bII(x))},
m(){var x,w=this
$.az.iw(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
ne(d){var x
if(d===C.ev)this.kk()
else if(d===C.nd){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aWd(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bIG(u,t))
s=t==null?null:t.b
if(s==null)s=C.kL
u.Q=A.df(s,u.gDt())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gP().F($.be(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c3(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eC(C.j.aM(x,1000)/1000)
u=C.l.af(C.j.aM(x,1000)/C.j.aM(q.z.a,1000),0,1)
t=C.l.af(A.aP(d,C.dk,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.G(A.a([new A.cd(x,52,s,!1,!0,p),C.ae,A.Y(A.w(A.a([A.h(w,1,C.Q,p,p,C.c6,p,p),D.ciZ],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axC(C.t,A.jV("/q/"+n.a),C.yl,C.ym,C.a_,"C\xf3digo QR da conta",t)
else x=q.x?A.By(0,t,0,t):A.c9(A.w(A.a([C.aEp,C.aC,D.ch5,new A.ao(A.cU(C.tn,p,p,q.gDt(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bn,A.c9(A.aB(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.by,A.x(C.bk,A.as1(C.H,A.x(p,p,C.q,C.us,p,p,p,p,p,p,p,p,p),p,u),C.q,C.be,p,p,p,4,p,p,p,p,p),C.M,A.G(A.a([A.Y(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c7p,p,p),1),D.crf],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aTM.prototype={}
B.aU7.prototype={}
B.aUc.prototype={}
B.Vm.prototype={
R(){return new B.ah4(B.dxM(D.aqN,D.bsG),null,null)}}
B.ah4.prototype={
gKY(){var x,w=this,v=w.e
if(v===$){x=A.cs(null,N.Nj,null,null,w)
w.e!==$&&A.b_()
w.e=x
v=x}return v},
ah(){this.av()
$.az.b_$.push(this)},
bZ(){var x,w,v=this
v.dK()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gKY().cZ(0)
else{x=v.gKY()
w=x.r
if(!(w!=null&&w.a!=null))x.aDn(0,!0)}},
ne(d){if(this.f)return
if(d===C.ev)this.d.jC(0)
else if(d===C.nd)this.d.cZ(0)},
m(){var x=this
$.az.iw(x)
x.gKY().m()
x.d.m()
x.aQD()},
E2(d){return this.bad(d)},
bad(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$E2=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dQl(t)
if(p==null){s=u.c.O(y.q).f
s.Yr()
s.a3(D.c_t)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cZ(0),$async$E2)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ad(m,null,y.X),$async$E2)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$E2)
case 5:case 1:return A.l(v,w)}})
return A.m($async$E2,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.c9(A.aB(A.bH(C.at,A.a([D.bQd,A.eX(x.gKY(),new B.csB(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.iz(t,A.aB(A.bH(C.at,A.a([C.hb,new B.a5g(s,x.gbac(),new B.csC(),w),q,A.cb(16,A.c9(A.x(w,D.cht,C.q,w,w,new A.S(C.t,w,A.b0(C.be,1),p,w,w,C.z),w,w,w,C.dS,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dF,w),v,w))],r)
if(x.a.d)r.push(new A.jy(s,new B.csD(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.XJ.prototype={
t(d){return D.apr}}
B.aFF.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.b9()
m.r=C.t.gv(0)
m.b=C.bL
m.c=4
m.d=C.jq
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cH(n,C.aO,o,o,A.a([],v))
u.ao(new A.f8(2,44))
u.ao(new A.cW(2,16))
u.Ax(D.bJF,C.lb)
u.ao(new A.cW(44,2))
d.dF(u,m)
u=new A.cH(n,C.aO,o,o,A.a([],v))
t=x-44
u.ao(new A.f8(t,2))
s=x-16
u.ao(new A.cW(s,2))
r=x-2
u.Ax(new A.L(r,16),C.lb)
u.ao(new A.cW(r,44))
d.dF(u,m)
u=new A.cH(n,C.aO,o,o,A.a([],v))
q=w-44
u.ao(new A.f8(r,q))
p=w-16
u.ao(new A.cW(r,p))
r=w-2
u.Ax(new A.L(s,r),C.lb)
u.ao(new A.cW(t,r))
d.dF(u,m)
v=new A.cH(n,C.aO,o,o,A.a([],v))
v.ao(new A.f8(44,r))
v.ao(new A.cW(16,r))
v.Ax(new A.L(2,p),C.lb)
v.ao(new A.cW(2,q))
d.dF(v,m)},
e2(d){return!1}}
B.aUg.prototype={}
B.al1.prototype={
m(){var x=this,w=x.bF$
if(w!=null)w.a1(0,x.gh4())
x.bF$=null
x.a9()},
bS(){this.cu()
this.cR()
this.h5()}}
B.aqi.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5g.prototype={
R(){return new B.aKc()}}
B.aKc.prototype={
b94(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jy(x,new B.cbN(this),null,null,y.n)},
YB(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hh(t,A.u(t).i("hh<1>")).YP(s.d,!1,B.dPY())
x=2
return A.d(u.jC(0),$async$YB)
case 2:return A.l(null,w)}})
return A.m($async$YB,w)},
Nd(){var x=0,w=A.n(y.H),v=this,u
var $async$Nd=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.e6(u,y.H),$async$Nd)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$Nd)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Nd,w)},
ah(){var x,w=this
w.av()
x=w.a.c
w.d!==$&&A.bC()
w.d=x
w.YB()},
m(){this.a9()
this.Nd()},
ne(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xW}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.cZ(0)
break}}}
B.aU5.prototype={}
B.a5j.prototype={
bjX(){var x=this
x.CW=$.I9().gawr().YP(new B.bj2(x),!1,new B.bj3(x))
x.cx=$.I9().gaDX().le(new B.bj4(x))
x.cy=$.I9().gaF1().le(new B.bj5(x))},
b9p(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bsQ(!1,w.r===C.jx?C.jx:C.abK))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xW(C.xV,A.xV(null,null,C.xV.geX(0))))
if(s.a.e){x=1
break}r=C.Br
q=new B.bCv(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bjX()
x=7
return A.d($.I9().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.sv(0,s.a.btb(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tB){o=m
if(!s.db)s.sv(0,s.a.btd(C.Br,o,!0,!1,C.aW,C.jx,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9p()?2:3
break
case 2:x=4
return A.d($.I9().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tN(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tN=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xW(C.a1H,A.xV(null,null,C.a1H.geX(0))))
if(u.db)A.ah(A.xW(C.xV,A.xV(null,null,C.xV.geX(0))))
if(!t.e){x=1
break}if(t.r===C.jx){x=1
break}x=3
return A.d($.I9().tN(),$async$tN)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tN,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.I9().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xX.prototype={
MQ(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xX(w,v,f,u,t,s,r,k==null?x.w:k)},
bsQ(d,e){var x=null
return this.MQ(x,x,x,x,d,x,e,x)},
btb(d,e,f,g,h,i){return this.MQ(d,e,null,f,g,h,i,null)},
btd(d,e,f,g,h,i,j){return this.MQ(null,d,e,f,g,h,i,j)},
bsA(d){var x=null
return this.MQ(x,x,x,x,x,x,x,d)},
bsu(d){var x=null
return this.MQ(x,x,x,x,x,x,d,x)}}
B.azo.prototype={
t(d){var x=null,w=A.a([D.bKR],y.p)
w.push(A.h(C.k7.geX(0),x,x,x,x,C.aar,x,x))
return A.kn(A.c9(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bCv.prototype={
a_q(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.V(new A.am(x,new B.bCw(),w),w.i("aU.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mH)","XJ(M,tB,e?)","co(M,xX,e?)","e(M,xX,e?)","~(P,cj)"])
B.cNm.prototype={
$1(d){return new I.FD(K.yg,d,this.a)},
$S:1407}
B.cNj.prototype={
$1(d){return this.a.$0()},
$S:140}
B.cNk.prototype={
$1(d){return this.a.$0()},
$S:140}
B.cNl.prototype={
$1(d){return this.a.$0()},
$S:140}
B.b64.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:130}
B.cce.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.df(C.ec,new B.ccd(x))},
$S:0}
B.ccd.prototype={
$0(){return this.a.Du(!0)},
$S:0}
B.cca.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ccc.prototype={
$1(d){var x=this.a
return x.p(new B.ccb(x,d))},
$S:11}
B.ccb.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cig.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cih.prototype={
$1(d){if(d===1)this.a.R1()},
$S:11}
B.bVZ.prototype={
$0(){return A.i3(this.a,!1)},
$S:0}
B.bII.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bIH())},
$S:59}
B.bIH.prototype={
$0(){},
$S:0}
B.bIG.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dL(v)
u.z=v>3e7?x:C.lX}},
$S:0}
B.csC.prototype={
$3(d,e,f){return D.cn_},
$S:z+3}
B.csB.prototype={
$2(d,e){var x=null,w=this.a.gKY().x
w===$&&A.b()
return A.cb(x,A.x(x,x,C.q,C.us,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:240}
B.csD.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jx)return C.a7
x=t===C.abL
t=x?C.dB:C.ey
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.N(D.ase,A.br(u,!0,u,A.fx(!1,u,!0,A.x(u,A.G(A.a([D.aAw,A.x(u,A.h(v,u,u,u,u,A.aL(u,u,x?C.dQ:C.c8,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.q,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dS,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.q,u,C.ky,E.KR,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbEH(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.ab,u),u)},
$S:z+4}
B.cbN.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aps}x=e.c
if(x!=null){w=new B.azo(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.cbM(this.a,e))},
$S:z+5}
B.cbM.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b94(u,e)
v.a.toString
x=u.f
v=A.ai(1/0,e.a,e.b)
u=A.ai(1/0,e.c,e.d)
w=A.qv(A.Gn(A.tb(C.H,A.aB($.I9().aww(),x.b,x.a),C.q,C.bj),new A.ag(v,u)),C.x,null)
return w},
$S:112}
B.bj2.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1408}
B.bj3.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xl(d)},
$S:74}
B.bj4.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsu(d))},
$S:1409}
B.bj5.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsA(d))},
$S:73}
B.bCw.prototype={
$1(d){return d.c},
$S:1410};(function aliases(){var x=B.al1.prototype
x.aQD=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afx.prototype,"gDt",0,0,null,["$1$announce","$0"],["Du","kk"],1,0,0)
w(B.agd.prototype,"gDt","kk",0)
w(B.ac0.prototype,"gDt","kk",0)
v(B.ah4.prototype,"gbac","E2",2)
u(B,"dPY","dxP",6)
var t
w(t=B.a5j.prototype,"gbEH","tN",0)
w(t,"geH","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.aws,B.Un,B.xX,B.bCv])
v(A.bE,[B.cNm,B.cNj,B.cNk,B.cNl,B.b64,B.ccc,B.cih,B.bII,B.csC,B.csD,B.cbN,B.bj2,B.bj3,B.bj4,B.bj5,B.bCw])
u(B.JB,A.eT)
v(A.J,[B.afw,B.agc,B.Vm,B.a5g])
v(A.a2,[B.aU7,B.aUc,B.aUg,B.aU5])
u(B.afx,B.aU7)
v(A.bY,[B.cce,B.ccd,B.cca,B.ccb,B.cig,B.bVZ,B.bIH,B.bIG])
u(B.agd,B.aUc)
v(A.H,[B.adL,B.aeG,B.ai_,B.ajG,B.ajo,B.aHc,B.XJ,B.azo])
u(B.ac_,A.dJ)
u(B.aTM,A.dE)
u(B.ac0,B.aTM)
u(B.al1,B.aUg)
u(B.ah4,B.al1)
v(A.cS,[B.csB,B.cbM])
u(B.aFF,A.v_)
u(B.aqi,A.ft)
u(B.aKc,B.aU5)
u(B.a5j,A.d4)
x(B.aTM,A.ew)
x(B.aU7,A.ew)
x(B.aUc,A.ew)
x(B.aUg,A.ew)
w(B.al1,A.i1)
x(B.aU5,A.ew)})()
A.bI(b.typeUniverse,JSON.parse('{"afw":{"J":[],"e":[],"f":[]},"agc":{"J":[],"e":[],"f":[]},"ac_":{"J":[],"e":[],"f":[]},"JB":{"J":[],"e":[],"f":[]},"afx":{"a2":["afw"],"ew":[]},"agd":{"a2":["agc"],"ew":[]},"adL":{"H":[],"e":[],"f":[]},"aeG":{"H":[],"e":[],"f":[]},"ai_":{"H":[],"e":[],"f":[]},"ajG":{"H":[],"e":[],"f":[]},"ajo":{"H":[],"e":[],"f":[]},"aHc":{"H":[],"e":[],"f":[]},"ac0":{"a2":["ac_"],"ew":[]},"Vm":{"J":[],"e":[],"f":[]},"XJ":{"H":[],"e":[],"f":[]},"ah4":{"a2":["Vm"],"ew":[]},"aFF":{"aY":[]},"a5g":{"J":[],"e":[],"f":[]},"aKc":{"a2":["a5g"],"ew":[]},"a5j":{"d4":["xX"],"aY":[]},"azo":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cJ"),r:x("E<~>"),k:x("r<kK>"),x:x("r<fy>"),G:x("r<Un>"),v:x("r<h_>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dL"),Y:x("Un"),N:x("c"),n:x("jy<xX>"),J:x("lq<mH>"),q:x("dl"),z:x("@"),t:x("t<Un>?"),g:x("t<@>?"),X:x("P?"),u:x("aws?"),E:x("u7?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeu=new A.qr("Hoje",22,null)
D.aew=new A.qr("D\xe1 entrada em",22,null)
D.c6r=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccG=new A.C("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c6r,C.a5,null,null,null,null,null,null)
D.bLb=new A.N(C.im,D.ccG,null)
D.ajE=new A.eB(C.H,null,null,D.bLb,null)
D.apr=new A.mM(C.c8,!0,D.ajE,null)
D.aps=new A.mM(C.ao,!0,null,null)
D.aqN=new B.aqi(0,0,"noDuplicates")
D.aqO=new B.aqi(1,1,"normal")
D.uU=new A.k_(0.5,0.5,null,null,C.be,null)
D.ase=new A.X(0,14,0,0)
D.cil=new A.C("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aAw=new A.bu(1,C.aj,D.cil,null)
D.aEd=new A.aZ(C.k_,22,C.y,null,null,null)
D.coB=new B.aeG("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQQ=new B.Vm(420,!0,null,null)
D.bfT=x([D.coB,C.V,D.bQQ],y.p)
D.bsG=x([C.tU],y.k)
D.aIY=new A.fy("O meu QR",0)
D.Ql=new A.fy("Scannear",0)
D.bxA=x([D.aIY,D.Ql],y.x)
D.aIW=new A.fy("Cobrar",0)
D.bya=x([D.Ql,D.aIW],y.x)
D.crW=x([],y.k)
D.bzz=x([],y.G)
D.bJF=new A.L(16,2)
D.aD0=new A.b3(57911,"MaterialIcons",null,!1)
D.aDp=new A.aZ(D.aD0,null,C.t,null,null,null)
D.bKR=new A.N(C.Nu,D.aDp,null)
D.ceS=new A.C("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bL5=new A.N(C.qs,D.ceS,null)
D.cjd=new A.C("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bLx=new A.N(C.eC,D.cjd,null)
D.ccN=new A.C("Entrada",null,C.fZ,null,null,null,null,null,null,null)
D.bLG=new A.N(E.O1,D.ccN,null)
D.cnD=new B.aFF(null)
D.aqn=new A.t1(D.cnD,null,C.aW,null,null)
D.bQd=new A.eI(0,0,0,0,null,null,D.aqn,null)
D.bRH=new A.T("Bilhete",!1)
D.bSc=new A.T("Organizas",!1)
D.bSY=new A.T("Por entrar",!1)
D.bTp=new A.T("Sem bilhete pago",!1)
D.caY=new A.C("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c_t=new A.bL(D.caY,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c41=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7p=new A.O(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.dq,null,null)
D.c9W=new A.C("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a5,null,null,null,null,null,null)
D.ch5=new A.C("Sem liga\xe7\xe3o",null,C.K,null,null,null,null,null,null,null)
D.cht=new A.C("\xc0 procura de um QR\u2026",null,C.iF,null,null,null,null,null,null,null)
D.ciZ=new A.C("Um QR para todos os eventos",null,C.K,null,null,null,null,null,null,null)
D.cmO=new B.ac_(null)
D.cn_=new B.XJ(null)
D.coC=new B.aeG("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cpI=new B.afw(null)
D.cpX=new B.agc(null)
D.crf=new B.ajo("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["SVQDwfUYLB8hvwJjTeHOwYwMlQg="]=a.current})($__dart_deferred_initializers__);