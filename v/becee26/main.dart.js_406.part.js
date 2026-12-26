((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dsL(d,e,f){var x=e.i("@<0>").b8(f),w=new B.aR($.aW,x.i("aR<+(1,2)>")),v=new A.ON(d.a,e.i("ON<0>")),u=new A.ON(d.b,f.i("ON<0>"))
A.dCk(B.a([v,u],y.a),new A.b8G(new B.PY(w,x.i("PY<+(1,2)>")),v,u,e,f))
return w},
dCk(d,e){var x={},w=x.a=x.b=0,v=new A.bZV(x,d,e)
for(;w<2;++w)d[w].bmh(v)},
b8G:function b8G(d,e,f,g,h){var _=this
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
ON:function ON(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bZW:function bZW(d,e){this.a=d
this.b=e},
bZX:function bZX(d,e){this.a=d
this.b=e},
bZV:function bZV(d,e,f){this.a=d
this.b=e
this.c=f},
alg(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$alg=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alK(),$async$alg)
case 6:t=e
$.cJq=B.ds(J.i(t,"platform_commission_percentage"))
$.d_S=B.b6P(J.i(t,"organizer_fee_tiers"),$.cJq)
s=J.i(t,"partner_fee_tiers")
r=new A.cFw()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bj(s,y.f),m=B.u(n),n=new B.aj(n,n.gA(n),m.i("aj<V.E>")),m=m.i("V.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.ds(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.ds(J.i(p,"pct"))))+"% at\xe9 "+B.aL(B.ds(J.i(p,"up_to")),!1)
J.bo(q,l)}$.cJr=J.m2(q,", ")}else{k=B.aF(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cJr=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$alg,w)},
d_k(d){var x
if(typeof d=="number")x=d
else{x=B.f2(B.p(d))
if(x==null)x=0}return x},
ddh(d){var x
if(d==null)x=null
else{x=B.cV(B.p(d))
x=x==null?null:x.dH()}return x},
cEe(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cy(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cy(x==null?"":x))],y.s),new A.cEl(),y.U).a0(0," & ")
return x.length===0?"Cliente":x},
cZN(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.E(g,y.c)
for(x=J.c7(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.Z(J.i(v,"id")),v)}u=new A.cDF(a2)
t=new A.cDG()
w=B.a([],y.P)
for(v=J.c7(a1),s=v.gW(a1);s.q();)w.push(new A.cDE(f,s.gD(s),a2,d,t).$0())
r=B.E(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.Z(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.f2(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cHK(p,J.cy(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cV(B.p(m))
m=m==null?h:m.dH()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cy(l==null?"":l)
k=D.bFU.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f2(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.FU(o,p,n,m,l,k,j,v==null?0:v))}return new A.lU(e,d,g,w,D.Wd,D.We,h)},
cFw:function cFw(){},
FU:function FU(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
r7:function r7(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
buc:function buc(){},
bud:function bud(){},
bu6:function bu6(){},
bua:function bua(){},
bub:function bub(){},
bu5:function bu5(){},
bu8:function bu8(){},
bu9:function bu9(){},
bu7:function bu7(){},
cEl:function cEl(){},
cDF:function cDF(d){this.a=d},
cDG:function cDG(){},
cDE:function cDE(d,e,f,g,h){var _=this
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
aH6:function aH6(){this.c=this.a=this.d=null},
bY7:function bY7(d,e){this.a=d
this.b=e},
bY8:function bY8(d){this.a=d},
bYc:function bYc(d,e){this.a=d
this.b=e},
bYb:function bYb(d){this.a=d},
bYd:function bYd(d,e){this.a=d
this.b=e},
bYa:function bYa(d){this.a=d},
bYe:function bYe(d,e){this.a=d
this.b=e},
bY9:function bY9(d){this.a=d},
Zw:function Zw(d,e,f,g,h,i){var _=this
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
A.ON.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bmh(d){this.a.cG(new A.bZW(this,d),new A.bZX(this,d),y.d)}}
A.FU.prototype={
gFi(){var x=this.r-this.w
return x<0?0:x}}
A.r7.prototype={
gbwK(){return this.e==="Pago"},
gpY(d){var x=this.z
return x>0?x:this.f}}
A.lU.prototype={
gaBn(){var x=this.d
return new B.a7(x,new A.buc(),B.a8(x).i("a7<1>")).cR(0,0,new A.bud())},
gay2(){return C.e.cR(this.c,0,new A.bu6())},
gaBo(){var x=this.d
return new B.a7(x,new A.bua(),B.a8(x).i("a7<1>")).cR(0,0,new A.bub())},
gay3(){return C.e.cR(this.c,0,new A.bu5())},
gbzP(){var x=this.d
return new B.a7(x,new A.bu8(),B.a8(x).i("a7<1>")).cR(0,0,new A.bu9())},
gayi(){return C.e.cR(this.e,0,new A.bu7())}}
A.DR.prototype={
P(){return new A.aH6()},
m_(d){return this.e.$0()}}
A.aH6.prototype={
zr(d,e){return this.bgv(d,e)},
bgv(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zr=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bY7(r,d))
u=4
q=null
x=7
return B.d(A.dsL(new B.W(r.a.m_(0),B.db("files","")),y.e,y.z),$async$zr)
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
if(n!=null)n.O(y.q).f.a4(D.bZr)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bY8(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zr,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lB(22),t=x.a.c,s=x.d
return B.z(w,B.x(B.a([new A.Zw(I.OT,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYc(x,v),w),G.Cs,new A.Zw(C.vs,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYd(x,v),w),G.Cs,new A.Zw(C.qi,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYe(x,v),w)],y.p),C.G,C.h,C.l),C.r,w,w,u,w,w,w,C.iP,w,w,w)}}
A.Zw.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a2(14),r=u.f,q=r?t:u.r,p=B.a2(12)
p=B.z(C.J,B.b_(u.c,$.ay,t,t,20),C.r,t,t,new B.Q(C.ap,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a5(B.x(B.a([B.h(u.d,t,t,t,t,C.bH,t,t),B.h(u.e,t,t,t,t,C.ho,t,t)],x),C.G,C.h,C.l),1)
v=$.ay
return B.f_(!1,s,!0,new B.S(C.ns,B.L(B.a([p,C.aj,w,r?B.aG(B.Rz(t,v,t,t,t,t,t,2,t,t),20,20):B.b_(C.vm,v,t,t,20)],x),C.u,C.h,C.l,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["C(r7)","T(T,r7)","D<~>(lU)","T(T,FU)","T(T,Mz)","r7()"])
A.b8G.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dD(0,new B.W(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jG(new A.a6a(new B.W(x,w),t,d,v.d.i("@<0>").b8(v.e).i("a6a<+(1?,2?),+(hh?,hh?)>")))}},
$S:14}
A.bZW.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bm(1)")}}
A.bZX.prototype={
$2(d,e){this.a.c=new B.hh(d,e)
this.b.$1(1)},
$S:24}
A.bZV.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:14}
A.cFw.prototype={
$1(d){return C.k.aD(d,1)===0?C.k.a9(d,0):C.k.a9(d,1)},
$S:160}
A.buc.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bud.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bu6.prototype={
$2(d,e){return d+e.gFi()},
$S:z+3}
A.bua.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bub.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lx(x,w>0?w:x))},
$S:z+1}
A.bu5.prototype={
$2(d,e){var x=e.gFi()
return d+(x+F.lx(x,e.r))},
$S:z+3}
A.bu8.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bu9.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lx(x,w>0?w:x)},
$S:z+1}
A.bu7.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cEl.prototype={
$1(d){return d.length!==0},
$S:7}
A.cDF.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cEe(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cy(x==null?"Parceiro":x)}return x},
$S:341}
A.cDG.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cy(x==null?"":x)},
$S:341}
A.cDE.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cEe(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cy(k)
k=l?p:J.i(m,"booking_number")
k=H.cHK(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGq.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bGB.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d_k(n.h(o,"amount"))
s=A.ddh(n.h(o,"paid_at"))
r=A.ddh(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cy(o==null?"":o)
n=q.e.$1(m)
return new A.r7(k,w,j,v,u,t,s,r,o,n,A.d_k(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bY7.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bY8.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYc.prototype={
$0(){return this.a.zr("pdf",new A.bYb(this.b))},
$S:0}
A.bYb.prototype={
$1(d){return this.aEz(d)},
aEz(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=3
return B.d(E.cOM(d,u.a),$async$$1)
case 3:t=f
B.ck("files")
s=E.d0e(d,"pdf")
B.ck("files")
v=B.a_q(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYd.prototype={
$0(){return this.a.zr("xlsx",new A.bYa(this.b))},
$S:0}
A.bYa.prototype={
$1(d){return this.aEy(d)},
aEy(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
t=E.dNY(d,u.a)
B.ck("files")
s=E.d0e(d,"xlsx")
B.ck("files")
v=B.a_q(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYe.prototype={
$0(){return this.a.zr("rec",new A.bY9(this.b))},
$S:0}
A.bY9.prototype={
$1(d){return this.aEx(d)},
aEx(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=2
return B.d(E.cOy(d,v.a),$async$$1)
case 2:u=f
B.ck("files")
t=E.d0e(new A.lU("Comprovativos",d.b,d.c,d.d,D.Wd,D.We,null),"pdf")
B.ck("files")
x=3
return B.d(B.a_q(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bt,[A.b8G,A.bZW,A.bZV,A.cFw,A.buc,A.bua,A.bu8,A.cEl,A.cDF,A.cDG,A.bYb,A.bYa,A.bY9])
w(A.a6a,B.fc)
x(B.M,[A.ON,A.FU,A.r7,A.lU])
x(B.cJ,[A.bZX,A.bud,A.bu6,A.bub,A.bu5,A.bu9,A.bu7])
x(B.bU,[A.cDE,A.bY7,A.bY8,A.bYc,A.bYd,A.bYe])
w(A.DR,B.H)
w(A.aH6,B.a0)
w(A.Zw,B.G)})()
B.bD(b.typeUniverse,JSON.parse('{"a6a":{"fc":[]},"DR":{"H":[],"e":[],"f":[]},"aH6":{"a0":["DR"]},"Zw":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{w:x("ca<c,c>"),b:x("r<FU>"),P:x("r<r7>"),s:x("r<c>"),p:x("r<e>"),a:x("r<ON<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bm"),e:x("lU"),N:x("c"),U:x("a7<c>"),q:x("dk"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.We=x([],B.B("r<a8c>"))
D.Wd=x([],B.B("r<Mz>"))
D.bIw={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bFU=new B.ca(D.bIw,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bI6={deposit:0,final_payment:1,guest_share:2}
D.bGq=new B.ca(D.bI6,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIm={paid:0,pending:1,failed:2,refunded:3}
D.bGB=new B.ca(D.bIm,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c85=new B.F("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZr=new B.bH(D.c85,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)})()};
(a=>{a["QKevneTyukBPyePzA4HkXp2N80I="]=a.current})($__dart_deferred_initializers__);