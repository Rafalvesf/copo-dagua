((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dUu(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fw(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aON(w,x)},
cPp(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cPp=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hI("partner_today",y.z),$async$cPp)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ag(o==null?C.aj:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.o(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.ay(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.ay(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bc(r,new A.aPg([k,n,m,l]))}}p=A.ay(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.ay(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.axq(r,p,o)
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
return A.m($async$cPp,w)},
axq:function axq(d,e,f){this.a=d
this.b=e
this.c=f},
dBX(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cR(A.o(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.p(j.h(d,"role"),"organizer")
u=J.p(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.ay(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.ay(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cR(A.o(p==null?"":p))
p=p==null?k:p.cZ()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ag(j==null?C.aj:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cR(A.o(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.o(l==null?"Parceiro":l)
o.push(new A.aOA(A.d6(A.o(m.h(n,"at"))).cZ(),l))}}return new B.UU(h,g,x,w,v,u,r,s,q,p,o)},
cPn(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cPn=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hI("my_entries",y.z),$async$cPn)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ag(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bc(r,B.dBX(q))}v=r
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
return A.m($async$cPn,w)},
dTN(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbo().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cQA(w)
u=u.ch
u===$&&A.b()
return u.MM(0,"entries-"+w,C.yS).OF(new B.cQx(d),C.Hn,x.$1("user_id"),v,"event_checkins").OF(new B.cQy(d),C.Hn,x.$1("user_id"),v,"booking_arrivals").OF(new B.cQz(d),C.Ho,x.$1("buyer_id"),v,"event_tickets").Qt(0)},
UU:function UU(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cQA:function cQA(d){this.a=d},
cQx:function cQx(d){this.a=d},
cQy:function cQy(d){this.a=d},
cQz:function cQz(d){this.a=d},
dyv(){return new B.JU(null)},
dkm(d){return C.f.aP(C.k.k(A.fZ(d)),2,"0")+":"+C.f.aP(C.k.k(A.fH(d)),2,"0")},
JU:function JU(d){this.a=d},
b7u:function b7u(){},
agm:function agm(d){this.a=d},
agn:function agn(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cdM:function cdM(d){this.a=d},
cdL:function cdL(d){this.a=d},
cdI:function cdI(d,e){this.a=d
this.b=e},
cdK:function cdK(d){this.a=d},
cdJ:function cdJ(d,e){this.a=d
this.b=e},
ah3:function ah3(d){this.a=d},
ah4:function ah4(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ck7:function ck7(d,e){this.a=d
this.b=e},
ck8:function ck8(d){this.a=d},
aet:function aet(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bWX:function bWX(d){this.a=d},
aft:function aft(d,e){this.c=d
this.a=e},
aiV:function aiV(d,e){this.c=d
this.a=e},
akA:function akA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aki:function aki(d,e,f){this.c=d
this.d=e
this.a=f},
aIg:function aIg(d,e){this.c=d
this.a=e},
acD:function acD(d){this.a=d},
acE:function acE(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJE:function bJE(d){this.a=d},
bJD:function bJD(){},
bJC:function bJC(d,e){this.a=d
this.b=e},
aV4:function aV4(){},
aVq:function aVq(){},
aVv:function aVv(){},
VS:function VS(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahZ:function ahZ(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bG$=f
_.c=_.a=null},
cv1:function cv1(){},
cv0:function cv0(d,e){this.a=d
this.b=e},
cv2:function cv2(d){this.a=d},
Yd:function Yd(d){this.a=d},
aGI:function aGI(d){this.a=d},
aVz:function aVz(){},
alX:function alX(){},
arj:function arj(d,e,f){this.c=d
this.a=e
this.b=f},
dBN(d,e){},
a5S:function a5S(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aLk:function aLk(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cdk:function cdk(d){this.a=d},
cdj:function cdj(d,e){this.a=d
this.b=e},
aVo:function aVo(){},
dBK(d,e){var x=null,w=d===D.ar5?250:0
return new B.a5V(d,w,e,new A.lz(x,x,y.J),new B.yc(x,C.BK,x,!1,!1,C.aW,C.jB,1),$.ac())},
a5V:function a5V(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a0$=i
_.aF$=_.b7$=0},
bkr:function bkr(d){this.a=d},
bks:function bks(d){this.a=d},
bkt:function bkt(d){this.a=d},
bku:function bku(d){this.a=d},
yc:function yc(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aAm:function aAm(d){this.a=d},
bDq:function bDq(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bDr:function bDr(){}},D,F,E,G,H,I,K,L,M
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[272]
F=c[84]
E=c[277]
G=c[274]
H=c[121]
I=c[227]
K=c[275]
L=c[273]
M=c[276]
B.axq.prototype={}
B.UU.prototype={}
B.JU.prototype={
b8(d,e){var x=y.E
return e.F(A.cC($.b8(),new B.b7u(),y.D,x),x)===C.dp?D.crC:D.crm}}
B.agm.prototype={
R(){return new B.agn()}}
B.agn.prototype={
af(){var x=this
x.ar()
$.aC.b0$.push(x)
x.kk()
x.r=B.dTN(new B.cdM(x))},
m(){var x,w,v=this
$.aC.iw(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yh(x)}v.a8()},
ni(d){if(d===C.eJ)this.kk()},
DD(d){return this.b8K(d)},
kk(){return this.DD(!1)},
b8K(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$DD=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.H(y.N,y.Y)
o=u.e
o=J.ag(o==null?D.bA2:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cPn(),$async$DD)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cdI(u,s))
if(!d||s==null){x=1
break}for(o=J.ag(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a3(new A.bJ(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$DD,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDC(),n=q.d,m=n?1:0
if(n)n=D.bge
else{n=y.p
x=A.a([D.co7,C.jt,D.aeT,C.ax],n)
w=p==null
if(w&&!q.f)x.push(L.a9r)
else if(w)x.push(new B.aiV(o,null))
else if(J.dw(p))x.push(D.bLv)
else{w=A.a([],n)
for(v=A.cZ(p,0,y.Y),u=J.ag(v.a),t=v.b,v=new A.b9(u,t,A.v(v).i("b9<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ai(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.v9)
r.push(new B.aIg(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.aet(o,D.bxY,m,new B.cdK(q),n,null)}}
B.ah3.prototype={
R(){return new B.ah4()}}
B.ah4.prototype={
af(){this.ar()
$.aC.b0$.push(this)
this.kk()},
m(){$.aC.iw(this)
this.a8()},
ni(d){if(d===C.eJ)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cPp(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ck7(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
Re(){var x=0,w=A.n(y.H),v=this,u
var $async$Re=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ad(u).ag("/cobrar",null,y.X),$async$Re)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$Re,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDC(),k=y.p,j=A.a([D.cqc,C.V,new B.VS(290,!1,l,n),C.jt,D.aeQ,C.ax],k),i=m==null
if(i&&!o.e)j.push(G.a9o)
else if(i)j.push(new B.aiV(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLX)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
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
t=p}C.e.n(i,A.a([D.v9,new B.akA(s,r,t,q>0,n,n)],k))}i.push(D.v9)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.akA("Cobrado hoje",k,n,!1,F.cOL(m.b),n))
i.push(D.v9)
C.e.n(j,i)}return new B.aet(l,D.byy,0,new B.ck8(o),j,n)}}
B.aet.prototype={
t(d){var x=this,w=null,v=A.aO(d,C.aU,y.w).w
return A.cE(w,C.br,A.bK(!0,A.Bv(A.d7(A.a([new A.N(C.iv,new A.df(C.bc,w,w,A.j_(C.fz,!1,new B.bWX(d),"Voltar"),w),w),D.bM6,C.ae,new A.nW(x.d,x.e,x.f,20,!1,w),C.bk,new A.N(C.bL,A.w(x.r,C.C,C.h,C.j),w)],y.p),w,new A.Y(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a2,!1),!0,w)}}
B.aft.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.J,x,x)}}
B.aiV.prototype={
t(d){var x=null
return new A.N(C.qG,A.w(A.a([D.caX,new A.ap(A.cW(C.tB,x,x,this.c,x,x),x)],y.p),C.t,C.h,C.j),x)}}
B.akA.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.a3,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.J,w,w))
v=A.a([A.W(A.w(u,C.G,C.h,C.j),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aI:C.y
v.push(A.x(w,A.f(u,w,w,w,w,C.pt,w,w),C.p,t,w,w,w,w,w,C.dT,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.a3,w,w))
return new A.N(C.cm,A.G(v,C.t,C.h,C.j,0,w),w)}}
B.aki.prototype={
t(d){var x=null,w=this.d?$.aI:C.y
return A.x(x,A.f(this.c,x,x,x,x,C.pt,x,x),C.p,w,x,x,x,x,x,C.dT,x,x,x)}}
B.aIg.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cd[A.dW(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.o(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.Z(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.dkm(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dkm(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bTX
else if(x)k=D.bSJ
else k=m.f?D.bSd:D.bTv
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aEu:A.w(A.a([A.f(""+A.aw(l),n,n,n,n,D.c4Z,n,n),C.aC,A.f(C.b_[A.ak(l)-1].toUpperCase(),n,n,n,n,C.pA,n,n)],y.p),C.t,C.h,C.I),C.p,C.ah,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.a3,n,n)],x)
if(u.length!==0)w.push(new A.N(K.NV,A.f(u,n,n,n,n,C.J,n,n),n))
return new A.N(C.cH,A.G(A.a([k,C.dl,A.W(A.w(w,C.G,C.h,C.j),1),C.af,new B.aki(o,q,n)],x),C.t,C.h,C.j,0,n),n)}}
B.acD.prototype={
R(){return new B.acE(new A.aa(Date.now(),0,!1),C.m3)}}
B.acE.prototype={
af(){var x=this
x.ar()
$.aC.b0$.push(x)
x.kk()
x.as=A.q8(C.hV,new B.bJE(x))},
m(){var x,w=this
$.aC.iw(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a8()},
ni(d){var x
if(d===C.eJ)this.kk()
else if(d===C.nk){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aXu(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bJC(u,t))
s=t==null?null:t.b
if(s==null)s=C.kP
u.Q=A.dj(s,u.gDC())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gP().F($.b8(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cf(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eE(C.k.aM(x,1000)/1000)
u=C.l.ad(C.k.aM(x,1000)/C.k.aM(q.z.a,1000),0,1)
t=C.l.ad(A.aO(d,C.dD,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.G(A.a([new A.cd(x,52,s,!1,!0,p),C.a6,A.W(A.w(A.a([A.f(w,1,C.N,p,p,C.bY,p,p),D.ckh],r),C.G,C.h,C.j),1)],r),C.t,C.h,C.j,0,p)
m=!m
if(m)x=A.bs2(C.u,A.jV("/q/"+n.a),C.yI,C.yJ,C.a2,"C\xf3digo QR da conta",t)
else x=q.x?A.BP(0,t,0,t):A.c2(A.w(A.a([C.aEF,C.ax,D.cik,new A.ap(A.cW(C.tB,p,p,q.gDC(),p,p),p)],r),C.t,C.h,C.I),p,p)
x=A.a([s,C.bk,A.c2(A.aB(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bu,A.x(C.bc,A.at1(C.H,A.x(p,p,C.p,C.nJ,p,p,p,p,p,p,p,p,p),p,u),C.p,C.bi,p,p,p,4,p,p,p,p,p),C.M,A.G(A.a([A.W(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c8q,p,p),1),D.csX],r),C.t,C.h,C.j,0,p)],r))
return A.w(x,C.C,C.h,C.j)}}
B.aV4.prototype={}
B.aVq.prototype={}
B.aVv.prototype={}
B.VS.prototype={
R(){return new B.ahZ(B.dBK(D.ar4,D.bt1),null,null)}}
B.ahZ.prototype={
gL7(){var x,w=this,v=w.e
if(v===$){x=A.cv(null,M.NH,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
af(){this.ar()
$.aC.b0$.push(this)},
c_(){var x,w,v=this
v.dL()
x=v.c
x.toString
if(A.aO(x,null,y.w).w.ax)v.gL7().d_(0)
else{x=v.gL7()
w=x.r
if(!(w!=null&&w.a!=null))x.aDF(0,!0)}},
ni(d){if(this.f)return
if(d===C.eJ)this.d.jC(0)
else if(d===C.nk)this.d.d_(0)},
m(){var x=this
$.aC.iw(x)
x.gL7().m()
x.d.m()
x.aR4()},
Eb(d){return this.baH(d)},
baH(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Eb=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dUu(t)
if(p==null){s=u.c.O(y.q).f
s.YE()
s.a3(D.c0f)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.d_(0),$async$Eb)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ad(r).ag(m,null,y.X),$async$Eb)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$Eb)
case 5:case 1:return A.l(v,w)}})
return A.m($async$Eb,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a4(16),s=x.d,r=y.p,q=A.c2(A.aB(A.bz(C.ao,A.a([D.bQG,A.eY(x.gL7(),new B.cv0(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a4(999)
r=A.a([A.hU(t,A.aB(A.bz(C.ao,A.a([C.hk,new B.a5S(s,x.gbaG(),new B.cv1(),w),q,A.c8(16,A.c2(A.x(w,D.ciK,C.p,w,w,new A.R(C.u,w,A.aX(C.bi,1),p,w,w,C.z),w,w,w,C.dT,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.d9,w),v,w))],r)
if(x.a.d)r.push(new A.jy(s,new B.cv2(x),w,w,y.n))
return A.w(r,C.C,C.h,C.j)}}
B.Yd.prototype={
t(d){return D.apE}}
B.aGI.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.bb()
m.r=C.u.gu(0)
m.b=C.bM
m.c=4
m.d=C.jv
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cN(n,C.aO,o,o,A.a([],v))
u.ap(new A.fa(2,44))
u.ap(new A.cV(2,16))
u.Az(D.bK6,C.li)
u.ap(new A.cV(44,2))
d.dG(u,m)
u=new A.cN(n,C.aO,o,o,A.a([],v))
t=x-44
u.ap(new A.fa(t,2))
s=x-16
u.ap(new A.cV(s,2))
r=x-2
u.Az(new A.M(r,16),C.li)
u.ap(new A.cV(r,44))
d.dG(u,m)
u=new A.cN(n,C.aO,o,o,A.a([],v))
q=w-44
u.ap(new A.fa(r,q))
p=w-16
u.ap(new A.cV(r,p))
r=w-2
u.Az(new A.M(s,r),C.li)
u.ap(new A.cV(t,r))
d.dG(u,m)
v=new A.cN(n,C.aO,o,o,A.a([],v))
v.ap(new A.fa(44,r))
v.ap(new A.cV(16,r))
v.Az(new A.M(2,p),C.li)
v.ap(new A.cV(2,q))
d.dG(v,m)},
e3(d){return!1}}
B.aVz.prototype={}
B.alX.prototype={
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gh4())
x.bG$=null
x.a8()},
bU(){this.cw()
this.cS()
this.h5()}}
B.arj.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5S.prototype={
R(){return new B.aLk()}}
B.aLk.prototype={
b9y(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jy(x,new B.cdk(this),null,null,y.n)},
YO(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YO=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hf(t,A.v(t).i("hf<1>")).Z1(s.d,!1,B.dU6())
x=2
return A.d(u.jC(0),$async$YO)
case 2:return A.l(null,w)}})
return A.m($async$YO,w)},
Np(){var x=0,w=A.n(y.H),v=this,u
var $async$Np=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.dY(u,y.H),$async$Np)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.d_(0),$async$Np)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Np,w)},
af(){var x,w=this
w.ar()
x=w.a.c
w.d!==$&&A.bE()
w.d=x
w.YO()},
m(){this.a8()
this.Np()},
ni(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.yg}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.d_(0)
break}}}
B.aVo.prototype={}
B.a5V.prototype={
bkt(){var x=this
x.CW=$.It().gawK().Z1(new B.bkr(x),!1,new B.bks(x))
x.cx=$.It().gaEe().le(new B.bkt(x))
x.cy=$.It().gaFk().le(new B.bku(x))},
b9T(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.btm(!1,w.r===C.jB?C.jB:C.ac2))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.yb(C.yf,A.ya(null,null,C.yf.gev(0))))
if(s.a.e){x=1
break}r=C.BK
q=new B.bDq(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bkt()
x=7
return A.d($.It().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.su(0,s.a.btI(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tJ){o=m
if(!s.db)s.su(0,s.a.btK(C.BK,o,!0,!1,C.aW,C.jB,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
d_(d){var x=0,w=A.n(y.H),v=this
var $async$d_=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9T()?2:3
break
case 2:x=4
return A.d($.It().d_(0),$async$d_)
case 4:case 3:return A.l(null,w)}})
return A.m($async$d_,w)},
tP(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tP=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ai(A.yb(C.a2_,A.ya(null,null,C.a2_.gev(0))))
if(u.db)A.ai(A.yb(C.yf,A.ya(null,null,C.yf.gev(0))))
if(!t.e){x=1
break}if(t.r===C.jB){x=1
break}x=3
return A.d($.It().tP(),$async$tP)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tP,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.It().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.yc.prototype={
N1(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.yc(w,v,f,u,t,s,r,k==null?x.w:k)},
btm(d,e){var x=null
return this.N1(x,x,x,x,d,x,e,x)},
btI(d,e,f,g,h,i){return this.N1(d,e,null,f,g,h,i,null)},
btK(d,e,f,g,h,i,j){return this.N1(null,d,e,f,g,h,i,j)},
bt6(d){var x=null
return this.N1(x,x,x,x,x,x,x,d)},
bt0(d){var x=null
return this.N1(x,x,x,x,x,x,d,x)}}
B.aAm.prototype={
t(d){var x=null,w=A.a([D.bLd],y.p)
w.push(A.f(C.kc.gev(0),x,x,x,x,C.aaM,x,x))
return A.jH(A.c2(A.w(w,C.t,C.h,C.I),x,x),C.as,!0)}}
B.bDq.prototype={
a_E(){var x,w,v=this,u=A.H(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,u>")
x=A.V(new A.am(x,new B.bDr(),w),w.i("aP.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mQ)","Yd(K,tJ,e?)","cp(K,yc,e?)","e(K,yc,e?)","~(O,cj)"])
B.cQA.prototype={
$1(d){return new H.FX(I.yD,d,this.a)},
$S:1447}
B.cQx.prototype={
$1(d){return this.a.$0()},
$S:143}
B.cQy.prototype={
$1(d){return this.a.$0()},
$S:143}
B.cQz.prototype={
$1(d){return this.a.$0()},
$S:143}
B.b7u.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:119}
B.cdM.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.dj(C.e5,new B.cdL(x))},
$S:0}
B.cdL.prototype={
$0(){return this.a.DD(!0)},
$S:0}
B.cdI.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cdK.prototype={
$1(d){var x=this.a
return x.p(new B.cdJ(x,d))},
$S:11}
B.cdJ.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ck7.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ck8.prototype={
$1(d){if(d===1)this.a.Re()},
$S:11}
B.bWX.prototype={
$0(){return A.hP(this.a,!1)},
$S:0}
B.bJE.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJD())},
$S:53}
B.bJD.prototype={
$0(){},
$S:0}
B.bJC.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dj(v)
u.z=v>3e7?x:C.m3}},
$S:0}
B.cv1.prototype={
$3(d,e,f){return D.com},
$S:z+3}
B.cv0.prototype={
$2(d,e){var x=null,w=this.a.gL7().x
w===$&&A.b()
return A.c8(x,A.x(x,x,C.p,C.nJ,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:236}
B.cv2.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jB)return C.a8
x=t===C.ac3
t=x?C.dO:C.eN
w=A.a4(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asw,A.bs(u,!0,u,A.fx(!1,u,!0,A.x(u,A.G(A.a([D.aAP,A.x(u,A.f(v,u,u,u,u,A.aJ(u,u,x?C.dQ:C.ca,u,u,u,u,u,u,u,u,12,u,u,C.D,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.p,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dT,u,u,u)],y.p),C.t,C.h,C.j,0,u),C.p,u,C.iX,E.Le,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbFd(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.cdk.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apF}x=e.c
if(x!=null){w=new B.aAm(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jp(new B.cdj(this.a,e))},
$S:z+5}
B.cdj.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b9y(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qD(A.GF(A.tk(C.H,A.aB($.It().awP(),x.b,x.a),C.p,C.bf),new A.ah(v,u)),C.x,null)
return w},
$S:99}
B.bkr.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1448}
B.bks.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xk(d)},
$S:76}
B.bkt.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bt0(d))},
$S:1449}
B.bku.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bt6(d))},
$S:75}
B.bDr.prototype={
$1(d){return d.c},
$S:1450};(function aliases(){var x=B.alX.prototype
x.aR4=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.agn.prototype,"gDC",0,0,null,["$1$announce","$0"],["DD","kk"],1,0,0)
w(B.ah4.prototype,"gDC","kk",0)
w(B.acE.prototype,"gDC","kk",0)
v(B.ahZ.prototype,"gbaG","Eb",2)
u(B,"dU6","dBN",6)
var t
w(t=B.a5V.prototype,"gbFd","tP",0)
w(t,"geJ","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.axq,B.UU,B.yc,B.bDq])
v(A.bA,[B.cQA,B.cQx,B.cQy,B.cQz,B.b7u,B.cdK,B.ck8,B.bJE,B.cv1,B.cv2,B.cdk,B.bkr,B.bks,B.bkt,B.bku,B.bDr])
u(B.JU,A.eT)
v(A.I,[B.agm,B.ah3,B.VS,B.a5S])
v(A.Z,[B.aVq,B.aVv,B.aVz,B.aVo])
u(B.agn,B.aVq)
v(A.bQ,[B.cdM,B.cdL,B.cdI,B.cdJ,B.ck7,B.bWX,B.bJD,B.bJC])
u(B.ah4,B.aVv)
v(A.F,[B.aet,B.aft,B.aiV,B.akA,B.aki,B.aIg,B.Yd,B.aAm])
u(B.acD,A.dI)
u(B.aV4,A.dB)
u(B.acE,B.aV4)
u(B.alX,B.aVz)
u(B.ahZ,B.alX)
v(A.cA,[B.cv0,B.cdj])
u(B.aGI,A.va)
u(B.arj,A.fs)
u(B.aLk,B.aVo)
u(B.a5V,A.d8)
x(B.aV4,A.ew)
x(B.aVq,A.ew)
x(B.aVv,A.ew)
x(B.aVz,A.ew)
w(B.alX,A.i1)
x(B.aVo,A.ew)})()
A.bC(b.typeUniverse,JSON.parse('{"agm":{"I":[],"e":[],"h":[]},"ah3":{"I":[],"e":[],"h":[]},"acD":{"I":[],"e":[],"h":[]},"JU":{"I":[],"e":[],"h":[]},"agn":{"Z":["agm"],"ew":[]},"ah4":{"Z":["ah3"],"ew":[]},"aet":{"F":[],"e":[],"h":[]},"aft":{"F":[],"e":[],"h":[]},"aiV":{"F":[],"e":[],"h":[]},"akA":{"F":[],"e":[],"h":[]},"aki":{"F":[],"e":[],"h":[]},"aIg":{"F":[],"e":[],"h":[]},"acE":{"Z":["acD"],"ew":[]},"VS":{"I":[],"e":[],"h":[]},"Yd":{"F":[],"e":[],"h":[]},"ahZ":{"Z":["VS"],"ew":[]},"aGI":{"b_":[]},"a5S":{"I":[],"e":[],"h":[]},"aLk":{"Z":["a5S"],"ew":[]},"a5V":{"d8":["yc"],"b_":[]},"aAm":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cM"),r:x("E<~>"),k:x("r<kO>"),x:x("r<ey>"),G:x("r<UU>"),v:x("r<fY>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a5<@,@>"),w:x("dE"),Y:x("UU"),N:x("c"),n:x("jy<yc>"),J:x("lz<mQ>"),q:x("di"),z:x("@"),t:x("t<UU>?"),g:x("t<@>?"),X:x("O?"),u:x("axq?"),E:x("rF?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeQ=new A.lh("Hoje",22,null)
D.aeT=new A.lh("D\xe1 entrada em",22,null)
D.c7r=new A.P(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdO=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c7r,C.a4,null,null,null,null,null,null)
D.bLB=new A.N(C.ix,D.cdO,null)
D.ak7=new A.eq(C.H,null,null,D.bLB,null)
D.apE=new A.lP(C.ca,!0,D.ak7,null)
D.apF=new A.lP(C.as,!0,null,null)
D.ar4=new B.arj(0,0,"noDuplicates")
D.ar5=new B.arj(1,1,"normal")
D.v9=new A.k_(0.5,0.5,null,null,C.bi,null)
D.asw=new A.Y(0,14,0,0)
D.cjE=new A.D("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.aAP=new A.bt(1,C.ak,D.cjE,null)
D.aEu=new A.aY(C.l2,22,C.y,null,null,null)
D.cqb=new B.aft("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bRi=new B.VS(420,!0,null,null)
D.bge=x([D.cqb,C.V,D.bRi],y.p)
D.bt1=x([C.u7],y.k)
D.aJf=new A.ey("O meu QR",0)
D.QD=new A.ey("Scannear",0)
D.bxY=x([D.aJf,D.QD],y.x)
D.aJc=new A.ey("Cobrar",0)
D.byy=x([D.QD,D.aJc],y.x)
D.ctG=x([],y.k)
D.bA2=x([],y.G)
D.bK6=new A.M(16,2)
D.aDc=new A.b5(57911,"MaterialIcons",null,!1)
D.aDB=new A.aY(D.aDc,null,C.u,null,null,null)
D.bLd=new A.N(C.NS,D.aDB,null)
D.cg6=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bLv=new A.N(C.qG,D.cg6,null)
D.ckx=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bLX=new A.N(C.cH,D.ckx,null)
D.cdW=new A.D("Entrada",null,C.hN,null,null,null,null,null,null,null)
D.bM6=new A.N(E.On,D.cdW,null)
D.cpb=new B.aGI(null)
D.aqE=new A.ta(D.cpb,null,C.aW,null,null)
D.bQG=new A.eB(0,0,0,0,null,null,D.aqE,null)
D.bSd=new A.T("Bilhete",!1)
D.bSJ=new A.T("Organizas",!1)
D.bTv=new A.T("Por entrar",!1)
D.bTX=new A.T("Sem bilhete pago",!1)
D.cc3=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c0f=new A.bJ(D.cc3,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c4Z=new A.P(!0,C.y,null,null,null,null,20,C.D,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8q=new A.P(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cJ,null,null)
D.caX=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.cik=new A.D("Sem liga\xe7\xe3o",null,C.J,null,null,null,null,null,null,null)
D.ciK=new A.D("\xc0 procura de um QR\u2026",null,C.ie,null,null,null,null,null,null,null)
D.ckh=new A.D("Um QR para todos os eventos",null,C.J,null,null,null,null,null,null,null)
D.co7=new B.acD(null)
D.com=new B.Yd(null)
D.cqc=new B.aft("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.crm=new B.agm(null)
D.crC=new B.ah3(null)
D.csX=new B.aki("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["jdfdtmoe0xpKtZkxSH0Po9afAV4="]=a.current})($__dart_deferred_initializers__);