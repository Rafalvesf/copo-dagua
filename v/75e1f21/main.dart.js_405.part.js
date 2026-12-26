((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dta(d,e,f){var x=e.i("@<0>").b7(f),w=new B.aU($.aV,x.i("aU<+(1,2)>")),v=new A.OO(d.a,e.i("OO<0>")),u=new A.OO(d.b,f.i("OO<0>"))
A.dCP(B.a([v,u],y.a),new A.b8A(new B.PW(w,x.i("PW<+(1,2)>")),v,u,e,f))
return w},
dCP(d,e){var x={},w=x.a=x.b=0,v=new A.bZE(x,d,e)
for(;w<2;++w)d[w].bmj(v)},
b8A:function b8A(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6_:function a6_(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OO:function OO(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bZF:function bZF(d,e){this.a=d
this.b=e},
bZG:function bZG(d,e){this.a=d
this.b=e},
bZE:function bZE(d,e,f){this.a=d
this.b=e
this.c=f},
al8(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$al8=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alB(),$async$al8)
case 6:t=e
$.cJE=B.dq(J.h(t,"platform_commission_percentage"))
$.d0g=B.b6J(J.h(t,"organizer_fee_tiers"),$.cJE)
s=J.h(t,"partner_fee_tiers")
r=new A.cFN()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bd(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.h(p,"up_to")==null?B.p(r.$1(B.dq(J.h(p,"pct"))))+"% acima":B.p(r.$1(B.dq(J.h(p,"pct"))))+"% at\xe9 "+B.aH(B.dq(J.h(p,"up_to")),!1)
J.bf(q,l)}$.cJF=J.lA(q,", ")}else{k=B.aC(J.h(t,"partner_fee_percentage"))
o=k==null?0:k
$.cJF=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$al8,w)},
d_J(d){var x
if(typeof d=="number")x=d
else{x=B.fd(B.p(d))
if(x==null)x=0}return x},
ddC(d){var x
if(d==null)x=null
else{x=B.cM(B.p(d))
x=x==null?null:x.cW()}return x},
cEu(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cv(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cv(x==null?"":x))],y.s),new A.cEB(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
d_b(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.E(g,y.c)
for(x=J.c7(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.X(J.h(v,"id")),v)}u=new A.cDV(a2)
t=new A.cDW()
w=B.a([],y.P)
for(v=J.c7(a1),s=v.gW(a1);s.q();)w.push(new A.cDU(f,s.gD(s),a2,d,t).$0())
r=B.E(g,y.i)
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
o=o==null?h:J.h(o,"business_name")
if(o==null)o=a2?d:""
o=H.cI_(p,J.cv(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cM(B.p(m))
m=m==null?h:m.cW()}l=x.a(s.h(v,"events"))
l=l==null?h:J.h(l,"location")
l=J.cv(l==null?"":l)
k=D.bFU.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fd(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G2(o,p,n,m,l,k,j,v==null?0:v))}return new A.lR(e,d,g,w,D.W4,D.W5,h)},
cFN:function cFN(){},
G2:function G2(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
r9:function r9(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
btV:function btV(){},
btW:function btW(){},
btP:function btP(){},
btT:function btT(){},
btU:function btU(){},
btO:function btO(){},
btR:function btR(){},
btS:function btS(){},
btQ:function btQ(){},
cEB:function cEB(){},
cDV:function cDV(d){this.a=d},
cDW:function cDW(){},
cDU:function cDU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DS:function DS(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aH_:function aH_(){this.c=this.a=this.d=null},
bXR:function bXR(d,e){this.a=d
this.b=e},
bXS:function bXS(d){this.a=d},
bXW:function bXW(d,e){this.a=d
this.b=e},
bXV:function bXV(d){this.a=d},
bXX:function bXX(d,e){this.a=d
this.b=e},
bXU:function bXU(d){this.a=d},
bXY:function bXY(d,e){this.a=d
this.b=e},
bXT:function bXT(d){this.a=d},
Zm:function Zm(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[292]
H=c[148]
E=c[69]
F=c[149]
A=a.updateHolder(c[132],A)
D=c[435]
I=c[426]
A.a6_.prototype={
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
A.OO.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bmj(d){this.a.cD(new A.bZF(this,d),new A.bZG(this,d),y.d)}}
A.G2.prototype={
gFd(){var x=this.r-this.w
return x<0?0:x}}
A.r9.prototype={
gbwO(){return this.e==="Pago"},
gpT(d){var x=this.z
return x>0?x:this.f}}
A.lR.prototype={
gaBe(){var x=this.d
return new B.a7(x,new A.btV(),B.a8(x).i("a7<1>")).cN(0,0,new A.btW())},
gaxX(){return C.e.cN(this.c,0,new A.btP())},
gaBf(){var x=this.d
return new B.a7(x,new A.btT(),B.a8(x).i("a7<1>")).cN(0,0,new A.btU())},
gaxY(){return C.e.cN(this.c,0,new A.btO())},
gbzU(){var x=this.d
return new B.a7(x,new A.btR(),B.a8(x).i("a7<1>")).cN(0,0,new A.btS())},
gayc(){return C.e.cN(this.e,0,new A.btQ())}}
A.DS.prototype={
P(){return new A.aH_()},
lV(d){return this.e.$0()}}
A.aH_.prototype={
zo(d,e){return this.bgw(d,e)},
bgw(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zo=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bXR(r,d))
u=4
q=null
x=7
return B.d(A.dta(new B.V(r.a.lV(0),B.da("files","")),y.e,y.z),$async$zo)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zo)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a3(D.bZN)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bXS(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zo,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lw(22),t=x.a.c,s=x.d
return B.y(w,B.w(B.a([new A.Zm(I.OI,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bXW(x,v),w),G.Cv,new A.Zm(C.vu,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bXX(x,v),w),G.Cv,new A.Zm(C.qm,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bXY(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ib,w,w,w)}}
A.Zm.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.b_(u.c,$.ay,t,t,20),C.r,t,t,new B.S(C.al,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a0(B.w(B.a([B.i(u.d,t,t,t,t,C.bF,t,t),B.i(u.e,t,t,t,t,C.hu,t,t)],x),C.G,C.h,C.k),1)
v=$.ay
return B.fo(!1,s,!0,new B.Q(C.lJ,B.K(B.a([p,C.ah,w,r?B.aB(B.RC(t,v,t,t,t,t,t,2,t,t),20,20):B.b_(C.vn,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(r9)","T(T,r9)","D<~>(lR)","T(T,G2)","T(T,MB)","r9()"])
A.b8A.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dB(0,new B.V(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jE(new A.a6_(new B.V(x,w),t,d,v.d.i("@<0>").b7(v.e).i("a6_<+(1?,2?),+(hh?,hh?)>")))}},
$S:11}
A.bZF.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bo(1)")}}
A.bZG.prototype={
$2(d,e){this.a.c=new B.hh(d,e)
this.b.$1(1)},
$S:26}
A.bZE.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cFN.prototype={
$1(d){return C.l.aD(d,1)===0?C.l.a7(d,0):C.l.a7(d,1)},
$S:167}
A.btV.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btW.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.btP.prototype={
$2(d,e){return d+e.gFd()},
$S:z+3}
A.btT.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btU.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.ls(x,w>0?w:x))},
$S:z+1}
A.btO.prototype={
$2(d,e){var x=e.gFd()
return d+(x+F.ls(x,e.r))},
$S:z+3}
A.btR.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btS.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.ls(x,w>0?w:x)},
$S:z+1}
A.btQ.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cEB.prototype={
$1(d){return d.length!==0},
$S:7}
A.cDV.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cEu(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.h(x,"business_name")
x=J.cv(x==null?"Parceiro":x)}return x},
$S:478}
A.cDW.prototype={
$1(d){var x=d==null?null:J.h(d,"proposals")
y.Y.a(x)
x=x==null?null:J.h(x,"title")
return J.cv(x==null?"":x)},
$S:478}
A.cDU.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.h(m,"events"),j=y.Y,i=A.cEu(j.a(k))
k=j.a(l?p:J.h(m,"partner_profiles"))
k=k==null?p:J.h(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cv(k)
k=l?p:J.h(m,"booking_number")
k=H.cI_(k,x,l?p:J.h(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGp.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bGA.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d_J(n.h(o,"amount"))
s=A.ddC(n.h(o,"paid_at"))
r=A.ddC(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cv(o==null?"":o)
n=q.e.$1(m)
return new A.r9(k,w,j,v,u,t,s,r,o,n,A.d_J(l?p:J.h(m,"total_amount")))},
$S:z+5}
A.bXR.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bXS.prototype={
$0(){return this.a.d=null},
$S:0}
A.bXW.prototype={
$0(){return this.a.zo("pdf",new A.bXV(this.b))},
$S:0}
A.bXV.prototype={
$1(d){return this.aEq(d)},
aEq(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
x=3
return B.d(E.cPa(d,u.a),$async$$1)
case 3:t=f
B.ch("files")
s=E.d0E(d,"pdf")
B.ch("files")
v=B.a_i(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bXX.prototype={
$0(){return this.a.zo("xlsx",new A.bXU(this.b))},
$S:0}
A.bXU.prototype={
$1(d){return this.aEp(d)},
aEp(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
t=E.dOA(d,u.a)
B.ch("files")
s=E.d0E(d,"xlsx")
B.ch("files")
v=B.a_i(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bXY.prototype={
$0(){return this.a.zo("rec",new A.bXT(this.b))},
$S:0}
A.bXT.prototype={
$1(d){return this.aEo(d)},
aEo(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
x=2
return B.d(E.cOX(d,v.a),$async$$1)
case 2:u=f
B.ch("files")
t=E.d0E(new A.lR("Comprovativos",d.b,d.c,d.d,D.W4,D.W5,null),"pdf")
B.ch("files")
x=3
return B.d(B.a_i(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.b8A,A.bZF,A.bZE,A.cFN,A.btV,A.btT,A.btR,A.cEB,A.cDV,A.cDW,A.bXV,A.bXU,A.bXT])
w(A.a6_,B.fa)
x(B.N,[A.OO,A.G2,A.r9,A.lR])
x(B.cI,[A.bZG,A.btW,A.btP,A.btU,A.btO,A.btS,A.btQ])
x(B.bS,[A.cDU,A.bXR,A.bXS,A.bXW,A.bXX,A.bXY])
w(A.DS,B.I)
w(A.aH_,B.a2)
w(A.Zm,B.G)})()
B.bG(b.typeUniverse,JSON.parse('{"a6_":{"fa":[]},"DS":{"I":[],"e":[],"f":[]},"aH_":{"a2":["DS"]},"Zm":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("c8<c,c>"),b:x("r<G2>"),P:x("r<r9>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OO<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bo"),e:x("lR"),N:x("c"),U:x("a7<c>"),q:x("dh"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.W5=x([],B.C("r<a86>"))
D.W4=x([],B.C("r<MB>"))
D.bIv={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bFU=new B.c8(D.bIv,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bI5={deposit:0,final_payment:1,guest_share:2}
D.bGp=new B.c8(D.bI5,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIl={paid:0,pending:1,failed:2,refunded:3}
D.bGA=new B.c8(D.bIl,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c8s=new B.F("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZN=new B.bK(D.c8s,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["YHmT6PaXLMyOPnss0s9ysVrjoUY="]=a.current})($__dart_deferred_initializers__);