((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,F,E,A={
aWW(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$aWW=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.R8(),$async$aWW)
case 6:t=e
$.cPt=B.du(J.i(t,"platform_commission_percentage"))
$.d6Z=B.asv(J.i(t,"organizer_fee_tiers"),$.cPt)
n=J.i(t,"partner_fee_tiers")
m=B.ay(J.i(t,"partner_fee_percentage"))
if(m==null)m=null
n=B.asv(n,m==null?0:m)
m=B.ay(J.i(t,"fixed_fee_cents"))
if(m==null)m=null
if(m==null)m=100
l=B.ay(J.i(t,"partner_small_order_cents"))
if(l==null)l=null
if(l==null)l=1500
k=B.ay(J.i(t,"partner_small_fixed_fee_cents"))
if(k==null)k=null
if(k==null)k=50
$.d7_=n.aFa(new B.er(D.FT,0,m/100,l/100,k/100))
s=J.i(t,"partner_fee_tiers")
r=new A.cLr()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bg(s,y.f),m=B.v(n),n=new B.ac(n,n.gA(n),m.i("ac<X.E>")),m=m.i("X.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.du(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.du(J.i(p,"pct"))))+"% at\xe9 "+B.aD(B.du(J.i(p,"up_to")),!1)
J.bd(q,l)}$.d70=J.lK(q,", ")}else{j=B.ay(J.i(t,"partner_fee_percentage"))
o=j==null?0:j
$.d70=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$aWW,w)},
dfS(d,e,f,g){return new A.pU(g,e,d,f)},
dlo(d){var x
if(typeof d=="number")x=d
else{x=B.f6(B.p(d))
if(x==null)x=0}return x},
dkh(d){var x
if(d==null)x=null
else{x=B.cP(B.p(d))
x=x==null?null:x.cX()}return x},
d5Y(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=D.f.B(J.cL(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a6(B.a([v,D.f.B(J.cL(x==null?"":x))],y.s),new A.cKa(),y.U).Y(0," & ")
return x.length===0?"Cliente":x},
djV(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.H(g,y.a)
for(x=J.c1(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.a_(J.i(v,"id")),v)}u=new A.cJw(a2)
t=new A.cJx()
w=B.a([],y.P)
for(v=J.c1(a1),s=v.gW(a1);s.q();)w.push(new A.cJv(f,s.gD(s),a2,d,t).$0())
r=B.H(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a7(f)
if(J.o(v.h(f,i),"paid")){q=B.a_(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.f6(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a7(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=F.cNG(p,J.cL(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cP(B.p(m))
m=m==null?h:m.cX()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cL(l==null?"":l)
k=C.bHs.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f6(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.yF(o,p,n,m,l,k,j,v==null?0:v))}return A.dfS(g,d,w,e)},
cLr:function cLr(){},
yF:function yF(d,e,f,g,h,i,j,k){var _=this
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
bvG:function bvG(){},
bvH:function bvH(){},
bvB:function bvB(){},
bvI:function bvI(){},
bvJ:function bvJ(){},
bvC:function bvC(){},
bvE:function bvE(){},
bvF:function bvF(){},
bvD:function bvD(){},
cKa:function cKa(){},
cJw:function cJw(d){this.a=d},
cJx:function cJx(){},
cJv:function cJv(d,e,f,g,h){var _=this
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
A.yF.prototype={
gFX(){var x=this.r-this.w
return x<0?0:x}}
A.ro.prototype={
gbzg(){return this.e==="Pago"},
gm4(d){var x=this.z
return x>0?x:this.f}}
A.pU.prototype={
gaCG(){var x=this.d
return new B.a6(x,new A.bvG(),B.a8(x).i("a6<1>")).cf(0,0,new A.bvH())},
gazl(){return D.e.cf(this.c,0,new A.bvB())},
gaCH(){var x=this.d
return new B.a6(x,new A.bvI(),B.a8(x).i("a6<1>")).cf(0,0,new A.bvJ())},
gazm(){return D.e.cf(this.c,0,new A.bvC())},
gbCp(){var x=this.d
return new B.a6(x,new A.bvE(),B.a8(x).i("a6<1>")).cf(0,0,new A.bvF())},
gazB(){return D.e.cf(C.FW,0,new A.bvD())}}
var z=a.updateTypes(["B(ro)","U(U,ro)","U(U,yF)","U(U,dfT)","ro()"])
A.cLr.prototype={
$1(d){return D.l.aD(d,1)===0?D.l.a5(d,0):D.l.a5(d,1)},
$S:185}
A.bvG.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvH.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.dnR(x,w>0?w:x)},
$S:z+1}
A.bvB.prototype={
$2(d,e){return d+E.dnR(e.gFX(),e.r)},
$S:z+2}
A.bvI.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvJ.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+E.mM(x,w>0?w:x))},
$S:z+1}
A.bvC.prototype={
$2(d,e){var x=e.gFX()
return d+(x+E.mM(x,e.r))},
$S:z+2}
A.bvE.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bvF.prototype={
$2(d,e){var x=e.f,w=e.z
return d+E.mM(x,w>0?w:x)},
$S:z+1}
A.bvD.prototype={
$2(d,e){return D.l.al(d,e.ga8z())},
$S:z+3}
A.cKa.prototype={
$1(d){return d.length!==0},
$S:6}
A.cJw.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.d5Y(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cL(x==null?"Parceiro":x)}return x},
$S:385}
A.cJx.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cL(x==null?"":x)},
$S:385}
A.cJv.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d5Y(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cL(k)
k=l?p:J.i(m,"booking_number")
k=F.cNG(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=C.bHZ.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=C.bI7.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.dlo(n.h(o,"amount"))
s=A.dkh(n.h(o,"paid_at"))
r=A.dkh(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cL(o==null?"":o)
n=q.e.$1(m)
return new A.ro(k,w,j,v,u,t,s,r,o,n,A.dlo(l?p:J.i(m,"total_amount")))},
$S:z+4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cLr,A.bvG,A.bvI,A.bvE,A.cKa,A.cJw,A.cJx])
x(B.O,[A.yF,A.ro,A.pU])
x(B.cy,[A.bvH,A.bvB,A.bvJ,A.bvC,A.bvF,A.bvD])
w(A.cJv,B.bQ)})()
var y=(function rtii(){var x=B.D
return{w:x("c3<c,c>"),b:x("r<yF>"),P:x("r<ro>"),s:x("r<c>"),j:x("t<@>"),a:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),U:x("a6<c>"),i:x("U"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.bAc=x([],B.D("r<e0w>"))
C.FW=x([],B.D("r<dfT>"))
C.bK2={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
C.bHs=new B.c3(C.bK2,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
C.bJD={deposit:0,final_payment:1,guest_share:2}
C.bHZ=new B.c3(C.bJD,["Sinal","Pagamento final","Parte de convidado"],y.w)
C.bJT={paid:0,pending:1,failed:2,refunded:3}
C.bI7=new B.c3(C.bJT,["Pago","Pendente","Falhou","Reembolsado"],y.w)})()};
(a=>{a["32beoqmVHG/Zfref2hkZONZ8d3I="]=a.current})($__dart_deferred_initializers__);