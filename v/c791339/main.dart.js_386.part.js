((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
aZc(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$aZc=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.RZ(),$async$aZc)
case 6:t=e
$.cVy=B.dA(J.i(t,"platform_commission_percentage"))
$.ddp=B.auh(J.i(t,"organizer_fee_tiers"),$.cVy)
n=J.i(t,"partner_fee_tiers")
m=B.az(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.auh(n,m==null?0:m)
m=B.az(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.az(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.az(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.ddq=n.aHe(new B.ew(D.Gx,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cRt()
if(y.j.b(s)&&J.dO(s)){q=B.a([],y.s)
for(n=J.bh(s,y.f),m=B.v(n),n=new B.ac(n,n.gA(n),m.i("ac<X.E>")),m=m.i("X.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.o(r.$1(B.dA(J.i(p,"pct"))))+"% acima":B.o(r.$1(B.dA(J.i(p,"pct"))))+"% at\xe9 "+B.aD(B.dA(J.i(p,"up_to")),!1)
J.ba(q,l)}$.ddr=J.lZ(q,", ")}else{j=B.az(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.ddr=o>0?B.o(r.$1(o))+"%":""}v=1
x=5
break
case 3:v=2
h=u.pop()
x=5
break
case 2:x=1
break
case 5:return B.l(null,w)
case 1:return B.k(u.at(-1),w)}})
return B.m($async$aZc,w)},
dmw(d,e,f,g){return new A.qh(g,e,d,f)},
ds9(d){var x
if(typeof d=="number")x=d
else{x=B.fc(B.o(d))
if(x==null)x=0}return x},
dqZ(d){var x
if(d==null)x=null
else{x=B.cU(B.o(d))
x=x==null?null:x.cW()}return x},
dck(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.B(J.cA(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a4(B.a([v,D.f.B(J.cA(x==null?"":x))],y.s),new A.cQc(),y.U).Y(0," & ")
return x.length===0?"Cliente":x},
dqC(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.H(g,y.a)
for(x=J.c4(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.a1(J.i(v,"id")),v)}u=new A.cPy(a2)
t=new A.cPz()
w=B.a([],y.P)
for(v=J.c4(a1),s=v.gW(a1);s.q();)w.push(new A.cPx(f,s.gD(s),a2,d,t).$0())
r=B.H(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a7(f)
if(J.p(v.h(f,i),"paid")){q=B.a1(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fc(B.o(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a7(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=F.cTJ(p,J.cA(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cU(B.o(m))
m=m==null?h:m.cW()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cA(l==null?"":l)
k=C.bIS.h(0,s.h(v,i))
if(k==null)k=B.o(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fc(B.o(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.zj(o,p,n,m,l,k,j,v==null?0:v))}return A.dmw(g,d,w,e)},
cRt:function cRt(){},
zj:function zj(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
rR:function rR(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
qh:function qh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bz2:function bz2(){},
bz3:function bz3(){},
byY:function byY(){},
bz4:function bz4(){},
bz5:function bz5(){},
byZ:function byZ(){},
bz0:function bz0(){},
bz1:function bz1(){},
bz_:function bz_(){},
cQc:function cQc(){},
cPy:function cPy(d){this.a=d},
cPz:function cPz(){},
cPx:function cPx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h}},C
J=c[1]
B=c[0]
D=c[2]
F=c[161]
E=c[172]
A=a.updateHolder(c[140],A)
C=c[201]
A.zj.prototype={
gGp(){var x=this.r-this.w
return x<0?0:x}}
A.rR.prototype={
gbDq(){return this.e==="Pago"},
gmd(d){var x=this.z
return x>0?x:this.f}}
A.qh.prototype={
gaEI(){var x=this.d
return new B.a4(x,new A.bz2(),B.a8(x).i("a4<1>")).cd(0,0,new A.bz3())},
gaBd(){return D.e.cd(this.c,0,new A.byY())},
gaEJ(){var x=this.d
return new B.a4(x,new A.bz4(),B.a8(x).i("a4<1>")).cd(0,0,new A.bz5())},
gaBe(){return D.e.cd(this.c,0,new A.byZ())},
gbGA(){var x=this.d
return new B.a4(x,new A.bz0(),B.a8(x).i("a4<1>")).cd(0,0,new A.bz1())},
gaBs(){return D.e.cd(C.Gz,0,new A.bz_())}}
var z=a.updateTypes(["B(rR)","U(U,rR)","U(U,zj)","U(U,dmx)","rR()"])
A.cRt.prototype={
$1(d){return D.k.aA(d,1)===0?D.k.a5(d,0):D.k.a5(d,1)},
$S:205}
A.bz2.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bz3.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.duD(x,w>0?w:x)},
$S:z+1}
A.byY.prototype={
$2(d,e){return d+E.duD(e.gGp(),e.r)},
$S:z+2}
A.bz4.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bz5.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.n6(x,w>0?w:x))},
$S:z+1}
A.byZ.prototype={
$2(d,e){var x=e.gGp()
return d+(x+E.n6(x,e.r))},
$S:z+2}
A.bz0.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bz1.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.n6(x,w>0?w:x)},
$S:z+1}
A.bz_.prototype={
$2(d,e){return D.k.aj(d,e.ga9L())},
$S:z+3}
A.cQc.prototype={
$1(d){return d.length!==0},
$S:6}
A.cPy.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.dck(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cA(x==null?"Parceiro":x)}return x},
$S:509}
A.cPz.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cA(x==null?"":x)},
$S:509}
A.cPx.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.dck(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cA(k)
k=l?p:J.i(m,"booking_number")
k=F.cTJ(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bJo.h(0,n.h(o,"type"))
if(v==null)v=B.o(n.h(o,"type"))
u=C.bJw.h(0,n.h(o,"status"))
if(u==null)u=B.o(n.h(o,"status"))
t=A.ds9(n.h(o,"amount"))
s=A.dqZ(n.h(o,"paid_at"))
r=A.dqZ(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cA(o==null?"":o)
n=q.e.$1(m)
return new A.rR(k,w,j,v,u,t,s,r,o,n,A.ds9(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cRt,A.bz2,A.bz4,A.bz0,A.cQc,A.cPy,A.cPz])
x(B.O,[A.zj,A.rR,A.qh])
x(B.cr,[A.bz3,A.byY,A.bz5,A.byZ,A.bz1,A.bz_])
w(A.cPx,B.bP)})()
var y=(function rtii(){var x=B.A
return{w:x("c8<c,c>"),b:x("r<zj>"),P:x("r<rR>"),s:x("r<c>"),j:x("t<@>"),a:x("a3<c,@>"),f:x("a3<@,@>"),N:x("c"),U:x("a4<c>"),i:x("U"),Y:x("a3<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bBw=x([],B.A("r<e7Y>"))
C.Gz=x([],B.A("r<dmx>"))
C.bLr={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bIS=new B.c8(C.bLr,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bL1={deposit:0,final_payment:1,guest_share:2}
C.bJo=new B.c8(C.bL1,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bLh={paid:0,pending:1,failed:2,refunded:3}
C.bJw=new B.c8(C.bLh,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["Zx6F62FtkoHnB8MVP+Cgg5LLYpA="]=a.current})($__dart_deferred_initializers__);