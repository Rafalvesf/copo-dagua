((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
duD(d,e,f){var x=e.i("@<0>").b9(f),w=new B.aV($.aX,x.i("aV<+(1,2)>")),v=new A.OV(d.a,e.i("OV<0>")),u=new A.OV(d.b,f.i("OV<0>"))
A.dEh(B.a([v,u],y.a),new A.b8V(new B.Q2(w,x.i("Q2<+(1,2)>")),v,u,e,f))
return w},
dEh(d,e){var x={},w=x.a=x.b=0,v=new A.bZL(x,d,e)
for(;w<2;++w)d[w].bnP(v)},
b8V:function b8V(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6g:function a6g(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OV:function OV(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bZM:function bZM(d,e){this.a=d
this.b=e},
bZN:function bZN(d,e){this.a=d
this.b=e},
bZL:function bZL(d,e,f){this.a=d
this.b=e
this.c=f},
aVj(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$aVj=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.a_K(),$async$aVj)
case 6:t=e
$.cKT=B.ds(J.i(t,"platform_commission_percentage"))
$.d1K=B.b73(J.i(t,"organizer_fee_tiers"),$.cKT)
s=J.i(t,"partner_fee_tiers")
r=new A.cH_()
if(y.j.b(s)&&J.dI(s)){q=B.a([],y.s)
for(n=J.bf(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.ds(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.ds(J.i(p,"pct"))))+"% at\xe9 "+B.aM(B.ds(J.i(p,"up_to")),!1)
J.bh(q,l)}$.cKU=J.lA(q,", ")}else{k=B.az(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cKU=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$aVj,w)},
daF(d,e,f,g){return new A.pK(g,e,d,f)},
dga(d){var x
if(typeof d=="number")x=d
else{x=B.fz(B.p(d))
if(x==null)x=0}return x},
df4(d){var x
if(d==null)x=null
else{x=B.cP(B.p(d))
x=x==null?null:x.cY()}return x},
d0K(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cF(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cF(x==null?"":x))],y.s),new A.cFO(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
deH(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c9(a0),w=x.gV(a0);w.q();){v=w.gD(w)
f.j(0,B.a_(J.i(v,"id")),v)}u=new A.cF9(a2)
t=new A.cFa()
w=B.a([],y.P)
for(v=J.c9(a1),s=v.gV(a1);s.q();)w.push(new A.cF8(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gV(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.a_(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fz(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gV(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cJc(p,J.cF(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cP(B.p(m))
m=m==null?h:m.cY()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cF(l==null?"":l)
k=D.bGt.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fz(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G0(o,p,n,m,l,k,j,v==null?0:v))}return A.daF(g,d,w,e)},
cH_:function cH_(){},
G0:function G0(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
rd:function rd(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
pK:function pK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
buv:function buv(){},
buw:function buw(){},
bup:function bup(){},
but:function but(){},
buu:function buu(){},
buo:function buo(){},
bur:function bur(){},
bus:function bus(){},
buq:function buq(){},
cFO:function cFO(){},
cF9:function cF9(d){this.a=d},
cFa:function cFa(){},
cF8:function cF8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
JK:function JK(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHg:function aHg(){this.c=this.a=this.d=null},
bXY:function bXY(d,e){this.a=d
this.b=e},
bXZ:function bXZ(d){this.a=d},
bY2:function bY2(d,e){this.a=d
this.b=e},
bY1:function bY1(d){this.a=d},
bY3:function bY3(d,e){this.a=d
this.b=e},
bY0:function bY0(d){this.a=d},
bY4:function bY4(d,e){this.a=d
this.b=e},
bY_:function bY_(d){this.a=d},
Zx:function Zx(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[286]
H=c[129]
E=c[68]
F=c[130]
A=a.updateHolder(c[112],A)
D=c[183]
I=c[416]
A.a6g.prototype={
k(d){var x,w,v="ParallelWaitError",u=this.c
if(u==null){u=this.d
x=u<=1
if(x)return v
return"ParallelWaitError("+u+" errors)"}x=this.d
w=x>1
if(w)x="("+x+" errors)"
else x=""
return v+x+": "+B.p(u.a)},
gmY(){var x=this.c
x=x==null?null:x.b
return x==null?B.f9.prototype.gmY.call(this):x}}
A.OV.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bnP(d){this.a.cH(new A.bZM(this,d),new A.bZN(this,d),y.d)}}
A.G0.prototype={
gFC(){var x=this.r-this.w
return x<0?0:x}}
A.rd.prototype={
gbyr(){return this.e==="Pago"},
gpX(d){var x=this.z
return x>0?x:this.f}}
A.pK.prototype={
gaCe(){var x=this.d
return new B.a7(x,new A.buv(),B.a8(x).i("a7<1>")).cV(0,0,new A.buw())},
gayU(){return C.e.cV(this.c,0,new A.bup())},
gaCf(){var x=this.d
return new B.a7(x,new A.but(),B.a8(x).i("a7<1>")).cV(0,0,new A.buu())},
gayV(){return C.e.cV(this.c,0,new A.buo())},
gbBz(){var x=this.d
return new B.a7(x,new A.bur(),B.a8(x).i("a7<1>")).cV(0,0,new A.bus())},
gaz9(){return C.e.cV(D.Fr,0,new A.buq())}}
A.JK.prototype={
P(){return new A.aHg()},
lY(d){return this.e.$0()}}
A.aHg.prototype={
zy(d,e){return this.bhN(d,e)},
bhN(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zy=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bXY(r,d))
u=4
q=null
x=7
return B.d(A.duD(new B.T(r.a.lY(0),B.de("files","")),y.e,y.z),$async$zy)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zy)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a3(D.c_R)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bXZ(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zy,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lv(22),t=x.a.c,s=x.d
return B.x(w,B.w(B.a([new A.Zx(I.P7,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bY2(x,v),w),G.CF,new A.Zx(C.qE,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bY3(x,v),w),G.CF,new A.Zx(C.oc,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bY4(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ij,w,w,w)}}
A.Zx.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.x(C.H,B.b1(u.c,$.aA,t,t,20),C.r,t,t,new B.S(C.am,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.X(B.w(B.a([B.h(u.d,t,t,t,t,C.bK,t,t),B.h(u.e,t,t,t,t,C.hA,t,t)],x),C.G,C.h,C.k),1)
v=$.aA
return B.fx(!1,s,!0,new B.P(C.lW,B.G(B.a([p,C.ag,w,r?B.aC(B.RJ(t,v,t,t,t,t,t,2,t,t),20,20):B.b1(C.vu,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(rd)","W(W,rd)","E<~>(pK)","W(W,G0)","W(W,daG)","rd()"])
A.b8V.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dE(0,new B.T(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jH(new A.a6g(new B.T(x,w),t,d,v.d.i("@<0>").b9(v.e).i("a6g<+(1?,2?),+(hi?,hi?)>")))}},
$S:11}
A.bZM.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bp(1)")}}
A.bZN.prototype={
$2(d,e){this.a.c=new B.hi(d,e)
this.b.$1(1)},
$S:26}
A.bZL.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cH_.prototype={
$1(d){return C.l.aD(d,1)===0?C.l.a5(d,0):C.l.a5(d,1)},
$S:193}
A.buv.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buw.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bup.prototype={
$2(d,e){return d+e.gFC()},
$S:z+3}
A.but.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buu.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lr(x,w>0?w:x))},
$S:z+1}
A.buo.prototype={
$2(d,e){var x=e.gFC()
return d+(x+F.lr(x,e.r))},
$S:z+3}
A.bur.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bus.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lr(x,w>0?w:x)},
$S:z+1}
A.buq.prototype={
$2(d,e){return C.l.aj(d,e.ga8g())},
$S:z+4}
A.cFO.prototype={
$1(d){return d.length!==0},
$S:6}
A.cF9.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.d0K(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cF(x==null?"Parceiro":x)}return x},
$S:455}
A.cFa.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cF(x==null?"":x)},
$S:455}
A.cF8.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d0K(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cF(k)
k=l?p:J.i(m,"booking_number")
k=H.cJc(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bH_.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHa.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.dga(n.h(o,"amount"))
s=A.df4(n.h(o,"paid_at"))
r=A.df4(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cF(o==null?"":o)
n=q.e.$1(m)
return new A.rd(k,w,j,v,u,t,s,r,o,n,A.dga(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bXY.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bXZ.prototype={
$0(){return this.a.d=null},
$S:0}
A.bY2.prototype={
$0(){return this.a.zy("pdf",new A.bY1(this.b))},
$S:0}
A.bY1.prototype={
$1(d){return this.aFp(d)},
aFp(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=3
return B.d(E.cQw(d,u.a),$async$$1)
case 3:t=f
B.ck("files")
s=E.d28(d,"pdf")
B.ck("files")
v=B.a_v(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bY3.prototype={
$0(){return this.a.zy("xlsx",new A.bY0(this.b))},
$S:0}
A.bY0.prototype={
$1(d){return this.aFo(d)},
aFo(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
t=E.dQ4(d,u.a)
B.ck("files")
s=E.d28(d,"xlsx")
B.ck("files")
v=B.a_v(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bY4.prototype={
$0(){return this.a.zy("rec",new A.bY_(this.b))},
$S:0}
A.bY_.prototype={
$1(d){return this.aFn(d)},
aFn(d){var x=0,w=B.n(y.H),v=this,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:s=A.daF(d.c,d.b,d.d,"Comprovativos")
B.ck("files")
B.ck("files")
x=2
return B.d(E.cQj(d,v.a),$async$$1)
case 2:u=f
B.ck("files")
t=E.d28(s,"pdf")
B.ck("files")
x=3
return B.d(B.a_v(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bE,[A.b8V,A.bZM,A.bZL,A.cH_,A.buv,A.but,A.bur,A.cFO,A.cF9,A.cFa,A.bY1,A.bY0,A.bY_])
w(A.a6g,B.f9)
x(B.N,[A.OV,A.G0,A.rd,A.pK])
x(B.cM,[A.bZN,A.buw,A.bup,A.buu,A.buo,A.bus,A.buq])
x(B.bY,[A.cF8,A.bXY,A.bXZ,A.bY2,A.bY3,A.bY4])
w(A.JK,B.J)
w(A.aHg,B.a2)
w(A.Zx,B.H)})()
B.bI(b.typeUniverse,JSON.parse('{"a6g":{"f9":[]},"JK":{"J":[],"e":[],"f":[]},"aHg":{"a2":["JK"]},"Zx":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("cb<c,c>"),b:x("r<G0>"),P:x("r<rd>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OV<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bp"),e:x("pK"),N:x("c"),U:x("a7<c>"),q:x("dl"),i:x("W"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bzd=x([],B.C("r<dVy>"))
D.Fr=x([],B.C("r<daG>"))
D.bJ5={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGt=new B.cb(D.bJ5,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bIG={deposit:0,final_payment:1,guest_share:2}
D.bH_=new B.cb(D.bIG,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIW={paid:0,pending:1,failed:2,refunded:3}
D.bHa=new B.cb(D.bIW,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c9F=new B.D("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c_R=new B.bL(D.c9F,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["JWerlDB801zpZkphcDTVUopPMpU="]=a.current})($__dart_deferred_initializers__);