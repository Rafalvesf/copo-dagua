((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
b_q(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b_q=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.Sy(),$async$b_q)
case 6:t=e
$.d_i=B.dt(J.i(t,"platform_commission_percentage"))
$.diN=B.avf(J.i(t,"organizer_fee_tiers"),$.d_i)
n=J.i(t,"partner_fee_tiers")
m=B.az(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.avf(n,m==null?0:m)
m=B.az(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.az(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.az(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.diO=n.aIx(new B.ex(D.GU,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cWb()
if(y.j.b(s)&&J.dS(s)){q=B.a([],y.s)
for(n=J.bi(s,y.f),m=B.w(n),n=new B.ae(n,n.gA(n),m.i("ae<X.E>")),m=m.i("X.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.o(r.$1(B.dt(J.i(p,"pct"))))+"% acima":B.o(r.$1(B.dt(J.i(p,"pct"))))+"% at\xe9 "+B.ay(B.dt(J.i(p,"up_to")),!1)
J.b6(q,l)}$.diP=J.m6(q,", ")}else{j=B.az(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.diP=o>0?B.o(r.$1(o))+"%":""}v=1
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
return B.m($async$b_q,w)},
ds5(d,e,f,g){return new A.qw(g,e,d,f)},
dxN(d){var x
if(typeof d=="number")x=d
else{x=B.fD(B.o(d))
if(x==null)x=0}return x},
dwB(d){var x
if(d==null)x=null
else{x=B.cw(B.o(d))
x=x==null?null:x.ci()}return x},
dhF(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.B(J.cB(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a3(B.a([v,D.f.B(J.cB(x==null?"":x))],y.s),new A.cUV(),y.U).Z(0," & ")
return x.length===0?"Cliente":x},
dwf(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.I(g,y.a)
for(x=J.bR(a0),w=x.gU(a0);w.q();){v=w.gC(w)
f.j(0,B.a0(J.i(v,"id")),v)}u=new A.cUf(a2)
t=new A.cUg()
w=B.a([],y.P)
for(v=J.bR(a1),s=v.gU(a1);s.q();)w.push(new A.cUe(f,s.gC(s),a2,d,t).$0())
r=B.I(g,y.i)
for(g=v.gU(a1);g.q();){f=g.gC(g)
v=J.a7(f)
if(J.p(v.h(f,i),"paid")){q=B.a0(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fD(B.o(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gU(a0),x=y.Y;f.q();){v=f.gC(f)
s=J.a7(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=F.cYq(p,J.cB(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cw(B.o(m))
m=m==null?h:m.ci()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cB(l==null?"":l)
k=C.bJW.h(0,s.h(v,i))
if(k==null)k=B.o(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fD(B.o(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.zE(o,p,n,m,l,k,j,v==null?0:v))}return A.ds5(g,d,w,e)},
cWb:function cWb(){},
zE:function zE(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
t7:function t7(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
qw:function qw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bBf:function bBf(){},
bBg:function bBg(){},
bBa:function bBa(){},
bBh:function bBh(){},
bBi:function bBi(){},
bBb:function bBb(){},
bBd:function bBd(){},
bBe:function bBe(){},
bBc:function bBc(){},
cUV:function cUV(){},
cUf:function cUf(d){this.a=d},
cUg:function cUg(){},
cUe:function cUe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h}},C
J=c[1]
B=c[0]
D=c[2]
F=c[170]
E=c[181]
A=a.updateHolder(c[148],A)
C=c[213]
A.zE.prototype={
gGN(){var x=this.r-this.w
return x<0?0:x}}
A.t7.prototype={
gbFG(){return this.e==="Pago"},
gkA(d){var x=this.z
return x>0?x:this.f}}
A.qw.prototype={
gaFY(){var x=this.d
return new B.a3(x,new A.bBf(),B.a8(x).i("a3<1>")).c9(0,0,new A.bBg())},
gaCs(){return D.e.c9(this.c,0,new A.bBa())},
gaFZ(){var x=this.d
return new B.a3(x,new A.bBh(),B.a8(x).i("a3<1>")).c9(0,0,new A.bBi())},
gaCt(){return D.e.c9(this.c,0,new A.bBb())},
gbIR(){var x=this.d
return new B.a3(x,new A.bBd(),B.a8(x).i("a3<1>")).c9(0,0,new A.bBe())},
gaCH(){return D.e.c9(C.GW,0,new A.bBc())}}
var z=a.updateTypes(["z(t7)","V(V,t7)","V(V,zE)","V(V,ds6)","t7()"])
A.cWb.prototype={
$1(d){return D.j.aC(d,1)===0?D.j.a6(d,0):D.j.a6(d,1)},
$S:194}
A.bBf.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bBg.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.dAo(x,w>0?w:x)},
$S:z+1}
A.bBa.prototype={
$2(d,e){return d+E.dAo(e.gGN(),e.r)},
$S:z+2}
A.bBh.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bBi.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.ng(x,w>0?w:x))},
$S:z+1}
A.bBb.prototype={
$2(d,e){var x=e.gGN()
return d+(x+E.ng(x,e.r))},
$S:z+2}
A.bBd.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bBe.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.ng(x,w>0?w:x)},
$S:z+1}
A.bBc.prototype={
$2(d,e){return D.j.al(d,e.gaaK())},
$S:z+3}
A.cUV.prototype={
$1(d){return d.length!==0},
$S:5}
A.cUf.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.dhF(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cB(x==null?"Parceiro":x)}return x},
$S:524}
A.cUg.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cB(x==null?"":x)},
$S:524}
A.cUe.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.dhF(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cB(k)
k=l?p:J.i(m,"booking_number")
k=F.cYq(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bKs.h(0,n.h(o,"type"))
if(v==null)v=B.o(n.h(o,"type"))
u=C.bKA.h(0,n.h(o,"status"))
if(u==null)u=B.o(n.h(o,"status"))
t=A.dxN(n.h(o,"amount"))
s=A.dwB(n.h(o,"paid_at"))
r=A.dwB(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cB(o==null?"":o)
n=q.e.$1(m)
return new A.t7(k,w,j,v,u,t,s,r,o,n,A.dxN(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bt,[A.cWb,A.bBf,A.bBh,A.bBd,A.cUV,A.cUf,A.cUg])
x(B.O,[A.zE,A.t7,A.qw])
x(B.cj,[A.bBg,A.bBa,A.bBi,A.bBb,A.bBe,A.bBc])
w(A.cUe,B.bN)})()
var y=(function rtii(){var x=B.A
return{w:x("ca<c,c>"),b:x("q<zE>"),P:x("q<t7>"),s:x("q<c>"),j:x("r<@>"),a:x("a2<c,@>"),f:x("a2<@,@>"),N:x("c"),U:x("a3<c>"),i:x("V"),Y:x("a2<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bCx=x([],B.A("q<ee1>"))
C.GW=x([],B.A("q<ds6>"))
C.bMH={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bJW=new B.ca(C.bMH,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bMg={deposit:0,final_payment:1,guest_share:2}
C.bKs=new B.ca(C.bMg,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bMx={paid:0,pending:1,failed:2,refunded:3}
C.bKA=new B.ca(C.bMx,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["BpYTo7rhm0JP0M/c9CTNT1IU96s="]=a.current})($__dart_deferred_initializers__);