((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
aZ1(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$aZ1=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.RW(),$async$aZ1)
case 6:t=e
$.cV_=B.dA(J.i(t,"platform_commission_percentage"))
$.dcO=B.aub(J.i(t,"organizer_fee_tiers"),$.cV_)
n=J.i(t,"partner_fee_tiers")
m=B.aB(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.aub(n,m==null?0:m)
m=B.aB(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.aB(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.aB(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.dcP=n.aHb(new B.ew(D.Gt,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cQW()
if(y.j.b(s)&&J.dN(s)){q=B.a([],y.s)
for(n=J.bi(s,y.f),m=B.v(n),n=new B.ac(n,n.gA(n),m.i("ac<X.E>")),m=m.i("X.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dA(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dA(J.i(p,"pct"))))+"% at\xe9 "+B.aD(B.dA(J.i(p,"up_to")),!1)
J.be(q,l)}$.dcQ=J.lY(q,", ")}else{j=B.aB(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.dcQ=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$aZ1,w)},
dlU(d,e,f,g){return new A.qf(g,e,d,f)},
drx(d){var x
if(typeof d=="number")x=d
else{x=B.fc(B.p(d))
if(x==null)x=0}return x},
dqm(d){var x
if(d==null)x=null
else{x=B.cV(B.p(d))
x=x==null?null:x.d8()}return x},
dbJ(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.B(J.cz(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a5(B.a([v,D.f.B(J.cz(x==null?"":x))],y.s),new A.cPF(),y.U).a_(0," & ")
return x.length===0?"Cliente":x},
dq_(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.H(g,y.a)
for(x=J.c3(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.a1(J.i(v,"id")),v)}u=new A.cP0(a2)
t=new A.cP1()
w=B.a([],y.P)
for(v=J.c3(a1),s=v.gW(a1);s.q();)w.push(new A.cP_(f,s.gD(s),a2,d,t).$0())
r=B.H(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a7(f)
if(J.o(v.h(f,i),"paid")){q=B.a1(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fc(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a7(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=F.cTa(p,J.cz(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cV(B.p(m))
m=m==null?h:m.d8()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cz(l==null?"":l)
k=C.bIK.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fc(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.zh(o,p,n,m,l,k,j,v==null?0:v))}return A.dlU(g,d,w,e)},
cQW:function cQW(){},
zh:function zh(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
rQ:function rQ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
qf:function qf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
byS:function byS(){},
byT:function byT(){},
byN:function byN(){},
byU:function byU(){},
byV:function byV(){},
byO:function byO(){},
byQ:function byQ(){},
byR:function byR(){},
byP:function byP(){},
cPF:function cPF(){},
cP0:function cP0(d){this.a=d},
cP1:function cP1(){},
cP_:function cP_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h}},C
J=c[1]
B=c[0]
D=c[2]
F=c[162]
E=c[173]
A=a.updateHolder(c[140],A)
C=c[200]
A.zh.prototype={
gGl(){var x=this.r-this.w
return x<0?0:x}}
A.rQ.prototype={
gbDe(){return this.e==="Pago"},
gmc(d){var x=this.z
return x>0?x:this.f}}
A.qf.prototype={
gaEE(){var x=this.d
return new B.a5(x,new A.byS(),B.a8(x).i("a5<1>")).cd(0,0,new A.byT())},
gaB9(){return D.e.cd(this.c,0,new A.byN())},
gaEF(){var x=this.d
return new B.a5(x,new A.byU(),B.a8(x).i("a5<1>")).cd(0,0,new A.byV())},
gaBa(){return D.e.cd(this.c,0,new A.byO())},
gbGo(){var x=this.d
return new B.a5(x,new A.byQ(),B.a8(x).i("a5<1>")).cd(0,0,new A.byR())},
gaBo(){return D.e.cd(C.Gv,0,new A.byP())}}
var z=a.updateTypes(["A(rQ)","U(U,rQ)","U(U,zh)","U(U,dlV)","rQ()"])
A.cQW.prototype={
$1(d){return D.k.aA(d,1)===0?D.k.a5(d,0):D.k.a5(d,1)},
$S:200}
A.byS.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.byT.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.du0(x,w>0?w:x)},
$S:z+1}
A.byN.prototype={
$2(d,e){return d+E.du0(e.gGl(),e.r)},
$S:z+2}
A.byU.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.byV.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.n6(x,w>0?w:x))},
$S:z+1}
A.byO.prototype={
$2(d,e){var x=e.gGl()
return d+(x+E.n6(x,e.r))},
$S:z+2}
A.byQ.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.byR.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.n6(x,w>0?w:x)},
$S:z+1}
A.byP.prototype={
$2(d,e){return D.k.ai(d,e.ga9J())},
$S:z+3}
A.cPF.prototype={
$1(d){return d.length!==0},
$S:6}
A.cP0.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.dbJ(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cz(x==null?"Parceiro":x)}return x},
$S:522}
A.cP1.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cz(x==null?"":x)},
$S:522}
A.cP_.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.dbJ(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cz(k)
k=l?p:J.i(m,"booking_number")
k=F.cTa(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bJg.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=C.bJp.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.drx(n.h(o,"amount"))
s=A.dqm(n.h(o,"paid_at"))
r=A.dqm(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cz(o==null?"":o)
n=q.e.$1(m)
return new A.rQ(k,w,j,v,u,t,s,r,o,n,A.drx(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bA,[A.cQW,A.byS,A.byU,A.byQ,A.cPF,A.cP0,A.cP1])
x(B.O,[A.zh,A.rQ,A.qf])
x(B.cs,[A.byT,A.byN,A.byV,A.byO,A.byR,A.byP])
w(A.cP_,B.bQ)})()
var y=(function rtii(){var x=B.B
return{w:x("c8<c,c>"),b:x("r<zh>"),P:x("r<rQ>"),s:x("r<c>"),j:x("t<@>"),a:x("a3<c,@>"),f:x("a3<@,@>"),N:x("c"),U:x("a5<c>"),i:x("U"),Y:x("a3<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bBo=x([],B.B("r<e7i>"))
C.Gv=x([],B.B("r<dlV>"))
C.bLk={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bIK=new B.c8(C.bLk,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bKV={deposit:0,final_payment:1,guest_share:2}
C.bJg=new B.c8(C.bKV,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bLa={paid:0,pending:1,failed:2,refunded:3}
C.bJp=new B.c8(C.bLa,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["KbtPM5WMO3UtNmbQQOPB2XvpUOY="]=a.current})($__dart_deferred_initializers__);