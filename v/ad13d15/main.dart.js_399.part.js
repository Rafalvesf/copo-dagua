((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dvK(d,e,f){var x=e.i("@<0>").b9(f),w=new B.aW($.aX,x.i("aW<+(1,2)>")),v=new A.OV(d.a,e.i("OV<0>")),u=new A.OV(d.b,f.i("OV<0>"))
A.dFo(B.a([v,u],y.a),new A.b97(new B.Q2(w,x.i("Q2<+(1,2)>")),v,u,e,f))
return w},
dFo(d,e){var x={},w=x.a=x.b=0,v=new A.c_9(x,d,e)
for(;w<2;++w)d[w].bo0(v)},
b97:function b97(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6j:function a6j(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OV:function OV(d,e){var _=this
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
aVx(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$aVx=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.Qy(),$async$aVx)
case 6:t=e
$.cLT=B.dt(J.i(t,"platform_commission_percentage"))
$.d2S=B.b7g(J.i(t,"organizer_fee_tiers"),$.cLT)
s=J.i(t,"partner_fee_tiers")
r=new A.cHX()
if(y.j.b(s)&&J.dI(s)){q=B.a([],y.s)
for(n=J.bg(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dt(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dt(J.i(p,"pct"))))+"% at\xe9 "+B.aM(B.dt(J.i(p,"up_to")),!1)
J.bf(q,l)}$.cLU=J.lB(q,", ")}else{k=B.ay(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cLU=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$aVx,w)},
dbI(d,e,f,g){return new A.pN(g,e,d,f)},
dhc(d){var x
if(typeof d=="number")x=d
else{x=B.fA(B.p(d))
if(x==null)x=0}return x},
dg6(d){var x
if(d==null)x=null
else{x=B.cP(B.p(d))
x=x==null?null:x.cY()}return x},
d1S(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cG(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cG(x==null?"":x))],y.s),new A.cGJ(),y.U).a_(0," & ")
return x.length===0?"Cliente":x},
dfK(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c6(a0),w=x.gV(a0);w.q();){v=w.gD(w)
f.j(0,B.Z(J.i(v,"id")),v)}u=new A.cG4(a2)
t=new A.cG5()
w=B.a([],y.P)
for(v=J.c6(a1),s=v.gV(a1);s.q();)w.push(new A.cG3(f,s.gD(s),a2,d,t).$0())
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
o=H.cKb(p,J.cG(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cP(B.p(m))
m=m==null?h:m.cY()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cG(l==null?"":l)
k=D.bGN.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fA(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G_(o,p,n,m,l,k,j,v==null?0:v))}return A.dbI(g,d,w,e)},
cHX:function cHX(){},
G_:function G_(d,e,f,g,h,i,j,k){var _=this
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
pN:function pN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
buJ:function buJ(){},
buK:function buK(){},
buD:function buD(){},
buH:function buH(){},
buI:function buI(){},
buC:function buC(){},
buF:function buF(){},
buG:function buG(){},
buE:function buE(){},
cGJ:function cGJ(){},
cG4:function cG4(d){this.a=d},
cG5:function cG5(){},
cG3:function cG3(d,e,f,g,h){var _=this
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
aHp:function aHp(){this.c=this.a=this.d=null},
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
ZA:function ZA(d,e,f,g,h,i){var _=this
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
A=a.updateHolder(c[113],A)
D=c[183]
I=c[418]
A.a6j.prototype={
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
A.OV.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bo0(d){this.a.cH(new A.c_a(this,d),new A.c_b(this,d),y.d)}}
A.G_.prototype={
gFJ(){var x=this.r-this.w
return x<0?0:x}}
A.re.prototype={
gbyE(){return this.e==="Pago"},
gpX(d){var x=this.z
return x>0?x:this.f}}
A.pN.prototype={
gaCm(){var x=this.d
return new B.a7(x,new A.buJ(),B.a8(x).i("a7<1>")).cV(0,0,new A.buK())},
gaz1(){return C.e.cV(this.c,0,new A.buD())},
gaCn(){var x=this.d
return new B.a7(x,new A.buH(),B.a8(x).i("a7<1>")).cV(0,0,new A.buI())},
gaz2(){return C.e.cV(this.c,0,new A.buC())},
gbBM(){var x=this.d
return new B.a7(x,new A.buF(),B.a8(x).i("a7<1>")).cV(0,0,new A.buG())},
gazh(){return C.e.cV(D.Fr,0,new A.buE())}}
A.JK.prototype={
P(){return new A.aHp()},
lX(d){return this.e.$0()}}
A.aHp.prototype={
zD(d,e){return this.bhZ(d,e)},
bhZ(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zD=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYj(r,d))
u=4
q=null
x=7
return B.d(A.dvK(new B.T(r.a.lX(0),B.de("files","")),y.e,y.z),$async$zD)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zD)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a3(D.c0f)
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
return B.m($async$zD,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.mE(22),t=x.a.c,s=x.d
return B.x(w,B.w(B.a([new A.ZA(I.Pa,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYo(x,v),w),G.CE,new A.ZA(C.qG,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYp(x,v),w),G.CE,new A.ZA(C.og,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYq(x,v),w)],y.p),C.G,C.h,C.k),C.q,w,w,u,w,w,w,C.j0,w,w,w)}}
A.ZA.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.x(C.H,B.b1(u.c,$.aB,t,t,20),C.q,t,t,new B.S(C.am,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.X(B.w(B.a([B.h(u.d,t,t,t,t,C.bI,t,t),B.h(u.e,t,t,t,t,C.hC,t,t)],x),C.G,C.h,C.k),1)
v=$.aB
return B.fx(!1,s,!0,new B.O(C.m1,B.G(B.a([p,C.ae,w,r?B.aA(B.RH(t,v,t,t,t,t,t,2,t,t),20,20):B.b1(C.vv,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(re)","W(W,re)","E<~>(pN)","W(W,G_)","W(W,dbJ)","re()"])
A.b97.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dE(0,new B.T(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jH(new A.a6j(new B.T(x,w),t,d,v.d.i("@<0>").b9(v.e).i("a6j<+(1?,2?),+(hj?,hj?)>")))}},
$S:11}
A.c_a.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bp(1)")}}
A.c_b.prototype={
$2(d,e){this.a.c=new B.hj(d,e)
this.b.$1(1)},
$S:26}
A.c_9.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cHX.prototype={
$1(d){return C.l.aC(d,1)===0?C.l.a5(d,0):C.l.a5(d,1)},
$S:197}
A.buJ.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buK.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.buD.prototype={
$2(d,e){return d+e.gFJ()},
$S:z+3}
A.buH.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buI.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lt(x,w>0?w:x))},
$S:z+1}
A.buC.prototype={
$2(d,e){var x=e.gFJ()
return d+(x+F.lt(x,e.r))},
$S:z+3}
A.buF.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buG.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lt(x,w>0?w:x)},
$S:z+1}
A.buE.prototype={
$2(d,e){return C.l.ak(d,e.ga8j())},
$S:z+4}
A.cGJ.prototype={
$1(d){return d.length!==0},
$S:6}
A.cG4.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.d1S(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cG(x==null?"Parceiro":x)}return x},
$S:485}
A.cG5.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cG(x==null?"":x)},
$S:485}
A.cG3.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d1S(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cG(k)
k=l?p:J.i(m,"booking_number")
k=H.cKb(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bHj.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHu.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.dhc(n.h(o,"amount"))
s=A.dg6(n.h(o,"paid_at"))
r=A.dg6(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cG(o==null?"":o)
n=q.e.$1(m)
return new A.re(k,w,j,v,u,t,s,r,o,n,A.dhc(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYj.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYk.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYo.prototype={
$0(){return this.a.zD("pdf",new A.bYn(this.b))},
$S:0}
A.bYn.prototype={
$1(d){return this.aFx(d)},
aFx(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cl("files")
B.cl("files")
x=3
return B.d(E.cRy(d,u.a),$async$$1)
case 3:t=f
B.cl("files")
s=E.d3g(d,"pdf")
B.cl("files")
v=B.a_x(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYp.prototype={
$0(){return this.a.zD("xlsx",new A.bYm(this.b))},
$S:0}
A.bYm.prototype={
$1(d){return this.aFw(d)},
aFw(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cl("files")
B.cl("files")
t=E.dRe(d,u.a)
B.cl("files")
s=E.d3g(d,"xlsx")
B.cl("files")
v=B.a_x(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYq.prototype={
$0(){return this.a.zD("rec",new A.bYl(this.b))},
$S:0}
A.bYl.prototype={
$1(d){return this.aFv(d)},
aFv(d){var x=0,w=B.n(y.H),v=this,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:s=A.dbI(d.c,d.b,d.d,"Comprovativos")
B.cl("files")
B.cl("files")
x=2
return B.d(E.cRl(d,v.a),$async$$1)
case 2:u=f
B.cl("files")
t=E.d3g(s,"pdf")
B.cl("files")
x=3
return B.d(B.a_x(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bF,[A.b97,A.c_a,A.c_9,A.cHX,A.buJ,A.buH,A.buF,A.cGJ,A.cG4,A.cG5,A.bYn,A.bYm,A.bYl])
w(A.a6j,B.fd)
x(B.P,[A.OV,A.G_,A.re,A.pN])
x(B.cS,[A.c_b,A.buK,A.buD,A.buI,A.buC,A.buG,A.buE])
x(B.bY,[A.cG3,A.bYj,A.bYk,A.bYo,A.bYp,A.bYq])
w(A.JK,B.J)
w(A.aHp,B.a2)
w(A.ZA,B.H)})()
B.bI(b.typeUniverse,JSON.parse('{"a6j":{"fd":[]},"JK":{"J":[],"e":[],"f":[]},"aHp":{"a2":["JK"]},"ZA":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.D
return{w:x("c7<c,c>"),b:x("r<G_>"),P:x("r<re>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OV<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bp"),e:x("pN"),N:x("c"),U:x("a7<c>"),q:x("dl"),i:x("W"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bzz=x([],B.D("r<dWJ>"))
D.Fr=x([],B.D("r<dbJ>"))
D.bJp={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGN=new B.c7(D.bJp,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bJ_={deposit:0,final_payment:1,guest_share:2}
D.bHj=new B.c7(D.bJ_,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bJf={paid:0,pending:1,failed:2,refunded:3}
D.bHu=new B.c7(D.bJf,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.caa=new B.C("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c0f=new B.bL(D.caa,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["a7bm85w4rqVg6eaVRWyIX8tZjc8="]=a.current})($__dart_deferred_initializers__);