((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dEY(d){var x,w,v=A.b5("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).ly(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aK5(w,x)},
cE4(){var x=0,w=A.m(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cE4=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hR("partner_today",y.z),$async$cE4)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.h(s,"bookings"))
o=J.al(o==null?C.ai:o)
while(o.q()){q=o.gC(o)
if(p.b(q)){n=J.h(q,"event")
n=A.o(n==null?"Evento":n)
m=A.x(J.h(q,"booking_number"))
l=A.ax(J.h(q,"people"))
l=l==null?null:C.l.G(l)
k=A.ax(J.h(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bf(r,new A.aKx([k,n,m,l]))}}p=A.ax(J.h(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.ax(J.h(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.atz(r,p,o)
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cE4,w)},
atz:function atz(d,e,f){this.a=d
this.b=e
this.c=f},
dnp(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a4(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cK(A.o(x==null?"":x))
w=A.x(j.h(d,"location"))
v=J.n(j.h(d,"role"),"organizer")
u=J.n(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.x(J.h(i,"status")):k
if(s){s=A.ax(J.h(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.ax(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cK(A.o(p==null?"":p))
p=p==null?k:p.cQ()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.al(j==null?C.ai:j)
while(j.q()){n=j.gC(j)
if(t.b(n)&&A.cK(A.o(J.h(n,"at")))!=null){m=J.a4(n)
l=m.h(n,"partner")
l=A.o(l==null?"Parceiro":l)
o.push(new A.aJU(A.d5(A.o(m.h(n,"at"))).cQ(),l))}}return new B.SQ(h,g,x,w,v,u,r,s,q,p,o)},
cE2(){var x=0,w=A.m(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cE2=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hR("my_entries",y.z),$async$cE2)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.al(s),o=y.f;p.q();){q=p.gC(p)
if(o.b(q))J.bf(r,B.dnp(q))}v=r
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cE2,w)},
dEf(d){var x,w,v="public",u=$.P().b
u===$&&A.b()
x=u.gbq().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cFe(w)
u=u.ch
u===$&&A.b()
return u.Lr(0,"entries-"+w,C.y9).Nk(new B.cFb(d),C.Gy,x.$1("user_id"),v,"event_checkins").Nk(new B.cFc(d),C.Gy,x.$1("user_id"),v,"booking_arrivals").Nk(new B.cFd(d),C.Gz,x.$1("buyer_id"),v,"event_tickets").P5(0)},
SQ:function SQ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cFe:function cFe(d){this.a=d},
cFb:function cFb(d){this.a=d},
cFc:function cFc(d){this.a=d},
cFd:function cFd(d){this.a=d},
dkg(){return new B.IB(null)},
d7e(d){return C.f.aM(C.j.j(A.h9(d)),2,"0")+":"+C.f.aM(C.j.j(A.h1(d)),2,"0")},
IB:function IB(d){this.a=d},
b1T:function b1T(){},
ady:function ady(d){this.a=d},
adz:function adz(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
c4D:function c4D(d){this.a=d},
c4C:function c4C(d){this.a=d},
c4z:function c4z(d,e){this.a=d
this.b=e},
c4B:function c4B(d){this.a=d},
c4A:function c4A(d,e){this.a=d
this.b=e},
aec:function aec(d){this.a=d},
aed:function aed(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cav:function cav(d,e){this.a=d
this.b=e},
caw:function caw(d){this.a=d},
abO:function abO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bOQ:function bOQ(d){this.a=d},
acJ:function acJ(d,e){this.c=d
this.a=e},
ag0:function ag0(d,e){this.c=d
this.a=e},
ahF:function ahF(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ahn:function ahn(d,e,f){this.c=d
this.d=e
this.a=f},
aDM:function aDM(d,e){this.c=d
this.a=e},
aa6:function aa6(d){this.a=d},
aa7:function aa7(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bBJ:function bBJ(d){this.a=d},
bBI:function bBI(){},
bBH:function bBH(d,e){this.a=d
this.b=e},
aQb:function aQb(){},
aQx:function aQx(){},
aQC:function aQC(){},
TN:function TN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
af4:function af4(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.e7$=e
_.bA$=f
_.c=_.a=null},
ckJ:function ckJ(){},
ckI:function ckI(d,e){this.a=d
this.b=e},
ckK:function ckK(d){this.a=d},
W_:function W_(d){this.a=d},
aCe:function aCe(d){this.a=d},
aQG:function aQG(){},
aj1:function aj1(){},
ao6:function ao6(d,e,f){this.c=d
this.a=e
this.b=f},
dnf(d,e){},
a3C:function a3C(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aGI:function aGI(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
c4b:function c4b(d){this.a=d},
c4a:function c4a(d,e){this.a=d
this.b=e},
aQv:function aQv(){},
dnc(d,e){var x=null,w=d===D.apK?250:0
return new B.a3F(d,w,e,new A.l7(x,x,y.J),new B.xh(x,C.B4,x,!1,!1,C.aU,C.jm,1),$.a8())},
a3F:function a3F(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.W$=0
_.U$=i
_.b9$=_.aZ$=0},
be8:function be8(d){this.a=d},
be9:function be9(d){this.a=d},
bea:function bea(d){this.a=d},
beb:function beb(d){this.a=d},
xh:function xh(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
awq:function awq(d){this.a=d},
bw_:function bw_(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bw0:function bw0(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[266]
B=a.updateHolder(c[13],B)
D=c[263]
G=c[82]
E=c[269]
H=c[265]
I=c[119]
K=c[218]
L=c[267]
M=c[264]
N=c[268]
B.atz.prototype={}
B.SQ.prototype={}
B.IB.prototype={
b8(d,e){var x=y.E
return e.F(A.cH($.b8(),new B.b1T(),y.D,x),x)===C.dr?D.co6:D.cnS}}
B.ady.prototype={
R(){return new B.adz()}}
B.adz.prototype={
ad(){var x=this
x.aq()
$.ay.cY$.push(x)
x.k_()
x.r=B.dEf(new B.c4D(x))},
m(){var x,w,v=this
$.ay.iD(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.xy(x)}v.a7()},
nz(d){if(d===C.eH)this.k_()},
CC(d){return this.b4T(d)},
k_(){return this.CC(!1)},
b4T(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o
var $async$CC=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:p=A.L(y.N,y.Y)
o=u.e
o=J.al(o==null?D.bz0:o)
while(o.q()){t=o.gC(o)
p.k(0,t.a,t)}x=3
return A.d(B.cE2(),$async$CC)
case 3:s=f
if(u.c==null){x=1
break}u.n(new B.c4z(u,s))
if(!d||s==null){x=1
break}for(o=J.al(s);o.q();){t=o.gC(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga8(t).b:null}if(q!=null){p=u.c.P(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a2(new A.bK(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.k(v,w)}})
return A.l($async$CC,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gCB(),n=q.d,m=n?1:0
if(n)n=D.bey
else{n=y.p
x=A.a([D.cl0,C.jb,D.adE,C.aB],n)
w=p==null
if(w&&!q.f)x.push(M.a8i)
else if(w)x.push(new B.ag0(o,null))
else if(J.du(p))x.push(D.bJD)
else{w=A.a([],n)
for(v=A.d0(p,0,y.Y),u=J.al(v.a),t=v.b,v=new A.b9(u,t,A.t(v).i("b9<1>"));v.q();){s=v.c
s=s>=0?new A.S(t+s,u.gC(u)):A.ai(A.bD())
r=A.a([],n)
if(s.a>0)r.push(D.uw)
r.push(new B.aDM(s.b,null))
C.e.p(w,r)}C.e.p(x,w)}n=x}return new B.abO(o,D.bwf,m,new B.c4B(q),n,null)}}
B.aec.prototype={
R(){return new B.aed()}}
B.aed.prototype={
ad(){this.aq()
$.ay.cY$.push(this)
this.k_()},
m(){$.ay.iD(this)
this.a7()},
nz(d){if(d===C.eH)this.k_()},
k_(){var x=0,w=A.m(y.H),v,u=this,t
var $async$k_=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cE4(),$async$k_)
case 3:t=e
if(u.c==null){x=1
break}u.n(new B.cav(u,t))
case 1:return A.k(v,w)}})
return A.l($async$k_,w)},
PQ(){var x=0,w=A.m(y.H),v=this,u
var $async$PQ=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ab(u).af("/cobrar",null,y.X),$async$PQ)
case 2:if(v.c!=null)v.k_()
return A.k(null,w)}})
return A.l($async$PQ,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gCB(),k=y.p,j=A.a([D.cmO,C.V,new B.TN(290,!1,l,n),C.jb,D.adC,C.aB],k),i=m==null
if(i&&!o.e)j.push(H.a8f)
else if(i)j.push(new B.ag0(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bK4)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.o(q)+" pessoas")
r=C.e.a3(r,", ")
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
t=p}C.e.p(i,A.a([D.uw,new B.ahF(s,r,t,q>0,n,n)],k))}i.push(D.uw)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ahF("Cobrado hoje",k,n,!1,G.cDr(m.b),n))
i.push(D.uw)
C.e.p(j,i)}return new B.abO(l,D.bwQ,0,new B.caw(o),j,n)}}
B.abO.prototype={
t(d){var x=this,w=null,v=A.aM(d,C.b2,y.w).w
return A.cN(w,C.bu,A.bE(!0,A.F5(A.d6(A.a([new A.N(C.ia,new A.dm(C.bi,w,w,A.kj(C.fg,!1,new B.bOQ(d),"Voltar"),w),w),D.bKe,C.ad,A.a3b(x.f,x.e,x.d),C.bm,new A.N(C.bw,A.v(x.r,C.E,C.h,C.k),w)],y.p),w,new A.Y(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a_,!1),!0,w)}}
B.acJ.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.L,x,x)}}
B.ag0.prototype={
t(d){var x=null
return new A.N(C.qa,A.v(A.a([D.c8j,new A.ak(A.cO(C.t4,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ahF.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.a5,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.L,w,w))
v=A.a([A.W(A.v(u,C.G,C.h,C.k),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.az:C.y
v.push(A.w(w,A.f(u,w,w,w,w,C.yY,w,w),C.r,t,w,w,w,w,w,C.dI,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.a5,w,w))
return new A.N(C.cp,A.D(v,C.u,C.h,C.k,0,w),w)}}
B.ahn.prototype={
t(d){var x=null,w=this.d?$.az:C.y
return A.w(x,A.f(this.c,x,x,x,x,C.yY,x,x),C.r,w,x,x,x,x,x,C.dI,x,x,x)}}
B.aDM.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.ch[A.dV(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.o(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a3(k,", ")
k=m.z
t=k.length===0?n:C.e.ga8(k)
k=m.y
if(k!=null)s=new A.S("Entrou \xe0s "+B.d7e(k),!0)
else if(t!=null){k=new A.S("Chegou \xe0s "+B.d7e(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bRX
else if(x)k=D.bQN
else k=m.f?D.bQg:D.bRw
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.w(C.H,j?D.aD_:A.v(A.a([A.f(""+A.av(l),n,n,n,n,D.c2t,n,n),C.aO,A.f(C.b9[A.an(l)-1].toUpperCase(),n,n,n,n,F.t1,n,n)],y.p),C.u,C.h,C.I),C.r,C.am,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.a5,n,n)],x)
if(u.length!==0)w.push(new A.N(L.Cp,A.f(u,n,n,n,n,C.L,n,n),n))
return new A.N(C.ek,A.D(A.a([k,C.dl,A.W(A.v(w,C.G,C.h,C.k),1),C.af,new B.ahn(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.aa6.prototype={
R(){return new B.aa7(new A.aa(Date.now(),0,!1),C.nu)}}
B.aa7.prototype={
ad(){var x=this
x.aq()
$.ay.cY$.push(x)
x.k_()
x.as=A.r3(C.hB,new B.bBJ(x))},
m(){var x,w=this
$.ay.iD(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a7()},
nz(d){var x
if(d===C.eH)this.k_()
else if(d===C.mY){x=this.Q
if(x!=null)x.aL(0)}},
k_(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$k_=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aSz(),$async$k_)
case 3:t=e
if(u.c==null){x=1
break}u.n(new B.bBH(u,t))
s=t==null?null:t.b
if(s==null)s=C.lE
u.Q=A.dt(s,u.gCB())
case 1:return A.k(v,w)}})
return A.l($async$k_,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gS().F($.b8(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c7(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eG(C.j.aK(x,1000)/1000)
u=C.l.ae(C.j.aK(x,1000)/C.j.aK(q.z.a,1000),0,1)
t=C.l.ae(A.aM(d,C.dd,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.D(A.a([new A.cb(x,52,s,!1,!0,p),C.ag,A.W(A.v(A.a([A.f(w,1,C.R,p,p,C.c9,p,p),D.chj],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.auE(C.t,A.jI("/q/"+n.a),C.y_,C.y0,C.a_,"C\xf3digo QR da conta",t)
else x=q.x?A.AR(0,t,0,t):A.bS(A.v(A.a([C.aDa,C.aB,D.cfr,new A.ak(A.cO(C.t4,p,p,q.gCB(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bm,A.bS(A.aB(x,t,t),p,p)],r)
if(m)C.e.p(x,A.a([C.bI,A.w(C.bi,A.apE(C.H,A.w(p,p,C.r,C.ua,p,p,p,p,p,p,p,p,p),p,u),C.r,C.bd,p,p,p,4,p,p,p,p,p),C.M,A.D(A.a([A.W(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c5O,p,p),1),D.cpo],r),C.u,C.h,C.k,0,p)],r))
return A.v(x,C.E,C.h,C.k)}}
B.aQb.prototype={}
B.aQx.prototype={}
B.aQC.prototype={}
B.TN.prototype={
R(){return new B.af4(B.dnc(D.apJ,D.brl),null,null)}}
B.af4.prototype={
gJT(){var x,w=this,v=w.e
if(v===$){x=A.cp(null,N.MF,null,null,w)
w.e!==$&&A.aV()
w.e=x
v=x}return v},
ad(){this.aq()
$.ay.cY$.push(this)},
bU(){var x,w,v=this
v.dD()
x=v.c
x.toString
if(A.aM(x,null,y.w).w.ax)v.gJT().cR(0)
else{x=v.gJT()
w=x.r
if(!(w!=null&&w.a!=null))x.aB0(0,!0)}},
nz(d){if(this.f)return
if(d===C.eH)this.d.jE(0)
else if(d===C.mY)this.d.cR(0)},
m(){var x=this
$.ay.iD(x)
x.gJT().m()
x.d.m()
x.aNF()},
Dc(d){return this.b6J(d)},
b6J(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Dc=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dEY(t)
if(p==null){s=u.c.P(y.q).f
s.Xa()
s.a2(D.bYY)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cR(0),$async$Dc)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ab(r).af(m,null,y.X),$async$Dc)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jE(0),$async$Dc)
case 5:case 1:return A.k(v,w)}})
return A.l($async$Dc,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a3(16),s=x.d,r=y.p,q=A.bS(A.aB(A.bF(C.at,A.a([D.bON,A.eP(x.gJT(),new B.ckI(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a3(999)
r=A.a([A.i5(t,A.aB(A.bF(C.at,A.a([C.iM,new B.a3C(s,x.gb6I(),new B.ckJ(),w),q,A.c8(16,A.bS(A.w(w,D.cfO,C.r,w,w,new A.Q(C.t,w,A.aR(C.bd,1),p,w,w,C.z),w,w,w,C.dI,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dN,w),v,w))],r)
if(x.a.d)r.push(new A.jg(s,new B.ckK(x),w,w,y.n))
return A.v(r,C.E,C.h,C.k)}}
B.W_.prototype={
t(d){return D.aoo}}
B.aCe.prototype={
aW(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aA(),m=A.b4()
m.r=C.t.gu(0)
m.b=C.bK
m.c=4
m.d=C.jf
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cB(n,C.aN,o,o,A.a([],v))
u.am(new A.eZ(2,44))
u.am(new A.cR(2,16))
u.zH(D.bIg,C.kT)
u.am(new A.cR(44,2))
d.dz(u,m)
u=new A.cB(n,C.aN,o,o,A.a([],v))
t=x-44
u.am(new A.eZ(t,2))
s=x-16
u.am(new A.cR(s,2))
r=x-2
u.zH(new A.J(r,16),C.kT)
u.am(new A.cR(r,44))
d.dz(u,m)
u=new A.cB(n,C.aN,o,o,A.a([],v))
q=w-44
u.am(new A.eZ(r,q))
p=w-16
u.am(new A.cR(r,p))
r=w-2
u.zH(new A.J(s,r),C.kT)
u.am(new A.cR(t,r))
d.dz(u,m)
v=new A.cB(n,C.aN,o,o,A.a([],v))
v.am(new A.eZ(44,r))
v.am(new A.cR(16,r))
v.zH(new A.J(2,p),C.kT)
v.am(new A.cR(2,q))
d.dz(v,m)},
dX(d){return!1}}
B.aQG.prototype={}
B.aj1.prototype={
m(){var x=this,w=x.bA$
if(w!=null)w.a_(0,x.gfU())
x.bA$=null
x.a7()},
bP(){this.cp()
this.cJ()
this.fV()}}
B.ao6.prototype={
K(){return"DetectionSpeed."+this.b}}
B.a3C.prototype={
R(){return new B.aGI()}}
B.aGI.prototype={
b5F(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jg(x,new B.c4b(this),null,null,y.n)},
Xj(){var x=0,w=A.m(y.H),v=this,u,t,s
var $async$Xj=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.h4(t,A.t(t).i("h4<1>")).Xw(s.d,!1,B.dEz())
x=2
return A.d(u.jE(0),$async$Xj)
case 2:return A.k(null,w)}})
return A.l($async$Xj,w)},
M2(){var x=0,w=A.m(y.H),v=this,u
var $async$M2=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.fk(u,y.H),$async$M2)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cR(0),$async$M2)
case 3:v.a.toString
return A.k(null,w)}})
return A.l($async$M2,w)},
ad(){var x,w=this
w.aq()
x=w.a.c
w.d!==$&&A.by()
w.d=x
w.Xj()},
m(){this.a7()
this.M2()},
nz(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xA}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jE(0)
break
case 2:w.cR(0)
break}}}
B.aQv.prototype={}
B.a3F.prototype={
bgb(){var x=this
x.CW=$.He().gau0().Xw(new B.be8(x),!1,new B.be9(x))
x.cx=$.He().gaBv().nU(new B.bea(x))
x.cy=$.He().gaCy().nU(new B.beb(x))},
b5W(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.box(!1,w.r===C.jm?C.jm:C.aaV))
return!0},
jE(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jE=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.p(A.xg(C.xz,A.xf(null,null,C.xz.geJ(0))))
if(s.a.e){x=1
break}r=C.B4
q=new B.bw_(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bgb()
x=7
return A.d($.He().l4(0,q),$async$jE)
case 7:p=f
if(!s.db)s.su(0,s.a.boT(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.ad(l)
if(m instanceof A.t9){o=m
if(!s.db)s.su(0,s.a.boV(C.B4,o,!0,!1,C.aU,C.jm,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$jE,w)},
cR(d){var x=0,w=A.m(y.H),v=this
var $async$cR=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=v.b5W()?2:3
break
case 2:x=4
return A.d($.He().cR(0),$async$cR)
case 4:case 3:return A.k(null,w)}})
return A.l($async$cR,w)},
t0(){var x=0,w=A.m(y.H),v,u=this,t
var $async$t0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ai(A.xg(C.a0Z,A.xf(null,null,C.a0Z.geJ(0))))
if(u.db)A.ai(A.xg(C.xz,A.xf(null,null,C.xz.geJ(0))))
if(!t.e){x=1
break}if(t.r===C.jm){x=1
break}x=3
return A.d($.He().t0(),$async$t0)
case 3:case 1:return A.k(v,w)}})
return A.l($async$t0,w)},
m(){var x=0,w=A.m(y.H),v,u=this
var $async$m=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.bd(0)
u.h3()
x=3
return A.d($.He().m(),$async$m)
case 3:case 1:return A.k(v,w)}})
return A.l($async$m,w)}}
B.xh.prototype={
LH(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xh(w,v,f,u,t,s,r,k==null?x.w:k)},
boT(d,e,f,g,h,i){return this.LH(d,e,null,f,g,h,i,null)},
boV(d,e,f,g,h,i,j){return this.LH(null,d,e,f,g,h,i,j)},
boh(d){var x=null
return this.LH(x,x,x,x,x,x,x,d)},
bob(d){var x=null
return this.LH(x,x,x,x,x,x,d,x)},
box(d,e){var x=null
return this.LH(x,x,x,x,d,x,e,x)}}
B.awq.prototype={
t(d){var x=null,w=A.a([D.bJp],y.p)
w.push(A.f(C.jY.geJ(0),x,x,x,x,C.a9C,x,x))
return A.kx(A.bS(A.v(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bw_.prototype={
Z0(){var x,w,v=this,u=A.L(y.N,y.X)
u.k(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a7(x).i("at<1,u>")
x=A.a_(new A.at(x,new B.bw0(),w),w.i("aU.E"))
u.k(0,"formats",x)}u.k(0,"returnImage",!1)
u.k(0,"speed",v.c.c)
u.k(0,"timeout",v.d)
u.k(0,"torch",!1)
u.k(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["F<~>()","F<~>({announce:C})","F<~>(mf)","W_(K,t9,e?)","cj(K,xh,e?)","e(K,xh,e?)","~(O,co)"])
B.cFe.prototype={
$1(d){return new I.EP(K.xV,d,this.a)},
$S:1327}
B.cFb.prototype={
$1(d){return this.a.$0()},
$S:145}
B.cFc.prototype={
$1(d){return this.a.$0()},
$S:145}
B.cFd.prototype={
$1(d){return this.a.$0()},
$S:145}
B.b1T.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:136}
B.c4D.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.dt(C.ei,new B.c4C(x))},
$S:0}
B.c4C.prototype={
$0(){return this.a.CC(!0)},
$S:0}
B.c4z.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.c4B.prototype={
$1(d){var x=this.a
return x.n(new B.c4A(x,d))},
$S:11}
B.c4A.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cav.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.caw.prototype={
$1(d){if(d===1)this.a.PQ()},
$S:11}
B.bOQ.prototype={
$0(){return A.hT(this.a,!1)},
$S:0}
B.bBJ.prototype={
$1(d){var x=this.a
if(x.c!=null)x.n(new B.bBI())},
$S:60}
B.bBI.prototype={
$0(){},
$S:0}
B.bBH.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).e2(v)
u.z=v>3e7?x:C.nu}},
$S:0}
B.ckJ.prototype={
$3(d,e,f){return D.clb},
$S:z+3}
B.ckI.prototype={
$2(d,e){var x=null,w=this.a.gJT().x
w===$&&A.b()
return A.c8(x,A.w(x,x,C.r,C.ua,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:216}
B.ckK.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jm)return C.aa
x=t===C.aaW
t=x?C.dv:C.eu
w=A.a3(999)
v=x?"Ligada":"Desligada"
return new A.N(D.ar6,A.bm(u,!0,u,A.fq(!1,u,!0,A.w(u,A.D(A.a([D.azl,A.w(u,A.f(v,u,u,u,u,A.aI(u,u,x?C.dG:C.ca,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.Q(t,u,u,w,u,u,C.z),u,u,u,C.dI,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.r,u,C.kk,E.Kg,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbA6(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.c4b.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aop}x=e.c
if(x!=null){w=new B.awq(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.j7(new B.c4a(this.a,e))},
$S:z+5}
B.c4a.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b5F(u,e)
v.a.toString
x=u.f
v=A.ah(1/0,e.a,e.b)
u=A.ah(1/0,e.c,e.d)
w=A.q6(A.Fw(A.wM(C.H,A.aB($.He().au6(),x.b,x.a),C.r,C.bl),new A.af(v,u)),C.x,null)
return w},
$S:104}
B.be8.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.D(0,d)},
$S:1328}
B.be9.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.wy(d)},
$S:67}
B.bea.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bob(d))},
$S:1329}
B.beb.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.boh(d))},
$S:70}
B.bw0.prototype={
$1(d){return d.c},
$S:1330};(function aliases(){var x=B.aj1.prototype
x.aNF=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.adz.prototype,"gCB",0,0,null,["$1$announce","$0"],["CC","k_"],1,0,0)
w(B.aed.prototype,"gCB","k_",0)
w(B.aa7.prototype,"gCB","k_",0)
v(B.af4.prototype,"gb6I","Dc",2)
u(B,"dEz","dnf",6)
var t
w(t=B.a3F.prototype,"gbA6","t0",0)
w(t,"gey","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.atz,B.SQ,B.xh,B.bw_])
v(A.bA,[B.cFe,B.cFb,B.cFc,B.cFd,B.b1T,B.c4B,B.caw,B.bBJ,B.ckJ,B.ckK,B.c4b,B.be8,B.be9,B.bea,B.beb,B.bw0])
u(B.IB,A.eS)
v(A.G,[B.ady,B.aec,B.TN,B.a3C])
v(A.a0,[B.aQx,B.aQC,B.aQG,B.aQv])
u(B.adz,B.aQx)
v(A.bW,[B.c4D,B.c4C,B.c4z,B.c4A,B.cav,B.bOQ,B.bBI,B.bBH])
u(B.aed,B.aQC)
v(A.E,[B.abO,B.acJ,B.ag0,B.ahF,B.ahn,B.aDM,B.W_,B.awq])
u(B.aa6,A.dA)
u(B.aQb,A.dx)
u(B.aa7,B.aQb)
u(B.aj1,B.aQG)
u(B.af4,B.aj1)
v(A.cG,[B.ckI,B.c4a])
u(B.aCe,A.uq)
u(B.ao6,A.fj)
u(B.aGI,B.aQv)
u(B.a3F,A.d3)
x(B.aQb,A.eq)
x(B.aQx,A.eq)
x(B.aQC,A.eq)
x(B.aQG,A.eq)
w(B.aj1,A.hS)
x(B.aQv,A.eq)})()
A.bH(b.typeUniverse,JSON.parse('{"ady":{"G":[],"e":[]},"aec":{"G":[],"e":[]},"aa6":{"G":[],"e":[]},"IB":{"G":[],"e":[]},"adz":{"a0":["ady"],"eq":[]},"aed":{"a0":["aec"],"eq":[]},"abO":{"E":[],"e":[]},"acJ":{"E":[],"e":[]},"ag0":{"E":[],"e":[]},"ahF":{"E":[],"e":[]},"ahn":{"E":[],"e":[]},"aDM":{"E":[],"e":[]},"aa7":{"a0":["aa6"],"eq":[]},"TN":{"G":[],"e":[]},"W_":{"E":[],"e":[]},"af4":{"a0":["TN"],"eq":[]},"aCe":{"aQ":[]},"a3C":{"G":[],"e":[]},"aGI":{"a0":["a3C"],"eq":[]},"a3F":{"d3":["xh"],"aQ":[]},"awq":{"E":[],"e":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cF"),r:x("F<~>"),k:x("q<kw>"),x:x("q<hZ>"),G:x("q<SQ>"),v:x("q<fQ>"),S:x("q<+at,partner(aa,c)>"),I:x("q<+arrived,event,number,people(u,c,c?,u?)>"),s:x("q<c>"),p:x("q<e>"),j:x("r<@>"),f:x("a5<@,@>"),w:x("dC"),Y:x("SQ"),N:x("c"),n:x("jg<xh>"),J:x("l7<mf>"),q:x("dh"),z:x("@"),t:x("r<SQ>?"),g:x("r<@>?"),X:x("O?"),u:x("atz?"),E:x("tD?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.adC=new A.ro("Hoje",22,null)
D.adE=new A.ro("D\xe1 entrada em",22,null)
D.c4S=new A.M(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cb3=new A.B("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c4S,C.a4,null,null,null,null,null,null)
D.bJJ=new A.N(C.ic,D.cb3,null)
D.aiC=new A.ey(C.H,null,null,D.bJJ,null)
D.aoo=new A.n6(C.ca,!0,D.aiC,null)
D.aop=new A.n6(C.ao,!0,null,null)
D.apJ=new B.ao6(0,0,"noDuplicates")
D.apK=new B.ao6(1,1,"normal")
D.uw=new A.jN(0.5,0.5,null,null,C.bd,null)
D.ar6=new A.Y(0,14,0,0)
D.cgG=new A.B("Lanterna",null,C.bV,null,null,null,null,null,null,null)
D.azl=new A.bt(1,C.al,D.cgG,null)
D.aD_=new A.aT(C.kF,22,C.y,null,null,null)
D.cmN=new B.acJ("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bPp=new B.TN(420,!0,null,null)
D.bey=x([D.cmN,C.V,D.bPp],y.p)
D.brl=x([C.tB],y.k)
D.aHI=new A.hZ("O meu QR",0)
D.PG=new A.hZ("Scannear",0)
D.bwf=x([D.aHI,D.PG],y.x)
D.aHH=new A.hZ("Cobrar",0)
D.bwQ=x([D.PG,D.aHH],y.x)
D.cq3=x([],y.k)
D.bz0=x([],y.G)
D.bIg=new A.J(16,2)
D.aBO=new A.aZ(57911,"MaterialIcons",null,!1)
D.aCc=new A.aT(D.aBO,null,C.t,null,null,null)
D.bJp=new A.N(C.MR,D.aCc,null)
D.cdd=new A.B("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bV,null,null,null,null,null,null,null)
D.bJD=new A.N(C.qa,D.cdd,null)
D.chy=new A.B("Sem marca\xe7\xf5es para hoje.",null,C.bV,null,null,null,null,null,null,null)
D.bK4=new A.N(C.ek,D.chy,null)
D.cba=new A.B("Entrada",null,C.fT,null,null,null,null,null,null,null)
D.bKe=new A.N(E.Nn,D.cba,null)
D.clP=new B.aCe(null)
D.apk=new A.rB(D.clP,null,C.aU,null,null)
D.bON=new A.ew(0,0,0,0,null,null,D.apk,null)
D.bQg=new A.S("Bilhete",!1)
D.bQN=new A.S("Organizas",!1)
D.bRw=new A.S("Por entrar",!1)
D.bRX=new A.S("Sem bilhete pago",!1)
D.c9l=new A.B("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bYY=new A.bK(D.c9l,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c2t=new A.M(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5O=new A.M(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.dy,null,null)
D.c8j=new A.B("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bV,C.a4,null,null,null,null,null,null)
D.cfr=new A.B("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cfO=new A.B("\xc0 procura de um QR\u2026",null,C.ix,null,null,null,null,null,null,null)
D.chj=new A.B("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.cl0=new B.aa6(null)
D.clb=new B.W_(null)
D.cmO=new B.acJ("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cnS=new B.ady(null)
D.co6=new B.aec(null)
D.cpo=new B.ahn("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["atskh6x/byBWb1S7cyrmWLkTewk="]=a.current})($__dart_deferred_initializers__);