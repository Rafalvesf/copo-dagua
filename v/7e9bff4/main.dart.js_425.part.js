((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
b07(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b07=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.SQ(),$async$b07)
case 6:t=e
$.d2h=B.dx(J.i(t,"platform_commission_percentage"))
$.dm6=B.avQ(J.i(t,"organizer_fee_tiers"),$.d2h)
n=J.i(t,"partner_fee_tiers")
m=B.az(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.avQ(n,m==null?0:m)
m=B.az(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.az(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.az(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.dm7=n.aJn(new B.ex(D.H6,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cZ5()
if(y.j.b(s)&&J.dV(s)){q=B.a([],y.s)
for(n=J.bc(s,y.f),m=B.w(n),n=new B.ad(n,n.gA(n),m.i("ad<Y.E>")),m=m.i("Y.E");n.p();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.o(r.$1(B.dx(J.i(p,"pct"))))+"% acima":B.o(r.$1(B.dx(J.i(p,"pct"))))+"% at\xe9 "+B.at(B.dx(J.i(p,"up_to")),!1)
J.b4(q,l)}$.dm8=J.m7(q,", ")}else{j=B.az(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.dm8=o>0?B.o(r.$1(o))+"%":""}v=1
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
return B.m($async$b07,w)},
dvw(d,e,f,g){return new A.qC(g,e,d,f)},
dBg(d){var x
if(typeof d=="number")x=d
else{x=B.fH(B.o(d))
if(x==null)x=0}return x},
dA3(d){var x
if(d==null)x=null
else{x=B.cp(B.o(d))
x=x==null?null:x.c6()}return x},
dkY(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.C(J.cB(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a3(B.a([v,D.f.C(J.cB(x==null?"":x))],y.s),new A.cXQ(),y.U).Z(0," & ")
return x.length===0?"Cliente":x},
dzI(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.J(g,y.a)
for(x=J.bP(a0),w=x.gU(a0);w.p();){v=w.gB(w)
f.j(0,B.a0(J.i(v,"id")),v)}u=new A.cXa(a2)
t=new A.cXb()
w=B.a([],y.P)
for(v=J.bP(a1),s=v.gU(a1);s.p();)w.push(new A.cX9(f,s.gB(s),a2,d,t).$0())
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
o=F.d0k(p,J.cB(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cp(B.o(m))
m=m==null?h:m.c6()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cB(l==null?"":l)
k=C.bKf.h(0,s.h(v,i))
if(k==null)k=B.o(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fH(B.o(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.zI(o,p,n,m,l,k,j,v==null?0:v))}return A.dvw(g,d,w,e)},
cZ5:function cZ5(){},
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
bBU:function bBU(){},
bBV:function bBV(){},
bBP:function bBP(){},
bBW:function bBW(){},
bBX:function bBX(){},
bBQ:function bBQ(){},
bBS:function bBS(){},
bBT:function bBT(){},
bBR:function bBR(){},
cXQ:function cXQ(){},
cXa:function cXa(d){this.a=d},
cXb:function cXb(){},
cX9:function cX9(d,e,f,g,h){var _=this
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
gbHf(){return this.e==="Pago"},
gkB(d){var x=this.z
return x>0?x:this.f}}
A.qC.prototype={
gaGO(){var x=this.d
return new B.a3(x,new A.bBU(),B.a8(x).i("a3<1>")).bW(0,0,new A.bBV())},
gaDh(){return D.e.bW(this.c,0,new A.bBP())},
gaGP(){var x=this.d
return new B.a3(x,new A.bBW(),B.a8(x).i("a3<1>")).bW(0,0,new A.bBX())},
gaDi(){return D.e.bW(this.c,0,new A.bBQ())},
gbKp(){var x=this.d
return new B.a3(x,new A.bBS(),B.a8(x).i("a3<1>")).bW(0,0,new A.bBT())},
gaDw(){return D.e.bW(C.H8,0,new A.bBR())}}
var z=a.updateTypes(["C(tc)","V(V,tc)","V(V,zI)","V(V,dvx)","tc()"])
A.cZ5.prototype={
$1(d){return D.j.az(d,1)===0?D.j.a6(d,0):D.j.a6(d,1)},
$S:209}
A.bBU.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bBV.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.dDW(x,w>0?w:x)},
$S:z+1}
A.bBP.prototype={
$2(d,e){return d+E.dDW(e.gGV(),e.r)},
$S:z+2}
A.bBW.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bBX.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.ni(x,w>0?w:x))},
$S:z+1}
A.bBQ.prototype={
$2(d,e){var x=e.gGV()
return d+(x+E.ni(x,e.r))},
$S:z+2}
A.bBS.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bBT.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.ni(x,w>0?w:x)},
$S:z+1}
A.bBR.prototype={
$2(d,e){return D.j.am(d,e.gabf())},
$S:z+3}
A.cXQ.prototype={
$1(d){return d.length!==0},
$S:5}
A.cXa.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.dkY(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cB(x==null?"Parceiro":x)}return x},
$S:516}
A.cXb.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cB(x==null?"":x)},
$S:516}
A.cX9.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.dkY(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cB(k)
k=l?p:J.i(m,"booking_number")
k=F.d0k(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bKM.h(0,n.h(o,"type"))
if(v==null)v=B.o(n.h(o,"type"))
u=C.bKU.h(0,n.h(o,"status"))
if(u==null)u=B.o(n.h(o,"status"))
t=A.dBg(n.h(o,"amount"))
s=A.dA3(n.h(o,"paid_at"))
r=A.dA3(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cB(o==null?"":o)
n=q.e.$1(m)
return new A.tc(k,w,j,v,u,t,s,r,o,n,A.dBg(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.cZ5,A.bBU,A.bBW,A.bBS,A.cXQ,A.cXa,A.cXb])
x(B.P,[A.zI,A.tc,A.qC])
x(B.cj,[A.bBV,A.bBP,A.bBX,A.bBQ,A.bBT,A.bBR])
w(A.cX9,B.bM)})()
var y=(function rtii(){var x=B.B
return{w:x("cc<c,c>"),b:x("p<zI>"),P:x("p<tc>"),s:x("p<c>"),j:x("q<@>"),a:x("a2<c,@>"),f:x("a2<@,@>"),N:x("c"),U:x("a3<c>"),i:x("V"),Y:x("a2<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bCR=x([],B.B("p<ehL>"))
C.H8=x([],B.B("p<dvx>"))
C.bN0={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bKf=new B.cc(C.bN0,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bMA={deposit:0,final_payment:1,guest_share:2}
C.bKM=new B.cc(C.bMA,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bMR={paid:0,pending:1,failed:2,refunded:3}
C.bKU=new B.cc(C.bMR,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["JPGUFEXBp6+Aas/b/pqSFQUsAVs="]=a.current})($__dart_deferred_initializers__);