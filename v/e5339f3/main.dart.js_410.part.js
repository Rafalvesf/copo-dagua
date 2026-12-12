((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dt1(d,e,f){var x=e.i("@<0>").b7(f),w=new B.aR($.aW,x.i("aR<+(1,2)>")),v=new A.OS(d.a,e.i("OS<0>")),u=new A.OS(d.b,f.i("OS<0>"))
A.dCC(B.a([v,u],y.a),new A.b8N(new B.Q2(w,x.i("Q2<+(1,2)>")),v,u,e,f))
return w},
dCC(d,e){var x={},w=x.a=x.b=0,v=new A.c_1(x,d,e)
for(;w<2;++w)d[w].bmi(v)},
b8N:function b8N(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6d:function a6d(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OS:function OS(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_2:function c_2(d,e){this.a=d
this.b=e},
c_3:function c_3(d,e){this.a=d
this.b=e},
c_1:function c_1(d,e,f){this.a=d
this.b=e
this.c=f},
alk(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$alk=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alN(),$async$alk)
case 6:t=e
$.cJC=B.ds(J.i(t,"platform_commission_percentage"))
$.d07=B.b6W(J.i(t,"organizer_fee_tiers"),$.cJC)
s=J.i(t,"partner_fee_tiers")
r=new A.cFJ()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bi(s,y.f),m=B.u(n),n=new B.ah(n,n.gA(n),m.i("ah<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.ds(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.ds(J.i(p,"pct"))))+"% at\xe9 "+B.aL(B.ds(J.i(p,"up_to")),!1)
J.bo(q,l)}$.cJD=J.m2(q,", ")}else{k=B.aF(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cJD=o>0?B.p(r.$1(o))+"%":""}v=1
x=5
break
case 3:v=2
i=u.pop()
x=5
break
case 2:x=1
break
case 5:return B.l(null,w)
case 1:return B.k(u.at(-1),w)}})
return B.m($async$alk,w)},
d_A(d){var x
if(typeof d=="number")x=d
else{x=B.f4(B.p(d))
if(x==null)x=0}return x},
ddx(d){var x
if(d==null)x=null
else{x=B.cV(B.p(d))
x=x==null?null:x.dH()}return x},
cEr(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cy(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cy(x==null?"":x))],y.s),new A.cEy(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
d_2(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.E(g,y.c)
for(x=J.c9(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.a_(J.i(v,"id")),v)}u=new A.cDS(a2)
t=new A.cDT()
w=B.a([],y.P)
for(v=J.c9(a1),s=v.gW(a1);s.q();)w.push(new A.cDR(f,s.gD(s),a2,d,t).$0())
r=B.E(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.a_(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.f4(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cHX(p,J.cy(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cV(B.p(m))
m=m==null?h:m.dH()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cy(l==null?"":l)
k=D.bGd.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f4(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.FV(o,p,n,m,l,k,j,v==null?0:v))}return new A.lU(e,d,g,w,D.W6,D.W7,h)},
cFJ:function cFJ(){},
FV:function FV(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
r6:function r6(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
lU:function lU(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
buj:function buj(){},
buk:function buk(){},
bud:function bud(){},
buh:function buh(){},
bui:function bui(){},
buc:function buc(){},
buf:function buf(){},
bug:function bug(){},
bue:function bue(){},
cEy:function cEy(){},
cDS:function cDS(d){this.a=d},
cDT:function cDT(){},
cDR:function cDR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DQ:function DQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aH9:function aH9(){this.c=this.a=this.d=null},
bYe:function bYe(d,e){this.a=d
this.b=e},
bYf:function bYf(d){this.a=d},
bYj:function bYj(d,e){this.a=d
this.b=e},
bYi:function bYi(d){this.a=d},
bYk:function bYk(d,e){this.a=d
this.b=e},
bYh:function bYh(d){this.a=d},
bYl:function bYl(d,e){this.a=d
this.b=e},
bYg:function bYg(d){this.a=d},
Zz:function Zz(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[302]
H=c[150]
E=c[69]
F=c[151]
A=a.updateHolder(c[133],A)
D=c[445]
I=c[436]
A.a6d.prototype={
k(d){var x,w,v="ParallelWaitError",u=this.c
if(u==null){u=this.d
x=u<=1
if(x)return v
return"ParallelWaitError("+u+" errors)"}x=this.d
w=x>1
if(w)x="("+x+" errors)"
else x=""
return v+x+": "+B.p(u.a)},
gn_(){var x=this.c
x=x==null?null:x.b
return x==null?B.ff.prototype.gn_.call(this):x}}
A.OS.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bmi(d){this.a.cH(new A.c_2(this,d),new A.c_3(this,d),y.d)}}
A.FV.prototype={
gFf(){var x=this.r-this.w
return x<0?0:x}}
A.r6.prototype={
gbwM(){return this.e==="Pago"},
gpZ(d){var x=this.z
return x>0?x:this.f}}
A.lU.prototype={
gaBn(){var x=this.d
return new B.a7(x,new A.buj(),B.a8(x).i("a7<1>")).cR(0,0,new A.buk())},
gay3(){return C.e.cR(this.c,0,new A.bud())},
gaBo(){var x=this.d
return new B.a7(x,new A.buh(),B.a8(x).i("a7<1>")).cR(0,0,new A.bui())},
gay4(){return C.e.cR(this.c,0,new A.buc())},
gbzR(){var x=this.d
return new B.a7(x,new A.buf(),B.a8(x).i("a7<1>")).cR(0,0,new A.bug())},
gayj(){return C.e.cR(this.e,0,new A.bue())}}
A.DQ.prototype={
P(){return new A.aH9()},
m_(d){return this.e.$0()}}
A.aH9.prototype={
zr(d,e){return this.bgw(d,e)},
bgw(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zr=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYe(r,d))
u=4
q=null
x=7
return B.d(A.dt1(new B.Y(r.a.m_(0),B.db("files","")),y.e,y.z),$async$zr)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zr)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a4(D.bZP)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYf(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zr,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lA(22),t=x.a.c,s=x.d
return B.y(w,B.x(B.a([new A.Zz(I.OM,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYj(x,v),w),G.Cy,new A.Zz(C.vw,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYk(x,v),w),G.Cy,new A.Zz(C.qm,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYl(x,v),w)],y.p),C.G,C.h,C.l),C.r,w,w,u,w,w,w,C.ia,w,w,w)}}
A.Zz.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.aY(u.c,$.ay,t,t,20),C.r,t,t,new B.R(C.an,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a3(B.x(B.a([B.h(u.d,t,t,t,t,C.bA,t,t),B.h(u.e,t,t,t,t,C.ht,t,t)],x),C.G,C.h,C.l),1)
v=$.ay
return B.f1(!1,s,!0,new B.Q(C.nw,B.L(B.a([p,C.aj,w,r?B.aG(B.RD(t,v,t,t,t,t,t,2,t,t),20,20):B.aY(C.vq,v,t,t,20)],x),C.u,C.h,C.l,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["C(r6)","T(T,r6)","D<~>(lU)","T(T,FV)","T(T,MD)","r6()"])
A.b8N.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dD(0,new B.Y(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jG(new A.a6d(new B.Y(x,w),t,d,v.d.i("@<0>").b7(v.e).i("a6d<+(1?,2?),+(hh?,hh?)>")))}},
$S:13}
A.c_2.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bm(1)")}}
A.c_3.prototype={
$2(d,e){this.a.c=new B.hh(d,e)
this.b.$1(1)},
$S:24}
A.c_1.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:13}
A.cFJ.prototype={
$1(d){return C.k.aD(d,1)===0?C.k.a9(d,0):C.k.a9(d,1)},
$S:179}
A.buj.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buk.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bud.prototype={
$2(d,e){return d+e.gFf()},
$S:z+3}
A.buh.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bui.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lw(x,w>0?w:x))},
$S:z+1}
A.buc.prototype={
$2(d,e){var x=e.gFf()
return d+(x+F.lw(x,e.r))},
$S:z+3}
A.buf.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bug.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lw(x,w>0?w:x)},
$S:z+1}
A.bue.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cEy.prototype={
$1(d){return d.length!==0},
$S:7}
A.cDS.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cEr(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cy(x==null?"Parceiro":x)}return x},
$S:446}
A.cDT.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cy(x==null?"":x)},
$S:446}
A.cDR.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cEr(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cy(k)
k=l?p:J.i(m,"booking_number")
k=H.cHX(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGK.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bGV.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d_A(n.h(o,"amount"))
s=A.ddx(n.h(o,"paid_at"))
r=A.ddx(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cy(o==null?"":o)
n=q.e.$1(m)
return new A.r6(k,w,j,v,u,t,s,r,o,n,A.d_A(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYe.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYf.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYj.prototype={
$0(){return this.a.zr("pdf",new A.bYi(this.b))},
$S:0}
A.bYi.prototype={
$1(d){return this.aEz(d)},
aEz(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=3
return B.d(E.cP1(d,u.a),$async$$1)
case 3:t=f
B.ck("files")
s=E.d0u(d,"pdf")
B.ck("files")
v=B.a_u(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYk.prototype={
$0(){return this.a.zr("xlsx",new A.bYh(this.b))},
$S:0}
A.bYh.prototype={
$1(d){return this.aEy(d)},
aEy(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
t=E.dOi(d,u.a)
B.ck("files")
s=E.d0u(d,"xlsx")
B.ck("files")
v=B.a_u(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYl.prototype={
$0(){return this.a.zr("rec",new A.bYg(this.b))},
$S:0}
A.bYg.prototype={
$1(d){return this.aEx(d)},
aEx(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=2
return B.d(E.cOO(d,v.a),$async$$1)
case 2:u=f
B.ck("files")
t=E.d0u(new A.lU("Comprovativos",d.b,d.c,d.d,D.W6,D.W7,null),"pdf")
B.ck("files")
x=3
return B.d(B.a_u(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bv,[A.b8N,A.c_2,A.c_1,A.cFJ,A.buj,A.buh,A.buf,A.cEy,A.cDS,A.cDT,A.bYi,A.bYh,A.bYg])
w(A.a6d,B.ff)
x(B.M,[A.OS,A.FV,A.r6,A.lU])
x(B.cL,[A.c_3,A.buk,A.bud,A.bui,A.buc,A.bug,A.bue])
x(B.bU,[A.cDR,A.bYe,A.bYf,A.bYj,A.bYk,A.bYl])
w(A.DQ,B.H)
w(A.aH9,B.Z)
w(A.Zz,B.G)})()
B.bD(b.typeUniverse,JSON.parse('{"a6d":{"ff":[]},"DQ":{"H":[],"e":[],"f":[]},"aH9":{"Z":["DQ"]},"Zz":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{w:x("ca<c,c>"),b:x("r<FV>"),P:x("r<r6>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OS<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bm"),e:x("lU"),N:x("c"),U:x("a7<c>"),q:x("dr"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.W7=x([],B.B("r<a8h>"))
D.W6=x([],B.B("r<MD>"))
D.bIQ={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGd=new B.ca(D.bIQ,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bIq={deposit:0,final_payment:1,guest_share:2}
D.bGK=new B.ca(D.bIq,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIG={paid:0,pending:1,failed:2,refunded:3}
D.bGV=new B.ca(D.bIG,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c8q=new B.F("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZP=new B.bH(D.c8q,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)})()};
(a=>{a["eg3HRCif5KClELkC5TUb9wT4rso="]=a.current})($__dart_deferred_initializers__);