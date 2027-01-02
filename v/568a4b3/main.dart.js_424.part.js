((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
b0f(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b0f=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.SQ(),$async$b0f)
case 6:t=e
$.d2M=B.dy(J.i(t,"platform_commission_percentage"))
$.dmA=B.avV(J.i(t,"organizer_fee_tiers"),$.d2M)
n=J.i(t,"partner_fee_tiers")
m=B.az(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.avV(n,m==null?0:m)
m=B.az(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.az(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.az(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.dmB=n.aJw(new B.ey(D.Ha,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cZA()
if(y.j.b(s)&&J.dP(s)){q=B.a([],y.s)
for(n=J.bc(s,y.f),m=B.w(n),n=new B.ad(n,n.gA(n),m.i("ad<Y.E>")),m=m.i("Y.E");n.p();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.o(r.$1(B.dy(J.i(p,"pct"))))+"% acima":B.o(r.$1(B.dy(J.i(p,"pct"))))+"% at\xe9 "+B.at(B.dy(J.i(p,"up_to")),!1)
J.b4(q,l)}$.dmC=J.m9(q,", ")}else{j=B.az(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.dmC=o>0?B.o(r.$1(o))+"%":""}v=1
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
return B.m($async$b0f,w)},
dw7(d,e,f,g){return new A.qE(g,e,d,f)},
dBS(d){var x
if(typeof d=="number")x=d
else{x=B.fH(B.o(d))
if(x==null)x=0}return x},
dAF(d){var x
if(d==null)x=null
else{x=B.cq(B.o(d))
x=x==null?null:x.c6()}return x},
dls(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.C(J.cB(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a3(B.a([v,D.f.C(J.cB(x==null?"":x))],y.s),new A.cYk(),y.U).Z(0," & ")
return x.length===0?"Cliente":x},
dAj(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.J(g,y.a)
for(x=J.bP(a0),w=x.gU(a0);w.p();){v=w.gB(w)
f.j(0,B.a1(J.i(v,"id")),v)}u=new A.cXF(a2)
t=new A.cXG()
w=B.a([],y.P)
for(v=J.bP(a1),s=v.gU(a1);s.p();)w.push(new A.cXE(f,s.gB(s),a2,d,t).$0())
r=B.J(g,y.i)
for(g=v.gU(a1);g.p();){f=g.gB(g)
v=J.a7(f)
if(J.r(v.h(f,i),"paid")){q=B.a1(v.h(f,"booking_id"))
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
o=F.d0P(p,J.cB(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cq(B.o(m))
m=m==null?h:m.c6()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cB(l==null?"":l)
k=C.bKy.h(0,s.h(v,i))
if(k==null)k=B.o(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fH(B.o(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.zJ(o,p,n,m,l,k,j,v==null?0:v))}return A.dw7(g,d,w,e)},
cZA:function cZA(){},
zJ:function zJ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
te:function te(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
qE:function qE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bC3:function bC3(){},
bC4:function bC4(){},
bBZ:function bBZ(){},
bC5:function bC5(){},
bC6:function bC6(){},
bC_:function bC_(){},
bC1:function bC1(){},
bC2:function bC2(){},
bC0:function bC0(){},
cYk:function cYk(){},
cXF:function cXF(d){this.a=d},
cXG:function cXG(){},
cXE:function cXE(d,e,f,g,h){var _=this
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
gGY(){var x=this.r-this.w
return x<0?0:x}}
A.te.prototype={
gbHC(){return this.e==="Pago"},
gkB(d){var x=this.z
return x>0?x:this.f}}
A.qE.prototype={
gaGX(){var x=this.d
return new B.a3(x,new A.bC3(),B.a8(x).i("a3<1>")).bW(0,0,new A.bC4())},
gaDq(){return D.e.bW(this.c,0,new A.bBZ())},
gaGY(){var x=this.d
return new B.a3(x,new A.bC5(),B.a8(x).i("a3<1>")).bW(0,0,new A.bC6())},
gaDr(){return D.e.bW(this.c,0,new A.bC_())},
gbKM(){var x=this.d
return new B.a3(x,new A.bC1(),B.a8(x).i("a3<1>")).bW(0,0,new A.bC2())},
gaDF(){return D.e.bW(C.Hc,0,new A.bC0())}}
var z=a.updateTypes(["C(te)","V(V,te)","V(V,zJ)","V(V,dw8)","te()"])
A.cZA.prototype={
$1(d){return D.j.az(d,1)===0?D.j.a7(d,0):D.j.a7(d,1)},
$S:186}
A.bC3.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bC4.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.dEx(x,w>0?w:x)},
$S:z+1}
A.bBZ.prototype={
$2(d,e){return d+E.dEx(e.gGY(),e.r)},
$S:z+2}
A.bC5.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bC6.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.nj(x,w>0?w:x))},
$S:z+1}
A.bC_.prototype={
$2(d,e){var x=e.gGY()
return d+(x+E.nj(x,e.r))},
$S:z+2}
A.bC1.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bC2.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.nj(x,w>0?w:x)},
$S:z+1}
A.bC0.prototype={
$2(d,e){return D.j.am(d,e.gabo())},
$S:z+3}
A.cYk.prototype={
$1(d){return d.length!==0},
$S:6}
A.cXF.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.dls(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cB(x==null?"Parceiro":x)}return x},
$S:517}
A.cXG.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cB(x==null?"":x)},
$S:517}
A.cXE.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.dls(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cB(k)
k=l?p:J.i(m,"booking_number")
k=F.d0P(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bL4.h(0,n.h(o,"type"))
if(v==null)v=B.o(n.h(o,"type"))
u=C.bLc.h(0,n.h(o,"status"))
if(u==null)u=B.o(n.h(o,"status"))
t=A.dBS(n.h(o,"amount"))
s=A.dAF(n.h(o,"paid_at"))
r=A.dAF(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cB(o==null?"":o)
n=q.e.$1(m)
return new A.te(k,w,j,v,u,t,s,r,o,n,A.dBS(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.cZA,A.bC3,A.bC5,A.bC1,A.cYk,A.cXF,A.cXG])
x(B.P,[A.zJ,A.te,A.qE])
x(B.ck,[A.bC4,A.bBZ,A.bC6,A.bC_,A.bC2,A.bC0])
w(A.cXE,B.bO)})()
var y=(function rtii(){var x=B.B
return{w:x("cd<c,c>"),b:x("p<zJ>"),P:x("p<te>"),s:x("p<c>"),j:x("q<@>"),a:x("a2<c,@>"),f:x("a2<@,@>"),N:x("c"),U:x("a3<c>"),i:x("V"),Y:x("a2<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bD9=x([],B.B("p<eil>"))
C.Hc=x([],B.B("p<dw8>"))
C.bNj={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bKy=new B.cd(C.bNj,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bMT={deposit:0,final_payment:1,guest_share:2}
C.bL4=new B.cd(C.bMT,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bN9={paid:0,pending:1,failed:2,refunded:3}
C.bLc=new B.cd(C.bN9,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["JJMKydVNQoA8oPTB4elX2hgrXCM="]=a.current})($__dart_deferred_initializers__);