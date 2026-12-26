((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
aWP(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$aWP=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.R2(),$async$aWP)
case 6:t=e
$.cP7=B.du(J.i(t,"platform_commission_percentage"))
$.d6x=B.ask(J.i(t,"organizer_fee_tiers"),$.cP7)
n=J.i(t,"partner_fee_tiers")
m=B.ay(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.ask(n,m==null?0:m)
m=B.ay(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.ay(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.ay(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.d6y=n.aF7(new B.er(D.FO,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cL1()
if(y.j.b(s)&&J.dL(s)){q=B.a([],y.s)
for(n=J.bf(s,y.f),m=B.v(n),n=new B.ab(n,n.gA(n),m.i("ab<X.E>")),m=m.i("X.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.o(r.$1(B.du(J.i(p,"pct"))))+"% acima":B.o(r.$1(B.du(J.i(p,"pct"))))+"% at\xe9 "+B.aE(B.du(J.i(p,"up_to")),!1)
J.bc(q,l)}$.d6z=J.lK(q,", ")}else{j=B.ay(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.d6z=o>0?B.o(r.$1(o))+"%":""}v=1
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
return B.m($async$aWP,w)},
dfo(d,e,f,g){return new A.pU(g,e,d,f)},
dkX(d){var x
if(typeof d=="number")x=d
else{x=B.fj(B.o(d))
if(x==null)x=0}return x},
djP(d){var x
if(d==null)x=null
else{x=B.cR(B.o(d))
x=x==null?null:x.cZ()}return x},
d5w(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.B(J.cL(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a6(B.a([v,D.f.B(J.cL(x==null?"":x))],y.s),new A.cJL(),y.U).Z(0," & ")
return x.length===0?"Cliente":x},
djs(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.H(g,y.a)
for(x=J.c0(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.a_(J.i(v,"id")),v)}u=new A.cJ6(a2)
t=new A.cJ7()
w=B.a([],y.P)
for(v=J.c0(a1),s=v.gW(a1);s.q();)w.push(new A.cJ5(f,s.gD(s),a2,d,t).$0())
r=B.H(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a7(f)
if(J.p(v.h(f,i),"paid")){q=B.a_(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fj(B.o(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a7(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=F.cNk(p,J.cL(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cR(B.o(m))
m=m==null?h:m.cZ()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cL(l==null?"":l)
k=C.bHj.h(0,s.h(v,i))
if(k==null)k=B.o(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fj(B.o(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.yB(o,p,n,m,l,k,j,v==null?0:v))}return A.dfo(g,d,w,e)},
cL1:function cL1(){},
yB:function yB(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
rm:function rm(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
pU:function pU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bvA:function bvA(){},
bvB:function bvB(){},
bvv:function bvv(){},
bvC:function bvC(){},
bvD:function bvD(){},
bvw:function bvw(){},
bvy:function bvy(){},
bvz:function bvz(){},
bvx:function bvx(){},
cJL:function cJL(){},
cJ6:function cJ6(d){this.a=d},
cJ7:function cJ7(){},
cJ5:function cJ5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h}},C
J=c[1]
B=c[0]
D=c[2]
F=c[154]
E=c[165]
A=a.updateHolder(c[133],A)
C=c[190]
A.yB.prototype={
gFU(){var x=this.r-this.w
return x<0?0:x}}
A.rm.prototype={
gbz9(){return this.e==="Pago"},
gm4(d){var x=this.z
return x>0?x:this.f}}
A.pU.prototype={
gaCD(){var x=this.d
return new B.a6(x,new A.bvA(),B.a8(x).i("a6<1>")).cg(0,0,new A.bvB())},
gazi(){return D.e.cg(this.c,0,new A.bvv())},
gaCE(){var x=this.d
return new B.a6(x,new A.bvC(),B.a8(x).i("a6<1>")).cg(0,0,new A.bvD())},
gazj(){return D.e.cg(this.c,0,new A.bvw())},
gbCi(){var x=this.d
return new B.a6(x,new A.bvy(),B.a8(x).i("a6<1>")).cg(0,0,new A.bvz())},
gazy(){return D.e.cg(C.FS,0,new A.bvx())}}
var z=a.updateTypes(["B(rm)","U(U,rm)","U(U,yB)","U(U,dfp)","rm()"])
A.cL1.prototype={
$1(d){return D.l.aD(d,1)===0?D.l.a5(d,0):D.l.a5(d,1)},
$S:199}
A.bvA.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvB.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.dnp(x,w>0?w:x)},
$S:z+1}
A.bvv.prototype={
$2(d,e){return d+E.dnp(e.gFU(),e.r)},
$S:z+2}
A.bvC.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvD.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.mM(x,w>0?w:x))},
$S:z+1}
A.bvw.prototype={
$2(d,e){var x=e.gFU()
return d+(x+E.mM(x,e.r))},
$S:z+2}
A.bvy.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvz.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.mM(x,w>0?w:x)},
$S:z+1}
A.bvx.prototype={
$2(d,e){return D.l.al(d,e.ga8x())},
$S:z+3}
A.cJL.prototype={
$1(d){return d.length!==0},
$S:6}
A.cJ6.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.d5w(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cL(x==null?"Parceiro":x)}return x},
$S:507}
A.cJ7.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cL(x==null?"":x)},
$S:507}
A.cJ5.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d5w(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cL(k)
k=l?p:J.i(m,"booking_number")
k=F.cNk(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bHQ.h(0,n.h(o,"type"))
if(v==null)v=B.o(n.h(o,"type"))
u=C.bHZ.h(0,n.h(o,"status"))
if(u==null)u=B.o(n.h(o,"status"))
t=A.dkX(n.h(o,"amount"))
s=A.djP(n.h(o,"paid_at"))
r=A.djP(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cL(o==null?"":o)
n=q.e.$1(m)
return new A.rm(k,w,j,v,u,t,s,r,o,n,A.dkX(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bA,[A.cL1,A.bvA,A.bvC,A.bvy,A.cJL,A.cJ6,A.cJ7])
x(B.O,[A.yB,A.rm,A.pU])
x(B.cA,[A.bvB,A.bvv,A.bvD,A.bvw,A.bvz,A.bvx])
w(A.cJ5,B.bQ)})()
var y=(function rtii(){var x=B.C
return{w:x("c3<c,c>"),b:x("r<yB>"),P:x("r<rm>"),s:x("r<c>"),j:x("t<@>"),a:x("a5<c,@>"),f:x("a5<@,@>"),N:x("c"),U:x("a6<c>"),i:x("U"),Y:x("a5<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bA4=x([],B.C("r<e00>"))
C.FS=x([],B.C("r<dfp>"))
C.bJU={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bHj=new B.c3(C.bJU,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bJu={deposit:0,final_payment:1,guest_share:2}
C.bHQ=new B.c3(C.bJu,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bJK={paid:0,pending:1,failed:2,refunded:3}
C.bHZ=new B.c3(C.bJK,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["DRjo1AZKbrfi2wBX6p5KYhyU9/Q="]=a.current})($__dart_deferred_initializers__);