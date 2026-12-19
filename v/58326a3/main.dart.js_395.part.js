((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,H,F,K,I,E,G,A={
dsw(d,e,f){var x=e.i("@<0>").b7(f),w=new B.aR($.aV,x.i("aR<+(1,2)>")),v=new A.OJ(d.a,e.i("OJ<0>")),u=new A.OJ(d.b,f.i("OJ<0>"))
A.dC5(B.a([v,u],y.a),new A.b8D(new B.PW(w,x.i("PW<+(1,2)>")),v,u,e,f))
return w},
dC5(d,e){var x={},w=x.a=x.b=0,v=new A.bZM(x,d,e)
for(;w<2;++w)d[w].bmg(v)},
b8D:function b8D(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6d:function a6d(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OJ:function OJ(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bZN:function bZN(d,e){this.a=d
this.b=e},
bZO:function bZO(d,e){this.a=d
this.b=e},
bZM:function bZM(d,e,f){this.a=d
this.b=e
this.c=f},
alf(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$alf=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alK(),$async$alf)
case 6:t=e
$.cJh=B.ds(J.i(t,"platform_commission_percentage"))
$.d_G=B.b6M(J.i(t,"organizer_fee_tiers"),$.cJh)
s=J.i(t,"partner_fee_tiers")
r=new A.cFm()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bj(s,y.f),m=B.u(n),n=new B.aj(n,n.gA(n),m.i("aj<V.E>")),m=m.i("V.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.ds(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.ds(J.i(p,"pct"))))+"% at\xe9 "+B.aL(B.ds(J.i(p,"up_to")),!1)
J.bo(q,l)}$.cJi=J.m4(q,", ")}else{k=B.aF(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cJi=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$alf,w)},
d_8(d){var x
if(typeof d=="number")x=d
else{x=B.f2(B.p(d))
if(x==null)x=0}return x},
dd3(d){var x
if(d==null)x=null
else{x=B.cW(B.p(d))
x=x==null?null:x.dH()}return x},
cE4(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.C(J.cx(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.C(J.cx(x==null?"":x))],y.s),new A.cEb(),y.U).a1(0," & ")
return x.length===0?"Cliente":x},
cZB(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.E(g,y.c)
for(x=J.cb(a0),w=x.gW(a0);w.q();){v=w.gE(w)
f.j(0,B.a_(J.i(v,"id")),v)}u=new A.cDv(a2)
t=new A.cDw()
w=B.a([],y.P)
for(v=J.cb(a1),s=v.gW(a1);s.q();)w.push(new A.cDu(f,s.gE(s),a2,d,t).$0())
r=B.E(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gE(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.a_(v.h(f,"booking_id"))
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
o=I.cHA(p,J.cx(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cW(B.p(m))
m=m==null?h:m.dH()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cx(l==null?"":l)
k=D.bGb.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f2(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.FX(o,p,n,m,l,k,j,v==null?0:v))}return new A.lV(e,d,g,w,D.Wd,D.We,h)},
cFm:function cFm(){},
FX:function FX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
r8:function r8(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bue:function bue(){},
buf:function buf(){},
bu8:function bu8(){},
buc:function buc(){},
bud:function bud(){},
bu7:function bu7(){},
bua:function bua(){},
bub:function bub(){},
bu9:function bu9(){},
cEb:function cEb(){},
cDv:function cDv(d){this.a=d},
cDw:function cDw(){},
cDu:function cDu(d,e,f,g,h){var _=this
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
aH3:function aH3(){this.c=this.a=this.d=null},
bXZ:function bXZ(d,e){this.a=d
this.b=e},
bY_:function bY_(d){this.a=d},
bY3:function bY3(d,e){this.a=d
this.b=e},
bY2:function bY2(d){this.a=d},
bY4:function bY4(d,e){this.a=d
this.b=e},
bY1:function bY1(d){this.a=d},
bY5:function bY5(d,e){this.a=d
this.b=e},
bY0:function bY0(d){this.a=d},
Zy:function Zy(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,L
J=c[1]
B=c[0]
C=c[2]
H=c[295]
F=c[143]
K=c[335]
I=c[150]
E=c[69]
G=c[151]
A=a.updateHolder(c[134],A)
D=c[442]
L=c[433]
A.a6d.prototype={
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
return x==null?B.fd.prototype.gn_.call(this):x}}
A.OJ.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bmg(d){this.a.cH(new A.bZN(this,d),new A.bZO(this,d),y.d)}}
A.FX.prototype={
gFh(){var x=this.r-this.w
return x<0?0:x}}
A.r8.prototype={
gbwK(){return this.e==="Pago"},
gpX(d){var x=this.z
return x>0?x:this.f}}
A.lV.prototype={
gaBl(){var x=this.d
return new B.a7(x,new A.bue(),B.a8(x).i("a7<1>")).cR(0,0,new A.buf())},
gay0(){return C.e.cR(this.c,0,new A.bu8())},
gaBm(){var x=this.d
return new B.a7(x,new A.buc(),B.a8(x).i("a7<1>")).cR(0,0,new A.bud())},
gay1(){return C.e.cR(this.c,0,new A.bu7())},
gbzP(){var x=this.d
return new B.a7(x,new A.bua(),B.a8(x).i("a7<1>")).cR(0,0,new A.bub())},
gayg(){return C.e.cR(this.e,0,new A.bu9())}}
A.DR.prototype={
P(){return new A.aH3()},
m_(d){return this.e.$0()}}
A.aH3.prototype={
zr(d,e){return this.bgu(d,e)},
bgu(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zr=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bXZ(r,d))
u=4
q=null
x=7
return B.d(A.dsw(new B.W(r.a.m_(0),B.da("files","")),y.e,y.z),$async$zr)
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
if(n!=null)n.O(y.q).f.a4(D.c__)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bY_(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zr,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.kM(22),t=x.a.c,s=x.d
return B.B(w,B.x(B.a([new A.Zy(L.OM,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bY3(x,v),w),H.Cv,new A.Zy(C.vl,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bY4(x,v),w),H.Cv,new A.Zy(C.qe,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bY5(x,v),w)],y.p),C.G,C.h,C.l),C.r,w,w,u,w,w,w,C.iN,w,w,w)}}
A.Zy.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a2(14),r=u.f,q=r?t:u.r,p=B.a2(12)
p=B.B(C.J,B.b5(u.c,$.ay,t,t,20),C.r,t,t,new B.Q(C.aq,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a4(B.x(B.a([B.h(u.d,t,t,t,t,C.bJ,t,t),B.h(u.e,t,t,t,t,C.hk,t,t)],x),C.G,C.h,C.l),1)
v=$.ay
return B.eZ(!1,s,!0,new B.S(C.nr,B.N(B.a([p,C.aj,w,r?B.aG(B.Ry(t,v,t,t,t,t,t,2,t,t),20,20):B.b5(K.vg,v,t,t,20)],x),C.u,C.h,C.l,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["C(r8)","T(T,r8)","D<~>(lV)","T(T,FX)","T(T,Mx)","r8()"])
A.b8D.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dD(0,new B.W(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jH(new A.a6d(new B.W(x,w),t,d,v.d.i("@<0>").b7(v.e).i("a6d<+(1?,2?),+(hh?,hh?)>")))}},
$S:14}
A.bZN.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bk(1)")}}
A.bZO.prototype={
$2(d,e){this.a.c=new B.hh(d,e)
this.b.$1(1)},
$S:24}
A.bZM.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:14}
A.cFm.prototype={
$1(d){return C.k.aD(d,1)===0?C.k.a9(d,0):C.k.a9(d,1)},
$S:166}
A.bue.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buf.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bu8.prototype={
$2(d,e){return d+e.gFh()},
$S:z+3}
A.buc.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bud.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+G.lx(x,w>0?w:x))},
$S:z+1}
A.bu7.prototype={
$2(d,e){var x=e.gFh()
return d+(x+G.lx(x,e.r))},
$S:z+3}
A.bua.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bub.prototype={
$2(d,e){var x=e.f,w=e.z
return d+G.lx(x,w>0?w:x)},
$S:z+1}
A.bu9.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cEb.prototype={
$1(d){return d.length!==0},
$S:7}
A.cDv.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cE4(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cx(x==null?"Parceiro":x)}return x},
$S:532}
A.cDw.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cx(x==null?"":x)},
$S:532}
A.cDu.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cE4(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cx(k)
k=l?p:J.i(m,"booking_number")
k=I.cHA(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGI.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bGT.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d_8(n.h(o,"amount"))
s=A.dd3(n.h(o,"paid_at"))
r=A.dd3(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cx(o==null?"":o)
n=q.e.$1(m)
return new A.r8(k,w,j,v,u,t,s,r,o,n,A.d_8(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bXZ.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bY_.prototype={
$0(){return this.a.d=null},
$S:0}
A.bY3.prototype={
$0(){return this.a.zr("pdf",new A.bY2(this.b))},
$S:0}
A.bY2.prototype={
$1(d){return this.aEy(d)},
aEy(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=3
return B.d(E.cOE(d,u.a),$async$$1)
case 3:t=f
B.cj("files")
s=E.d02(d,"pdf")
B.cj("files")
v=F.a_r(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bY4.prototype={
$0(){return this.a.zr("xlsx",new A.bY1(this.b))},
$S:0}
A.bY1.prototype={
$1(d){return this.aEx(d)},
aEx(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
t=E.dNK(d,u.a)
B.cj("files")
s=E.d02(d,"xlsx")
B.cj("files")
v=F.a_r(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bY5.prototype={
$0(){return this.a.zr("rec",new A.bY0(this.b))},
$S:0}
A.bY0.prototype={
$1(d){return this.aEw(d)},
aEw(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=2
return B.d(E.cOq(d,v.a),$async$$1)
case 2:u=f
B.cj("files")
t=E.d02(new A.lV("Comprovativos",d.b,d.c,d.d,D.Wd,D.We,null),"pdf")
B.cj("files")
x=3
return B.d(F.a_r(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bw,[A.b8D,A.bZN,A.bZM,A.cFm,A.bue,A.buc,A.bua,A.cEb,A.cDv,A.cDw,A.bY2,A.bY1,A.bY0])
w(A.a6d,B.fd)
x(B.L,[A.OJ,A.FX,A.r8,A.lV])
x(B.cL,[A.bZO,A.buf,A.bu8,A.bud,A.bu7,A.bub,A.bu9])
x(B.bN,[A.cDu,A.bXZ,A.bY_,A.bY3,A.bY4,A.bY5])
w(A.DR,B.G)
w(A.aH3,B.Z)
w(A.Zy,B.H)})()
B.br(b.typeUniverse,JSON.parse('{"a6d":{"fd":[]},"DR":{"G":[],"e":[],"f":[]},"aH3":{"Z":["DR"]},"Zy":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.A
return{w:x("c9<c,c>"),b:x("r<FX>"),P:x("r<r8>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OJ<@>>"),j:x("t<@>"),c:x("a5<c,@>"),f:x("a5<@,@>"),d:x("bk"),e:x("lV"),N:x("c"),U:x("a7<c>"),q:x("dj"),i:x("T"),z:x("@"),Y:x("a5<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.We=x([],B.A("r<a8e>"))
D.Wd=x([],B.A("r<Mx>"))
D.bIO={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGb=new B.c9(D.bIO,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bIo={deposit:0,final_payment:1,guest_share:2}
D.bGI=new B.c9(D.bIo,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIE={paid:0,pending:1,failed:2,refunded:3}
D.bGT=new B.c9(D.bIE,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c8G=new B.F("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c__=new B.bH(D.c8G,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)})()};
(a=>{a["3rfmqSJ0A07fMhUj0l8viCyp2Rc="]=a.current})($__dart_deferred_initializers__);