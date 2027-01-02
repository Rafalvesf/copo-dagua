((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
aWY(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$aWY=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.R6(),$async$aWY)
case 6:t=e
$.cPI=B.dv(J.i(t,"platform_commission_percentage"))
$.d79=B.asz(J.i(t,"organizer_fee_tiers"),$.cPI)
n=J.i(t,"partner_fee_tiers")
m=B.aB(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.asz(n,m==null?0:m)
m=B.aB(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.aB(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.aB(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.d7a=n.aF9(new B.er(D.FQ,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cLF()
if(y.j.b(s)&&J.dG(s)){q=B.a([],y.s)
for(n=J.bg(s,y.f),m=B.v(n),n=new B.ac(n,n.gA(n),m.i("ac<X.E>")),m=m.i("X.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dv(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dv(J.i(p,"pct"))))+"% at\xe9 "+B.aD(B.dv(J.i(p,"up_to")),!1)
J.bd(q,l)}$.d7b=J.lJ(q,", ")}else{j=B.aB(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.d7b=o>0?B.p(r.$1(o))+"%":""}v=1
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
dg3(d,e,f,g){return new A.pU(g,e,d,f)},
dlA(d){var x
if(typeof d=="number")x=d
else{x=B.f5(B.p(d))
if(x==null)x=0}return x},
dkt(d){var x
if(d==null)x=null
else{x=B.cS(B.p(d))
x=x==null?null:x.d2()}return x},
d68(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.B(J.cL(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a6(B.a([v,D.f.B(J.cL(x==null?"":x))],y.s),new A.cKo(),y.U).Y(0," & ")
return x.length===0?"Cliente":x},
dk6(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.H(g,y.a)
for(x=J.c1(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.a_(J.i(v,"id")),v)}u=new A.cJK(a2)
t=new A.cJL()
w=B.a([],y.P)
for(v=J.c1(a1),s=v.gW(a1);s.q();)w.push(new A.cJJ(f,s.gD(s),a2,d,t).$0())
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
o=F.cNV(p,J.cL(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cS(B.p(m))
m=m==null?h:m.d2()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cL(l==null?"":l)
k=C.bHG.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f5(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.yG(o,p,n,m,l,k,j,v==null?0:v))}return A.dg3(g,d,w,e)},
cLF:function cLF(){},
yG:function yG(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ro:function ro(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bvI:function bvI(){},
bvJ:function bvJ(){},
bvD:function bvD(){},
bvK:function bvK(){},
bvL:function bvL(){},
bvE:function bvE(){},
bvG:function bvG(){},
bvH:function bvH(){},
bvF:function bvF(){},
cKo:function cKo(){},
cJK:function cJK(d){this.a=d},
cJL:function cJL(){},
cJJ:function cJJ(d,e,f,g,h){var _=this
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
A.yG.prototype={
gFX(){var x=this.r-this.w
return x<0?0:x}}
A.ro.prototype={
gbzg(){return this.e==="Pago"},
gm4(d){var x=this.z
return x>0?x:this.f}}
A.pU.prototype={
gaCG(){var x=this.d
return new B.a6(x,new A.bvI(),B.a8(x).i("a6<1>")).cf(0,0,new A.bvJ())},
gazm(){return D.e.cf(this.c,0,new A.bvD())},
gaCH(){var x=this.d
return new B.a6(x,new A.bvK(),B.a8(x).i("a6<1>")).cf(0,0,new A.bvL())},
gazn(){return D.e.cf(this.c,0,new A.bvE())},
gbCp(){var x=this.d
return new B.a6(x,new A.bvG(),B.a8(x).i("a6<1>")).cf(0,0,new A.bvH())},
gazB(){return D.e.cf(C.FT,0,new A.bvF())}}
var z=a.updateTypes(["B(ro)","U(U,ro)","U(U,yG)","U(U,dg4)","ro()"])
A.cLF.prototype={
$1(d){return D.l.aE(d,1)===0?D.l.a5(d,0):D.l.a5(d,1)},
$S:165}
A.bvI.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvJ.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.do2(x,w>0?w:x)},
$S:z+1}
A.bvD.prototype={
$2(d,e){return d+E.do2(e.gFX(),e.r)},
$S:z+2}
A.bvK.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvL.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.mN(x,w>0?w:x))},
$S:z+1}
A.bvE.prototype={
$2(d,e){var x=e.gFX()
return d+(x+E.mN(x,e.r))},
$S:z+2}
A.bvG.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvH.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.mN(x,w>0?w:x)},
$S:z+1}
A.bvF.prototype={
$2(d,e){return D.l.am(d,e.ga8B())},
$S:z+3}
A.cKo.prototype={
$1(d){return d.length!==0},
$S:6}
A.cJK.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.d68(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cL(x==null?"Parceiro":x)}return x},
$S:503}
A.cJL.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cL(x==null?"":x)},
$S:503}
A.cJJ.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d68(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cL(k)
k=l?p:J.i(m,"booking_number")
k=F.cNV(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bIc.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=C.bIl.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.dlA(n.h(o,"amount"))
s=A.dkt(n.h(o,"paid_at"))
r=A.dkt(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cL(o==null?"":o)
n=q.e.$1(m)
return new A.ro(k,w,j,v,u,t,s,r,o,n,A.dlA(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cLF,A.bvI,A.bvK,A.bvG,A.cKo,A.cJK,A.cJL])
x(B.P,[A.yG,A.ro,A.pU])
x(B.cx,[A.bvJ,A.bvD,A.bvL,A.bvE,A.bvH,A.bvF])
w(A.cJJ,B.bQ)})()
var y=(function rtii(){var x=B.D
return{w:x("c3<c,c>"),b:x("r<yG>"),P:x("r<ro>"),s:x("r<c>"),j:x("t<@>"),a:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),U:x("a6<c>"),i:x("U"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bAp=x([],B.D("r<e0G>"))
C.FT=x([],B.D("r<dg4>"))
C.bKg={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bHG=new B.c3(C.bKg,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bJR={deposit:0,final_payment:1,guest_share:2}
C.bIc=new B.c3(C.bJR,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bK6={paid:0,pending:1,failed:2,refunded:3}
C.bIl=new B.c3(C.bK6,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["2g8C/xwjtUFvKkwm4i33NPXi7TI="]=a.current})($__dart_deferred_initializers__);