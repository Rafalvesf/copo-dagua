((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
aXY(){var x=0,w=B.m(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$aXY=B.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.RH(),$async$aXY)
case 6:t=e
$.cWV=B.du(J.h(t,"platform_commission_percentage"))
$.df4=B.atL(J.h(t,"organizer_fee_tiers"),$.cWV)
n=J.h(t,"partner_fee_tiers")
m=B.az(J.h(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.atL(n,m==null?0:m)
m=B.az(J.h(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.az(J.h(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.az(J.h(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.df5=n.aH9(new B.er(D.GG,0,m/100,l/100,k/100))
s=J.h(t,"partner_fee_tiers")
r=new A.cSI()
if(y.j.b(s)&&J.eb(s)){q=B.a([],y.s)
for(n=J.ba(s,y.f),m=B.v(n),n=new B.ab(n,n.gA(n),m.i("ab<X.E>")),m=m.i("X.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.h(p,"up_to")==null?B.n(r.$1(B.du(J.h(p,"pct"))))+"% acima":B.n(r.$1(B.du(J.h(p,"pct"))))+"% at\xe9 "+B.ar(B.du(J.h(p,"up_to")),!1)
J.b4(q,l)}$.df6=J.mX(q,", ")}else{j=B.az(J.h(t,"partner_fee_percentage"))
o=j==null?0:j
$.df6=o>0?B.n(r.$1(o))+"%":""}v=1
x=5
break
case 3:v=2
h=u.pop()
x=5
break
case 2:x=1
break
case 5:return B.k(null,w)
case 1:return B.j(u.at(-1),w)}})
return B.l($async$aXY,w)},
doo(d,e,f,g){return new A.qf(g,e,d,f)},
dtC(d){var x
if(typeof d=="number")x=d
else{x=B.fA(B.n(d))
if(x==null)x=0}return x},
dsq(d){var x
if(d==null)x=null
else{x=B.co(B.n(d))
x=x==null?null:x.c1()}return x},
de1(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=D.f.C(J.d0(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a2(B.a([v,D.f.C(J.d0(x==null?"":x))],y.s),new A.cRt(),y.U).a_(0," & ")
return x.length===0?"Cliente":x},
ds3(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.P(g,y.a)
for(x=J.bP(a0),w=x.gW(a0);w.q();){v=w.gB(w)
f.k(0,B.a0(J.h(v,"id")),v)}u=new A.cQR(a2)
t=new A.cQS()
w=B.a([],y.P)
for(v=J.bP(a1),s=v.gW(a1);s.q();)w.push(new A.cQQ(f,s.gB(s),a2,d,t).$0())
r=B.P(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gB(g)
v=J.a6(f)
if(J.p(v.h(f,i),"paid")){q=B.a0(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fA(B.n(f))
if(f==null)f=0}r.k(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gB(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.h(o,"business_name")
if(o==null)o=a2?d:""
o=F.cUX(p,J.d0(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.co(B.n(m))
m=m==null?h:m.c1()}l=x.a(s.h(v,"events"))
l=l==null?h:J.h(l,"location")
l=J.d0(l==null?"":l)
k=C.bJE.h(0,s.h(v,i))
if(k==null)k=B.n(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fA(B.n(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.z6(o,p,n,m,l,k,j,v==null?0:v))}return A.doo(g,d,w,e)},
cSI:function cSI(){},
z6:function z6(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
rP:function rP(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bxp:function bxp(){},
bxq:function bxq(){},
bxk:function bxk(){},
bxr:function bxr(){},
bxs:function bxs(){},
bxl:function bxl(){},
bxn:function bxn(){},
bxo:function bxo(){},
bxm:function bxm(){},
cRt:function cRt(){},
cQR:function cQR(d){this.a=d},
cQS:function cQS(){},
cQQ:function cQQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h}},C
J=c[1]
B=c[0]
D=c[2]
F=c[175]
E=c[186]
A=a.updateHolder(c[153],A)
C=c[219]
A.z6.prototype={
gGe(){var x=this.r-this.w
return x<0?0:x}}
A.rP.prototype={
gbDl(){return this.e==="Pago"},
gkl(d){var x=this.z
return x>0?x:this.f}}
A.qf.prototype={
gaEK(){var x=this.d
return new B.a2(x,new A.bxp(),B.a7(x).i("a2<1>")).bT(0,0,new A.bxq())},
gaBb(){return D.e.bT(this.c,0,new A.bxk())},
gaEL(){var x=this.d
return new B.a2(x,new A.bxr(),B.a7(x).i("a2<1>")).bT(0,0,new A.bxs())},
gaBc(){return D.e.bT(this.c,0,new A.bxl())},
gbGx(){var x=this.d
return new B.a2(x,new A.bxn(),B.a7(x).i("a2<1>")).bT(0,0,new A.bxo())},
gaBn(){return D.e.bT(C.GJ,0,new A.bxm())}}
var z=a.updateTypes(["B(rP)","T(T,rP)","T(T,z6)","T(T,dop)","rP()"])
A.cSI.prototype={
$1(d){return D.j.av(d,1)===0?D.j.a6(d,0):D.j.a6(d,1)},
$S:204}
A.bxp.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bxq.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.dwc(x,w>0?w:x)},
$S:z+1}
A.bxk.prototype={
$2(d,e){return d+E.dwc(e.gGe(),e.r)},
$S:z+2}
A.bxr.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bxs.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.mU(x,w>0?w:x))},
$S:z+1}
A.bxl.prototype={
$2(d,e){var x=e.gGe()
return d+(x+E.mU(x,e.r))},
$S:z+2}
A.bxn.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bxo.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.mU(x,w>0?w:x)},
$S:z+1}
A.bxm.prototype={
$2(d,e){return D.j.al(d,e.ga9T())},
$S:z+3}
A.cRt.prototype={
$1(d){return d.length!==0},
$S:7}
A.cQR.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.de1(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.h(x,"business_name")
x=J.d0(x==null?"Parceiro":x)}return x},
$S:392}
A.cQS.prototype={
$1(d){var x=d==null?null:J.h(d,"proposals")
y.Y.a(x)
x=x==null?null:J.h(x,"title")
return J.d0(x==null?"":x)},
$S:392}
A.cQQ.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.h(m,"events"),j=y.Y,i=A.de1(j.a(k))
k=j.a(l?p:J.h(m,"partner_profiles"))
k=k==null?p:J.h(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.d0(k)
k=l?p:J.h(m,"booking_number")
k=F.cUX(k,x,l?p:J.h(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bK9.h(0,n.h(o,"type"))
if(v==null)v=B.n(n.h(o,"type"))
u=C.bKh.h(0,n.h(o,"status"))
if(u==null)u=B.n(n.h(o,"status"))
t=A.dtC(n.h(o,"amount"))
s=A.dsq(n.h(o,"paid_at"))
r=A.dsq(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.d0(o==null?"":o)
n=q.e.$1(m)
return new A.rP(k,w,j,v,u,t,s,r,o,n,A.dtC(l?p:J.h(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bo,[A.cSI,A.bxp,A.bxr,A.bxn,A.cRt,A.cQR,A.cQS])
x(B.R,[A.z6,A.rP,A.qf])
x(B.cf,[A.bxq,A.bxk,A.bxs,A.bxl,A.bxo,A.bxm])
w(A.cQQ,B.bN)})()
var y=(function rtii(){var x=B.A
return{w:x("cg<c,c>"),b:x("o<z6>"),P:x("o<rP>"),s:x("o<c>"),j:x("r<@>"),a:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),U:x("a2<c>"),i:x("T"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bCe=x([],B.A("o<e85>"))
C.GJ=x([],B.A("o<dop>"))
C.bMl={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bJE=new B.cg(C.bMl,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bLW={deposit:0,final_payment:1,guest_share:2}
C.bK9=new B.cg(C.bLW,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bMc={paid:0,pending:1,failed:2,refunded:3}
C.bKh=new B.cg(C.bMc,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["X7QHEtpF6mhR1FbVhvoLsYj0USo="]=a.current})($__dart_deferred_initializers__);