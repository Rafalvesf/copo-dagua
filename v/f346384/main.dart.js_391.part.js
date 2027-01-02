((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
aWq(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$aWq=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.QT(),$async$aWq)
case 6:t=e
$.cOn=B.du(J.i(t,"platform_commission_percentage"))
$.d5B=B.b8g(J.i(t,"organizer_fee_tiers"),$.cOn)
s=J.i(t,"partner_fee_tiers")
r=new A.cKi()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bg(s,y.f),m=B.v(n),n=new B.ab(n,n.gA(n),m.i("ab<W.E>")),m=m.i("W.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.o(r.$1(B.du(J.i(p,"pct"))))+"% acima":B.o(r.$1(B.du(J.i(p,"pct"))))+"% at\xe9 "+B.aI(B.du(J.i(p,"up_to")),!1)
J.ba(q,l)}$.cOo=J.lI(q,", ")}else{k=B.az(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cOo=o>0?B.o(r.$1(o))+"%":""}v=1
x=5
break
case 3:v=2
i=u.pop()
x=5
break
case 2:x=1
break
case 5:return B.l(null,w)
case 1:return B.k(u.at(-1),w)}})
return B.m($async$aWq,w)},
deu(d,e,f,g){return new A.pT(g,e,d,f)},
dk2(d){var x
if(typeof d=="number")x=d
else{x=B.fi(B.o(d))
if(x==null)x=0}return x},
diV(d){var x
if(d==null)x=null
else{x=B.cQ(B.o(d))
x=x==null?null:x.cY()}return x},
d4A(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.B(J.cK(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a6(B.a([v,D.f.B(J.cK(x==null?"":x))],y.s),new A.cJ2(),y.U).Z(0," & ")
return x.length===0?"Cliente":x},
diy(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.G(g,y.a)
for(x=J.c0(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.a0(J.i(v,"id")),v)}u=new A.cIo(a2)
t=new A.cIp()
w=B.a([],y.P)
for(v=J.c0(a1),s=v.gW(a1);s.q();)w.push(new A.cIn(f,s.gD(s),a2,d,t).$0())
r=B.G(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a7(f)
if(J.p(v.h(f,i),"paid")){q=B.a0(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fi(B.o(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a7(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=F.cMB(p,J.cK(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cQ(B.o(m))
m=m==null?h:m.cY()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cK(l==null?"":l)
k=C.bHs.h(0,s.h(v,i))
if(k==null)k=B.o(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fi(B.o(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.yv(o,p,n,m,l,k,j,v==null?0:v))}return A.deu(g,d,w,e)},
cKi:function cKi(){},
yv:function yv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ri:function ri(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
pT:function pT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bvb:function bvb(){},
bvc:function bvc(){},
bv5:function bv5(){},
bv9:function bv9(){},
bva:function bva(){},
bv4:function bv4(){},
bv7:function bv7(){},
bv8:function bv8(){},
bv6:function bv6(){},
cJ2:function cJ2(){},
cIo:function cIo(d){this.a=d},
cIp:function cIp(){},
cIn:function cIn(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h}},C
J=c[1]
B=c[0]
D=c[2]
F=c[156]
E=c[166]
A=a.updateHolder(c[137],A)
C=c[193]
A.yv.prototype={
gFO(){var x=this.r-this.w
return x<0?0:x}}
A.ri.prototype={
gbyO(){return this.e==="Pago"},
gpY(d){var x=this.z
return x>0?x:this.f}}
A.pT.prototype={
gaCv(){var x=this.d
return new B.a6(x,new A.bvb(),B.a8(x).i("a6<1>")).cg(0,0,new A.bvc())},
gaza(){return D.e.cg(this.c,0,new A.bv5())},
gaCw(){var x=this.d
return new B.a6(x,new A.bv9(),B.a8(x).i("a6<1>")).cg(0,0,new A.bva())},
gazb(){return D.e.cg(this.c,0,new A.bv4())},
gbBX(){var x=this.d
return new B.a6(x,new A.bv7(),B.a8(x).i("a6<1>")).cg(0,0,new A.bv8())},
gazq(){return D.e.cg(C.Fz,0,new A.bv6())}}
var z=a.updateTypes(["C(ri)","U(U,ri)","U(U,yv)","U(U,dev)","ri()"])
A.cKi.prototype={
$1(d){return D.l.aE(d,1)===0?D.l.a5(d,0):D.l.a5(d,1)},
$S:191}
A.bvb.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvc.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bv5.prototype={
$2(d,e){return d+e.gFO()},
$S:z+2}
A.bv9.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bva.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.lf(x,w>0?w:x))},
$S:z+1}
A.bv4.prototype={
$2(d,e){var x=e.gFO()
return d+(x+E.lf(x,e.r))},
$S:z+2}
A.bv7.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bv8.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.lf(x,w>0?w:x)},
$S:z+1}
A.bv6.prototype={
$2(d,e){return D.l.al(d,e.ga8r())},
$S:z+3}
A.cJ2.prototype={
$1(d){return d.length!==0},
$S:6}
A.cIo.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.d4A(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cK(x==null?"Parceiro":x)}return x},
$S:512}
A.cIp.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cK(x==null?"":x)},
$S:512}
A.cIn.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d4A(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cK(k)
k=l?p:J.i(m,"booking_number")
k=F.cMB(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bHZ.h(0,n.h(o,"type"))
if(v==null)v=B.o(n.h(o,"type"))
u=C.bI9.h(0,n.h(o,"status"))
if(u==null)u=B.o(n.h(o,"status"))
t=A.dk2(n.h(o,"amount"))
s=A.diV(n.h(o,"paid_at"))
r=A.diV(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cK(o==null?"":o)
n=q.e.$1(m)
return new A.ri(k,w,j,v,u,t,s,r,o,n,A.dk2(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.cKi,A.bvb,A.bv9,A.bv7,A.cJ2,A.cIo,A.cIp])
x(B.O,[A.yv,A.ri,A.pT])
x(B.cz,[A.bvc,A.bv5,A.bva,A.bv4,A.bv8,A.bv6])
w(A.cIn,B.bR)})()
var y=(function rtii(){var x=B.A
return{w:x("c1<c,c>"),b:x("r<yv>"),P:x("r<ri>"),s:x("r<c>"),j:x("t<@>"),a:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),U:x("a6<c>"),i:x("U"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bAf=x([],B.A("r<dZW>"))
C.Fz=x([],B.A("r<dev>"))
C.bK4={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bHs=new B.c1(C.bK4,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bJF={deposit:0,final_payment:1,guest_share:2}
C.bHZ=new B.c1(C.bJF,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bJV={paid:0,pending:1,failed:2,refunded:3}
C.bI9=new B.c1(C.bJV,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["TGhIlG98S/azWlVLDHOxjhQYHi4="]=a.current})($__dart_deferred_initializers__);