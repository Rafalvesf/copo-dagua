((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
aZa(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$aZa=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.RX(),$async$aZa)
case 6:t=e
$.cVk=B.dA(J.i(t,"platform_commission_percentage"))
$.dda=B.aug(J.i(t,"organizer_fee_tiers"),$.cVk)
n=J.i(t,"partner_fee_tiers")
m=B.aB(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.aug(n,m==null?0:m)
m=B.aB(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.aB(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.aB(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.ddb=n.aHd(new B.ew(D.Gt,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cRf()
if(y.j.b(s)&&J.dO(s)){q=B.a([],y.s)
for(n=J.bh(s,y.f),m=B.v(n),n=new B.ac(n,n.gA(n),m.i("ac<X.E>")),m=m.i("X.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dA(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dA(J.i(p,"pct"))))+"% at\xe9 "+B.aD(B.dA(J.i(p,"up_to")),!1)
J.bc(q,l)}$.ddc=J.lY(q,", ")}else{j=B.aB(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.ddc=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$aZa,w)},
dmi(d,e,f,g){return new A.qh(g,e,d,f)},
drW(d){var x
if(typeof d=="number")x=d
else{x=B.fc(B.p(d))
if(x==null)x=0}return x},
dqL(d){var x
if(d==null)x=null
else{x=B.cV(B.p(d))
x=x==null?null:x.d8()}return x},
dc5(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.B(J.cz(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a5(B.a([v,D.f.B(J.cz(x==null?"":x))],y.s),new A.cPZ(),y.U).a_(0," & ")
return x.length===0?"Cliente":x},
dqo(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.H(g,y.a)
for(x=J.c4(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.a1(J.i(v,"id")),v)}u=new A.cPk(a2)
t=new A.cPl()
w=B.a([],y.P)
for(v=J.c4(a1),s=v.gW(a1);s.q();)w.push(new A.cPj(f,s.gD(s),a2,d,t).$0())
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
o=F.cTv(p,J.cz(o),s.h(v,"reference"))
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
g.push(new A.zj(o,p,n,m,l,k,j,v==null?0:v))}return A.dmi(g,d,w,e)},
cRf:function cRf(){},
zj:function zj(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
rR:function rR(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
qh:function qh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
byZ:function byZ(){},
bz_:function bz_(){},
byU:function byU(){},
bz0:function bz0(){},
bz1:function bz1(){},
byV:function byV(){},
byX:function byX(){},
byY:function byY(){},
byW:function byW(){},
cPZ:function cPZ(){},
cPk:function cPk(d){this.a=d},
cPl:function cPl(){},
cPj:function cPj(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h}},C
J=c[1]
B=c[0]
D=c[2]
F=c[159]
E=c[170]
A=a.updateHolder(c[138],A)
C=c[198]
A.zj.prototype={
gGo(){var x=this.r-this.w
return x<0?0:x}}
A.rR.prototype={
gbDk(){return this.e==="Pago"},
gmd(d){var x=this.z
return x>0?x:this.f}}
A.qh.prototype={
gaEG(){var x=this.d
return new B.a5(x,new A.byZ(),B.a8(x).i("a5<1>")).cd(0,0,new A.bz_())},
gaBb(){return D.e.cd(this.c,0,new A.byU())},
gaEH(){var x=this.d
return new B.a5(x,new A.bz0(),B.a8(x).i("a5<1>")).cd(0,0,new A.bz1())},
gaBc(){return D.e.cd(this.c,0,new A.byV())},
gbGu(){var x=this.d
return new B.a5(x,new A.byX(),B.a8(x).i("a5<1>")).cd(0,0,new A.byY())},
gaBq(){return D.e.cd(C.Gv,0,new A.byW())}}
var z=a.updateTypes(["A(rR)","U(U,rR)","U(U,zj)","U(U,dmj)","rR()"])
A.cRf.prototype={
$1(d){return D.k.aA(d,1)===0?D.k.a5(d,0):D.k.a5(d,1)},
$S:198}
A.byZ.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bz_.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.dup(x,w>0?w:x)},
$S:z+1}
A.byU.prototype={
$2(d,e){return d+E.dup(e.gGo(),e.r)},
$S:z+2}
A.bz0.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bz1.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.n6(x,w>0?w:x))},
$S:z+1}
A.byV.prototype={
$2(d,e){var x=e.gGo()
return d+(x+E.n6(x,e.r))},
$S:z+2}
A.byX.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.byY.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.n6(x,w>0?w:x)},
$S:z+1}
A.byW.prototype={
$2(d,e){return D.k.ai(d,e.ga9L())},
$S:z+3}
A.cPZ.prototype={
$1(d){return d.length!==0},
$S:6}
A.cPk.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.dc5(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cz(x==null?"Parceiro":x)}return x},
$S:522}
A.cPl.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cz(x==null?"":x)},
$S:522}
A.cPj.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.dc5(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cz(k)
k=l?p:J.i(m,"booking_number")
k=F.cTv(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bJg.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=C.bJp.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.drW(n.h(o,"amount"))
s=A.dqL(n.h(o,"paid_at"))
r=A.dqL(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cz(o==null?"":o)
n=q.e.$1(m)
return new A.rR(k,w,j,v,u,t,s,r,o,n,A.drW(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cRf,A.byZ,A.bz0,A.byX,A.cPZ,A.cPk,A.cPl])
x(B.O,[A.zj,A.rR,A.qh])
x(B.cs,[A.bz_,A.byU,A.bz1,A.byV,A.byY,A.byW])
w(A.cPj,B.bQ)})()
var y=(function rtii(){var x=B.B
return{w:x("c8<c,c>"),b:x("r<zj>"),P:x("r<rR>"),s:x("r<c>"),j:x("t<@>"),a:x("a3<c,@>"),f:x("a3<@,@>"),N:x("c"),U:x("a5<c>"),i:x("U"),Y:x("a3<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bBo=x([],B.B("r<e7H>"))
C.Gv=x([],B.B("r<dmj>"))
C.bLk={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bIK=new B.c8(C.bLk,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bKV={deposit:0,final_payment:1,guest_share:2}
C.bJg=new B.c8(C.bKV,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bLa={paid:0,pending:1,failed:2,refunded:3}
C.bJp=new B.c8(C.bLa,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["QfxpldKl+NV7fi7A4nl80eai86c="]=a.current})($__dart_deferred_initializers__);