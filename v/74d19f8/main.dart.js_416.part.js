((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dsZ(d,e,f){var x=e.i("@<0>").b7(f),w=new B.aR($.aW,x.i("aR<+(1,2)>")),v=new A.OS(d.a,e.i("OS<0>")),u=new A.OS(d.b,f.i("OS<0>"))
A.dCz(B.a([v,u],y.a),new A.b8L(new B.Q1(w,x.i("Q1<+(1,2)>")),v,u,e,f))
return w},
dCz(d,e){var x={},w=x.a=x.b=0,v=new A.c__(x,d,e)
for(;w<2;++w)d[w].bmh(v)},
b8L:function b8L(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6c:function a6c(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OS:function OS(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_0:function c_0(d,e){this.a=d
this.b=e},
c_1:function c_1(d,e){this.a=d
this.b=e},
c__:function c__(d,e,f){this.a=d
this.b=e
this.c=f},
ali(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$ali=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alL(),$async$ali)
case 6:t=e
$.cJy=B.ds(J.i(t,"platform_commission_percentage"))
$.d03=B.b6U(J.i(t,"organizer_fee_tiers"),$.cJy)
s=J.i(t,"partner_fee_tiers")
r=new A.cFF()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bi(s,y.f),m=B.u(n),n=new B.ah(n,n.gA(n),m.i("ah<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.ds(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.ds(J.i(p,"pct"))))+"% at\xe9 "+B.aL(B.ds(J.i(p,"up_to")),!1)
J.bo(q,l)}$.cJz=J.m2(q,", ")}else{k=B.aF(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cJz=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$ali,w)},
d_w(d){var x
if(typeof d=="number")x=d
else{x=B.f3(B.p(d))
if(x==null)x=0}return x},
ddu(d){var x
if(d==null)x=null
else{x=B.cV(B.p(d))
x=x==null?null:x.dH()}return x},
cEn(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cy(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cy(x==null?"":x))],y.s),new A.cEu(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
cZZ(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.E(g,y.c)
for(x=J.c9(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.a_(J.i(v,"id")),v)}u=new A.cDO(a2)
t=new A.cDP()
w=B.a([],y.P)
for(v=J.c9(a1),s=v.gW(a1);s.q();)w.push(new A.cDN(f,s.gD(s),a2,d,t).$0())
r=B.E(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.a_(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.f3(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cHT(p,J.cy(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cV(B.p(m))
m=m==null?h:m.dH()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cy(l==null?"":l)
k=D.bGl.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f3(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.FX(o,p,n,m,l,k,j,v==null?0:v))}return new A.lU(e,d,g,w,D.W9,D.Wa,h)},
cFF:function cFF(){},
FX:function FX(d,e,f,g,h,i,j,k){var _=this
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
buh:function buh(){},
bui:function bui(){},
bub:function bub(){},
buf:function buf(){},
bug:function bug(){},
bua:function bua(){},
bud:function bud(){},
bue:function bue(){},
buc:function buc(){},
cEu:function cEu(){},
cDO:function cDO(d){this.a=d},
cDP:function cDP(){},
cDN:function cDN(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DT:function DT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aH7:function aH7(){this.c=this.a=this.d=null},
bYc:function bYc(d,e){this.a=d
this.b=e},
bYd:function bYd(d){this.a=d},
bYh:function bYh(d,e){this.a=d
this.b=e},
bYg:function bYg(d){this.a=d},
bYi:function bYi(d,e){this.a=d
this.b=e},
bYf:function bYf(d){this.a=d},
bYj:function bYj(d,e){this.a=d
this.b=e},
bYe:function bYe(d){this.a=d},
Zy:function Zy(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[306]
H=c[151]
E=c[69]
F=c[152]
A=a.updateHolder(c[134],A)
D=c[450]
I=c[441]
A.a6c.prototype={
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
return x==null?B.ff.prototype.gn_.call(this):x}}
A.OS.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bmh(d){this.a.cH(new A.c_0(this,d),new A.c_1(this,d),y.d)}}
A.FX.prototype={
gFf(){var x=this.r-this.w
return x<0?0:x}}
A.r6.prototype={
gbwL(){return this.e==="Pago"},
gpZ(d){var x=this.z
return x>0?x:this.f}}
A.lU.prototype={
gaBn(){var x=this.d
return new B.a7(x,new A.buh(),B.a8(x).i("a7<1>")).cR(0,0,new A.bui())},
gay3(){return C.e.cR(this.c,0,new A.bub())},
gaBo(){var x=this.d
return new B.a7(x,new A.buf(),B.a8(x).i("a7<1>")).cR(0,0,new A.bug())},
gay4(){return C.e.cR(this.c,0,new A.bua())},
gbzQ(){var x=this.d
return new B.a7(x,new A.bud(),B.a8(x).i("a7<1>")).cR(0,0,new A.bue())},
gayj(){return C.e.cR(this.e,0,new A.buc())}}
A.DT.prototype={
P(){return new A.aH7()},
m_(d){return this.e.$0()}}
A.aH7.prototype={
zr(d,e){return this.bgv(d,e)},
bgv(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zr=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYc(r,d))
u=4
q=null
x=7
return B.d(A.dsZ(new B.Y(r.a.m_(0),B.db("files","")),y.e,y.z),$async$zr)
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
if(n!=null)n.O(y.q).f.a4(D.bZX)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYd(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zr,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lA(22),t=x.a.c,s=x.d
return B.z(w,B.w(B.a([new A.Zy(I.ON,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYh(x,v),w),G.Cy,new A.Zy(C.vw,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYi(x,v),w),G.Cy,new A.Zy(C.qk,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYj(x,v),w)],y.p),C.G,C.h,C.l),C.r,w,w,u,w,w,w,C.ib,w,w,w)}}
A.Zy.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.z(C.H,B.aZ(u.c,$.ay,t,t,20),C.r,t,t,new B.R(C.an,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a2(B.w(B.a([B.h(u.d,t,t,t,t,C.bB,t,t),B.h(u.e,t,t,t,t,C.ht,t,t)],x),C.G,C.h,C.l),1)
v=$.ay
return B.f8(!1,s,!0,new B.Q(C.nw,B.L(B.a([p,C.aj,w,r?B.aG(B.RC(t,v,t,t,t,t,t,2,t,t),20,20):B.aZ(C.vp,v,t,t,20)],x),C.u,C.h,C.l,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["C(r6)","T(T,r6)","D<~>(lU)","T(T,FX)","T(T,MD)","r6()"])
A.b8L.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dD(0,new B.Y(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jG(new A.a6c(new B.Y(x,w),t,d,v.d.i("@<0>").b7(v.e).i("a6c<+(1?,2?),+(hh?,hh?)>")))}},
$S:13}
A.c_0.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bm(1)")}}
A.c_1.prototype={
$2(d,e){this.a.c=new B.hh(d,e)
this.b.$1(1)},
$S:24}
A.c__.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:13}
A.cFF.prototype={
$1(d){return C.k.aD(d,1)===0?C.k.a9(d,0):C.k.a9(d,1)},
$S:179}
A.buh.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bui.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bub.prototype={
$2(d,e){return d+e.gFf()},
$S:z+3}
A.buf.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bug.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lw(x,w>0?w:x))},
$S:z+1}
A.bua.prototype={
$2(d,e){var x=e.gFf()
return d+(x+F.lw(x,e.r))},
$S:z+3}
A.bud.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bue.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lw(x,w>0?w:x)},
$S:z+1}
A.buc.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cEu.prototype={
$1(d){return d.length!==0},
$S:7}
A.cDO.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cEn(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cy(x==null?"Parceiro":x)}return x},
$S:446}
A.cDP.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cy(x==null?"":x)},
$S:446}
A.cDN.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cEn(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cy(k)
k=l?p:J.i(m,"booking_number")
k=H.cHT(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGS.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bH2.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d_w(n.h(o,"amount"))
s=A.ddu(n.h(o,"paid_at"))
r=A.ddu(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cy(o==null?"":o)
n=q.e.$1(m)
return new A.r6(k,w,j,v,u,t,s,r,o,n,A.d_w(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYc.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYd.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYh.prototype={
$0(){return this.a.zr("pdf",new A.bYg(this.b))},
$S:0}
A.bYg.prototype={
$1(d){return this.aEz(d)},
aEz(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=3
return B.d(E.cOY(d,u.a),$async$$1)
case 3:t=f
B.ck("files")
s=E.d0q(d,"pdf")
B.ck("files")
v=B.a_t(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYi.prototype={
$0(){return this.a.zr("xlsx",new A.bYf(this.b))},
$S:0}
A.bYf.prototype={
$1(d){return this.aEy(d)},
aEy(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
t=E.dOf(d,u.a)
B.ck("files")
s=E.d0q(d,"xlsx")
B.ck("files")
v=B.a_t(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYj.prototype={
$0(){return this.a.zr("rec",new A.bYe(this.b))},
$S:0}
A.bYe.prototype={
$1(d){return this.aEx(d)},
aEx(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=2
return B.d(E.cOK(d,v.a),$async$$1)
case 2:u=f
B.ck("files")
t=E.d0q(new A.lU("Comprovativos",d.b,d.c,d.d,D.W9,D.Wa,null),"pdf")
B.ck("files")
x=3
return B.d(B.a_t(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bv,[A.b8L,A.c_0,A.c__,A.cFF,A.buh,A.buf,A.bud,A.cEu,A.cDO,A.cDP,A.bYg,A.bYf,A.bYe])
w(A.a6c,B.ff)
x(B.M,[A.OS,A.FX,A.r6,A.lU])
x(B.cL,[A.c_1,A.bui,A.bub,A.bug,A.bua,A.bue,A.buc])
x(B.bQ,[A.cDN,A.bYc,A.bYd,A.bYh,A.bYi,A.bYj])
w(A.DT,B.H)
w(A.aH7,B.Z)
w(A.Zy,B.G)})()
B.bC(b.typeUniverse,JSON.parse('{"a6c":{"ff":[]},"DT":{"H":[],"e":[],"f":[]},"aH7":{"Z":["DT"]},"Zy":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{w:x("ca<c,c>"),b:x("r<FX>"),P:x("r<r6>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OS<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bm"),e:x("lU"),N:x("c"),U:x("a7<c>"),q:x("dr"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Wa=x([],B.B("r<a8g>"))
D.W9=x([],B.B("r<MD>"))
D.bIY={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGl=new B.ca(D.bIY,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bIy={deposit:0,final_payment:1,guest_share:2}
D.bGS=new B.ca(D.bIy,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIO={paid:0,pending:1,failed:2,refunded:3}
D.bH2=new B.ca(D.bIO,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c8A=new B.F("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZX=new B.bI(D.c8A,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)})()};
(a=>{a["9VI6i195DNGWKtCHvhuyklUZUB8="]=a.current})($__dart_deferred_initializers__);