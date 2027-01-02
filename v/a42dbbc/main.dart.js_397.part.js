((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dvA(d,e,f){var x=e.i("@<0>").b9(f),w=new B.aW($.aX,x.i("aW<+(1,2)>")),v=new A.OY(d.a,e.i("OY<0>")),u=new A.OY(d.b,f.i("OY<0>"))
A.dFe(B.a([v,u],y.a),new A.b93(new B.Q5(w,x.i("Q5<+(1,2)>")),v,u,e,f))
return w},
dFe(d,e){var x={},w=x.a=x.b=0,v=new A.c_9(x,d,e)
for(;w<2;++w)d[w].bnX(v)},
b93:function b93(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6i:function a6i(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OY:function OY(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_a:function c_a(d,e){this.a=d
this.b=e},
c_b:function c_b(d,e){this.a=d
this.b=e},
c_9:function c_9(d,e,f){this.a=d
this.b=e
this.c=f},
aVt(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$aVt=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.QC(),$async$aVt)
case 6:t=e
$.cLG=B.dt(J.i(t,"platform_commission_percentage"))
$.d2D=B.b7c(J.i(t,"organizer_fee_tiers"),$.cLG)
s=J.i(t,"partner_fee_tiers")
r=new A.cHK()
if(y.j.b(s)&&J.dI(s)){q=B.a([],y.s)
for(n=J.bg(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dt(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dt(J.i(p,"pct"))))+"% at\xe9 "+B.aM(B.dt(J.i(p,"up_to")),!1)
J.bf(q,l)}$.cLH=J.lB(q,", ")}else{k=B.ay(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cLH=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$aVt,w)},
dbw(d,e,f,g){return new A.pL(g,e,d,f)},
dh2(d){var x
if(typeof d=="number")x=d
else{x=B.fA(B.p(d))
if(x==null)x=0}return x},
dfW(d){var x
if(d==null)x=null
else{x=B.cO(B.p(d))
x=x==null?null:x.cY()}return x},
d1D(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cG(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cG(x==null?"":x))],y.s),new A.cGy(),y.U).a0(0," & ")
return x.length===0?"Cliente":x},
dfy(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c6(a0),w=x.gV(a0);w.q();){v=w.gD(w)
f.j(0,B.Z(J.i(v,"id")),v)}u=new A.cFU(a2)
t=new A.cFV()
w=B.a([],y.P)
for(v=J.c6(a1),s=v.gV(a1);s.q();)w.push(new A.cFT(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gV(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.Z(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fA(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gV(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cJZ(p,J.cG(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cO(B.p(m))
m=m==null?h:m.cY()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cG(l==null?"":l)
k=D.bGN.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fA(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G1(o,p,n,m,l,k,j,v==null?0:v))}return A.dbw(g,d,w,e)},
cHK:function cHK(){},
G1:function G1(d,e,f,g,h,i,j,k){var _=this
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
pL:function pL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
buF:function buF(){},
buG:function buG(){},
buz:function buz(){},
buD:function buD(){},
buE:function buE(){},
buy:function buy(){},
buB:function buB(){},
buC:function buC(){},
buA:function buA(){},
cGy:function cGy(){},
cFU:function cFU(d){this.a=d},
cFV:function cFV(){},
cFT:function cFT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
JN:function JN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHm:function aHm(){this.c=this.a=this.d=null},
bYj:function bYj(d,e){this.a=d
this.b=e},
bYk:function bYk(d){this.a=d},
bYo:function bYo(d,e){this.a=d
this.b=e},
bYn:function bYn(d){this.a=d},
bYp:function bYp(d,e){this.a=d
this.b=e},
bYm:function bYm(d){this.a=d},
bYq:function bYq(d,e){this.a=d
this.b=e},
bYl:function bYl(d){this.a=d},
ZD:function ZD(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[285]
H=c[129]
E=c[68]
F=c[130]
A=a.updateHolder(c[112],A)
D=c[182]
I=c[416]
A.a6i.prototype={
k(d){var x,w,v="ParallelWaitError",u=this.c
if(u==null){u=this.d
x=u<=1
if(x)return v
return"ParallelWaitError("+u+" errors)"}x=this.d
w=x>1
if(w)x="("+x+" errors)"
else x=""
return v+x+": "+B.p(u.a)},
gmW(){var x=this.c
x=x==null?null:x.b
return x==null?B.fd.prototype.gmW.call(this):x}}
A.OY.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bnX(d){this.a.cH(new A.c_a(this,d),new A.c_b(this,d),y.d)}}
A.G1.prototype={
gFI(){var x=this.r-this.w
return x<0?0:x}}
A.re.prototype={
gbyA(){return this.e==="Pago"},
gpW(d){var x=this.z
return x>0?x:this.f}}
A.pL.prototype={
gaCk(){var x=this.d
return new B.a7(x,new A.buF(),B.a8(x).i("a7<1>")).cV(0,0,new A.buG())},
gaz_(){return C.e.cV(this.c,0,new A.buz())},
gaCl(){var x=this.d
return new B.a7(x,new A.buD(),B.a8(x).i("a7<1>")).cV(0,0,new A.buE())},
gaz0(){return C.e.cV(this.c,0,new A.buy())},
gbBI(){var x=this.d
return new B.a7(x,new A.buB(),B.a8(x).i("a7<1>")).cV(0,0,new A.buC())},
gazf(){return C.e.cV(D.Fu,0,new A.buA())}}
A.JN.prototype={
R(){return new A.aHm()},
lX(d){return this.e.$0()}}
A.aHm.prototype={
zC(d,e){return this.bhV(d,e)},
bhV(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zC=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYj(r,d))
u=4
q=null
x=7
return B.d(A.dvA(new B.T(r.a.lX(0),B.de("files","")),y.e,y.z),$async$zC)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zC)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a3(D.c0d)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYk(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zC,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.mD(22),t=x.a.c,s=x.d
return B.x(w,B.w(B.a([new A.ZD(I.Pb,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYo(x,v),w),G.CG,new A.ZD(C.qE,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYp(x,v),w),G.CG,new A.ZD(C.oe,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYq(x,v),w)],y.p),C.G,C.h,C.k),C.q,w,w,u,w,w,w,C.il,w,w,w)}}
A.ZD.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.x(C.H,B.b1(u.c,$.aB,t,t,20),C.q,t,t,new B.S(C.am,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.Y(B.w(B.a([B.h(u.d,t,t,t,t,C.bJ,t,t),B.h(u.e,t,t,t,t,C.hC,t,t)],x),C.G,C.h,C.k),1)
v=$.aB
return B.fx(!1,s,!0,new B.N(C.m1,B.G(B.a([p,C.af,w,r?B.aD(B.RM(t,v,t,t,t,t,t,2,t,t),20,20):B.b1(C.vu,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(re)","W(W,re)","E<~>(pL)","W(W,G1)","W(W,dbx)","re()"])
A.b93.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dE(0,new B.T(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jH(new A.a6i(new B.T(x,w),t,d,v.d.i("@<0>").b9(v.e).i("a6i<+(1?,2?),+(hk?,hk?)>")))}},
$S:11}
A.c_a.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bq(1)")}}
A.c_b.prototype={
$2(d,e){this.a.c=new B.hk(d,e)
this.b.$1(1)},
$S:26}
A.c_9.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cHK.prototype={
$1(d){return C.l.aC(d,1)===0?C.l.a5(d,0):C.l.a5(d,1)},
$S:197}
A.buF.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buG.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.buz.prototype={
$2(d,e){return d+e.gFI()},
$S:z+3}
A.buD.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buE.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lt(x,w>0?w:x))},
$S:z+1}
A.buy.prototype={
$2(d,e){var x=e.gFI()
return d+(x+F.lt(x,e.r))},
$S:z+3}
A.buB.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buC.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lt(x,w>0?w:x)},
$S:z+1}
A.buA.prototype={
$2(d,e){return C.l.ak(d,e.ga8h())},
$S:z+4}
A.cGy.prototype={
$1(d){return d.length!==0},
$S:6}
A.cFU.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.d1D(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cG(x==null?"Parceiro":x)}return x},
$S:485}
A.cFV.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cG(x==null?"":x)},
$S:485}
A.cFT.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d1D(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cG(k)
k=l?p:J.i(m,"booking_number")
k=H.cJZ(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bHj.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHu.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.dh2(n.h(o,"amount"))
s=A.dfW(n.h(o,"paid_at"))
r=A.dfW(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cG(o==null?"":o)
n=q.e.$1(m)
return new A.re(k,w,j,v,u,t,s,r,o,n,A.dh2(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYj.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYk.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYo.prototype={
$0(){return this.a.zC("pdf",new A.bYn(this.b))},
$S:0}
A.bYn.prototype={
$1(d){return this.aFv(d)},
aFv(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cl("files")
B.cl("files")
x=3
return B.d(E.cRl(d,u.a),$async$$1)
case 3:t=f
B.cl("files")
s=E.d31(d,"pdf")
B.cl("files")
v=B.a_A(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYp.prototype={
$0(){return this.a.zC("xlsx",new A.bYm(this.b))},
$S:0}
A.bYm.prototype={
$1(d){return this.aFu(d)},
aFu(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cl("files")
B.cl("files")
t=E.dR2(d,u.a)
B.cl("files")
s=E.d31(d,"xlsx")
B.cl("files")
v=B.a_A(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYq.prototype={
$0(){return this.a.zC("rec",new A.bYl(this.b))},
$S:0}
A.bYl.prototype={
$1(d){return this.aFt(d)},
aFt(d){var x=0,w=B.n(y.H),v=this,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:s=A.dbw(d.c,d.b,d.d,"Comprovativos")
B.cl("files")
B.cl("files")
x=2
return B.d(E.cR8(d,v.a),$async$$1)
case 2:u=f
B.cl("files")
t=E.d31(s,"pdf")
B.cl("files")
x=3
return B.d(B.a_A(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bE,[A.b93,A.c_a,A.c_9,A.cHK,A.buF,A.buD,A.buB,A.cGy,A.cFU,A.cFV,A.bYn,A.bYm,A.bYl])
w(A.a6i,B.fd)
x(B.P,[A.OY,A.G1,A.re,A.pL])
x(B.cS,[A.c_b,A.buG,A.buz,A.buE,A.buy,A.buC,A.buA])
x(B.bY,[A.cFT,A.bYj,A.bYk,A.bYo,A.bYp,A.bYq])
w(A.JN,B.J)
w(A.aHm,B.a2)
w(A.ZD,B.H)})()
B.bI(b.typeUniverse,JSON.parse('{"a6i":{"fd":[]},"JN":{"J":[],"e":[],"f":[]},"aHm":{"a2":["JN"]},"ZD":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.D
return{w:x("c7<c,c>"),b:x("r<G1>"),P:x("r<re>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OY<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bq"),e:x("pL"),N:x("c"),U:x("a7<c>"),q:x("dl"),i:x("W"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bzy=x([],B.D("r<dWx>"))
D.Fu=x([],B.D("r<dbx>"))
D.bJp={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGN=new B.c7(D.bJp,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bJ_={deposit:0,final_payment:1,guest_share:2}
D.bHj=new B.c7(D.bJ_,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bJf={paid:0,pending:1,failed:2,refunded:3}
D.bHu=new B.c7(D.bJf,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.ca7=new B.C("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c0d=new B.bK(D.ca7,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["BuA2a1B54fh2Z+a9RnqomwIItx4="]=a.current})($__dart_deferred_initializers__);