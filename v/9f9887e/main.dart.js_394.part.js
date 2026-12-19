((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,H,F,K,I,E,G,A={
dss(d,e,f){var x=e.i("@<0>").b7(f),w=new B.aR($.aV,x.i("aR<+(1,2)>")),v=new A.OH(d.a,e.i("OH<0>")),u=new A.OH(d.b,f.i("OH<0>"))
A.dC1(B.a([v,u],y.a),new A.b8C(new B.PU(w,x.i("PU<+(1,2)>")),v,u,e,f))
return w},
dC1(d,e){var x={},w=x.a=x.b=0,v=new A.bZL(x,d,e)
for(;w<2;++w)d[w].bmf(v)},
b8C:function b8C(d,e,f,g,h){var _=this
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
OH:function OH(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bZM:function bZM(d,e){this.a=d
this.b=e},
bZN:function bZN(d,e){this.a=d
this.b=e},
bZL:function bZL(d,e,f){this.a=d
this.b=e
this.c=f},
ale(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$ale=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alJ(),$async$ale)
case 6:t=e
$.cJe=B.dt(J.i(t,"platform_commission_percentage"))
$.d_D=B.b6L(J.i(t,"organizer_fee_tiers"),$.cJe)
s=J.i(t,"partner_fee_tiers")
r=new A.cFj()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bi(s,y.f),m=B.u(n),n=new B.aj(n,n.gA(n),m.i("aj<V.E>")),m=m.i("V.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dt(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dt(J.i(p,"pct"))))+"% at\xe9 "+B.aL(B.dt(J.i(p,"up_to")),!1)
J.bn(q,l)}$.cJf=J.m3(q,", ")}else{k=B.aF(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cJf=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$ale,w)},
d_5(d){var x
if(typeof d=="number")x=d
else{x=B.f2(B.p(d))
if(x==null)x=0}return x},
dd_(d){var x
if(d==null)x=null
else{x=B.cZ(B.p(d))
x=x==null?null:x.dH()}return x},
cE1(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.C(J.cx(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.C(J.cx(x==null?"":x))],y.s),new A.cE8(),y.U).a0(0," & ")
return x.length===0?"Cliente":x},
cZy(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.E(g,y.c)
for(x=J.cb(a0),w=x.gW(a0);w.q();){v=w.gE(w)
f.j(0,B.a0(J.i(v,"id")),v)}u=new A.cDs(a2)
t=new A.cDt()
w=B.a([],y.P)
for(v=J.cb(a1),s=v.gW(a1);s.q();)w.push(new A.cDr(f,s.gE(s),a2,d,t).$0())
r=B.E(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gE(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.a0(v.h(f,"booking_id"))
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
o=I.cHx(p,J.cx(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cZ(B.p(m))
m=m==null?h:m.dH()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cx(l==null?"":l)
k=D.bGa.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f2(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.FV(o,p,n,m,l,k,j,v==null?0:v))}return new A.lU(e,d,g,w,D.Wd,D.We,h)},
cFj:function cFj(){},
FV:function FV(d,e,f,g,h,i,j,k){var _=this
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
bud:function bud(){},
bue:function bue(){},
bu7:function bu7(){},
bub:function bub(){},
buc:function buc(){},
bu6:function bu6(){},
bu9:function bu9(){},
bua:function bua(){},
bu8:function bu8(){},
cE8:function cE8(){},
cDs:function cDs(d){this.a=d},
cDt:function cDt(){},
cDr:function cDr(d,e,f,g,h){var _=this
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
aH2:function aH2(){this.c=this.a=this.d=null},
bXY:function bXY(d,e){this.a=d
this.b=e},
bXZ:function bXZ(d){this.a=d},
bY2:function bY2(d,e){this.a=d
this.b=e},
bY1:function bY1(d){this.a=d},
bY3:function bY3(d,e){this.a=d
this.b=e},
bY0:function bY0(d){this.a=d},
bY4:function bY4(d,e){this.a=d
this.b=e},
bY_:function bY_(d){this.a=d},
Zx:function Zx(d,e,f,g,h,i){var _=this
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
D=c[440]
L=c[432]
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
return x==null?B.fd.prototype.gn_.call(this):x}}
A.OH.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bmf(d){this.a.cH(new A.bZM(this,d),new A.bZN(this,d),y.d)}}
A.FV.prototype={
gFh(){var x=this.r-this.w
return x<0?0:x}}
A.r7.prototype={
gbwJ(){return this.e==="Pago"},
gpX(d){var x=this.z
return x>0?x:this.f}}
A.lU.prototype={
gaBl(){var x=this.d
return new B.a7(x,new A.bud(),B.a8(x).i("a7<1>")).cQ(0,0,new A.bue())},
gay0(){return C.e.cQ(this.c,0,new A.bu7())},
gaBm(){var x=this.d
return new B.a7(x,new A.bub(),B.a8(x).i("a7<1>")).cQ(0,0,new A.buc())},
gay1(){return C.e.cQ(this.c,0,new A.bu6())},
gbzO(){var x=this.d
return new B.a7(x,new A.bu9(),B.a8(x).i("a7<1>")).cQ(0,0,new A.bua())},
gayg(){return C.e.cQ(this.e,0,new A.bu8())}}
A.DP.prototype={
P(){return new A.aH2()},
m_(d){return this.e.$0()}}
A.aH2.prototype={
zr(d,e){return this.bgt(d,e)},
bgt(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zr=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bXY(r,d))
u=4
q=null
x=7
return B.d(A.dss(new B.W(r.a.m_(0),B.da("files","")),y.e,y.z),$async$zr)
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
if(n!=null)n.O(y.q).f.a4(D.bZZ)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bXZ(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zr,w)},
t(d){var x,w=this,v=null,u=w.a,t=u.d,s=B.X(22)
u=u.c
x=w.d
return B.B(v,B.x(B.a([new A.Zx(L.OM,u+" \xb7 PDF","Resumo, reservas e pagamentos",x==="pdf",new A.bY2(w,t),v),H.Cx,new A.Zx(C.vk,u+" \xb7 Excel","Uma folha por tabela, pronta a filtrar",x==="xlsx",new A.bY3(w,t),v),H.Cx,new A.Zx(C.qd,"Comprovativos de pagamento \xb7 PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",x==="rec",new A.bY4(w,t),v)],y.p),C.G,C.h,C.l),C.r,v,v,new B.O(C.t,v,v,s,C.bu,v,C.z),v,v,v,C.iN,v,v,v)}}
A.Zx.prototype={
t(d){var x,w,v,u=this,t=null,s=B.X(14),r=u.f,q=r?t:u.r,p=B.X(12)
p=B.B(C.J,B.b4(u.c,$.ay,t,t,20),C.r,t,t,new B.O(C.ac,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a5(B.x(B.a([B.h(u.d,t,t,t,t,C.bJ,t,t),B.h(u.e,t,t,t,t,C.hk,t,t)],x),C.G,C.h,C.l),1)
v=$.ay
return B.eZ(!1,s,!0,new B.S(C.nr,B.N(B.a([p,C.ak,w,r?B.aG(B.Rw(t,v,t,t,t,t,t,2,t,t),20,20):B.b4(K.vf,v,t,t,20)],x),C.u,C.h,C.l,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["C(r7)","T(T,r7)","D<~>(lU)","T(T,FV)","T(T,Mu)","r7()"])
A.b8C.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dD(0,new B.W(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jH(new A.a6c(new B.W(x,w),t,d,v.d.i("@<0>").b7(v.e).i("a6c<+(1?,2?),+(hh?,hh?)>")))}},
$S:14}
A.bZM.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bj(1)")}}
A.bZN.prototype={
$2(d,e){this.a.c=new B.hh(d,e)
this.b.$1(1)},
$S:24}
A.bZL.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:14}
A.cFj.prototype={
$1(d){return C.k.aD(d,1)===0?C.k.a9(d,0):C.k.a9(d,1)},
$S:166}
A.bud.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bue.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bu7.prototype={
$2(d,e){return d+e.gFh()},
$S:z+3}
A.bub.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buc.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+G.lw(x,w>0?w:x))},
$S:z+1}
A.bu6.prototype={
$2(d,e){var x=e.gFh()
return d+(x+G.lw(x,e.r))},
$S:z+3}
A.bu9.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bua.prototype={
$2(d,e){var x=e.f,w=e.z
return d+G.lw(x,w>0?w:x)},
$S:z+1}
A.bu8.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cE8.prototype={
$1(d){return d.length!==0},
$S:7}
A.cDs.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cE1(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cx(x==null?"Parceiro":x)}return x},
$S:532}
A.cDt.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cx(x==null?"":x)},
$S:532}
A.cDr.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cE1(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cx(k)
k=l?p:J.i(m,"booking_number")
k=I.cHx(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGH.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bGS.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d_5(n.h(o,"amount"))
s=A.dd_(n.h(o,"paid_at"))
r=A.dd_(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cx(o==null?"":o)
n=q.e.$1(m)
return new A.r7(k,w,j,v,u,t,s,r,o,n,A.d_5(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bXY.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bXZ.prototype={
$0(){return this.a.d=null},
$S:0}
A.bY2.prototype={
$0(){return this.a.zr("pdf",new A.bY1(this.b))},
$S:0}
A.bY1.prototype={
$1(d){return this.aEy(d)},
aEy(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=3
return B.d(E.cOB(d,u.a),$async$$1)
case 3:t=f
B.cj("files")
s=E.d0_(d,"pdf")
B.cj("files")
v=F.a_q(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bY3.prototype={
$0(){return this.a.zr("xlsx",new A.bY0(this.b))},
$S:0}
A.bY0.prototype={
$1(d){return this.aEx(d)},
aEx(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
t=E.dNG(d,u.a)
B.cj("files")
s=E.d0_(d,"xlsx")
B.cj("files")
v=F.a_q(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bY4.prototype={
$0(){return this.a.zr("rec",new A.bY_(this.b))},
$S:0}
A.bY_.prototype={
$1(d){return this.aEw(d)},
aEw(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=2
return B.d(E.cOn(d,v.a),$async$$1)
case 2:u=f
B.cj("files")
t=E.d0_(new A.lU("Comprovativos",d.b,d.c,d.d,D.Wd,D.We,null),"pdf")
B.cj("files")
x=3
return B.d(F.a_q(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bv,[A.b8C,A.bZM,A.bZL,A.cFj,A.bud,A.bub,A.bu9,A.cE8,A.cDs,A.cDt,A.bY1,A.bY0,A.bY_])
w(A.a6c,B.fd)
x(B.L,[A.OH,A.FV,A.r7,A.lU])
x(B.cL,[A.bZN,A.bue,A.bu7,A.buc,A.bu6,A.bua,A.bu8])
x(B.bN,[A.cDr,A.bXY,A.bXZ,A.bY2,A.bY3,A.bY4])
w(A.DP,B.G)
w(A.aH2,B.a_)
w(A.Zx,B.H)})()
B.bq(b.typeUniverse,JSON.parse('{"a6c":{"fd":[]},"DP":{"G":[],"e":[],"f":[]},"aH2":{"a_":["DP"]},"Zx":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.A
return{w:x("c9<c,c>"),b:x("r<FV>"),P:x("r<r7>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OH<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bj"),e:x("lU"),N:x("c"),U:x("a7<c>"),q:x("dj"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.We=x([],B.A("r<a8d>"))
D.Wd=x([],B.A("r<Mu>"))
D.bIN={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGa=new B.c9(D.bIN,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bIn={deposit:0,final_payment:1,guest_share:2}
D.bGH=new B.c9(D.bIn,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bID={paid:0,pending:1,failed:2,refunded:3}
D.bGS=new B.c9(D.bID,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c8H=new B.F("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZZ=new B.bH(D.c8H,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)})()};
(a=>{a["WIBGOY1hRVnCn0/HcghnvcgDhI8="]=a.current})($__dart_deferred_initializers__);