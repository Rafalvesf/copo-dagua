((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dsL(d,e,f){var x=e.i("@<0>").b7(f),w=new B.aU($.aW,x.i("aU<+(1,2)>")),v=new A.OM(d.a,e.i("OM<0>")),u=new A.OM(d.b,f.i("OM<0>"))
A.dCp(B.a([v,u],y.a),new A.b8t(new B.PU(w,x.i("PU<+(1,2)>")),v,u,e,f))
return w},
dCp(d,e){var x={},w=x.a=x.b=0,v=new A.bZz(x,d,e)
for(;w<2;++w)d[w].bm8(v)},
b8t:function b8t(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a5X:function a5X(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OM:function OM(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bZA:function bZA(d,e){this.a=d
this.b=e},
bZB:function bZB(d,e){this.a=d
this.b=e},
bZz:function bZz(d,e,f){this.a=d
this.b=e
this.c=f},
al3(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$al3=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alw(),$async$al3)
case 6:t=e
$.cJi=B.dn(J.h(t,"platform_commission_percentage"))
$.d_T=B.b6C(J.h(t,"organizer_fee_tiers"),$.cJi)
s=J.h(t,"partner_fee_tiers")
r=new A.cFs()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bd(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.h(p,"up_to")==null?B.p(r.$1(B.dn(J.h(p,"pct"))))+"% acima":B.p(r.$1(B.dn(J.h(p,"pct"))))+"% at\xe9 "+B.aH(B.dn(J.h(p,"up_to")),!1)
J.bf(q,l)}$.cJj=J.lz(q,", ")}else{k=B.aC(J.h(t,"partner_fee_percentage"))
o=k==null?0:k
$.cJj=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$al3,w)},
d_l(d){var x
if(typeof d=="number")x=d
else{x=B.fd(B.p(d))
if(x==null)x=0}return x},
ddd(d){var x
if(d==null)x=null
else{x=B.cM(B.p(d))
x=x==null?null:x.cW()}return x},
cE9(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cv(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cv(x==null?"":x))],y.s),new A.cEg(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
cZO(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.E(g,y.c)
for(x=J.c7(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.Y(J.h(v,"id")),v)}u=new A.cDA(a2)
t=new A.cDB()
w=B.a([],y.P)
for(v=J.c7(a1),s=v.gW(a1);s.q();)w.push(new A.cDz(f,s.gD(s),a2,d,t).$0())
r=B.E(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.Y(v.h(f,"booking_id"))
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
o=H.cHF(p,J.cv(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cM(B.p(m))
m=m==null?h:m.cW()}l=x.a(s.h(v,"events"))
l=l==null?h:J.h(l,"location")
l=J.cv(l==null?"":l)
k=D.bFR.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fd(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G_(o,p,n,m,l,k,j,v==null?0:v))}return new A.lQ(e,d,g,w,D.W_,D.W0,h)},
cFs:function cFs(){},
G_:function G_(d,e,f,g,h,i,j,k){var _=this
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
lQ:function lQ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
btP:function btP(){},
btQ:function btQ(){},
btJ:function btJ(){},
btN:function btN(){},
btO:function btO(){},
btI:function btI(){},
btL:function btL(){},
btM:function btM(){},
btK:function btK(){},
cEg:function cEg(){},
cDA:function cDA(d){this.a=d},
cDB:function cDB(){},
cDz:function cDz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DQ:function DQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aGT:function aGT(){this.c=this.a=this.d=null},
bXM:function bXM(d,e){this.a=d
this.b=e},
bXN:function bXN(d){this.a=d},
bXR:function bXR(d,e){this.a=d
this.b=e},
bXQ:function bXQ(d){this.a=d},
bXS:function bXS(d,e){this.a=d
this.b=e},
bXP:function bXP(d){this.a=d},
bXT:function bXT(d,e){this.a=d
this.b=e},
bXO:function bXO(d){this.a=d},
Zh:function Zh(d,e,f,g,h,i){var _=this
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
D=c[437]
I=c[428]
A.a5X.prototype={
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
A.OM.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bm8(d){this.a.cC(new A.bZA(this,d),new A.bZB(this,d),y.d)}}
A.G_.prototype={
gFc(){var x=this.r-this.w
return x<0?0:x}}
A.r7.prototype={
gbwD(){return this.e==="Pago"},
gpT(d){var x=this.z
return x>0?x:this.f}}
A.lQ.prototype={
gaB8(){var x=this.d
return new B.a7(x,new A.btP(),B.a8(x).i("a7<1>")).cN(0,0,new A.btQ())},
gaxR(){return C.e.cN(this.c,0,new A.btJ())},
gaB9(){var x=this.d
return new B.a7(x,new A.btN(),B.a8(x).i("a7<1>")).cN(0,0,new A.btO())},
gaxS(){return C.e.cN(this.c,0,new A.btI())},
gbzI(){var x=this.d
return new B.a7(x,new A.btL(),B.a8(x).i("a7<1>")).cN(0,0,new A.btM())},
gay6(){return C.e.cN(this.e,0,new A.btK())}}
A.DQ.prototype={
P(){return new A.aGT()},
lV(d){return this.e.$0()}}
A.aGT.prototype={
zo(d,e){return this.bgl(d,e)},
bgl(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zo=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bXM(r,d))
u=4
q=null
x=7
return B.d(A.dsL(new B.V(r.a.lV(0),B.d9("files","")),y.e,y.z),$async$zo)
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
if(n!=null)n.O(y.q).f.a4(D.bZI)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bXN(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zo,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lv(22),t=x.a.c,s=x.d
return B.y(w,B.x(B.a([new A.Zh(I.OD,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bXR(x,v),w),G.Cy,new A.Zh(C.vu,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bXS(x,v),w),G.Cy,new A.Zh(C.qh,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bXT(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ib,w,w,w)}}
A.Zh.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.b_(u.c,$.ay,t,t,20),C.r,t,t,new B.R(C.al,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a1(B.x(B.a([B.i(u.d,t,t,t,t,C.bF,t,t),B.i(u.e,t,t,t,t,C.ht,t,t)],x),C.G,C.h,C.k),1)
v=$.ay
return B.fo(!1,s,!0,new B.Q(C.lG,B.K(B.a([p,C.ag,w,r?B.aB(B.Ry(t,v,t,t,t,t,t,2,t,t),20,20):B.b_(C.vn,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["C(r7)","T(T,r7)","D<~>(lQ)","T(T,G_)","T(T,Mz)","r7()"])
A.b8t.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dB(0,new B.V(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jE(new A.a5X(new B.V(x,w),t,d,v.d.i("@<0>").b7(v.e).i("a5X<+(1?,2?),+(hg?,hg?)>")))}},
$S:11}
A.bZA.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bo(1)")}}
A.bZB.prototype={
$2(d,e){this.a.c=new B.hg(d,e)
this.b.$1(1)},
$S:25}
A.bZz.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cFs.prototype={
$1(d){return C.l.aD(d,1)===0?C.l.a7(d,0):C.l.a7(d,1)},
$S:191}
A.btP.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btQ.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.btJ.prototype={
$2(d,e){return d+e.gFc()},
$S:z+3}
A.btN.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btO.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lr(x,w>0?w:x))},
$S:z+1}
A.btI.prototype={
$2(d,e){var x=e.gFc()
return d+(x+F.lr(x,e.r))},
$S:z+3}
A.btL.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btM.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lr(x,w>0?w:x)},
$S:z+1}
A.btK.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cEg.prototype={
$1(d){return d.length!==0},
$S:7}
A.cDA.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cE9(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.h(x,"business_name")
x=J.cv(x==null?"Parceiro":x)}return x},
$S:477}
A.cDB.prototype={
$1(d){var x=d==null?null:J.h(d,"proposals")
y.Y.a(x)
x=x==null?null:J.h(x,"title")
return J.cv(x==null?"":x)},
$S:477}
A.cDz.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.h(m,"events"),j=y.Y,i=A.cE9(j.a(k))
k=j.a(l?p:J.h(m,"partner_profiles"))
k=k==null?p:J.h(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cv(k)
k=l?p:J.h(m,"booking_number")
k=H.cHF(k,x,l?p:J.h(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGm.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bGx.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d_l(n.h(o,"amount"))
s=A.ddd(n.h(o,"paid_at"))
r=A.ddd(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cv(o==null?"":o)
n=q.e.$1(m)
return new A.r7(k,w,j,v,u,t,s,r,o,n,A.d_l(l?p:J.h(m,"total_amount")))},
$S:z+5}
A.bXM.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bXN.prototype={
$0(){return this.a.d=null},
$S:0}
A.bXR.prototype={
$0(){return this.a.zo("pdf",new A.bXQ(this.b))},
$S:0}
A.bXQ.prototype={
$1(d){return this.aEk(d)},
aEk(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
x=3
return B.d(E.cOP(d,u.a),$async$$1)
case 3:t=f
B.ch("files")
s=E.d0g(d,"pdf")
B.ch("files")
v=B.a_d(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bXS.prototype={
$0(){return this.a.zo("xlsx",new A.bXP(this.b))},
$S:0}
A.bXP.prototype={
$1(d){return this.aEj(d)},
aEj(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
t=E.dOa(d,u.a)
B.ch("files")
s=E.d0g(d,"xlsx")
B.ch("files")
v=B.a_d(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bXT.prototype={
$0(){return this.a.zo("rec",new A.bXO(this.b))},
$S:0}
A.bXO.prototype={
$1(d){return this.aEi(d)},
aEi(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
x=2
return B.d(E.cOB(d,v.a),$async$$1)
case 2:u=f
B.ch("files")
t=E.d0g(new A.lQ("Comprovativos",d.b,d.c,d.d,D.W_,D.W0,null),"pdf")
B.ch("files")
x=3
return B.d(B.a_d(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.b8t,A.bZA,A.bZz,A.cFs,A.btP,A.btN,A.btL,A.cEg,A.cDA,A.cDB,A.bXQ,A.bXP,A.bXO])
w(A.a5X,B.fa)
x(B.M,[A.OM,A.G_,A.r7,A.lQ])
x(B.cI,[A.bZB,A.btQ,A.btJ,A.btO,A.btI,A.btM,A.btK])
x(B.bS,[A.cDz,A.bXM,A.bXN,A.bXR,A.bXS,A.bXT])
w(A.DQ,B.I)
w(A.aGT,B.a2)
w(A.Zh,B.G)})()
B.bF(b.typeUniverse,JSON.parse('{"a5X":{"fa":[]},"DQ":{"I":[],"e":[],"f":[]},"aGT":{"a2":["DQ"]},"Zh":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{w:x("c8<c,c>"),b:x("r<G_>"),P:x("r<r7>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OM<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bo"),e:x("lQ"),N:x("c"),U:x("a7<c>"),q:x("df"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.W0=x([],B.B("r<a83>"))
D.W_=x([],B.B("r<Mz>"))
D.bIs={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bFR=new B.c8(D.bIs,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bI2={deposit:0,final_payment:1,guest_share:2}
D.bGm=new B.c8(D.bI2,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIi={paid:0,pending:1,failed:2,refunded:3}
D.bGx=new B.c8(D.bIi,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c8k=new B.F("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZI=new B.bK(D.c8k,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["696rlUElteG9bqGO17XsHtF7yy4="]=a.current})($__dart_deferred_initializers__);