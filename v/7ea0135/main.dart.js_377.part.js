((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dss(d,e,f){var x=e.i("@<0>").b7(f),w=new B.aR($.aV,x.i("aR<+(1,2)>")),v=new A.OH(d.a,e.i("OH<0>")),u=new A.OH(d.b,f.i("OH<0>"))
A.dC1(B.a([v,u],y.a),new A.b8y(new B.PU(w,x.i("PU<+(1,2)>")),v,u,e,f))
return w},
dC1(d,e){var x={},w=x.a=x.b=0,v=new A.bZJ(x,d,e)
for(;w<2;++w)d[w].bme(v)},
b8y:function b8y(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a69:function a69(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OH:function OH(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bZK:function bZK(d,e){this.a=d
this.b=e},
bZL:function bZL(d,e){this.a=d
this.b=e},
bZJ:function bZJ(d,e,f){this.a=d
this.b=e
this.c=f},
ala(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$ala=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alE(),$async$ala)
case 6:t=e
$.cJc=B.dr(J.i(t,"platform_commission_percentage"))
$.d_B=B.b6H(J.i(t,"organizer_fee_tiers"),$.cJc)
s=J.i(t,"partner_fee_tiers")
r=new A.cFh()
if(y.j.b(s)&&J.dL(s)){q=B.a([],y.s)
for(n=J.bk(s,y.f),m=B.u(n),n=new B.aj(n,n.gA(n),m.i("aj<V.E>")),m=m.i("V.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dr(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dr(J.i(p,"pct"))))+"% at\xe9 "+B.aL(B.dr(J.i(p,"up_to")),!1)
J.bo(q,l)}$.cJd=J.m2(q,", ")}else{k=B.aF(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cJd=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$ala,w)},
d_3(d){var x
if(typeof d=="number")x=d
else{x=B.f1(B.p(d))
if(x==null)x=0}return x},
dd_(d){var x
if(d==null)x=null
else{x=B.cV(B.p(d))
x=x==null?null:x.dI()}return x},
cE_(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.C(J.cy(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.C(J.cy(x==null?"":x))],y.s),new A.cE6(),y.U).a1(0," & ")
return x.length===0?"Cliente":x},
cZw(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.E(g,y.c)
for(x=J.cb(a0),w=x.gW(a0);w.q();){v=w.gE(w)
f.j(0,B.Z(J.i(v,"id")),v)}u=new A.cDq(a2)
t=new A.cDr()
w=B.a([],y.P)
for(v=J.cb(a1),s=v.gW(a1);s.q();)w.push(new A.cDp(f,s.gE(s),a2,d,t).$0())
r=B.E(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gE(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.Z(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.f1(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gE(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cHv(p,J.cy(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cV(B.p(m))
m=m==null?h:m.dI()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cy(l==null?"":l)
k=D.bFV.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f1(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.FT(o,p,n,m,l,k,j,v==null?0:v))}return new A.lU(e,d,g,w,D.W7,D.W8,h)},
cFh:function cFh(){},
FT:function FT(d,e,f,g,h,i,j,k){var _=this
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
bub:function bub(){},
buc:function buc(){},
bu5:function bu5(){},
bu9:function bu9(){},
bua:function bua(){},
bu4:function bu4(){},
bu7:function bu7(){},
bu8:function bu8(){},
bu6:function bu6(){},
cE6:function cE6(){},
cDq:function cDq(d){this.a=d},
cDr:function cDr(){},
cDp:function cDp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DP:function DP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aGY:function aGY(){this.c=this.a=this.d=null},
bXW:function bXW(d,e){this.a=d
this.b=e},
bXX:function bXX(d){this.a=d},
bY0:function bY0(d,e){this.a=d
this.b=e},
bY_:function bY_(d){this.a=d},
bY1:function bY1(d,e){this.a=d
this.b=e},
bXZ:function bXZ(d){this.a=d},
bY2:function bY2(d,e){this.a=d
this.b=e},
bXY:function bXY(d){this.a=d},
Zu:function Zu(d,e,f,g,h,i){var _=this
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
H=c[145]
E=c[69]
F=c[146]
A=a.updateHolder(c[130],A)
D=c[427]
I=c[418]
A.a69.prototype={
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
A.OH.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bme(d){this.a.cH(new A.bZK(this,d),new A.bZL(this,d),y.d)}}
A.FT.prototype={
gFh(){var x=this.r-this.w
return x<0?0:x}}
A.r6.prototype={
gbwH(){return this.e==="Pago"},
gpX(d){var x=this.z
return x>0?x:this.f}}
A.lU.prototype={
gaBk(){var x=this.d
return new B.a7(x,new A.bub(),B.a8(x).i("a7<1>")).cR(0,0,new A.buc())},
gay_(){return C.e.cR(this.c,0,new A.bu5())},
gaBl(){var x=this.d
return new B.a7(x,new A.bu9(),B.a8(x).i("a7<1>")).cR(0,0,new A.bua())},
gay0(){return C.e.cR(this.c,0,new A.bu4())},
gbzM(){var x=this.d
return new B.a7(x,new A.bu7(),B.a8(x).i("a7<1>")).cR(0,0,new A.bu8())},
gayf(){return C.e.cR(this.e,0,new A.bu6())}}
A.DP.prototype={
P(){return new A.aGY()},
m_(d){return this.e.$0()}}
A.aGY.prototype={
zr(d,e){return this.bgs(d,e)},
bgs(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zr=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bXW(r,d))
u=4
q=null
x=7
return B.d(A.dss(new B.Y(r.a.m_(0),B.db("files","")),y.e,y.z),$async$zr)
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
if(n!=null)n.O(y.q).f.a4(D.bZt)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bXX(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zr,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.l9(22),t=x.a.c,s=x.d
return B.A(w,B.x(B.a([new A.Zu(I.ON,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bY0(x,v),w),G.Ct,new A.Zu(C.vs,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bY1(x,v),w),G.Ct,new A.Zu(C.qi,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bY2(x,v),w)],y.p),C.G,C.h,C.l),C.r,w,w,u,w,w,w,C.iO,w,w,w)}}
A.Zu.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a2(14),r=u.f,q=r?t:u.r,p=B.a2(12)
p=B.A(C.J,B.b1(u.c,$.ax,t,t,20),C.r,t,t,new B.Q(C.aq,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a4(B.x(B.a([B.h(u.d,t,t,t,t,C.bJ,t,t),B.h(u.e,t,t,t,t,C.ho,t,t)],x),C.G,C.h,C.l),1)
v=$.ax
return B.eZ(!1,s,!0,new B.S(C.no,B.N(B.a([p,C.aj,w,r?B.aG(B.Rw(t,v,t,t,t,t,t,2,t,t),20,20):B.b1(C.vl,v,t,t,20)],x),C.u,C.h,C.l,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(r6)","T(T,r6)","D<~>(lU)","T(T,FT)","T(T,Mv)","r6()"])
A.b8y.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dE(0,new B.Y(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jG(new A.a69(new B.Y(x,w),t,d,v.d.i("@<0>").b7(v.e).i("a69<+(1?,2?),+(hh?,hh?)>")))}},
$S:14}
A.bZK.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bm(1)")}}
A.bZL.prototype={
$2(d,e){this.a.c=new B.hh(d,e)
this.b.$1(1)},
$S:24}
A.bZJ.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:14}
A.cFh.prototype={
$1(d){return C.k.aD(d,1)===0?C.k.a9(d,0):C.k.a9(d,1)},
$S:177}
A.bub.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buc.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bu5.prototype={
$2(d,e){return d+e.gFh()},
$S:z+3}
A.bu9.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bua.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.ly(x,w>0?w:x))},
$S:z+1}
A.bu4.prototype={
$2(d,e){var x=e.gFh()
return d+(x+F.ly(x,e.r))},
$S:z+3}
A.bu7.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bu8.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.ly(x,w>0?w:x)},
$S:z+1}
A.bu6.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cE6.prototype={
$1(d){return d.length!==0},
$S:7}
A.cDq.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cE_(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cy(x==null?"Parceiro":x)}return x},
$S:416}
A.cDr.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cy(x==null?"":x)},
$S:416}
A.cDp.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cE_(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cy(k)
k=l?p:J.i(m,"booking_number")
k=H.cHv(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGr.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bGC.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d_3(n.h(o,"amount"))
s=A.dd_(n.h(o,"paid_at"))
r=A.dd_(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cy(o==null?"":o)
n=q.e.$1(m)
return new A.r6(k,w,j,v,u,t,s,r,o,n,A.d_3(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bXW.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bXX.prototype={
$0(){return this.a.d=null},
$S:0}
A.bY0.prototype={
$0(){return this.a.zr("pdf",new A.bY_(this.b))},
$S:0}
A.bY_.prototype={
$1(d){return this.aEx(d)},
aEx(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=3
return B.d(E.cOw(d,u.a),$async$$1)
case 3:t=f
B.cj("files")
s=E.d_Y(d,"pdf")
B.cj("files")
v=B.a_o(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bY1.prototype={
$0(){return this.a.zr("xlsx",new A.bXZ(this.b))},
$S:0}
A.bXZ.prototype={
$1(d){return this.aEw(d)},
aEw(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
t=E.dNF(d,u.a)
B.cj("files")
s=E.d_Y(d,"xlsx")
B.cj("files")
v=B.a_o(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bY2.prototype={
$0(){return this.a.zr("rec",new A.bXY(this.b))},
$S:0}
A.bXY.prototype={
$1(d){return this.aEv(d)},
aEv(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=2
return B.d(E.cOi(d,v.a),$async$$1)
case 2:u=f
B.cj("files")
t=E.d_Y(new A.lU("Comprovativos",d.b,d.c,d.d,D.W7,D.W8,null),"pdf")
B.cj("files")
x=3
return B.d(B.a_o(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bC,[A.b8y,A.bZK,A.bZJ,A.cFh,A.bub,A.bu9,A.bu7,A.cE6,A.cDq,A.cDr,A.bY_,A.bXZ,A.bXY])
w(A.a69,B.fc)
x(B.M,[A.OH,A.FT,A.r6,A.lU])
x(B.cM,[A.bZL,A.buc,A.bu5,A.bua,A.bu4,A.bu8,A.bu6])
x(B.bX,[A.cDp,A.bXW,A.bXX,A.bY0,A.bY1,A.bY2])
w(A.DP,B.G)
w(A.aGY,B.a0)
w(A.Zu,B.H)})()
B.bE(b.typeUniverse,JSON.parse('{"a69":{"fc":[]},"DP":{"G":[],"e":[],"f":[]},"aGY":{"a0":["DP"]},"Zu":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("c9<c,c>"),b:x("r<FT>"),P:x("r<r6>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OH<@>>"),j:x("t<@>"),c:x("a5<c,@>"),f:x("a5<@,@>"),d:x("bm"),e:x("lU"),N:x("c"),U:x("a7<c>"),q:x("dq"),i:x("T"),z:x("@"),Y:x("a5<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.W8=x([],B.C("r<a8b>"))
D.W7=x([],B.C("r<Mv>"))
D.bIy={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bFV=new B.c9(D.bIy,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bI8={deposit:0,final_payment:1,guest_share:2}
D.bGr=new B.c9(D.bI8,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIo={paid:0,pending:1,failed:2,refunded:3}
D.bGC=new B.c9(D.bIo,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c89=new B.F("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZt=new B.bH(D.c89,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)})()};
(a=>{a["kk3yP/TLf6q1ovYAnp5GjG8bsF0="]=a.current})($__dart_deferred_initializers__);