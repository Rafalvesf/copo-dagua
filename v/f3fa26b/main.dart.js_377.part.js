((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
aX1(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$aX1=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.R8(),$async$aX1)
case 6:t=e
$.cQa=B.dv(J.i(t,"platform_commission_percentage"))
$.d7D=B.asG(J.i(t,"organizer_fee_tiers"),$.cQa)
n=J.i(t,"partner_fee_tiers")
m=B.aB(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.asG(n,m==null?0:m)
m=B.aB(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.aB(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.aB(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.d7E=n.aFh(new B.er(D.FX,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cM7()
if(y.j.b(s)&&J.dI(s)){q=B.a([],y.s)
for(n=J.bg(s,y.f),m=B.v(n),n=new B.ac(n,n.gA(n),m.i("ac<X.E>")),m=m.i("X.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dv(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dv(J.i(p,"pct"))))+"% at\xe9 "+B.aD(B.dv(J.i(p,"up_to")),!1)
J.bd(q,l)}$.d7F=J.lJ(q,", ")}else{j=B.aB(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.d7F=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$aX1,w)},
dgy(d,e,f,g){return new A.pU(g,e,d,f)},
dm5(d){var x
if(typeof d=="number")x=d
else{x=B.f5(B.p(d))
if(x==null)x=0}return x},
dkZ(d){var x
if(d==null)x=null
else{x=B.cS(B.p(d))
x=x==null?null:x.d2()}return x},
d6C(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.B(J.cL(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a6(B.a([v,D.f.B(J.cL(x==null?"":x))],y.s),new A.cKR(),y.U).Y(0," & ")
return x.length===0?"Cliente":x},
dkC(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.H(g,y.a)
for(x=J.c0(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.a_(J.i(v,"id")),v)}u=new A.cKc(a2)
t=new A.cKd()
w=B.a([],y.P)
for(v=J.c0(a1),s=v.gW(a1);s.q();)w.push(new A.cKb(f,s.gD(s),a2,d,t).$0())
r=B.H(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a7(f)
if(J.o(v.h(f,i),"paid")){q=B.a_(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.f5(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a7(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=F.cOn(p,J.cL(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cS(B.p(m))
m=m==null?h:m.d2()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cL(l==null?"":l)
k=C.bHV.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f5(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.yI(o,p,n,m,l,k,j,v==null?0:v))}return A.dgy(g,d,w,e)},
cM7:function cM7(){},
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
pU:function pU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bvP:function bvP(){},
bvQ:function bvQ(){},
bvK:function bvK(){},
bvR:function bvR(){},
bvS:function bvS(){},
bvL:function bvL(){},
bvN:function bvN(){},
bvO:function bvO(){},
bvM:function bvM(){},
cKR:function cKR(){},
cKc:function cKc(d){this.a=d},
cKd:function cKd(){},
cKb:function cKb(d,e,f,g,h){var _=this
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
C=c[191]
A.yI.prototype={
gFY(){var x=this.r-this.w
return x<0?0:x}}
A.rn.prototype={
gbzo(){return this.e==="Pago"},
gm4(d){var x=this.z
return x>0?x:this.f}}
A.pU.prototype={
gaCN(){var x=this.d
return new B.a6(x,new A.bvP(),B.a8(x).i("a6<1>")).cf(0,0,new A.bvQ())},
gazs(){return D.e.cf(this.c,0,new A.bvK())},
gaCO(){var x=this.d
return new B.a6(x,new A.bvR(),B.a8(x).i("a6<1>")).cf(0,0,new A.bvS())},
gazt(){return D.e.cf(this.c,0,new A.bvL())},
gbCw(){var x=this.d
return new B.a6(x,new A.bvN(),B.a8(x).i("a6<1>")).cf(0,0,new A.bvO())},
gazH(){return D.e.cf(C.FZ,0,new A.bvM())}}
var z=a.updateTypes(["B(rn)","V(V,rn)","V(V,yI)","V(V,dgz)","rn()"])
A.cM7.prototype={
$1(d){return D.l.aE(d,1)===0?D.l.a5(d,0):D.l.a5(d,1)},
$S:186}
A.bvP.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvQ.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.dox(x,w>0?w:x)},
$S:z+1}
A.bvK.prototype={
$2(d,e){return d+E.dox(e.gFY(),e.r)},
$S:z+2}
A.bvR.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvS.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.mN(x,w>0?w:x))},
$S:z+1}
A.bvL.prototype={
$2(d,e){var x=e.gFY()
return d+(x+E.mN(x,e.r))},
$S:z+2}
A.bvN.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvO.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.mN(x,w>0?w:x)},
$S:z+1}
A.bvM.prototype={
$2(d,e){return D.l.an(d,e.ga8F())},
$S:z+3}
A.cKR.prototype={
$1(d){return d.length!==0},
$S:6}
A.cKc.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.d6C(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cL(x==null?"Parceiro":x)}return x},
$S:517}
A.cKd.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cL(x==null?"":x)},
$S:517}
A.cKb.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d6C(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cL(k)
k=l?p:J.i(m,"booking_number")
k=F.cOn(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bIr.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=C.bIA.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.dm5(n.h(o,"amount"))
s=A.dkZ(n.h(o,"paid_at"))
r=A.dkZ(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cL(o==null?"":o)
n=q.e.$1(m)
return new A.rn(k,w,j,v,u,t,s,r,o,n,A.dm5(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cM7,A.bvP,A.bvR,A.bvN,A.cKR,A.cKc,A.cKd])
x(B.P,[A.yI,A.rn,A.pU])
x(B.cx,[A.bvQ,A.bvK,A.bvS,A.bvL,A.bvO,A.bvM])
w(A.cKb,B.bQ)})()
var y=(function rtii(){var x=B.D
return{w:x("c3<c,c>"),b:x("r<yI>"),P:x("r<rn>"),s:x("r<c>"),j:x("t<@>"),a:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),U:x("a6<c>"),i:x("V"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bAE=x([],B.D("r<e1b>"))
C.FZ=x([],B.D("r<dgz>"))
C.bKv={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bHV=new B.c3(C.bKv,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bK5={deposit:0,final_payment:1,guest_share:2}
C.bIr=new B.c3(C.bK5,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bKl={paid:0,pending:1,failed:2,refunded:3}
C.bIA=new B.c3(C.bKl,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["flW3aQc8q6Tw+Z9zf/NvTgufLGc="]=a.current})($__dart_deferred_initializers__);