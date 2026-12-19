((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dsC(d,e,f){var x=e.i("@<0>").b7(f),w=new B.aR($.aV,x.i("aR<+(1,2)>")),v=new A.OM(d.a,e.i("OM<0>")),u=new A.OM(d.b,f.i("OM<0>"))
A.dCb(B.a([v,u],y.a),new A.b8B(new B.PW(w,x.i("PW<+(1,2)>")),v,u,e,f))
return w},
dCb(d,e){var x={},w=x.a=x.b=0,v=new A.bZR(x,d,e)
for(;w<2;++w)d[w].bmg(v)},
b8B:function b8B(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6a:function a6a(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OM:function OM(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bZS:function bZS(d,e){this.a=d
this.b=e},
bZT:function bZT(d,e){this.a=d
this.b=e},
bZR:function bZR(d,e,f){this.a=d
this.b=e
this.c=f},
ald(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$ald=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alH(),$async$ald)
case 6:t=e
$.cJk=B.dr(J.i(t,"platform_commission_percentage"))
$.d_K=B.b6K(J.i(t,"organizer_fee_tiers"),$.cJk)
s=J.i(t,"partner_fee_tiers")
r=new A.cFq()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bk(s,y.f),m=B.u(n),n=new B.aj(n,n.gA(n),m.i("aj<V.E>")),m=m.i("V.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dr(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dr(J.i(p,"pct"))))+"% at\xe9 "+B.aL(B.dr(J.i(p,"up_to")),!1)
J.bo(q,l)}$.cJl=J.m2(q,", ")}else{k=B.aF(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cJl=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$ald,w)},
d_c(d){var x
if(typeof d=="number")x=d
else{x=B.f2(B.p(d))
if(x==null)x=0}return x},
dd9(d){var x
if(d==null)x=null
else{x=B.cV(B.p(d))
x=x==null?null:x.dH()}return x},
cE8(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.C(J.cy(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.C(J.cy(x==null?"":x))],y.s),new A.cEf(),y.U).a1(0," & ")
return x.length===0?"Cliente":x},
cZF(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.E(g,y.c)
for(x=J.c9(a0),w=x.gW(a0);w.q();){v=w.gE(w)
f.j(0,B.Z(J.i(v,"id")),v)}u=new A.cDz(a2)
t=new A.cDA()
w=B.a([],y.P)
for(v=J.c9(a1),s=v.gW(a1);s.q();)w.push(new A.cDy(f,s.gE(s),a2,d,t).$0())
r=B.E(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gE(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.Z(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.f2(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gE(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cHE(p,J.cy(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cV(B.p(m))
m=m==null?h:m.dH()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cy(l==null?"":l)
k=D.bFO.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f2(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.FU(o,p,n,m,l,k,j,v==null?0:v))}return new A.lU(e,d,g,w,D.Wb,D.Wc,h)},
cFq:function cFq(){},
FU:function FU(d,e,f,g,h,i,j,k){var _=this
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
bu8:function bu8(){},
bu9:function bu9(){},
bu2:function bu2(){},
bu6:function bu6(){},
bu7:function bu7(){},
bu1:function bu1(){},
bu4:function bu4(){},
bu5:function bu5(){},
bu3:function bu3(){},
cEf:function cEf(){},
cDz:function cDz(d){this.a=d},
cDA:function cDA(){},
cDy:function cDy(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DR:function DR(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aH1:function aH1(){this.c=this.a=this.d=null},
bY3:function bY3(d,e){this.a=d
this.b=e},
bY4:function bY4(d){this.a=d},
bY8:function bY8(d,e){this.a=d
this.b=e},
bY7:function bY7(d){this.a=d},
bY9:function bY9(d,e){this.a=d
this.b=e},
bY6:function bY6(d){this.a=d},
bYa:function bYa(d,e){this.a=d
this.b=e},
bY5:function bY5(d){this.a=d},
Zv:function Zv(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[298]
H=c[149]
E=c[69]
F=c[150]
A=a.updateHolder(c[132],A)
D=c[444]
I=c[435]
A.a6a.prototype={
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
return x==null?B.fc.prototype.gn_.call(this):x}}
A.OM.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bmg(d){this.a.cG(new A.bZS(this,d),new A.bZT(this,d),y.d)}}
A.FU.prototype={
gFi(){var x=this.r-this.w
return x<0?0:x}}
A.r6.prototype={
gbwJ(){return this.e==="Pago"},
gpY(d){var x=this.z
return x>0?x:this.f}}
A.lU.prototype={
gaBn(){var x=this.d
return new B.a7(x,new A.bu8(),B.a8(x).i("a7<1>")).cR(0,0,new A.bu9())},
gay2(){return C.e.cR(this.c,0,new A.bu2())},
gaBo(){var x=this.d
return new B.a7(x,new A.bu6(),B.a8(x).i("a7<1>")).cR(0,0,new A.bu7())},
gay3(){return C.e.cR(this.c,0,new A.bu1())},
gbzO(){var x=this.d
return new B.a7(x,new A.bu4(),B.a8(x).i("a7<1>")).cR(0,0,new A.bu5())},
gayi(){return C.e.cR(this.e,0,new A.bu3())}}
A.DR.prototype={
P(){return new A.aH1()},
m_(d){return this.e.$0()}}
A.aH1.prototype={
zr(d,e){return this.bgu(d,e)},
bgu(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zr=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bY3(r,d))
u=4
q=null
x=7
return B.d(A.dsC(new B.Y(r.a.m_(0),B.da("files","")),y.e,y.z),$async$zr)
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
if(n!=null)n.O(y.q).f.a4(D.bZm)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bY4(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zr,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lB(22),t=x.a.c,s=x.d
return B.A(w,B.x(B.a([new A.Zv(I.OR,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bY8(x,v),w),G.Cs,new A.Zv(C.vs,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bY9(x,v),w),G.Cs,new A.Zv(C.qi,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYa(x,v),w)],y.p),C.G,C.h,C.l),C.r,w,w,u,w,w,w,C.iO,w,w,w)}}
A.Zv.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a4(14),r=u.f,q=r?t:u.r,p=B.a4(12)
p=B.A(C.J,B.b_(u.c,$.ay,t,t,20),C.r,t,t,new B.Q(C.ap,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a5(B.x(B.a([B.h(u.d,t,t,t,t,C.bJ,t,t),B.h(u.e,t,t,t,t,C.ho,t,t)],x),C.G,C.h,C.l),1)
v=$.ay
return B.f_(!1,s,!0,new B.S(C.nr,B.M(B.a([p,C.aj,w,r?B.aG(B.Rx(t,v,t,t,t,t,t,2,t,t),20,20):B.b_(C.vl,v,t,t,20)],x),C.u,C.h,C.l,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["C(r6)","T(T,r6)","D<~>(lU)","T(T,FU)","T(T,My)","r6()"])
A.b8B.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dD(0,new B.Y(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jG(new A.a6a(new B.Y(x,w),t,d,v.d.i("@<0>").b7(v.e).i("a6a<+(1?,2?),+(hh?,hh?)>")))}},
$S:14}
A.bZS.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bm(1)")}}
A.bZT.prototype={
$2(d,e){this.a.c=new B.hh(d,e)
this.b.$1(1)},
$S:24}
A.bZR.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:14}
A.cFq.prototype={
$1(d){return C.k.aD(d,1)===0?C.k.a9(d,0):C.k.a9(d,1)},
$S:160}
A.bu8.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bu9.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bu2.prototype={
$2(d,e){return d+e.gFi()},
$S:z+3}
A.bu6.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bu7.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lx(x,w>0?w:x))},
$S:z+1}
A.bu1.prototype={
$2(d,e){var x=e.gFi()
return d+(x+F.lx(x,e.r))},
$S:z+3}
A.bu4.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bu5.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lx(x,w>0?w:x)},
$S:z+1}
A.bu3.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cEf.prototype={
$1(d){return d.length!==0},
$S:7}
A.cDz.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cE8(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cy(x==null?"Parceiro":x)}return x},
$S:341}
A.cDA.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cy(x==null?"":x)},
$S:341}
A.cDy.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cE8(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cy(k)
k=l?p:J.i(m,"booking_number")
k=H.cHE(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGk.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bGv.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d_c(n.h(o,"amount"))
s=A.dd9(n.h(o,"paid_at"))
r=A.dd9(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cy(o==null?"":o)
n=q.e.$1(m)
return new A.r6(k,w,j,v,u,t,s,r,o,n,A.d_c(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bY3.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bY4.prototype={
$0(){return this.a.d=null},
$S:0}
A.bY8.prototype={
$0(){return this.a.zr("pdf",new A.bY7(this.b))},
$S:0}
A.bY7.prototype={
$1(d){return this.aEz(d)},
aEz(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=3
return B.d(E.cOE(d,u.a),$async$$1)
case 3:t=f
B.ck("files")
s=E.d06(d,"pdf")
B.ck("files")
v=B.a_p(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bY9.prototype={
$0(){return this.a.zr("xlsx",new A.bY6(this.b))},
$S:0}
A.bY6.prototype={
$1(d){return this.aEy(d)},
aEy(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
t=E.dNP(d,u.a)
B.ck("files")
s=E.d06(d,"xlsx")
B.ck("files")
v=B.a_p(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYa.prototype={
$0(){return this.a.zr("rec",new A.bY5(this.b))},
$S:0}
A.bY5.prototype={
$1(d){return this.aEx(d)},
aEx(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=2
return B.d(E.cOq(d,v.a),$async$$1)
case 2:u=f
B.ck("files")
t=E.d06(new A.lU("Comprovativos",d.b,d.c,d.d,D.Wb,D.Wc,null),"pdf")
B.ck("files")
x=3
return B.d(B.a_p(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bt,[A.b8B,A.bZS,A.bZR,A.cFq,A.bu8,A.bu6,A.bu4,A.cEf,A.cDz,A.cDA,A.bY7,A.bY6,A.bY5])
w(A.a6a,B.fc)
x(B.L,[A.OM,A.FU,A.r6,A.lU])
x(B.cJ,[A.bZT,A.bu9,A.bu2,A.bu7,A.bu1,A.bu5,A.bu3])
x(B.bT,[A.cDy,A.bY3,A.bY4,A.bY8,A.bY9,A.bYa])
w(A.DR,B.H)
w(A.aH1,B.a0)
w(A.Zv,B.G)})()
B.bD(b.typeUniverse,JSON.parse('{"a6a":{"fc":[]},"DR":{"H":[],"e":[],"f":[]},"aH1":{"a0":["DR"]},"Zv":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{w:x("ca<c,c>"),b:x("r<FU>"),P:x("r<r6>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OM<@>>"),j:x("t<@>"),c:x("a3<c,@>"),f:x("a3<@,@>"),d:x("bm"),e:x("lU"),N:x("c"),U:x("a7<c>"),q:x("dj"),i:x("T"),z:x("@"),Y:x("a3<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Wc=x([],B.B("r<a8c>"))
D.Wb=x([],B.B("r<My>"))
D.bIq={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bFO=new B.ca(D.bIq,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bI0={deposit:0,final_payment:1,guest_share:2}
D.bGk=new B.ca(D.bI0,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIg={paid:0,pending:1,failed:2,refunded:3}
D.bGv=new B.ca(D.bIg,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c8_=new B.F("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZm=new B.bH(D.c8_,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)})()};
(a=>{a["vdrbJtm1YdePy2Df/P3kTPqHXmA="]=a.current})($__dart_deferred_initializers__);