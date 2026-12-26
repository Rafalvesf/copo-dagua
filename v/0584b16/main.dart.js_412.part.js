((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dub(d,e,f){var x=e.i("@<0>").b8(f),w=new B.aR($.aW,x.i("aR<+(1,2)>")),v=new A.OX(d.a,e.i("OX<0>")),u=new A.OX(d.b,f.i("OX<0>"))
A.dDN(B.a([v,u],y.a),new A.b97(new B.Q5(w,x.i("Q5<+(1,2)>")),v,u,e,f))
return w},
dDN(d,e){var x={},w=x.a=x.b=0,v=new A.c_z(x,d,e)
for(;w<2;++w)d[w].bms(v)},
b97:function b97(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6k:function a6k(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OX:function OX(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_A:function c_A(d,e){this.a=d
this.b=e},
c_B:function c_B(d,e){this.a=d
this.b=e},
c_z:function c_z(d,e,f){this.a=d
this.b=e
this.c=f},
alt(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$alt=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alX(),$async$alt)
case 6:t=e
$.cKz=B.ds(J.i(t,"platform_commission_percentage"))
$.d1b=B.b7g(J.i(t,"organizer_fee_tiers"),$.cKz)
s=J.i(t,"partner_fee_tiers")
r=new A.cGE()
if(y.j.b(s)&&J.dP(s)){q=B.a([],y.s)
for(n=J.bd(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.ds(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.ds(J.i(p,"pct"))))+"% at\xe9 "+B.aH(B.ds(J.i(p,"up_to")),!1)
J.bg(q,l)}$.cKA=J.lC(q,", ")}else{k=B.aC(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cKA=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$alt,w)},
d0E(d){var x
if(typeof d=="number")x=d
else{x=B.f4(B.p(d))
if(x==null)x=0}return x},
deD(d){var x
if(d==null)x=null
else{x=B.cR(B.p(d))
x=x==null?null:x.d6()}return x},
cFl(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cy(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cy(x==null?"":x))],y.s),new A.cFs(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
d05(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c7(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.X(J.i(v,"id")),v)}u=new A.cEM(a2)
t=new A.cEN()
w=B.a([],y.P)
for(v=J.c7(a1),s=v.gW(a1);s.q();)w.push(new A.cEL(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.X(v.h(f,"booking_id"))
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
o=H.cIT(p,J.cy(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cR(B.p(m))
m=m==null?h:m.d6()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cy(l==null?"":l)
k=D.bGS.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f4(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G4(o,p,n,m,l,k,j,v==null?0:v))}return new A.lU(e,d,g,w,D.Wi,D.Wj,h)},
cGE:function cGE(){},
G4:function G4(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ra:function ra(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
buF:function buF(){},
buG:function buG(){},
buz:function buz(){},
buD:function buD(){},
buE:function buE(){},
buy:function buy(){},
buB:function buB(){},
buC:function buC(){},
buA:function buA(){},
cFs:function cFs(){},
cEM:function cEM(d){this.a=d},
cEN:function cEN(){},
cEL:function cEL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DZ:function DZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHn:function aHn(){this.c=this.a=this.d=null},
bYM:function bYM(d,e){this.a=d
this.b=e},
bYN:function bYN(d){this.a=d},
bYR:function bYR(d,e){this.a=d
this.b=e},
bYQ:function bYQ(d){this.a=d},
bYS:function bYS(d,e){this.a=d
this.b=e},
bYP:function bYP(d){this.a=d},
bYT:function bYT(d,e){this.a=d
this.b=e},
bYO:function bYO(d){this.a=d},
ZF:function ZF(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[300]
H=c[149]
E=c[69]
F=c[150]
A=a.updateHolder(c[132],A)
D=c[443]
I=c[434]
A.a6k.prototype={
k(d){var x,w,v="ParallelWaitError",u=this.c
if(u==null){u=this.d
x=u<=1
if(x)return v
return"ParallelWaitError("+u+" errors)"}x=this.d
w=x>1
if(w)x="("+x+" errors)"
else x=""
return v+x+": "+B.p(u.a)},
gn0(){var x=this.c
x=x==null?null:x.b
return x==null?B.ff.prototype.gn0.call(this):x}}
A.OX.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bms(d){this.a.cI(new A.c_A(this,d),new A.c_B(this,d),y.d)}}
A.G4.prototype={
gFf(){var x=this.r-this.w
return x<0?0:x}}
A.ra.prototype={
gbwY(){return this.e==="Pago"},
gpZ(d){var x=this.z
return x>0?x:this.f}}
A.lU.prototype={
gaBo(){var x=this.d
return new B.a7(x,new A.buF(),B.a8(x).i("a7<1>")).cP(0,0,new A.buG())},
gay5(){return C.e.cP(this.c,0,new A.buz())},
gaBp(){var x=this.d
return new B.a7(x,new A.buD(),B.a8(x).i("a7<1>")).cP(0,0,new A.buE())},
gay6(){return C.e.cP(this.c,0,new A.buy())},
gbA2(){var x=this.d
return new B.a7(x,new A.buB(),B.a8(x).i("a7<1>")).cP(0,0,new A.buC())},
gayl(){return C.e.cP(this.e,0,new A.buA())}}
A.DZ.prototype={
P(){return new A.aHn()},
m_(d){return this.e.$0()}}
A.aHn.prototype={
zr(d,e){return this.bgF(d,e)},
bgF(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zr=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYM(r,d))
u=4
q=null
x=7
return B.d(A.dub(new B.W(r.a.m_(0),B.db("files","")),y.e,y.z),$async$zr)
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
if(n!=null)n.O(y.q).f.a3(D.c_E)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYN(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zr,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.ly(22),t=x.a.c,s=x.d
return B.y(w,B.x(B.a([new A.ZF(I.OV,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYR(x,v),w),G.CF,new A.ZF(C.vB,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYS(x,v),w),G.CF,new A.ZF(C.qp,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYT(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ib,w,w,w)}}
A.ZF.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.aZ(u.c,$.ay,t,t,20),C.r,t,t,new B.R(C.an,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a2(B.x(B.a([B.h(u.d,t,t,t,t,C.bz,t,t),B.h(u.e,t,t,t,t,C.hu,t,t)],x),C.G,C.h,C.k),1)
v=$.ay
return B.f9(!1,s,!0,new B.Q(C.lH,B.J(B.a([p,C.ah,w,r?B.aF(B.RG(t,v,t,t,t,t,t,2,t,t),20,20):B.aZ(C.vu,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(ra)","T(T,ra)","D<~>(lU)","T(T,G4)","T(T,MJ)","ra()"])
A.b97.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dG(0,new B.W(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jG(new A.a6k(new B.W(x,w),t,d,v.d.i("@<0>").b8(v.e).i("a6k<+(1?,2?),+(hh?,hh?)>")))}},
$S:11}
A.c_A.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bn(1)")}}
A.c_B.prototype={
$2(d,e){this.a.c=new B.hh(d,e)
this.b.$1(1)},
$S:25}
A.c_z.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cGE.prototype={
$1(d){return C.l.aD(d,1)===0?C.l.a9(d,0):C.l.a9(d,1)},
$S:178}
A.buF.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buG.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.buz.prototype={
$2(d,e){return d+e.gFf()},
$S:z+3}
A.buD.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buE.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lu(x,w>0?w:x))},
$S:z+1}
A.buy.prototype={
$2(d,e){var x=e.gFf()
return d+(x+F.lu(x,e.r))},
$S:z+3}
A.buB.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buC.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lu(x,w>0?w:x)},
$S:z+1}
A.buA.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cFs.prototype={
$1(d){return d.length!==0},
$S:7}
A.cEM.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cFl(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cy(x==null?"Parceiro":x)}return x},
$S:450}
A.cEN.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cy(x==null?"":x)},
$S:450}
A.cEL.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cFl(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cy(k)
k=l?p:J.i(m,"booking_number")
k=H.cIT(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bHo.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHz.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d0E(n.h(o,"amount"))
s=A.deD(n.h(o,"paid_at"))
r=A.deD(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cy(o==null?"":o)
n=q.e.$1(m)
return new A.ra(k,w,j,v,u,t,s,r,o,n,A.d0E(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYM.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYN.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYR.prototype={
$0(){return this.a.zr("pdf",new A.bYQ(this.b))},
$S:0}
A.bYQ.prototype={
$1(d){return this.aEB(d)},
aEB(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=3
return B.d(E.cQ4(d,u.a),$async$$1)
case 3:t=f
B.cj("files")
s=E.d1y(d,"pdf")
B.cj("files")
v=B.a_A(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYS.prototype={
$0(){return this.a.zr("xlsx",new A.bYP(this.b))},
$S:0}
A.bYP.prototype={
$1(d){return this.aEA(d)},
aEA(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
t=E.dPw(d,u.a)
B.cj("files")
s=E.d1y(d,"xlsx")
B.cj("files")
v=B.a_A(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYT.prototype={
$0(){return this.a.zr("rec",new A.bYO(this.b))},
$S:0}
A.bYO.prototype={
$1(d){return this.aEz(d)},
aEz(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=2
return B.d(E.cPR(d,v.a),$async$$1)
case 2:u=f
B.cj("files")
t=E.d1y(new A.lU("Comprovativos",d.b,d.c,d.d,D.Wi,D.Wj,null),"pdf")
B.cj("files")
x=3
return B.d(B.a_A(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bw,[A.b97,A.c_A,A.c_z,A.cGE,A.buF,A.buD,A.buB,A.cFs,A.cEM,A.cEN,A.bYQ,A.bYP,A.bYO])
w(A.a6k,B.ff)
x(B.M,[A.OX,A.G4,A.ra,A.lU])
x(B.cG,[A.c_B,A.buG,A.buz,A.buE,A.buy,A.buC,A.buA])
x(B.bR,[A.cEL,A.bYM,A.bYN,A.bYR,A.bYS,A.bYT])
w(A.DZ,B.I)
w(A.aHn,B.a_)
w(A.ZF,B.G)})()
B.bG(b.typeUniverse,JSON.parse('{"a6k":{"ff":[]},"DZ":{"I":[],"e":[],"f":[]},"aHn":{"a_":["DZ"]},"ZF":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("ca<c,c>"),b:x("r<G4>"),P:x("r<ra>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OX<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bn"),e:x("lU"),N:x("c"),U:x("a7<c>"),q:x("di"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Wj=x([],B.C("r<a8o>"))
D.Wi=x([],B.C("r<MJ>"))
D.bJu={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGS=new B.ca(D.bJu,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bJ4={deposit:0,final_payment:1,guest_share:2}
D.bHo=new B.ca(D.bJ4,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bJk={paid:0,pending:1,failed:2,refunded:3}
D.bHz=new B.ca(D.bJk,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c9g=new B.E("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c_E=new B.bJ(D.c9g,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["lDMW3zuqs1d1DmkVcTRLMRrgJts="]=a.current})($__dart_deferred_initializers__);