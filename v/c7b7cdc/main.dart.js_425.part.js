((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
b0m(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b0m=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.SQ(),$async$b0m)
case 6:t=e
$.d2H=B.dw(J.i(t,"platform_commission_percentage"))
$.dmx=B.avZ(J.i(t,"organizer_fee_tiers"),$.d2H)
n=J.i(t,"partner_fee_tiers")
m=B.az(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.avZ(n,m==null?0:m)
m=B.az(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.az(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.az(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.dmy=n.aJt(new B.ew(D.H8,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cZv()
if(y.j.b(s)&&J.dV(s)){q=B.a([],y.s)
for(n=J.bd(s,y.f),m=B.w(n),n=new B.ad(n,n.gA(n),m.i("ad<Y.E>")),m=m.i("Y.E");n.p();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.o(r.$1(B.dw(J.i(p,"pct"))))+"% acima":B.o(r.$1(B.dw(J.i(p,"pct"))))+"% at\xe9 "+B.au(B.dw(J.i(p,"up_to")),!1)
J.b4(q,l)}$.dmz=J.m9(q,", ")}else{j=B.az(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.dmz=o>0?B.o(r.$1(o))+"%":""}v=1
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
return B.m($async$b0m,w)},
dvX(d,e,f,g){return new A.qC(g,e,d,f)},
dBI(d){var x
if(typeof d=="number")x=d
else{x=B.fH(B.o(d))
if(x==null)x=0}return x},
dAv(d){var x
if(d==null)x=null
else{x=B.co(B.o(d))
x=x==null?null:x.c6()}return x},
dlp(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.C(J.cC(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a3(B.a([v,D.f.C(J.cC(x==null?"":x))],y.s),new A.cYd(),y.U).Z(0," & ")
return x.length===0?"Cliente":x},
dA9(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.J(g,y.a)
for(x=J.bO(a0),w=x.gU(a0);w.p();){v=w.gB(w)
f.j(0,B.a0(J.i(v,"id")),v)}u=new A.cXy(a2)
t=new A.cXz()
w=B.a([],y.P)
for(v=J.bO(a1),s=v.gU(a1);s.p();)w.push(new A.cXx(f,s.gB(s),a2,d,t).$0())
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
o=F.d0K(p,J.cC(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.co(B.o(m))
m=m==null?h:m.c6()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cC(l==null?"":l)
k=C.bKx.h(0,s.h(v,i))
if(k==null)k=B.o(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fH(B.o(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.zJ(o,p,n,m,l,k,j,v==null?0:v))}return A.dvX(g,d,w,e)},
cZv:function cZv(){},
zJ:function zJ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
td:function td(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bC8:function bC8(){},
bC9:function bC9(){},
bC3:function bC3(){},
bCa:function bCa(){},
bCb:function bCb(){},
bC4:function bC4(){},
bC6:function bC6(){},
bC7:function bC7(){},
bC5:function bC5(){},
cYd:function cYd(){},
cXy:function cXy(d){this.a=d},
cXz:function cXz(){},
cXx:function cXx(d,e,f,g,h){var _=this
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
A.zJ.prototype={
gGZ(){var x=this.r-this.w
return x<0?0:x}}
A.td.prototype={
gbHo(){return this.e==="Pago"},
gkB(d){var x=this.z
return x>0?x:this.f}}
A.qC.prototype={
gaGU(){var x=this.d
return new B.a3(x,new A.bC8(),B.a8(x).i("a3<1>")).bW(0,0,new A.bC9())},
gaDn(){return D.e.bW(this.c,0,new A.bC3())},
gaGV(){var x=this.d
return new B.a3(x,new A.bCa(),B.a8(x).i("a3<1>")).bW(0,0,new A.bCb())},
gaDo(){return D.e.bW(this.c,0,new A.bC4())},
gbKz(){var x=this.d
return new B.a3(x,new A.bC6(),B.a8(x).i("a3<1>")).bW(0,0,new A.bC7())},
gaDC(){return D.e.bW(C.Ha,0,new A.bC5())}}
var z=a.updateTypes(["C(td)","V(V,td)","V(V,zJ)","V(V,dvY)","td()"])
A.cZv.prototype={
$1(d){return D.j.az(d,1)===0?D.j.a6(d,0):D.j.a6(d,1)},
$S:212}
A.bC8.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bC9.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.dEm(x,w>0?w:x)},
$S:z+1}
A.bC3.prototype={
$2(d,e){return d+E.dEm(e.gGZ(),e.r)},
$S:z+2}
A.bCa.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bCb.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.ni(x,w>0?w:x))},
$S:z+1}
A.bC4.prototype={
$2(d,e){var x=e.gGZ()
return d+(x+E.ni(x,e.r))},
$S:z+2}
A.bC6.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bC7.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.ni(x,w>0?w:x)},
$S:z+1}
A.bC5.prototype={
$2(d,e){return D.j.am(d,e.gabk())},
$S:z+3}
A.cYd.prototype={
$1(d){return d.length!==0},
$S:5}
A.cXy.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.dlp(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cC(x==null?"Parceiro":x)}return x},
$S:516}
A.cXz.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cC(x==null?"":x)},
$S:516}
A.cXx.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.dlp(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cC(k)
k=l?p:J.i(m,"booking_number")
k=F.d0K(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bL3.h(0,n.h(o,"type"))
if(v==null)v=B.o(n.h(o,"type"))
u=C.bLb.h(0,n.h(o,"status"))
if(u==null)u=B.o(n.h(o,"status"))
t=A.dBI(n.h(o,"amount"))
s=A.dAv(n.h(o,"paid_at"))
r=A.dAv(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cC(o==null?"":o)
n=q.e.$1(m)
return new A.td(k,w,j,v,u,t,s,r,o,n,A.dBI(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.cZv,A.bC8,A.bCa,A.bC6,A.cYd,A.cXy,A.cXz])
x(B.P,[A.zJ,A.td,A.qC])
x(B.ci,[A.bC9,A.bC3,A.bCb,A.bC4,A.bC7,A.bC5])
w(A.cXx,B.bN)})()
var y=(function rtii(){var x=B.B
return{w:x("cc<c,c>"),b:x("p<zJ>"),P:x("p<td>"),s:x("p<c>"),j:x("q<@>"),a:x("a2<c,@>"),f:x("a2<@,@>"),N:x("c"),U:x("a3<c>"),i:x("V"),Y:x("a2<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bD7=x([],B.B("p<ei8>"))
C.Ha=x([],B.B("p<dvY>"))
C.bNi={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bKx=new B.cc(C.bNi,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bMS={deposit:0,final_payment:1,guest_share:2}
C.bL3=new B.cc(C.bMS,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bN8={paid:0,pending:1,failed:2,refunded:3}
C.bLb=new B.cc(C.bN8,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["wtGakk7chy3vdRqfmePV1gA5stk="]=a.current})($__dart_deferred_initializers__);