((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dvN(d,e,f){var x=e.i("@<0>").b9(f),w=new B.aW($.aX,x.i("aW<+(1,2)>")),v=new A.OY(d.a,e.i("OY<0>")),u=new A.OY(d.b,f.i("OY<0>"))
A.dFr(B.a([v,u],y.a),new A.b98(new B.Q5(w,x.i("Q5<+(1,2)>")),v,u,e,f))
return w},
dFr(d,e){var x={},w=x.a=x.b=0,v=new A.c_i(x,d,e)
for(;w<2;++w)d[w].bo_(v)},
b98:function b98(d,e,f,g,h){var _=this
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
OY:function OY(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_j:function c_j(d,e){this.a=d
this.b=e},
c_k:function c_k(d,e){this.a=d
this.b=e},
c_i:function c_i(d,e,f){this.a=d
this.b=e
this.c=f},
aVx(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$aVx=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.QB(),$async$aVx)
case 6:t=e
$.cLU=B.dt(J.i(t,"platform_commission_percentage"))
$.d2S=B.b7h(J.i(t,"organizer_fee_tiers"),$.cLU)
s=J.i(t,"partner_fee_tiers")
r=new A.cHY()
if(y.j.b(s)&&J.dI(s)){q=B.a([],y.s)
for(n=J.bg(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dt(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dt(J.i(p,"pct"))))+"% at\xe9 "+B.aM(B.dt(J.i(p,"up_to")),!1)
J.bf(q,l)}$.cLV=J.lB(q,", ")}else{k=B.ay(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cLV=o>0?B.p(r.$1(o))+"%":""}v=1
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
dbK(d,e,f,g){return new A.pN(g,e,d,f)},
dhg(d){var x
if(typeof d=="number")x=d
else{x=B.fA(B.p(d))
if(x==null)x=0}return x},
dg9(d){var x
if(d==null)x=null
else{x=B.cP(B.p(d))
x=x==null?null:x.cY()}return x},
d1S(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cG(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cG(x==null?"":x))],y.s),new A.cGM(),y.U).a0(0," & ")
return x.length===0?"Cliente":x},
dfM(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c6(a0),w=x.gV(a0);w.q();){v=w.gD(w)
f.j(0,B.Z(J.i(v,"id")),v)}u=new A.cG7(a2)
t=new A.cG8()
w=B.a([],y.P)
for(v=J.c6(a1),s=v.gV(a1);s.q();)w.push(new A.cG6(f,s.gD(s),a2,d,t).$0())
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
o=H.cKc(p,J.cG(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cP(B.p(m))
m=m==null?h:m.cY()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cG(l==null?"":l)
k=D.bGQ.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fA(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G0(o,p,n,m,l,k,j,v==null?0:v))}return A.dbK(g,d,w,e)},
cHY:function cHY(){},
G0:function G0(d,e,f,g,h,i,j,k){var _=this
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
buK:function buK(){},
buL:function buL(){},
buE:function buE(){},
buI:function buI(){},
buJ:function buJ(){},
buD:function buD(){},
buG:function buG(){},
buH:function buH(){},
buF:function buF(){},
cGM:function cGM(){},
cG7:function cG7(d){this.a=d},
cG8:function cG8(){},
cG6:function cG6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
JM:function JM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHp:function aHp(){this.c=this.a=this.d=null},
bYs:function bYs(d,e){this.a=d
this.b=e},
bYt:function bYt(d){this.a=d},
bYx:function bYx(d,e){this.a=d
this.b=e},
bYw:function bYw(d){this.a=d},
bYy:function bYy(d,e){this.a=d
this.b=e},
bYv:function bYv(d){this.a=d},
bYz:function bYz(d,e){this.a=d
this.b=e},
bYu:function bYu(d){this.a=d},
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
H=c[130]
E=c[68]
F=c[131]
A=a.updateHolder(c[113],A)
D=c[182]
I=c[416]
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
gmW(){var x=this.c
x=x==null?null:x.b
return x==null?B.fd.prototype.gmW.call(this):x}}
A.OY.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bo_(d){this.a.cH(new A.c_j(this,d),new A.c_k(this,d),y.d)}}
A.G0.prototype={
gFJ(){var x=this.r-this.w
return x<0?0:x}}
A.re.prototype={
gbyD(){return this.e==="Pago"},
gpX(d){var x=this.z
return x>0?x:this.f}}
A.pN.prototype={
gaCl(){var x=this.d
return new B.a7(x,new A.buK(),B.a8(x).i("a7<1>")).cV(0,0,new A.buL())},
gaz0(){return C.e.cV(this.c,0,new A.buE())},
gaCm(){var x=this.d
return new B.a7(x,new A.buI(),B.a8(x).i("a7<1>")).cV(0,0,new A.buJ())},
gaz1(){return C.e.cV(this.c,0,new A.buD())},
gbBL(){var x=this.d
return new B.a7(x,new A.buG(),B.a8(x).i("a7<1>")).cV(0,0,new A.buH())},
gazg(){return C.e.cV(D.Fr,0,new A.buF())}}
A.JM.prototype={
R(){return new A.aHp()},
lX(d){return this.e.$0()}}
A.aHp.prototype={
zE(d,e){return this.bhY(d,e)},
bhY(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zE=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYs(r,d))
u=4
q=null
x=7
return B.d(A.dvN(new B.T(r.a.lX(0),B.de("files","")),y.e,y.z),$async$zE)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zE)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a3(D.c0i)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYt(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zE,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.mE(22),t=x.a.c,s=x.d
return B.x(w,B.w(B.a([new A.ZD(I.Pb,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYx(x,v),w),G.CE,new A.ZD(C.qG,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYy(x,v),w),G.CE,new A.ZD(C.of,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYz(x,v),w)],y.p),C.G,C.h,C.k),C.q,w,w,u,w,w,w,C.j0,w,w,w)}}
A.ZD.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.x(C.H,B.b1(u.c,$.aC,t,t,20),C.q,t,t,new B.S(C.am,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.Y(B.w(B.a([B.h(u.d,t,t,t,t,C.bI,t,t),B.h(u.e,t,t,t,t,C.hD,t,t)],x),C.G,C.h,C.k),1)
v=$.aC
return B.fx(!1,s,!0,new B.N(C.m1,B.G(B.a([p,C.ae,w,r?B.aB(B.RK(t,v,t,t,t,t,t,2,t,t),20,20):B.b1(C.vu,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(re)","W(W,re)","E<~>(pN)","W(W,G0)","W(W,dbL)","re()"])
A.b98.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dE(0,new B.T(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jH(new A.a6k(new B.T(x,w),t,d,v.d.i("@<0>").b9(v.e).i("a6k<+(1?,2?),+(hk?,hk?)>")))}},
$S:11}
A.c_j.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bq(1)")}}
A.c_k.prototype={
$2(d,e){this.a.c=new B.hk(d,e)
this.b.$1(1)},
$S:26}
A.c_i.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cHY.prototype={
$1(d){return C.l.aC(d,1)===0?C.l.a5(d,0):C.l.a5(d,1)},
$S:174}
A.buK.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buL.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.buE.prototype={
$2(d,e){return d+e.gFJ()},
$S:z+3}
A.buI.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buJ.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lt(x,w>0?w:x))},
$S:z+1}
A.buD.prototype={
$2(d,e){var x=e.gFJ()
return d+(x+F.lt(x,e.r))},
$S:z+3}
A.buG.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buH.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lt(x,w>0?w:x)},
$S:z+1}
A.buF.prototype={
$2(d,e){return C.l.ak(d,e.ga8j())},
$S:z+4}
A.cGM.prototype={
$1(d){return d.length!==0},
$S:6}
A.cG7.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.d1S(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cG(x==null?"Parceiro":x)}return x},
$S:459}
A.cG8.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cG(x==null?"":x)},
$S:459}
A.cG6.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d1S(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cG(k)
k=l?p:J.i(m,"booking_number")
k=H.cKc(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bHm.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHx.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.dhg(n.h(o,"amount"))
s=A.dg9(n.h(o,"paid_at"))
r=A.dg9(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cG(o==null?"":o)
n=q.e.$1(m)
return new A.re(k,w,j,v,u,t,s,r,o,n,A.dhg(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYs.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYt.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYx.prototype={
$0(){return this.a.zE("pdf",new A.bYw(this.b))},
$S:0}
A.bYw.prototype={
$1(d){return this.aFw(d)},
aFw(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cl("files")
B.cl("files")
x=3
return B.d(E.cRz(d,u.a),$async$$1)
case 3:t=f
B.cl("files")
s=E.d3g(d,"pdf")
B.cl("files")
v=B.a_A(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYy.prototype={
$0(){return this.a.zE("xlsx",new A.bYv(this.b))},
$S:0}
A.bYv.prototype={
$1(d){return this.aFv(d)},
aFv(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cl("files")
B.cl("files")
t=E.dRh(d,u.a)
B.cl("files")
s=E.d3g(d,"xlsx")
B.cl("files")
v=B.a_A(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYz.prototype={
$0(){return this.a.zE("rec",new A.bYu(this.b))},
$S:0}
A.bYu.prototype={
$1(d){return this.aFu(d)},
aFu(d){var x=0,w=B.n(y.H),v=this,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:s=A.dbK(d.c,d.b,d.d,"Comprovativos")
B.cl("files")
B.cl("files")
x=2
return B.d(E.cRm(d,v.a),$async$$1)
case 2:u=f
B.cl("files")
t=E.d3g(s,"pdf")
B.cl("files")
x=3
return B.d(B.a_A(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bE,[A.b98,A.c_j,A.c_i,A.cHY,A.buK,A.buI,A.buG,A.cGM,A.cG7,A.cG8,A.bYw,A.bYv,A.bYu])
w(A.a6k,B.fd)
x(B.P,[A.OY,A.G0,A.re,A.pN])
x(B.cS,[A.c_k,A.buL,A.buE,A.buJ,A.buD,A.buH,A.buF])
x(B.bY,[A.cG6,A.bYs,A.bYt,A.bYx,A.bYy,A.bYz])
w(A.JM,B.J)
w(A.aHp,B.a2)
w(A.ZD,B.H)})()
B.bI(b.typeUniverse,JSON.parse('{"a6k":{"fd":[]},"JM":{"J":[],"e":[],"f":[]},"aHp":{"a2":["JM"]},"ZD":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.D
return{w:x("c7<c,c>"),b:x("r<G0>"),P:x("r<re>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OY<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bq"),e:x("pN"),N:x("c"),U:x("a7<c>"),q:x("dl"),i:x("W"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bzB=x([],B.D("r<dWM>"))
D.Fr=x([],B.D("r<dbL>"))
D.bJs={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGQ=new B.c7(D.bJs,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bJ2={deposit:0,final_payment:1,guest_share:2}
D.bHm=new B.c7(D.bJ2,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bJi={paid:0,pending:1,failed:2,refunded:3}
D.bHx=new B.c7(D.bJi,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.cac=new B.C("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c0i=new B.bL(D.cac,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["o6TpHXMeem5Ep/lGdKxufMsfW1c="]=a.current})($__dart_deferred_initializers__);