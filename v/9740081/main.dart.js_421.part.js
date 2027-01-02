((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
b00(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b00=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.SJ(),$async$b00)
case 6:t=e
$.d1E=B.du(J.i(t,"platform_commission_percentage"))
$.dld=B.avG(J.i(t,"organizer_fee_tiers"),$.d1E)
n=J.i(t,"partner_fee_tiers")
m=B.az(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.avG(n,m==null?0:m)
m=B.az(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.az(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.az(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.dle=n.aJd(new B.ew(D.H3,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cYu()
if(y.j.b(s)&&J.dV(s)){q=B.a([],y.s)
for(n=J.bj(s,y.f),m=B.w(n),n=new B.ae(n,n.gA(n),m.i("ae<Y.E>")),m=m.i("Y.E");n.p();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.o(r.$1(B.du(J.i(p,"pct"))))+"% acima":B.o(r.$1(B.du(J.i(p,"pct"))))+"% at\xe9 "+B.au(B.du(J.i(p,"up_to")),!1)
J.b6(q,l)}$.dlf=J.mG(q,", ")}else{j=B.az(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.dlf=o>0?B.o(r.$1(o))+"%":""}v=1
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
return B.m($async$b00,w)},
duy(d,e,f,g){return new A.qA(g,e,d,f)},
dAj(d){var x
if(typeof d=="number")x=d
else{x=B.fG(B.o(d))
if(x==null)x=0}return x},
dz7(d){var x
if(d==null)x=null
else{x=B.cq(B.o(d))
x=x==null?null:x.c6()}return x},
dk5(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.C(J.cC(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a3(B.a([v,D.f.C(J.cC(x==null?"":x))],y.s),new A.cXd(),y.U).Z(0," & ")
return x.length===0?"Cliente":x},
dyM(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.J(g,y.a)
for(x=J.bP(a0),w=x.gU(a0);w.p();){v=w.gB(w)
f.j(0,B.a1(J.i(v,"id")),v)}u=new A.cWy(a2)
t=new A.cWz()
w=B.a([],y.P)
for(v=J.bP(a1),s=v.gU(a1);s.p();)w.push(new A.cWx(f,s.gB(s),a2,d,t).$0())
r=B.J(g,y.i)
for(g=v.gU(a1);g.p();){f=g.gB(g)
v=J.a7(f)
if(J.q(v.h(f,i),"paid")){q=B.a1(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fG(B.o(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gU(a0),x=y.Y;f.p();){v=f.gB(f)
s=J.a7(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=F.d_J(p,J.cC(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cq(B.o(m))
m=m==null?h:m.c6()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cC(l==null?"":l)
k=C.bKp.h(0,s.h(v,i))
if(k==null)k=B.o(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fG(B.o(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.zI(o,p,n,m,l,k,j,v==null?0:v))}return A.duy(g,d,w,e)},
cYu:function cYu(){},
zI:function zI(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
tb:function tb(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
qA:function qA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bBN:function bBN(){},
bBO:function bBO(){},
bBI:function bBI(){},
bBP:function bBP(){},
bBQ:function bBQ(){},
bBJ:function bBJ(){},
bBL:function bBL(){},
bBM:function bBM(){},
bBK:function bBK(){},
cXd:function cXd(){},
cWy:function cWy(d){this.a=d},
cWz:function cWz(){},
cWx:function cWx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h}},C
J=c[1]
B=c[0]
D=c[2]
F=c[172]
E=c[183]
A=a.updateHolder(c[150],A)
C=c[216]
A.zI.prototype={
gGV(){var x=this.r-this.w
return x<0?0:x}}
A.tb.prototype={
gbGW(){return this.e==="Pago"},
gkB(d){var x=this.z
return x>0?x:this.f}}
A.qA.prototype={
gaGE(){var x=this.d
return new B.a3(x,new A.bBN(),B.a8(x).i("a3<1>")).bW(0,0,new A.bBO())},
gaD7(){return D.e.bW(this.c,0,new A.bBI())},
gaGF(){var x=this.d
return new B.a3(x,new A.bBP(),B.a8(x).i("a3<1>")).bW(0,0,new A.bBQ())},
gaD8(){return D.e.bW(this.c,0,new A.bBJ())},
gbK6(){var x=this.d
return new B.a3(x,new A.bBL(),B.a8(x).i("a3<1>")).bW(0,0,new A.bBM())},
gaDm(){return D.e.bW(C.H5,0,new A.bBK())}}
var z=a.updateTypes(["C(tb)","V(V,tb)","V(V,zI)","V(V,duz)","tb()"])
A.cYu.prototype={
$1(d){return D.j.az(d,1)===0?D.j.a6(d,0):D.j.a6(d,1)},
$S:209}
A.bBN.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bBO.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.dCX(x,w>0?w:x)},
$S:z+1}
A.bBI.prototype={
$2(d,e){return d+E.dCX(e.gGV(),e.r)},
$S:z+2}
A.bBP.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bBQ.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.nh(x,w>0?w:x))},
$S:z+1}
A.bBJ.prototype={
$2(d,e){var x=e.gGV()
return d+(x+E.nh(x,e.r))},
$S:z+2}
A.bBL.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bBM.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.nh(x,w>0?w:x)},
$S:z+1}
A.bBK.prototype={
$2(d,e){return D.j.al(d,e.gab7())},
$S:z+3}
A.cXd.prototype={
$1(d){return d.length!==0},
$S:5}
A.cWy.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.dk5(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cC(x==null?"Parceiro":x)}return x},
$S:512}
A.cWz.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cC(x==null?"":x)},
$S:512}
A.cWx.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.dk5(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cC(k)
k=l?p:J.i(m,"booking_number")
k=F.d_J(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bKW.h(0,n.h(o,"type"))
if(v==null)v=B.o(n.h(o,"type"))
u=C.bL3.h(0,n.h(o,"status"))
if(u==null)u=B.o(n.h(o,"status"))
t=A.dAj(n.h(o,"amount"))
s=A.dz7(n.h(o,"paid_at"))
r=A.dz7(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cC(o==null?"":o)
n=q.e.$1(m)
return new A.tb(k,w,j,v,u,t,s,r,o,n,A.dAj(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bu,[A.cYu,A.bBN,A.bBP,A.bBL,A.cXd,A.cWy,A.cWz])
x(B.O,[A.zI,A.tb,A.qA])
x(B.cj,[A.bBO,A.bBI,A.bBQ,A.bBJ,A.bBM,A.bBK])
w(A.cWx,B.bN)})()
var y=(function rtii(){var x=B.B
return{w:x("cb<c,c>"),b:x("p<zI>"),P:x("p<tb>"),s:x("p<c>"),j:x("r<@>"),a:x("a2<c,@>"),f:x("a2<@,@>"),N:x("c"),U:x("a3<c>"),i:x("V"),Y:x("a2<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bD_=x([],B.B("p<egE>"))
C.H5=x([],B.B("p<duz>"))
C.bNa={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bKp=new B.cb(C.bNa,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bMK={deposit:0,final_payment:1,guest_share:2}
C.bKW=new B.cb(C.bMK,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bN0={paid:0,pending:1,failed:2,refunded:3}
C.bL3=new B.cb(C.bN0,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["iQ9qRYWXs1RhSDqyQReDESOx7bE="]=a.current})($__dart_deferred_initializers__);