((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dtB(d,e,f){var x=e.i("@<0>").b7(f),w=new B.aU($.aW,x.i("aU<+(1,2)>")),v=new A.OP(d.a,e.i("OP<0>")),u=new A.OP(d.b,f.i("OP<0>"))
A.dDe(B.a([v,u],y.a),new A.b8D(new B.PY(w,x.i("PY<+(1,2)>")),v,u,e,f))
return w},
dDe(d,e){var x={},w=x.a=x.b=0,v=new A.bZK(x,d,e)
for(;w<2;++w)d[w].bml(v)},
b8D:function b8D(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a63:function a63(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OP:function OP(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bZL:function bZL(d,e){this.a=d
this.b=e},
bZM:function bZM(d,e){this.a=d
this.b=e},
bZK:function bZK(d,e,f){this.a=d
this.b=e
this.c=f},
ald(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$ald=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alH(),$async$ald)
case 6:t=e
$.cK0=B.dq(J.i(t,"platform_commission_percentage"))
$.d0E=B.b6M(J.i(t,"organizer_fee_tiers"),$.cK0)
s=J.i(t,"partner_fee_tiers")
r=new A.cGa()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bd(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dq(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dq(J.i(p,"pct"))))+"% at\xe9 "+B.aI(B.dq(J.i(p,"up_to")),!1)
J.bf(q,l)}$.cK1=J.lA(q,", ")}else{k=B.aC(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cK1=o>0?B.p(r.$1(o))+"%":""}v=1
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
d06(d){var x
if(typeof d=="number")x=d
else{x=B.fd(B.p(d))
if(x==null)x=0}return x},
de2(d){var x
if(d==null)x=null
else{x=B.cM(B.p(d))
x=x==null?null:x.cW()}return x},
cES(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cv(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cv(x==null?"":x))],y.s),new A.cEZ(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
d_z(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c7(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.X(J.i(v,"id")),v)}u=new A.cEi(a2)
t=new A.cEj()
w=B.a([],y.P)
for(v=J.c7(a1),s=v.gW(a1);s.q();)w.push(new A.cEh(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.X(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fd(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cIm(p,J.cv(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cM(B.p(m))
m=m==null?h:m.cW()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cv(l==null?"":l)
k=D.bG3.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fd(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G4(o,p,n,m,l,k,j,v==null?0:v))}return new A.lR(e,d,g,w,D.W9,D.Wa,h)},
cGa:function cGa(){},
G4:function G4(d,e,f,g,h,i,j,k){var _=this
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
lR:function lR(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
btY:function btY(){},
btZ:function btZ(){},
btS:function btS(){},
btW:function btW(){},
btX:function btX(){},
btR:function btR(){},
btU:function btU(){},
btV:function btV(){},
btT:function btT(){},
cEZ:function cEZ(){},
cEi:function cEi(d){this.a=d},
cEj:function cEj(){},
cEh:function cEh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DU:function DU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aH1:function aH1(){this.c=this.a=this.d=null},
bXX:function bXX(d,e){this.a=d
this.b=e},
bXY:function bXY(d){this.a=d},
bY1:function bY1(d,e){this.a=d
this.b=e},
bY0:function bY0(d){this.a=d},
bY2:function bY2(d,e){this.a=d
this.b=e},
bY_:function bY_(d){this.a=d},
bY3:function bY3(d,e){this.a=d
this.b=e},
bXZ:function bXZ(d){this.a=d},
Zr:function Zr(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[291]
H=c[148]
E=c[69]
F=c[149]
A=a.updateHolder(c[132],A)
D=c[433]
I=c[424]
A.a63.prototype={
k(d){var x,w,v="ParallelWaitError",u=this.c
if(u==null){u=this.d
x=u<=1
if(x)return v
return"ParallelWaitError("+u+" errors)"}x=this.d
w=x>1
if(w)x="("+x+" errors)"
else x=""
return v+x+": "+B.p(u.a)},
gmV(){var x=this.c
x=x==null?null:x.b
return x==null?B.fa.prototype.gmV.call(this):x}}
A.OP.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bml(d){this.a.cD(new A.bZL(this,d),new A.bZM(this,d),y.d)}}
A.G4.prototype={
gFe(){var x=this.r-this.w
return x<0?0:x}}
A.r8.prototype={
gbwQ(){return this.e==="Pago"},
gpT(d){var x=this.z
return x>0?x:this.f}}
A.lR.prototype={
gaBh(){var x=this.d
return new B.a7(x,new A.btY(),B.a8(x).i("a7<1>")).cN(0,0,new A.btZ())},
gay_(){return C.e.cN(this.c,0,new A.btS())},
gaBi(){var x=this.d
return new B.a7(x,new A.btW(),B.a8(x).i("a7<1>")).cN(0,0,new A.btX())},
gay0(){return C.e.cN(this.c,0,new A.btR())},
gbzW(){var x=this.d
return new B.a7(x,new A.btU(),B.a8(x).i("a7<1>")).cN(0,0,new A.btV())},
gayf(){return C.e.cN(this.e,0,new A.btT())}}
A.DU.prototype={
R(){return new A.aH1()},
lV(d){return this.e.$0()}}
A.aH1.prototype={
zp(d,e){return this.bgy(d,e)},
bgy(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zp=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bXX(r,d))
u=4
q=null
x=7
return B.d(A.dtB(new B.W(r.a.lV(0),B.db("files","")),y.e,y.z),$async$zp)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zp)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a3(D.c_4)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bXY(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zp,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lw(22),t=x.a.c,s=x.d
return B.y(w,B.w(B.a([new A.Zr(I.ON,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bY1(x,v),w),G.Cy,new A.Zr(C.vw,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bY2(x,v),w),G.Cy,new A.Zr(C.qo,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bY3(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ib,w,w,w)}}
A.Zr.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.aZ(u.c,$.ay,t,t,20),C.r,t,t,new B.S(C.al,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a_(B.w(B.a([B.h(u.d,t,t,t,t,C.bI,t,t),B.h(u.e,t,t,t,t,C.hv,t,t)],x),C.G,C.h,C.k),1)
v=$.ay
return B.fy(!1,s,!0,new B.P(C.lK,B.J(B.a([p,C.ag,w,r?B.aB(B.RF(t,v,t,t,t,t,t,2,t,t),20,20):B.aZ(C.vp,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(r8)","T(T,r8)","D<~>(lR)","T(T,G4)","T(T,MC)","r8()"])
A.b8D.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dB(0,new B.W(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jE(new A.a63(new B.W(x,w),t,d,v.d.i("@<0>").b7(v.e).i("a63<+(1?,2?),+(hg?,hg?)>")))}},
$S:11}
A.bZL.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bo(1)")}}
A.bZM.prototype={
$2(d,e){this.a.c=new B.hg(d,e)
this.b.$1(1)},
$S:26}
A.bZK.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cGa.prototype={
$1(d){return C.l.aD(d,1)===0?C.l.a7(d,0):C.l.a7(d,1)},
$S:186}
A.btY.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btZ.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.btS.prototype={
$2(d,e){return d+e.gFe()},
$S:z+3}
A.btW.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btX.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.ls(x,w>0?w:x))},
$S:z+1}
A.btR.prototype={
$2(d,e){var x=e.gFe()
return d+(x+F.ls(x,e.r))},
$S:z+3}
A.btU.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btV.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.ls(x,w>0?w:x)},
$S:z+1}
A.btT.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cEZ.prototype={
$1(d){return d.length!==0},
$S:7}
A.cEi.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cES(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cv(x==null?"Parceiro":x)}return x},
$S:478}
A.cEj.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cv(x==null?"":x)},
$S:478}
A.cEh.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cES(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cv(k)
k=l?p:J.i(m,"booking_number")
k=H.cIm(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGy.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bGJ.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d06(n.h(o,"amount"))
s=A.de2(n.h(o,"paid_at"))
r=A.de2(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cv(o==null?"":o)
n=q.e.$1(m)
return new A.r8(k,w,j,v,u,t,s,r,o,n,A.d06(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bXX.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bXY.prototype={
$0(){return this.a.d=null},
$S:0}
A.bY1.prototype={
$0(){return this.a.zp("pdf",new A.bY0(this.b))},
$S:0}
A.bY0.prototype={
$1(d){return this.aEt(d)},
aEt(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
x=3
return B.d(E.cPy(d,u.a),$async$$1)
case 3:t=f
B.ch("files")
s=E.d11(d,"pdf")
B.ch("files")
v=B.a_m(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bY2.prototype={
$0(){return this.a.zp("xlsx",new A.bY_(this.b))},
$S:0}
A.bY_.prototype={
$1(d){return this.aEs(d)},
aEs(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
t=E.dP_(d,u.a)
B.ch("files")
s=E.d11(d,"xlsx")
B.ch("files")
v=B.a_m(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bY3.prototype={
$0(){return this.a.zp("rec",new A.bXZ(this.b))},
$S:0}
A.bXZ.prototype={
$1(d){return this.aEr(d)},
aEr(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
x=2
return B.d(E.cPk(d,v.a),$async$$1)
case 2:u=f
B.ch("files")
t=E.d11(new A.lR("Comprovativos",d.b,d.c,d.d,D.W9,D.Wa,null),"pdf")
B.ch("files")
x=3
return B.d(B.a_m(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.b8D,A.bZL,A.bZK,A.cGa,A.btY,A.btW,A.btU,A.cEZ,A.cEi,A.cEj,A.bY0,A.bY_,A.bXZ])
w(A.a63,B.fa)
x(B.N,[A.OP,A.G4,A.r8,A.lR])
x(B.cI,[A.bZM,A.btZ,A.btS,A.btX,A.btR,A.btV,A.btT])
x(B.bS,[A.cEh,A.bXX,A.bXY,A.bY1,A.bY2,A.bY3])
w(A.DU,B.I)
w(A.aH1,B.a2)
w(A.Zr,B.G)})()
B.bG(b.typeUniverse,JSON.parse('{"a63":{"fa":[]},"DU":{"I":[],"e":[],"f":[]},"aH1":{"a2":["DU"]},"Zr":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("c8<c,c>"),b:x("r<G4>"),P:x("r<r8>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OP<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bo"),e:x("lR"),N:x("c"),U:x("a7<c>"),q:x("dj"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Wa=x([],B.C("r<a8a>"))
D.W9=x([],B.C("r<MC>"))
D.bIE={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bG3=new B.c8(D.bIE,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bIe={deposit:0,final_payment:1,guest_share:2}
D.bGy=new B.c8(D.bIe,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIu={paid:0,pending:1,failed:2,refunded:3}
D.bGJ=new B.c8(D.bIu,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c8M=new B.E("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c_4=new B.bK(D.c8M,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["noWOfJRLBRPAxtXRX9Cy8QiR+As="]=a.current})($__dart_deferred_initializers__);