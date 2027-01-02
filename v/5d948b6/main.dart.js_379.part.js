((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
aWY(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$aWY=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.R8(),$async$aWY)
case 6:t=e
$.cQ6=B.dv(J.i(t,"platform_commission_percentage"))
$.d7C=B.asC(J.i(t,"organizer_fee_tiers"),$.cQ6)
n=J.i(t,"partner_fee_tiers")
m=B.aB(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.asC(n,m==null?0:m)
m=B.aB(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.aB(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.aB(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.d7D=n.aFb(new B.es(D.FZ,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cM3()
if(y.j.b(s)&&J.dK(s)){q=B.a([],y.s)
for(n=J.bg(s,y.f),m=B.v(n),n=new B.ab(n,n.gA(n),m.i("ab<X.E>")),m=m.i("X.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dv(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dv(J.i(p,"pct"))))+"% at\xe9 "+B.aD(B.dv(J.i(p,"up_to")),!1)
J.bd(q,l)}$.d7E=J.lJ(q,", ")}else{j=B.aB(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.d7E=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$aWY,w)},
dgz(d,e,f,g){return new A.pS(g,e,d,f)},
dm5(d){var x
if(typeof d=="number")x=d
else{x=B.f6(B.p(d))
if(x==null)x=0}return x},
dkZ(d){var x
if(d==null)x=null
else{x=B.cS(B.p(d))
x=x==null?null:x.d2()}return x},
d6B(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.B(J.cL(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a6(B.a([v,D.f.B(J.cL(x==null?"":x))],y.s),new A.cKN(),y.U).Z(0," & ")
return x.length===0?"Cliente":x},
dkC(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.H(g,y.a)
for(x=J.c_(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.a_(J.i(v,"id")),v)}u=new A.cK8(a2)
t=new A.cK9()
w=B.a([],y.P)
for(v=J.c_(a1),s=v.gW(a1);s.q();)w.push(new A.cK7(f,s.gD(s),a2,d,t).$0())
r=B.H(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a7(f)
if(J.o(v.h(f,i),"paid")){q=B.a_(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.f6(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a7(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=F.cOj(p,J.cL(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cS(B.p(m))
m=m==null?h:m.d2()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cL(l==null?"":l)
k=C.bHT.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f6(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.yI(o,p,n,m,l,k,j,v==null?0:v))}return A.dgz(g,d,w,e)},
cM3:function cM3(){},
yI:function yI(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
rn:function rn(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
pS:function pS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bvL:function bvL(){},
bvM:function bvM(){},
bvG:function bvG(){},
bvN:function bvN(){},
bvO:function bvO(){},
bvH:function bvH(){},
bvJ:function bvJ(){},
bvK:function bvK(){},
bvI:function bvI(){},
cKN:function cKN(){},
cK8:function cK8(d){this.a=d},
cK9:function cK9(){},
cK7:function cK7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h}},C
J=c[1]
B=c[0]
D=c[2]
F=c[157]
E=c[169]
A=a.updateHolder(c[136],A)
C=c[195]
A.yI.prototype={
gFV(){var x=this.r-this.w
return x<0?0:x}}
A.rn.prototype={
gbza(){return this.e==="Pago"},
gm4(d){var x=this.z
return x>0?x:this.f}}
A.pS.prototype={
gaCI(){var x=this.d
return new B.a6(x,new A.bvL(),B.a8(x).i("a6<1>")).cf(0,0,new A.bvM())},
gazn(){return D.e.cf(this.c,0,new A.bvG())},
gaCJ(){var x=this.d
return new B.a6(x,new A.bvN(),B.a8(x).i("a6<1>")).cf(0,0,new A.bvO())},
gazo(){return D.e.cf(this.c,0,new A.bvH())},
gbCi(){var x=this.d
return new B.a6(x,new A.bvJ(),B.a8(x).i("a6<1>")).cf(0,0,new A.bvK())},
gazC(){return D.e.cf(C.G0,0,new A.bvI())}}
var z=a.updateTypes(["B(rn)","V(V,rn)","V(V,yI)","V(V,dgA)","rn()"])
A.cM3.prototype={
$1(d){return D.l.aE(d,1)===0?D.l.a5(d,0):D.l.a5(d,1)},
$S:197}
A.bvL.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvM.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.dow(x,w>0?w:x)},
$S:z+1}
A.bvG.prototype={
$2(d,e){return d+E.dow(e.gFV(),e.r)},
$S:z+2}
A.bvN.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvO.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.mO(x,w>0?w:x))},
$S:z+1}
A.bvH.prototype={
$2(d,e){var x=e.gFV()
return d+(x+E.mO(x,e.r))},
$S:z+2}
A.bvJ.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvK.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.mO(x,w>0?w:x)},
$S:z+1}
A.bvI.prototype={
$2(d,e){return D.l.an(d,e.ga8F())},
$S:z+3}
A.cKN.prototype={
$1(d){return d.length!==0},
$S:6}
A.cK8.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.d6B(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cL(x==null?"Parceiro":x)}return x},
$S:344}
A.cK9.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cL(x==null?"":x)},
$S:344}
A.cK7.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d6B(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cL(k)
k=l?p:J.i(m,"booking_number")
k=F.cOj(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bIp.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=C.bIy.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.dm5(n.h(o,"amount"))
s=A.dkZ(n.h(o,"paid_at"))
r=A.dkZ(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cL(o==null?"":o)
n=q.e.$1(m)
return new A.rn(k,w,j,v,u,t,s,r,o,n,A.dm5(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bw,[A.cM3,A.bvL,A.bvN,A.bvJ,A.cKN,A.cK8,A.cK9])
x(B.O,[A.yI,A.rn,A.pS])
x(B.cq,[A.bvM,A.bvG,A.bvO,A.bvH,A.bvK,A.bvI])
w(A.cK7,B.bP)})()
var y=(function rtii(){var x=B.A
return{w:x("c4<c,c>"),b:x("r<yI>"),P:x("r<rn>"),s:x("r<c>"),j:x("t<@>"),a:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),U:x("a6<c>"),i:x("V"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bAD=x([],B.A("r<e19>"))
C.G0=x([],B.A("r<dgA>"))
C.bKt={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bHT=new B.c4(C.bKt,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bK3={deposit:0,final_payment:1,guest_share:2}
C.bIp=new B.c4(C.bK3,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bKj={paid:0,pending:1,failed:2,refunded:3}
C.bIy=new B.c4(C.bKj,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["86xj7cJjRFv8pD828d/Hh6MAF6M="]=a.current})($__dart_deferred_initializers__);