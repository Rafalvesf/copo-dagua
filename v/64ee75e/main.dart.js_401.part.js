((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dv1(d,e,f){var x=e.i("@<0>").b9(f),w=new B.aW($.aX,x.i("aW<+(1,2)>")),v=new A.OX(d.a,e.i("OX<0>")),u=new A.OX(d.b,f.i("OX<0>"))
A.dEG(B.a([v,u],y.a),new A.b8Y(new B.Q4(w,x.i("Q4<+(1,2)>")),v,u,e,f))
return w},
dEG(d,e){var x={},w=x.a=x.b=0,v=new A.bZY(x,d,e)
for(;w<2;++w)d[w].bnQ(v)},
b8Y:function b8Y(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6f:function a6f(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OX:function OX(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bZZ:function bZZ(d,e){this.a=d
this.b=e},
c__:function c__(d,e){this.a=d
this.b=e},
bZY:function bZY(d,e,f){this.a=d
this.b=e
this.c=f},
aVp(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$aVp=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.QA(),$async$aVp)
case 6:t=e
$.cLc=B.dt(J.i(t,"platform_commission_percentage"))
$.d25=B.b76(J.i(t,"organizer_fee_tiers"),$.cLc)
s=J.i(t,"partner_fee_tiers")
r=new A.cHi()
if(y.j.b(s)&&J.dJ(s)){q=B.a([],y.s)
for(n=J.bg(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dt(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dt(J.i(p,"pct"))))+"% at\xe9 "+B.aM(B.dt(J.i(p,"up_to")),!1)
J.bf(q,l)}$.cLd=J.lA(q,", ")}else{k=B.az(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cLd=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$aVp,w)},
db_(d,e,f,g){return new A.pL(g,e,d,f)},
dgv(d){var x
if(typeof d=="number")x=d
else{x=B.fy(B.p(d))
if(x==null)x=0}return x},
dfp(d){var x
if(d==null)x=null
else{x=B.cP(B.p(d))
x=x==null?null:x.cY()}return x},
d15(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cG(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cG(x==null?"":x))],y.s),new A.cG6(),y.U).a1(0," & ")
return x.length===0?"Cliente":x},
df1(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c7(a0),w=x.gV(a0);w.q();){v=w.gD(w)
f.j(0,B.a0(J.i(v,"id")),v)}u=new A.cFs(a2)
t=new A.cFt()
w=B.a([],y.P)
for(v=J.c7(a1),s=v.gV(a1);s.q();)w.push(new A.cFr(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gV(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.a0(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fy(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gV(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cJw(p,J.cG(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cP(B.p(m))
m=m==null?h:m.cY()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cG(l==null?"":l)
k=D.bGF.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fy(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G_(o,p,n,m,l,k,j,v==null?0:v))}return A.db_(g,d,w,e)},
cHi:function cHi(){},
G_:function G_(d,e,f,g,h,i,j,k){var _=this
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
pL:function pL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
buy:function buy(){},
buz:function buz(){},
bus:function bus(){},
buw:function buw(){},
bux:function bux(){},
bur:function bur(){},
buu:function buu(){},
buv:function buv(){},
but:function but(){},
cG6:function cG6(){},
cFs:function cFs(d){this.a=d},
cFt:function cFt(){},
cFr:function cFr(d,e,f,g,h){var _=this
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
aHj:function aHj(){this.c=this.a=this.d=null},
bYa:function bYa(d,e){this.a=d
this.b=e},
bYb:function bYb(d){this.a=d},
bYf:function bYf(d,e){this.a=d
this.b=e},
bYe:function bYe(d){this.a=d},
bYg:function bYg(d,e){this.a=d
this.b=e},
bYd:function bYd(d){this.a=d},
bYh:function bYh(d,e){this.a=d
this.b=e},
bYc:function bYc(d){this.a=d},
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
G=c[286]
H=c[129]
E=c[68]
F=c[130]
A=a.updateHolder(c[112],A)
D=c[183]
I=c[417]
A.a6f.prototype={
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
return x==null?B.f9.prototype.gmW.call(this):x}}
A.OX.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bnQ(d){this.a.cH(new A.bZZ(this,d),new A.c__(this,d),y.d)}}
A.G_.prototype={
gFH(){var x=this.r-this.w
return x<0?0:x}}
A.rf.prototype={
gbys(){return this.e==="Pago"},
gpW(d){var x=this.z
return x>0?x:this.f}}
A.pL.prototype={
gaCd(){var x=this.d
return new B.a7(x,new A.buy(),B.a8(x).i("a7<1>")).cV(0,0,new A.buz())},
gayT(){return C.e.cV(this.c,0,new A.bus())},
gaCe(){var x=this.d
return new B.a7(x,new A.buw(),B.a8(x).i("a7<1>")).cV(0,0,new A.bux())},
gayU(){return C.e.cV(this.c,0,new A.bur())},
gbBA(){var x=this.d
return new B.a7(x,new A.buu(),B.a8(x).i("a7<1>")).cV(0,0,new A.buv())},
gaz8(){return C.e.cV(D.Fs,0,new A.but())}}
A.JL.prototype={
R(){return new A.aHj()},
lX(d){return this.e.$0()}}
A.aHj.prototype={
zC(d,e){return this.bhN(d,e)},
bhN(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zC=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYa(r,d))
u=4
q=null
x=7
return B.d(A.dv1(new B.T(r.a.lX(0),B.de("files","")),y.e,y.z),$async$zC)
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
if(n!=null)n.O(y.q).f.a3(D.c01)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYb(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zC,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.mC(22),t=x.a.c,s=x.d
return B.x(w,B.w(B.a([new A.Zz(I.Pa,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYf(x,v),w),G.CE,new A.Zz(C.qE,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYg(x,v),w),G.CE,new A.Zz(C.od,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYh(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ik,w,w,w)}}
A.Zz.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.x(C.H,B.b1(u.c,$.aB,t,t,20),C.r,t,t,new B.S(C.am,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a_(B.w(B.a([B.h(u.d,t,t,t,t,C.bJ,t,t),B.h(u.e,t,t,t,t,C.hB,t,t)],x),C.G,C.h,C.k),1)
v=$.aB
return B.fw(!1,s,!0,new B.N(C.m_,B.G(B.a([p,C.af,w,r?B.aD(B.RL(t,v,t,t,t,t,t,2,t,t),20,20):B.b1(C.vv,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(rf)","W(W,rf)","E<~>(pL)","W(W,G_)","W(W,db0)","rf()"])
A.b8Y.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dE(0,new B.T(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jH(new A.a6f(new B.T(x,w),t,d,v.d.i("@<0>").b9(v.e).i("a6f<+(1?,2?),+(hk?,hk?)>")))}},
$S:11}
A.bZZ.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bq(1)")}}
A.c__.prototype={
$2(d,e){this.a.c=new B.hk(d,e)
this.b.$1(1)},
$S:26}
A.bZY.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cHi.prototype={
$1(d){return C.l.aC(d,1)===0?C.l.a5(d,0):C.l.a5(d,1)},
$S:180}
A.buy.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buz.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bus.prototype={
$2(d,e){return d+e.gFH()},
$S:z+3}
A.buw.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bux.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.ls(x,w>0?w:x))},
$S:z+1}
A.bur.prototype={
$2(d,e){var x=e.gFH()
return d+(x+F.ls(x,e.r))},
$S:z+3}
A.buu.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buv.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.ls(x,w>0?w:x)},
$S:z+1}
A.but.prototype={
$2(d,e){return C.l.ak(d,e.ga8f())},
$S:z+4}
A.cG6.prototype={
$1(d){return d.length!==0},
$S:6}
A.cFs.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.d15(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cG(x==null?"Parceiro":x)}return x},
$S:456}
A.cFt.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cG(x==null?"":x)},
$S:456}
A.cFr.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d15(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cG(k)
k=l?p:J.i(m,"booking_number")
k=H.cJw(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bHb.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHm.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.dgv(n.h(o,"amount"))
s=A.dfp(n.h(o,"paid_at"))
r=A.dfp(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cG(o==null?"":o)
n=q.e.$1(m)
return new A.rf(k,w,j,v,u,t,s,r,o,n,A.dgv(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYa.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYb.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYf.prototype={
$0(){return this.a.zC("pdf",new A.bYe(this.b))},
$S:0}
A.bYe.prototype={
$1(d){return this.aFo(d)},
aFo(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=3
return B.d(E.cQQ(d,u.a),$async$$1)
case 3:t=f
B.ck("files")
s=E.d2u(d,"pdf")
B.ck("files")
v=B.a_x(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYg.prototype={
$0(){return this.a.zC("xlsx",new A.bYd(this.b))},
$S:0}
A.bYd.prototype={
$1(d){return this.aFn(d)},
aFn(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
t=E.dQs(d,u.a)
B.ck("files")
s=E.d2u(d,"xlsx")
B.ck("files")
v=B.a_x(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYh.prototype={
$0(){return this.a.zC("rec",new A.bYc(this.b))},
$S:0}
A.bYc.prototype={
$1(d){return this.aFm(d)},
aFm(d){var x=0,w=B.n(y.H),v=this,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:s=A.db_(d.c,d.b,d.d,"Comprovativos")
B.ck("files")
B.ck("files")
x=2
return B.d(E.cQD(d,v.a),$async$$1)
case 2:u=f
B.ck("files")
t=E.d2u(s,"pdf")
B.ck("files")
x=3
return B.d(B.a_x(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bD,[A.b8Y,A.bZZ,A.bZY,A.cHi,A.buy,A.buw,A.buu,A.cG6,A.cFs,A.cFt,A.bYe,A.bYd,A.bYc])
w(A.a6f,B.f9)
x(B.O,[A.OX,A.G_,A.rf,A.pL])
x(B.cM,[A.c__,A.buz,A.bus,A.bux,A.bur,A.buv,A.but])
x(B.bY,[A.cFr,A.bYa,A.bYb,A.bYf,A.bYg,A.bYh])
w(A.JL,B.J)
w(A.aHj,B.a2)
w(A.Zz,B.H)})()
B.bI(b.typeUniverse,JSON.parse('{"a6f":{"f9":[]},"JL":{"J":[],"e":[],"f":[]},"aHj":{"a2":["JL"]},"Zz":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("ca<c,c>"),b:x("r<G_>"),P:x("r<rf>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OX<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bq"),e:x("pL"),N:x("c"),U:x("a7<c>"),q:x("dl"),i:x("W"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bzq=x([],B.C("r<dVW>"))
D.Fs=x([],B.C("r<db0>"))
D.bJh={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGF=new B.ca(D.bJh,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bIS={deposit:0,final_payment:1,guest_share:2}
D.bHb=new B.ca(D.bIS,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bJ7={paid:0,pending:1,failed:2,refunded:3}
D.bHm=new B.ca(D.bJ7,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c9V=new B.D("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c01=new B.bK(D.c9V,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["sJbWV1ocLBbfUWsrqtk0uX5nD6U="]=a.current})($__dart_deferred_initializers__);