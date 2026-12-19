((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dvy(d,e,f){var x=e.i("@<0>").b9(f),w=new B.aV($.aY,x.i("aV<+(1,2)>")),v=new A.OZ(d.a,e.i("OZ<0>")),u=new A.OZ(d.b,f.i("OZ<0>"))
A.dFc(B.a([v,u],y.a),new A.b9e(new B.Q7(w,x.i("Q7<+(1,2)>")),v,u,e,f))
return w},
dFc(d,e){var x={},w=x.a=x.b=0,v=new A.c_N(x,d,e)
for(;w<2;++w)d[w].bnU(v)},
b9e:function b9e(d,e,f,g,h){var _=this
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
OZ:function OZ(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_O:function c_O(d,e){this.a=d
this.b=e},
c_P:function c_P(d,e){this.a=d
this.b=e},
c_N:function c_N(d,e,f){this.a=d
this.b=e
this.c=f},
aly(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$aly=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.a_O(),$async$aly)
case 6:t=e
$.cLV=B.dm(J.i(t,"platform_commission_percentage"))
$.d2D=B.b7n(J.i(t,"organizer_fee_tiers"),$.cLV)
s=J.i(t,"partner_fee_tiers")
r=new A.cHV()
if(y.j.b(s)&&J.dJ(s)){q=B.a([],y.s)
for(n=J.bd(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<V.E>")),m=m.i("V.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dm(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dm(J.i(p,"pct"))))+"% at\xe9 "+B.aI(B.dm(J.i(p,"up_to")),!1)
J.bg(q,l)}$.cLW=J.lB(q,", ")}else{k=B.ay(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cLW=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$aly,w)},
d23(d){var x
if(typeof d=="number")x=d
else{x=B.fi(B.p(d))
if(x==null)x=0}return x},
dg_(d){var x
if(d==null)x=null
else{x=B.cO(B.p(d))
x=x==null?null:x.cX()}return x},
cGC(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cz(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cz(x==null?"":x))],y.s),new A.cGJ(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
d1w(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c7(a0),w=x.gV(a0);w.q();){v=w.gD(w)
f.j(0,B.Z(J.i(v,"id")),v)}u=new A.cG2(a2)
t=new A.cG3()
w=B.a([],y.P)
for(v=J.c7(a1),s=v.gV(a1);s.q();)w.push(new A.cG1(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gV(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.Z(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fi(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gV(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cKe(p,J.cz(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cO(B.p(m))
m=m==null?h:m.cX()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cz(l==null?"":l)
k=D.bGG.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fi(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G7(o,p,n,m,l,k,j,v==null?0:v))}return new A.lV(e,d,g,w,D.Ww,D.Wx,h)},
cHV:function cHV(){},
G7:function G7(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
re:function re(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
lV:function lV(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
buP:function buP(){},
buQ:function buQ(){},
buJ:function buJ(){},
buN:function buN(){},
buO:function buO(){},
buI:function buI(){},
buL:function buL(){},
buM:function buM(){},
buK:function buK(){},
cGJ:function cGJ(){},
cG2:function cG2(d){this.a=d},
cG3:function cG3(){},
cG1:function cG1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DY:function DY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHu:function aHu(){this.c=this.a=this.d=null},
bZ_:function bZ_(d,e){this.a=d
this.b=e},
bZ0:function bZ0(d){this.a=d},
bZ4:function bZ4(d,e){this.a=d
this.b=e},
bZ3:function bZ3(d){this.a=d},
bZ5:function bZ5(d,e){this.a=d
this.b=e},
bZ2:function bZ2(d){this.a=d},
bZ6:function bZ6(d,e){this.a=d
this.b=e},
bZ1:function bZ1(d){this.a=d},
ZB:function ZB(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[295]
H=c[149]
E=c[69]
F=c[150]
A=a.updateHolder(c[133],A)
D=c[437]
I=c[428]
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
gmY(){var x=this.c
x=x==null?null:x.b
return x==null?B.fd.prototype.gmY.call(this):x}}
A.OZ.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bnU(d){this.a.cJ(new A.c_O(this,d),new A.c_P(this,d),y.d)}}
A.G7.prototype={
gFD(){var x=this.r-this.w
return x<0?0:x}}
A.re.prototype={
gbyt(){return this.e==="Pago"},
gpW(d){var x=this.z
return x>0?x:this.f}}
A.lV.prototype={
gaCh(){var x=this.d
return new B.a7(x,new A.buP(),B.a8(x).i("a7<1>")).cC(0,0,new A.buQ())},
gayX(){return C.e.cC(this.c,0,new A.buJ())},
gaCi(){var x=this.d
return new B.a7(x,new A.buN(),B.a8(x).i("a7<1>")).cC(0,0,new A.buO())},
gayY(){return C.e.cC(this.c,0,new A.buI())},
gbBB(){var x=this.d
return new B.a7(x,new A.buL(),B.a8(x).i("a7<1>")).cC(0,0,new A.buM())},
gazc(){return C.e.cC(this.e,0,new A.buK())}}
A.DY.prototype={
R(){return new A.aHu()},
lZ(d){return this.e.$0()}}
A.aHu.prototype={
zz(d,e){return this.bhT(d,e)},
bhT(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zz=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bZ_(r,d))
u=4
q=null
x=7
return B.d(A.dvy(new B.U(r.a.lZ(0),B.dd("files","")),y.e,y.z),$async$zz)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zz)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a3(D.c05)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bZ0(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zz,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lx(22),t=x.a.c,s=x.d
return B.y(w,B.w(B.a([new A.ZB(I.P9,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bZ4(x,v),w),G.CI,new A.ZB(C.qD,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bZ5(x,v),w),G.CI,new A.ZB(C.ob,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bZ6(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ih,w,w,w)}}
A.ZB.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.aX(u.c,$.aA,t,t,20),C.r,t,t,new B.S(C.al,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.X(B.w(B.a([B.h(u.d,t,t,t,t,C.bI,t,t),B.h(u.e,t,t,t,t,C.hy,t,t)],x),C.G,C.h,C.k),1)
v=$.aA
return B.fA(!1,s,!0,new B.O(C.lU,B.I(B.a([p,C.ag,w,r?B.aC(B.RN(t,v,t,t,t,t,t,2,t,t),20,20):B.aX(C.vw,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(re)","T(T,re)","D<~>(lV)","T(T,G7)","T(T,MM)","re()"])
A.b9e.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dE(0,new B.U(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jF(new A.a6k(new B.U(x,w),t,d,v.d.i("@<0>").b9(v.e).i("a6k<+(1?,2?),+(hi?,hi?)>")))}},
$S:11}
A.c_O.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bp(1)")}}
A.c_P.prototype={
$2(d,e){this.a.c=new B.hi(d,e)
this.b.$1(1)},
$S:26}
A.c_N.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cHV.prototype={
$1(d){return C.l.aD(d,1)===0?C.l.a5(d,0):C.l.a5(d,1)},
$S:192}
A.buP.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buQ.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.buJ.prototype={
$2(d,e){return d+e.gFD()},
$S:z+3}
A.buN.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buO.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lt(x,w>0?w:x))},
$S:z+1}
A.buI.prototype={
$2(d,e){var x=e.gFD()
return d+(x+F.lt(x,e.r))},
$S:z+3}
A.buL.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buM.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lt(x,w>0?w:x)},
$S:z+1}
A.buK.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cGJ.prototype={
$1(d){return d.length!==0},
$S:7}
A.cG2.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cGC(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cz(x==null?"Parceiro":x)}return x},
$S:482}
A.cG3.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cz(x==null?"":x)},
$S:482}
A.cG1.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cGC(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cz(k)
k=l?p:J.i(m,"booking_number")
k=H.cKe(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bHc.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHn.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d23(n.h(o,"amount"))
s=A.dg_(n.h(o,"paid_at"))
r=A.dg_(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cz(o==null?"":o)
n=q.e.$1(m)
return new A.re(k,w,j,v,u,t,s,r,o,n,A.d23(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bZ_.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bZ0.prototype={
$0(){return this.a.d=null},
$S:0}
A.bZ4.prototype={
$0(){return this.a.zz("pdf",new A.bZ3(this.b))},
$S:0}
A.bZ3.prototype={
$1(d){return this.aFt(d)},
aFt(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=3
return B.d(E.cRt(d,u.a),$async$$1)
case 3:t=f
B.ck("files")
s=E.d30(d,"pdf")
B.ck("files")
v=B.a_z(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bZ5.prototype={
$0(){return this.a.zz("xlsx",new A.bZ2(this.b))},
$S:0}
A.bZ2.prototype={
$1(d){return this.aFs(d)},
aFs(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
t=E.dQZ(d,u.a)
B.ck("files")
s=E.d30(d,"xlsx")
B.ck("files")
v=B.a_z(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bZ6.prototype={
$0(){return this.a.zz("rec",new A.bZ1(this.b))},
$S:0}
A.bZ1.prototype={
$1(d){return this.aFr(d)},
aFr(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=2
return B.d(E.cRg(d,v.a),$async$$1)
case 2:u=f
B.ck("files")
t=E.d30(new A.lV("Comprovativos",d.b,d.c,d.d,D.Ww,D.Wx,null),"pdf")
B.ck("files")
x=3
return B.d(B.a_z(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.by,[A.b9e,A.c_O,A.c_N,A.cHV,A.buP,A.buN,A.buL,A.cGJ,A.cG2,A.cG3,A.bZ3,A.bZ2,A.bZ1])
w(A.a6k,B.fd)
x(B.N,[A.OZ,A.G7,A.re,A.lV])
x(B.cD,[A.c_P,A.buQ,A.buJ,A.buO,A.buI,A.buM,A.buK])
x(B.bS,[A.cG1,A.bZ_,A.bZ0,A.bZ4,A.bZ5,A.bZ6])
w(A.DY,B.J)
w(A.aHu,B.a2)
w(A.ZB,B.H)})()
B.bF(b.typeUniverse,JSON.parse('{"a6k":{"fd":[]},"DY":{"J":[],"e":[],"f":[]},"aHu":{"a2":["DY"]},"ZB":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("cb<c,c>"),b:x("r<G7>"),P:x("r<re>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OZ<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bp"),e:x("lV"),N:x("c"),U:x("a7<c>"),q:x("dg"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Wx=x([],B.C("r<a8r>"))
D.Ww=x([],B.C("r<MM>"))
D.bJi={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGG=new B.cb(D.bJi,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bIT={deposit:0,final_payment:1,guest_share:2}
D.bHc=new B.cb(D.bIT,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bJ8={paid:0,pending:1,failed:2,refunded:3}
D.bHn=new B.cb(D.bJ8,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c9W=new B.E("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c05=new B.bL(D.c9W,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["550aYWOO75TVbJEYgcjX/2ImQD4="]=a.current})($__dart_deferred_initializers__);