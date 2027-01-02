((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
b06(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b06=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.SP(),$async$b06)
case 6:t=e
$.d2a=B.dx(J.i(t,"platform_commission_percentage"))
$.dlZ=B.avP(J.i(t,"organizer_fee_tiers"),$.d2a)
n=J.i(t,"partner_fee_tiers")
m=B.az(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.avP(n,m==null?0:m)
m=B.az(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.az(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.az(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.dm_=n.aJm(new B.ew(D.H6,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cYZ()
if(y.j.b(s)&&J.dV(s)){q=B.a([],y.s)
for(n=J.bc(s,y.f),m=B.w(n),n=new B.ad(n,n.gA(n),m.i("ad<Y.E>")),m=m.i("Y.E");n.p();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.o(r.$1(B.dx(J.i(p,"pct"))))+"% acima":B.o(r.$1(B.dx(J.i(p,"pct"))))+"% at\xe9 "+B.at(B.dx(J.i(p,"up_to")),!1)
J.b4(q,l)}$.dm0=J.m7(q,", ")}else{j=B.az(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.dm0=o>0?B.o(r.$1(o))+"%":""}v=1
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
return B.m($async$b06,w)},
dvp(d,e,f,g){return new A.qC(g,e,d,f)},
dB9(d){var x
if(typeof d=="number")x=d
else{x=B.fH(B.o(d))
if(x==null)x=0}return x},
dzX(d){var x
if(d==null)x=null
else{x=B.cp(B.o(d))
x=x==null?null:x.c6()}return x},
dkS(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.C(J.cB(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a3(B.a([v,D.f.C(J.cB(x==null?"":x))],y.s),new A.cXJ(),y.U).Z(0," & ")
return x.length===0?"Cliente":x},
dzB(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.J(g,y.a)
for(x=J.bO(a0),w=x.gU(a0);w.p();){v=w.gB(w)
f.j(0,B.a0(J.i(v,"id")),v)}u=new A.cX3(a2)
t=new A.cX4()
w=B.a([],y.P)
for(v=J.bO(a1),s=v.gU(a1);s.p();)w.push(new A.cX2(f,s.gB(s),a2,d,t).$0())
r=B.J(g,y.i)
for(g=v.gU(a1);g.p();){f=g.gB(g)
v=J.a7(f)
if(J.r(v.h(f,i),"paid")){q=B.a0(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fH(B.o(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gU(a0),x=y.Y;f.p();){v=f.gB(f)
s=J.a7(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=F.d0d(p,J.cB(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cp(B.o(m))
m=m==null?h:m.c6()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cB(l==null?"":l)
k=C.bKg.h(0,s.h(v,i))
if(k==null)k=B.o(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fH(B.o(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.zI(o,p,n,m,l,k,j,v==null?0:v))}return A.dvp(g,d,w,e)},
cYZ:function cYZ(){},
zI:function zI(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
tc:function tc(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
qC:function qC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bBR:function bBR(){},
bBS:function bBS(){},
bBM:function bBM(){},
bBT:function bBT(){},
bBU:function bBU(){},
bBN:function bBN(){},
bBP:function bBP(){},
bBQ:function bBQ(){},
bBO:function bBO(){},
cXJ:function cXJ(){},
cX3:function cX3(d){this.a=d},
cX4:function cX4(){},
cX2:function cX2(d,e,f,g,h){var _=this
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
A.zI.prototype={
gGV(){var x=this.r-this.w
return x<0?0:x}}
A.tc.prototype={
gbHd(){return this.e==="Pago"},
gkB(d){var x=this.z
return x>0?x:this.f}}
A.qC.prototype={
gaGN(){var x=this.d
return new B.a3(x,new A.bBR(),B.a8(x).i("a3<1>")).bW(0,0,new A.bBS())},
gaDg(){return D.e.bW(this.c,0,new A.bBM())},
gaGO(){var x=this.d
return new B.a3(x,new A.bBT(),B.a8(x).i("a3<1>")).bW(0,0,new A.bBU())},
gaDh(){return D.e.bW(this.c,0,new A.bBN())},
gbKn(){var x=this.d
return new B.a3(x,new A.bBP(),B.a8(x).i("a3<1>")).bW(0,0,new A.bBQ())},
gaDv(){return D.e.bW(C.H8,0,new A.bBO())}}
var z=a.updateTypes(["C(tc)","V(V,tc)","V(V,zI)","V(V,dvq)","tc()"])
A.cYZ.prototype={
$1(d){return D.j.az(d,1)===0?D.j.a6(d,0):D.j.a6(d,1)},
$S:202}
A.bBR.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bBS.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.dDP(x,w>0?w:x)},
$S:z+1}
A.bBM.prototype={
$2(d,e){return d+E.dDP(e.gGV(),e.r)},
$S:z+2}
A.bBT.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bBU.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.ni(x,w>0?w:x))},
$S:z+1}
A.bBN.prototype={
$2(d,e){var x=e.gGV()
return d+(x+E.ni(x,e.r))},
$S:z+2}
A.bBP.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bBQ.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.ni(x,w>0?w:x)},
$S:z+1}
A.bBO.prototype={
$2(d,e){return D.j.am(d,e.gabf())},
$S:z+3}
A.cXJ.prototype={
$1(d){return d.length!==0},
$S:6}
A.cX3.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.dkS(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cB(x==null?"Parceiro":x)}return x},
$S:516}
A.cX4.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cB(x==null?"":x)},
$S:516}
A.cX2.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.dkS(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cB(k)
k=l?p:J.i(m,"booking_number")
k=F.d0d(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bKN.h(0,n.h(o,"type"))
if(v==null)v=B.o(n.h(o,"type"))
u=C.bKV.h(0,n.h(o,"status"))
if(u==null)u=B.o(n.h(o,"status"))
t=A.dB9(n.h(o,"amount"))
s=A.dzX(n.h(o,"paid_at"))
r=A.dzX(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cB(o==null?"":o)
n=q.e.$1(m)
return new A.tc(k,w,j,v,u,t,s,r,o,n,A.dB9(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.cYZ,A.bBR,A.bBT,A.bBP,A.cXJ,A.cX3,A.cX4])
x(B.P,[A.zI,A.tc,A.qC])
x(B.ci,[A.bBS,A.bBM,A.bBU,A.bBN,A.bBQ,A.bBO])
w(A.cX2,B.bM)})()
var y=(function rtii(){var x=B.B
return{w:x("cc<c,c>"),b:x("p<zI>"),P:x("p<tc>"),s:x("p<c>"),j:x("q<@>"),a:x("a2<c,@>"),f:x("a2<@,@>"),N:x("c"),U:x("a3<c>"),i:x("V"),Y:x("a2<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bCS=x([],B.B("p<ehE>"))
C.H8=x([],B.B("p<dvq>"))
C.bN1={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bKg=new B.cc(C.bN1,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bMB={deposit:0,final_payment:1,guest_share:2}
C.bKN=new B.cc(C.bMB,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bMS={paid:0,pending:1,failed:2,refunded:3}
C.bKV=new B.cc(C.bMS,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["m6w8/NlGh+qx7Zcn453xBusbXmU="]=a.current})($__dart_deferred_initializers__);