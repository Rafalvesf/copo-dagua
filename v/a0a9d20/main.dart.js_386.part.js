((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
aZc(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$aZc=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.RZ(),$async$aZc)
case 6:t=e
$.cVC=B.dA(J.i(t,"platform_commission_percentage"))
$.ddu=B.aug(J.i(t,"organizer_fee_tiers"),$.cVC)
n=J.i(t,"partner_fee_tiers")
m=B.az(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.aug(n,m==null?0:m)
m=B.az(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.az(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.az(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.ddv=n.aHe(new B.ew(D.Gw,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cRx()
if(y.j.b(s)&&J.dO(s)){q=B.a([],y.s)
for(n=J.bh(s,y.f),m=B.v(n),n=new B.ac(n,n.gA(n),m.i("ac<X.E>")),m=m.i("X.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.o(r.$1(B.dA(J.i(p,"pct"))))+"% acima":B.o(r.$1(B.dA(J.i(p,"pct"))))+"% at\xe9 "+B.aD(B.dA(J.i(p,"up_to")),!1)
J.ba(q,l)}$.ddw=J.lZ(q,", ")}else{j=B.az(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.ddw=o>0?B.o(r.$1(o))+"%":""}v=1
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
dmB(d,e,f,g){return new A.qh(g,e,d,f)},
dse(d){var x
if(typeof d=="number")x=d
else{x=B.fc(B.o(d))
if(x==null)x=0}return x},
dr3(d){var x
if(d==null)x=null
else{x=B.cU(B.o(d))
x=x==null?null:x.cW()}return x},
dcp(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.B(J.cA(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a4(B.a([v,D.f.B(J.cA(x==null?"":x))],y.s),new A.cQg(),y.U).Y(0," & ")
return x.length===0?"Cliente":x},
dqH(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.H(g,y.a)
for(x=J.c3(a0),w=x.gV(a0);w.q();){v=w.gD(w)
f.j(0,B.a1(J.i(v,"id")),v)}u=new A.cPC(a2)
t=new A.cPD()
w=B.a([],y.P)
for(v=J.c3(a1),s=v.gV(a1);s.q();)w.push(new A.cPB(f,s.gD(s),a2,d,t).$0())
r=B.H(g,y.i)
for(g=v.gV(a1);g.q();){f=g.gD(g)
v=J.a7(f)
if(J.p(v.h(f,i),"paid")){q=B.a1(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fc(B.o(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gV(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a7(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=F.cTN(p,J.cA(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cU(B.o(m))
m=m==null?h:m.cW()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cA(l==null?"":l)
k=C.bIU.h(0,s.h(v,i))
if(k==null)k=B.o(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fc(B.o(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.zj(o,p,n,m,l,k,j,v==null?0:v))}return A.dmB(g,d,w,e)},
cRx:function cRx(){},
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
bz3:function bz3(){},
bz4:function bz4(){},
byZ:function byZ(){},
bz5:function bz5(){},
bz6:function bz6(){},
bz_:function bz_(){},
bz1:function bz1(){},
bz2:function bz2(){},
bz0:function bz0(){},
cQg:function cQg(){},
cPC:function cPC(d){this.a=d},
cPD:function cPD(){},
cPB:function cPB(d,e,f,g,h){var _=this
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
A=a.updateHolder(c[139],A)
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
return new B.a4(x,new A.bz3(),B.a8(x).i("a4<1>")).cd(0,0,new A.bz4())},
gaBd(){return D.e.cd(this.c,0,new A.byZ())},
gaEJ(){var x=this.d
return new B.a4(x,new A.bz5(),B.a8(x).i("a4<1>")).cd(0,0,new A.bz6())},
gaBe(){return D.e.cd(this.c,0,new A.bz_())},
gbGA(){var x=this.d
return new B.a4(x,new A.bz1(),B.a8(x).i("a4<1>")).cd(0,0,new A.bz2())},
gaBs(){return D.e.cd(C.Gy,0,new A.bz0())}}
var z=a.updateTypes(["B(rR)","V(V,rR)","V(V,zj)","V(V,dmC)","rR()"])
A.cRx.prototype={
$1(d){return D.k.aA(d,1)===0?D.k.a5(d,0):D.k.a5(d,1)},
$S:198}
A.bz3.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bz4.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.duI(x,w>0?w:x)},
$S:z+1}
A.byZ.prototype={
$2(d,e){return d+E.duI(e.gGp(),e.r)},
$S:z+2}
A.bz5.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bz6.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.n6(x,w>0?w:x))},
$S:z+1}
A.bz_.prototype={
$2(d,e){var x=e.gGp()
return d+(x+E.n6(x,e.r))},
$S:z+2}
A.bz1.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bz2.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.n6(x,w>0?w:x)},
$S:z+1}
A.bz0.prototype={
$2(d,e){return D.k.aj(d,e.ga9L())},
$S:z+3}
A.cQg.prototype={
$1(d){return d.length!==0},
$S:6}
A.cPC.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.dcp(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cA(x==null?"Parceiro":x)}return x},
$S:523}
A.cPD.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cA(x==null?"":x)},
$S:523}
A.cPB.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.dcp(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cA(k)
k=l?p:J.i(m,"booking_number")
k=F.cTN(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bJq.h(0,n.h(o,"type"))
if(v==null)v=B.o(n.h(o,"type"))
u=C.bJy.h(0,n.h(o,"status"))
if(u==null)u=B.o(n.h(o,"status"))
t=A.dse(n.h(o,"amount"))
s=A.dr3(n.h(o,"paid_at"))
r=A.dr3(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cA(o==null?"":o)
n=q.e.$1(m)
return new A.rR(k,w,j,v,u,t,s,r,o,n,A.dse(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.by,[A.cRx,A.bz3,A.bz5,A.bz1,A.cQg,A.cPC,A.cPD])
x(B.O,[A.zj,A.rR,A.qh])
x(B.cr,[A.bz4,A.byZ,A.bz6,A.bz_,A.bz2,A.bz0])
w(A.cPB,B.bP)})()
var y=(function rtii(){var x=B.A
return{w:x("c8<c,c>"),b:x("r<zj>"),P:x("r<rR>"),s:x("r<c>"),j:x("t<@>"),a:x("a3<c,@>"),f:x("a3<@,@>"),N:x("c"),U:x("a4<c>"),i:x("V"),Y:x("a3<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bBy=x([],B.A("r<e81>"))
C.Gy=x([],B.A("r<dmC>"))
C.bLt={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bIU=new B.c8(C.bLt,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bL3={deposit:0,final_payment:1,guest_share:2}
C.bJq=new B.c8(C.bL3,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bLj={paid:0,pending:1,failed:2,refunded:3}
C.bJy=new B.c8(C.bLj,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["/8+uxVlUkx5oASuqZMgdQeW2NQg="]=a.current})($__dart_deferred_initializers__);