((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dwb(d,e,f){var x=e.i("@<0>").b9(f),w=new B.aW($.aX,x.i("aW<+(1,2)>")),v=new A.OW(d.a,e.i("OW<0>")),u=new A.OW(d.b,f.i("OW<0>"))
A.dFP(B.a([v,u],y.a),new A.b9g(new B.Q3(w,x.i("Q3<+(1,2)>")),v,u,e,f))
return w},
dFP(d,e){var x={},w=x.a=x.b=0,v=new A.c_m(x,d,e)
for(;w<2;++w)d[w].bo2(v)},
b9g:function b9g(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6l:function a6l(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OW:function OW(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_n:function c_n(d,e){this.a=d
this.b=e},
c_o:function c_o(d,e){this.a=d
this.b=e},
c_m:function c_m(d,e,f){this.a=d
this.b=e
this.c=f},
aVG(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$aVG=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.Qz(),$async$aVG)
case 6:t=e
$.cM9=B.dt(J.i(t,"platform_commission_percentage"))
$.d3a=B.b7q(J.i(t,"organizer_fee_tiers"),$.cM9)
s=J.i(t,"partner_fee_tiers")
r=new A.cId()
if(y.j.b(s)&&J.dI(s)){q=B.a([],y.s)
for(n=J.bg(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dt(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dt(J.i(p,"pct"))))+"% at\xe9 "+B.aM(B.dt(J.i(p,"up_to")),!1)
J.bf(q,l)}$.cMa=J.lC(q,", ")}else{k=B.ay(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cMa=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$aVG,w)},
dc2(d,e,f,g){return new A.pO(g,e,d,f)},
dhy(d){var x
if(typeof d=="number")x=d
else{x=B.fA(B.p(d))
if(x==null)x=0}return x},
dgs(d){var x
if(d==null)x=null
else{x=B.cQ(B.p(d))
x=x==null?null:x.cY()}return x},
d2a(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cG(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a6(B.a([v,C.f.B(J.cG(x==null?"":x))],y.s),new A.cH_(),y.U).a_(0," & ")
return x.length===0?"Cliente":x},
dg5(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c7(a0),w=x.gV(a0);w.q();){v=w.gD(w)
f.j(0,B.X(J.i(v,"id")),v)}u=new A.cGl(a2)
t=new A.cGm()
w=B.a([],y.P)
for(v=J.c7(a1),s=v.gV(a1);s.q();)w.push(new A.cGk(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gV(a1);g.q();){f=g.gD(g)
v=J.a7(f)
if(J.o(v.h(f,i),"paid")){q=B.X(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fA(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gV(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a7(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cKs(p,J.cG(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cQ(B.p(m))
m=m==null?h:m.cY()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cG(l==null?"":l)
k=D.bH4.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fA(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G0(o,p,n,m,l,k,j,v==null?0:v))}return A.dc2(g,d,w,e)},
cId:function cId(){},
G0:function G0(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
rf:function rf(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
pO:function pO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
buS:function buS(){},
buT:function buT(){},
buM:function buM(){},
buQ:function buQ(){},
buR:function buR(){},
buL:function buL(){},
buO:function buO(){},
buP:function buP(){},
buN:function buN(){},
cH_:function cH_(){},
cGl:function cGl(d){this.a=d},
cGm:function cGm(){},
cGk:function cGk(d,e,f,g,h){var _=this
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
aHy:function aHy(){this.c=this.a=this.d=null},
bYw:function bYw(d,e){this.a=d
this.b=e},
bYx:function bYx(d){this.a=d},
bYB:function bYB(d,e){this.a=d
this.b=e},
bYA:function bYA(d){this.a=d},
bYC:function bYC(d,e){this.a=d
this.b=e},
bYz:function bYz(d){this.a=d},
bYD:function bYD(d,e){this.a=d
this.b=e},
bYy:function bYy(d){this.a=d},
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
G=c[287]
H=c[130]
E=c[68]
F=c[131]
A=a.updateHolder(c[113],A)
D=c[183]
I=c[419]
A.a6l.prototype={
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
A.OW.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bo2(d){this.a.cI(new A.c_n(this,d),new A.c_o(this,d),y.d)}}
A.G0.prototype={
gFJ(){var x=this.r-this.w
return x<0?0:x}}
A.rf.prototype={
gbyG(){return this.e==="Pago"},
gpX(d){var x=this.z
return x>0?x:this.f}}
A.pO.prototype={
gaCn(){var x=this.d
return new B.a6(x,new A.buS(),B.a8(x).i("a6<1>")).cV(0,0,new A.buT())},
gaz1(){return C.e.cV(this.c,0,new A.buM())},
gaCo(){var x=this.d
return new B.a6(x,new A.buQ(),B.a8(x).i("a6<1>")).cV(0,0,new A.buR())},
gaz2(){return C.e.cV(this.c,0,new A.buL())},
gbBO(){var x=this.d
return new B.a6(x,new A.buO(),B.a8(x).i("a6<1>")).cV(0,0,new A.buP())},
gazh(){return C.e.cV(D.Fv,0,new A.buN())}}
A.JL.prototype={
P(){return new A.aHy()},
lX(d){return this.e.$0()}}
A.aHy.prototype={
zD(d,e){return this.bi0(d,e)},
bi0(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zD=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYw(r,d))
u=4
q=null
x=7
return B.d(A.dwb(new B.T(r.a.lX(0),B.de("files","")),y.e,y.z),$async$zD)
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
if(n!=null)n.O(y.q).f.a3(D.c0z)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYx(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zD,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.mE(22),t=x.a.c,s=x.d
return B.y(w,B.w(B.a([new A.ZA(I.Pf,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYB(x,v),w),G.CK,new A.ZA(C.qI,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYC(x,v),w),G.CK,new A.ZA(C.og,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYD(x,v),w)],y.p),C.G,C.h,C.k),C.q,w,w,u,w,w,w,C.j0,w,w,w)}}
A.ZA.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.b1(u.c,$.aC,t,t,20),C.q,t,t,new B.S(C.am,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.Y(B.w(B.a([B.h(u.d,t,t,t,t,C.bI,t,t),B.h(u.e,t,t,t,t,C.hD,t,t)],x),C.G,C.h,C.k),1)
v=$.aC
return B.fx(!1,s,!0,new B.P(C.m1,B.H(B.a([p,C.ae,w,r?B.aA(B.RI(t,v,t,t,t,t,t,2,t,t),20,20):B.b1(C.vz,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(rf)","W(W,rf)","E<~>(pO)","W(W,G0)","W(W,dc3)","rf()"])
A.b9g.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dE(0,new B.T(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jH(new A.a6l(new B.T(x,w),t,d,v.d.i("@<0>").b9(v.e).i("a6l<+(1?,2?),+(hj?,hj?)>")))}},
$S:11}
A.c_n.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bp(1)")}}
A.c_o.prototype={
$2(d,e){this.a.c=new B.hj(d,e)
this.b.$1(1)},
$S:26}
A.c_m.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cId.prototype={
$1(d){return C.l.aC(d,1)===0?C.l.a5(d,0):C.l.a5(d,1)},
$S:182}
A.buS.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buT.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.buM.prototype={
$2(d,e){return d+e.gFJ()},
$S:z+3}
A.buQ.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buR.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lu(x,w>0?w:x))},
$S:z+1}
A.buL.prototype={
$2(d,e){var x=e.gFJ()
return d+(x+F.lu(x,e.r))},
$S:z+3}
A.buO.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buP.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lu(x,w>0?w:x)},
$S:z+1}
A.buN.prototype={
$2(d,e){return C.l.ak(d,e.ga8j())},
$S:z+4}
A.cH_.prototype={
$1(d){return d.length!==0},
$S:6}
A.cGl.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.d2a(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cG(x==null?"Parceiro":x)}return x},
$S:301}
A.cGm.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cG(x==null?"":x)},
$S:301}
A.cGk.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d2a(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cG(k)
k=l?p:J.i(m,"booking_number")
k=H.cKs(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bHB.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHM.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.dhy(n.h(o,"amount"))
s=A.dgs(n.h(o,"paid_at"))
r=A.dgs(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cG(o==null?"":o)
n=q.e.$1(m)
return new A.rf(k,w,j,v,u,t,s,r,o,n,A.dhy(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYw.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYx.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYB.prototype={
$0(){return this.a.zD("pdf",new A.bYA(this.b))},
$S:0}
A.bYA.prototype={
$1(d){return this.aFy(d)},
aFy(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cl("files")
B.cl("files")
x=3
return B.d(E.cRR(d,u.a),$async$$1)
case 3:t=f
B.cl("files")
s=E.d3z(d,"pdf")
B.cl("files")
v=B.a_y(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYC.prototype={
$0(){return this.a.zD("xlsx",new A.bYz(this.b))},
$S:0}
A.bYz.prototype={
$1(d){return this.aFx(d)},
aFx(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cl("files")
B.cl("files")
t=E.dRI(d,u.a)
B.cl("files")
s=E.d3z(d,"xlsx")
B.cl("files")
v=B.a_y(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYD.prototype={
$0(){return this.a.zD("rec",new A.bYy(this.b))},
$S:0}
A.bYy.prototype={
$1(d){return this.aFw(d)},
aFw(d){var x=0,w=B.n(y.H),v=this,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:s=A.dc2(d.c,d.b,d.d,"Comprovativos")
B.cl("files")
B.cl("files")
x=2
return B.d(E.cRE(d,v.a),$async$$1)
case 2:u=f
B.cl("files")
t=E.d3z(s,"pdf")
B.cl("files")
x=3
return B.d(B.a_y(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bE,[A.b9g,A.c_n,A.c_m,A.cId,A.buS,A.buQ,A.buO,A.cH_,A.cGl,A.cGm,A.bYA,A.bYz,A.bYy])
w(A.a6l,B.fd)
x(B.O,[A.OW,A.G0,A.rf,A.pO])
x(B.cN,[A.c_o,A.buT,A.buM,A.buR,A.buL,A.buP,A.buN])
x(B.bU,[A.cGk,A.bYw,A.bYx,A.bYB,A.bYC,A.bYD])
w(A.JL,B.J)
w(A.aHy,B.a1)
w(A.ZA,B.G)})()
B.bI(b.typeUniverse,JSON.parse('{"a6l":{"fd":[]},"JL":{"J":[],"e":[],"f":[]},"aHy":{"a1":["JL"]},"ZA":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("c1<c,c>"),b:x("r<G0>"),P:x("r<rf>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OW<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bp"),e:x("pO"),N:x("c"),U:x("a6<c>"),q:x("dl"),i:x("W"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bzS=x([],B.C("r<dXc>"))
D.Fv=x([],B.C("r<dc3>"))
D.bJH={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bH4=new B.c1(D.bJH,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bJh={deposit:0,final_payment:1,guest_share:2}
D.bHB=new B.c1(D.bJh,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bJx={paid:0,pending:1,failed:2,refunded:3}
D.bHM=new B.c1(D.bJx,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.cav=new B.D("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c0z=new B.bL(D.cav,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["4hJ9X0Nd4rotcBr1MjlToi+KRVU="]=a.current})($__dart_deferred_initializers__);