((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
duK(d,e,f){var x=e.i("@<0>").b9(f),w=new B.aV($.aX,x.i("aV<+(1,2)>")),v=new A.OW(d.a,e.i("OW<0>")),u=new A.OW(d.b,f.i("OW<0>"))
A.dEo(B.a([v,u],y.a),new A.b8W(new B.Q3(w,x.i("Q3<+(1,2)>")),v,u,e,f))
return w},
dEo(d,e){var x={},w=x.a=x.b=0,v=new A.bZM(x,d,e)
for(;w<2;++w)d[w].bnR(v)},
b8W:function b8W(d,e,f,g,h){var _=this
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
OW:function OW(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bZN:function bZN(d,e){this.a=d
this.b=e},
bZO:function bZO(d,e){this.a=d
this.b=e},
bZM:function bZM(d,e,f){this.a=d
this.b=e
this.c=f},
aVj(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$aVj=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.a_K(),$async$aVj)
case 6:t=e
$.cL_=B.ds(J.i(t,"platform_commission_percentage"))
$.d1S=B.b74(J.i(t,"organizer_fee_tiers"),$.cL_)
s=J.i(t,"partner_fee_tiers")
r=new A.cH6()
if(y.j.b(s)&&J.dI(s)){q=B.a([],y.s)
for(n=J.bf(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.ds(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.ds(J.i(p,"pct"))))+"% at\xe9 "+B.aM(B.ds(J.i(p,"up_to")),!1)
J.bh(q,l)}$.cL0=J.lB(q,", ")}else{k=B.az(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cL0=o>0?B.p(r.$1(o))+"%":""}v=1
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
daO(d,e,f,g){return new A.pK(g,e,d,f)},
dgi(d){var x
if(typeof d=="number")x=d
else{x=B.fz(B.p(d))
if(x==null)x=0}return x},
dfd(d){var x
if(d==null)x=null
else{x=B.cP(B.p(d))
x=x==null?null:x.cY()}return x},
d0R(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cF(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cF(x==null?"":x))],y.s),new A.cFV(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
deQ(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c9(a0),w=x.gV(a0);w.q();){v=w.gD(w)
f.j(0,B.a_(J.i(v,"id")),v)}u=new A.cFg(a2)
t=new A.cFh()
w=B.a([],y.P)
for(v=J.c9(a1),s=v.gV(a1);s.q();)w.push(new A.cFf(f,s.gD(s),a2,d,t).$0())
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
o=H.cJj(p,J.cF(o),s.h(v,"reference"))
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
g.push(new A.G1(o,p,n,m,l,k,j,v==null?0:v))}return A.daO(g,d,w,e)},
cH6:function cH6(){},
G1:function G1(d,e,f,g,h,i,j,k){var _=this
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
buw:function buw(){},
bux:function bux(){},
buq:function buq(){},
buu:function buu(){},
buv:function buv(){},
bup:function bup(){},
bus:function bus(){},
but:function but(){},
bur:function bur(){},
cFV:function cFV(){},
cFg:function cFg(d){this.a=d},
cFh:function cFh(){},
cFf:function cFf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
JL:function JL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHg:function aHg(){this.c=this.a=this.d=null},
bXZ:function bXZ(d,e){this.a=d
this.b=e},
bY_:function bY_(d){this.a=d},
bY3:function bY3(d,e){this.a=d
this.b=e},
bY2:function bY2(d){this.a=d},
bY4:function bY4(d,e){this.a=d
this.b=e},
bY1:function bY1(d){this.a=d},
bY5:function bY5(d,e){this.a=d
this.b=e},
bY0:function bY0(d){this.a=d},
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
H=c[130]
E=c[68]
F=c[131]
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
return x==null?B.f8.prototype.gmY.call(this):x}}
A.OW.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bnR(d){this.a.cH(new A.bZN(this,d),new A.bZO(this,d),y.d)}}
A.G1.prototype={
gFB(){var x=this.r-this.w
return x<0?0:x}}
A.rd.prototype={
gbys(){return this.e==="Pago"},
gpX(d){var x=this.z
return x>0?x:this.f}}
A.pK.prototype={
gaCg(){var x=this.d
return new B.a7(x,new A.buw(),B.a8(x).i("a7<1>")).cV(0,0,new A.bux())},
gayW(){return C.e.cV(this.c,0,new A.buq())},
gaCh(){var x=this.d
return new B.a7(x,new A.buu(),B.a8(x).i("a7<1>")).cV(0,0,new A.buv())},
gayX(){return C.e.cV(this.c,0,new A.bup())},
gbBA(){var x=this.d
return new B.a7(x,new A.bus(),B.a8(x).i("a7<1>")).cV(0,0,new A.but())},
gazb(){return C.e.cV(D.Fr,0,new A.bur())}}
A.JL.prototype={
P(){return new A.aHg()},
lZ(d){return this.e.$0()}}
A.aHg.prototype={
zy(d,e){return this.bhP(d,e)},
bhP(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zy=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bXZ(r,d))
u=4
q=null
x=7
return B.d(A.duK(new B.T(r.a.lZ(0),B.de("files","")),y.e,y.z),$async$zy)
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
if(r.c!=null)r.p(new A.bY_(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zy,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lw(22),t=x.a.c,s=x.d
return B.x(w,B.w(B.a([new A.Zx(I.P7,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bY3(x,v),w),G.CF,new A.Zx(C.qE,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bY4(x,v),w),G.CF,new A.Zx(C.oc,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bY5(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ij,w,w,w)}}
A.Zx.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.x(C.H,B.b1(u.c,$.aA,t,t,20),C.r,t,t,new B.S(C.am,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.X(B.w(B.a([B.h(u.d,t,t,t,t,C.bK,t,t),B.h(u.e,t,t,t,t,C.hA,t,t)],x),C.G,C.h,C.k),1)
v=$.aA
return B.fx(!1,s,!0,new B.O(C.lX,B.G(B.a([p,C.ag,w,r?B.aC(B.RJ(t,v,t,t,t,t,t,2,t,t),20,20):B.b1(C.vu,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(rd)","W(W,rd)","E<~>(pK)","W(W,G1)","W(W,daP)","rd()"])
A.b8W.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dD(0,new B.T(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jG(new A.a6g(new B.T(x,w),t,d,v.d.i("@<0>").b9(v.e).i("a6g<+(1?,2?),+(hi?,hi?)>")))}},
$S:11}
A.bZN.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bp(1)")}}
A.bZO.prototype={
$2(d,e){this.a.c=new B.hi(d,e)
this.b.$1(1)},
$S:26}
A.bZM.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cH6.prototype={
$1(d){return C.l.aD(d,1)===0?C.l.a5(d,0):C.l.a5(d,1)},
$S:193}
A.buw.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bux.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.buq.prototype={
$2(d,e){return d+e.gFB()},
$S:z+3}
A.buu.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buv.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.ls(x,w>0?w:x))},
$S:z+1}
A.bup.prototype={
$2(d,e){var x=e.gFB()
return d+(x+F.ls(x,e.r))},
$S:z+3}
A.bus.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.but.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.ls(x,w>0?w:x)},
$S:z+1}
A.bur.prototype={
$2(d,e){return C.l.aj(d,e.ga8h())},
$S:z+4}
A.cFV.prototype={
$1(d){return d.length!==0},
$S:6}
A.cFg.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.d0R(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cF(x==null?"Parceiro":x)}return x},
$S:455}
A.cFh.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cF(x==null?"":x)},
$S:455}
A.cFf.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d0R(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cF(k)
k=l?p:J.i(m,"booking_number")
k=H.cJj(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bH_.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHa.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.dgi(n.h(o,"amount"))
s=A.dfd(n.h(o,"paid_at"))
r=A.dfd(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cF(o==null?"":o)
n=q.e.$1(m)
return new A.rd(k,w,j,v,u,t,s,r,o,n,A.dgi(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bXZ.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bY_.prototype={
$0(){return this.a.d=null},
$S:0}
A.bY3.prototype={
$0(){return this.a.zy("pdf",new A.bY2(this.b))},
$S:0}
A.bY2.prototype={
$1(d){return this.aFr(d)},
aFr(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=3
return B.d(E.cQD(d,u.a),$async$$1)
case 3:t=f
B.ck("files")
s=E.d2g(d,"pdf")
B.ck("files")
v=B.a_v(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bY4.prototype={
$0(){return this.a.zy("xlsx",new A.bY1(this.b))},
$S:0}
A.bY1.prototype={
$1(d){return this.aFq(d)},
aFq(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
t=E.dQb(d,u.a)
B.ck("files")
s=E.d2g(d,"xlsx")
B.ck("files")
v=B.a_v(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bY5.prototype={
$0(){return this.a.zy("rec",new A.bY0(this.b))},
$S:0}
A.bY0.prototype={
$1(d){return this.aFp(d)},
aFp(d){var x=0,w=B.n(y.H),v=this,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:s=A.daO(d.c,d.b,d.d,"Comprovativos")
B.ck("files")
B.ck("files")
x=2
return B.d(E.cQq(d,v.a),$async$$1)
case 2:u=f
B.ck("files")
t=E.d2g(s,"pdf")
B.ck("files")
x=3
return B.d(B.a_v(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bE,[A.b8W,A.bZN,A.bZM,A.cH6,A.buw,A.buu,A.bus,A.cFV,A.cFg,A.cFh,A.bY2,A.bY1,A.bY0])
w(A.a6g,B.f8)
x(B.N,[A.OW,A.G1,A.rd,A.pK])
x(B.cM,[A.bZO,A.bux,A.buq,A.buv,A.bup,A.but,A.bur])
x(B.bY,[A.cFf,A.bXZ,A.bY_,A.bY3,A.bY4,A.bY5])
w(A.JL,B.J)
w(A.aHg,B.a2)
w(A.Zx,B.H)})()
B.bI(b.typeUniverse,JSON.parse('{"a6g":{"f8":[]},"JL":{"J":[],"e":[],"f":[]},"aHg":{"a2":["JL"]},"Zx":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("cb<c,c>"),b:x("r<G1>"),P:x("r<rd>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OW<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bp"),e:x("pK"),N:x("c"),U:x("a7<c>"),q:x("dl"),i:x("W"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bzd=x([],B.C("r<dVF>"))
D.Fr=x([],B.C("r<daP>"))
D.bJ5={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGt=new B.cb(D.bJ5,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bIG={deposit:0,final_payment:1,guest_share:2}
D.bH_=new B.cb(D.bIG,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIW={paid:0,pending:1,failed:2,refunded:3}
D.bHa=new B.cb(D.bIW,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c9G=new B.D("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c_R=new B.bL(D.c9G,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["M/wp4GQ1OrCGd4as2Z471daCeKg="]=a.current})($__dart_deferred_initializers__);