((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dwV(d,e,f){var x=e.i("@<0>").b9(f),w=new B.aW($.aX,x.i("aW<+(1,2)>")),v=new A.OY(d.a,e.i("OY<0>")),u=new A.OY(d.b,f.i("OY<0>"))
A.dGy(B.a([v,u],y.a),new A.b9w(new B.Q6(w,x.i("Q6<+(1,2)>")),v,u,e,f))
return w},
dGy(d,e){var x={},w=x.a=x.b=0,v=new A.c_M(x,d,e)
for(;w<2;++w)d[w].bo3(v)},
b9w:function b9w(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6u:function a6u(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OY:function OY(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_N:function c_N(d,e){this.a=d
this.b=e},
c_O:function c_O(d,e){this.a=d
this.b=e},
c_M:function c_M(d,e,f){this.a=d
this.b=e
this.c=f},
aVU(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$aVU=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.QD(),$async$aVU)
case 6:t=e
$.cMG=B.dt(J.i(t,"platform_commission_percentage"))
$.d3P=B.b7G(J.i(t,"organizer_fee_tiers"),$.cMG)
s=J.i(t,"partner_fee_tiers")
r=new A.cIK()
if(y.j.b(s)&&J.dJ(s)){q=B.a([],y.s)
for(n=J.bg(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dt(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dt(J.i(p,"pct"))))+"% at\xe9 "+B.aM(B.dt(J.i(p,"up_to")),!1)
J.bd(q,l)}$.cMH=J.lE(q,", ")}else{k=B.az(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cMH=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$aVU,w)},
dcI(d,e,f,g){return new A.pP(g,e,d,f)},
die(d){var x
if(typeof d=="number")x=d
else{x=B.fA(B.p(d))
if(x==null)x=0}return x},
dh7(d){var x
if(d==null)x=null
else{x=B.cQ(B.p(d))
x=x==null?null:x.cZ()}return x},
d2O(d){var x,w,v
if(d==null)return"Cliente"
x=J.a7(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cG(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a6(B.a([v,C.f.B(J.cG(x==null?"":x))],y.s),new A.cHw(),y.U).a0(0," & ")
return x.length===0?"Cliente":x},
dgL(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c7(a0),w=x.gV(a0);w.q();){v=w.gD(w)
f.j(0,B.Y(J.i(v,"id")),v)}u=new A.cGS(a2)
t=new A.cGT()
w=B.a([],y.P)
for(v=J.c7(a1),s=v.gV(a1);s.q();)w.push(new A.cGR(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gV(a1);g.q();){f=g.gD(g)
v=J.a7(f)
if(J.o(v.h(f,i),"paid")){q=B.Y(v.h(f,"booking_id"))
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
o=H.cKZ(p,J.cG(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cQ(B.p(m))
m=m==null?h:m.cZ()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cG(l==null?"":l)
k=D.bHa.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fA(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G4(o,p,n,m,l,k,j,v==null?0:v))}return A.dcI(g,d,w,e)},
cIK:function cIK(){},
G4:function G4(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
rh:function rh(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
pP:function pP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bv8:function bv8(){},
bv9:function bv9(){},
bv2:function bv2(){},
bv6:function bv6(){},
bv7:function bv7(){},
bv1:function bv1(){},
bv4:function bv4(){},
bv5:function bv5(){},
bv3:function bv3(){},
cHw:function cHw(){},
cGS:function cGS(d){this.a=d},
cGT:function cGT(){},
cGR:function cGR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
JO:function JO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHM:function aHM(){this.c=this.a=this.d=null},
bYW:function bYW(d,e){this.a=d
this.b=e},
bYX:function bYX(d){this.a=d},
bZ0:function bZ0(d,e){this.a=d
this.b=e},
bZ_:function bZ_(d){this.a=d},
bZ1:function bZ1(d,e){this.a=d
this.b=e},
bYZ:function bYZ(d){this.a=d},
bZ2:function bZ2(d,e){this.a=d
this.b=e},
bYY:function bYY(d){this.a=d},
ZG:function ZG(d,e,f,g,h,i){var _=this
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
A.a6u.prototype={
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
bo3(d){this.a.cI(new A.c_N(this,d),new A.c_O(this,d),y.d)}}
A.G4.prototype={
gFL(){var x=this.r-this.w
return x<0?0:x}}
A.rh.prototype={
gbyH(){return this.e==="Pago"},
gpY(d){var x=this.z
return x>0?x:this.f}}
A.pP.prototype={
gaCn(){var x=this.d
return new B.a6(x,new A.bv8(),B.a8(x).i("a6<1>")).cV(0,0,new A.bv9())},
gaz2(){return C.e.cV(this.c,0,new A.bv2())},
gaCo(){var x=this.d
return new B.a6(x,new A.bv6(),B.a8(x).i("a6<1>")).cV(0,0,new A.bv7())},
gaz3(){return C.e.cV(this.c,0,new A.bv1())},
gbBP(){var x=this.d
return new B.a6(x,new A.bv4(),B.a8(x).i("a6<1>")).cV(0,0,new A.bv5())},
gazi(){return C.e.cV(D.Fy,0,new A.bv3())}}
A.JO.prototype={
P(){return new A.aHM()},
lX(d){return this.e.$0()}}
A.aHM.prototype={
zD(d,e){return this.bi1(d,e)},
bi1(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zD=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYW(r,d))
u=4
q=null
x=7
return B.d(A.dwV(new B.T(r.a.lX(0),B.de("files","")),y.e,y.z),$async$zD)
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
if(n!=null)n.O(y.q).f.a3(D.c0H)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYX(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zD,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.mH(22),t=x.a.c,s=x.d
return B.y(w,B.w(B.a([new A.ZG(I.Pg,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bZ0(x,v),w),G.CN,new A.ZG(C.qK,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bZ1(x,v),w),G.CN,new A.ZG(C.oj,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bZ2(x,v),w)],y.p),C.G,C.h,C.k),C.q,w,w,u,w,w,w,C.j0,w,w,w)}}
A.ZG.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.b1(u.c,$.aC,t,t,20),C.q,t,t,new B.S(C.ak,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.Z(B.w(B.a([B.h(u.d,t,t,t,t,C.bA,t,t),B.h(u.e,t,t,t,t,C.hE,t,t)],x),C.G,C.h,C.k),1)
v=$.aC
return B.fy(!1,s,!0,new B.N(C.m3,B.H(B.a([p,C.ae,w,r?B.aA(B.RM(t,v,t,t,t,t,t,2,t,t),20,20):B.b1(C.vD,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(rh)","V(V,rh)","E<~>(pP)","V(V,G4)","V(V,dcJ)","rh()"])
A.b9w.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dE(0,new B.T(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jH(new A.a6u(new B.T(x,w),t,d,v.d.i("@<0>").b9(v.e).i("a6u<+(1?,2?),+(hk?,hk?)>")))}},
$S:11}
A.c_N.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bp(1)")}}
A.c_O.prototype={
$2(d,e){this.a.c=new B.hk(d,e)
this.b.$1(1)},
$S:26}
A.c_M.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cIK.prototype={
$1(d){return C.l.aC(d,1)===0?C.l.a5(d,0):C.l.a5(d,1)},
$S:193}
A.bv8.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bv9.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bv2.prototype={
$2(d,e){return d+e.gFL()},
$S:z+3}
A.bv6.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bv7.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lw(x,w>0?w:x))},
$S:z+1}
A.bv1.prototype={
$2(d,e){var x=e.gFL()
return d+(x+F.lw(x,e.r))},
$S:z+3}
A.bv4.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bv5.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lw(x,w>0?w:x)},
$S:z+1}
A.bv3.prototype={
$2(d,e){return C.l.ak(d,e.ga8j())},
$S:z+4}
A.cHw.prototype={
$1(d){return d.length!==0},
$S:6}
A.cGS.prototype={
$1(d){var x=J.a7(d),w=y.Y
if(this.a)x=A.d2O(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cG(x==null?"Parceiro":x)}return x},
$S:485}
A.cGT.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cG(x==null?"":x)},
$S:485}
A.cGR.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a7(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d2O(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cG(k)
k=l?p:J.i(m,"booking_number")
k=H.cKZ(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bHH.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHS.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.die(n.h(o,"amount"))
s=A.dh7(n.h(o,"paid_at"))
r=A.dh7(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cG(o==null?"":o)
n=q.e.$1(m)
return new A.rh(k,w,j,v,u,t,s,r,o,n,A.die(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYW.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYX.prototype={
$0(){return this.a.d=null},
$S:0}
A.bZ0.prototype={
$0(){return this.a.zD("pdf",new A.bZ_(this.b))},
$S:0}
A.bZ_.prototype={
$1(d){return this.aFz(d)},
aFz(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cl("files")
B.cl("files")
x=3
return B.d(E.cSq(d,u.a),$async$$1)
case 3:t=f
B.cl("files")
s=E.d4e(d,"pdf")
B.cl("files")
v=B.a_E(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bZ1.prototype={
$0(){return this.a.zD("xlsx",new A.bYZ(this.b))},
$S:0}
A.bYZ.prototype={
$1(d){return this.aFy(d)},
aFy(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cl("files")
B.cl("files")
t=E.dSu(d,u.a)
B.cl("files")
s=E.d4e(d,"xlsx")
B.cl("files")
v=B.a_E(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bZ2.prototype={
$0(){return this.a.zD("rec",new A.bYY(this.b))},
$S:0}
A.bYY.prototype={
$1(d){return this.aFx(d)},
aFx(d){var x=0,w=B.n(y.H),v=this,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:s=A.dcI(d.c,d.b,d.d,"Comprovativos")
B.cl("files")
B.cl("files")
x=2
return B.d(E.cSd(d,v.a),$async$$1)
case 2:u=f
B.cl("files")
t=E.d4e(s,"pdf")
B.cl("files")
x=3
return B.d(B.a_E(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bE,[A.b9w,A.c_N,A.c_M,A.cIK,A.bv8,A.bv6,A.bv4,A.cHw,A.cGS,A.cGT,A.bZ_,A.bYZ,A.bYY])
w(A.a6u,B.fd)
x(B.P,[A.OY,A.G4,A.rh,A.pP])
x(B.cN,[A.c_O,A.bv9,A.bv2,A.bv7,A.bv1,A.bv5,A.bv3])
x(B.bU,[A.cGR,A.bYW,A.bYX,A.bZ0,A.bZ1,A.bZ2])
w(A.JO,B.J)
w(A.aHM,B.a1)
w(A.ZG,B.G)})()
B.bI(b.typeUniverse,JSON.parse('{"a6u":{"fd":[]},"JO":{"J":[],"e":[],"f":[]},"aHM":{"a1":["JO"]},"ZG":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("c1<c,c>"),b:x("r<G4>"),P:x("r<rh>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OY<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bp"),e:x("pP"),N:x("c"),U:x("a6<c>"),q:x("dl"),i:x("V"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bzX=x([],B.C("r<dY_>"))
D.Fy=x([],B.C("r<dcJ>"))
D.bJN={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bHa=new B.c1(D.bJN,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bJn={deposit:0,final_payment:1,guest_share:2}
D.bHH=new B.c1(D.bJn,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bJD={paid:0,pending:1,failed:2,refunded:3}
D.bHS=new B.c1(D.bJD,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.caC=new B.D("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c0H=new B.bL(D.caC,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["AoiG8Nt0Wz7aavfXPMGxHUfhx9o="]=a.current})($__dart_deferred_initializers__);