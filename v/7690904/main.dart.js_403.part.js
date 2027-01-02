((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dv5(d,e,f){var x=e.i("@<0>").b9(f),w=new B.aW($.aX,x.i("aW<+(1,2)>")),v=new A.OX(d.a,e.i("OX<0>")),u=new A.OX(d.b,f.i("OX<0>"))
A.dEK(B.a([v,u],y.a),new A.b93(new B.Q4(w,x.i("Q4<+(1,2)>")),v,u,e,f))
return w},
dEK(d,e){var x={},w=x.a=x.b=0,v=new A.c_3(x,d,e)
for(;w<2;++w)d[w].bnP(v)},
b93:function b93(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6h:function a6h(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OX:function OX(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_4:function c_4(d,e){this.a=d
this.b=e},
c_5:function c_5(d,e){this.a=d
this.b=e},
c_3:function c_3(d,e,f){this.a=d
this.b=e
this.c=f},
aVt(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$aVt=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.a_J(),$async$aVt)
case 6:t=e
$.cLj=B.ds(J.i(t,"platform_commission_percentage"))
$.d2a=B.b7c(J.i(t,"organizer_fee_tiers"),$.cLj)
s=J.i(t,"partner_fee_tiers")
r=new A.cHq()
if(y.j.b(s)&&J.dI(s)){q=B.a([],y.s)
for(n=J.bf(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.ds(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.ds(J.i(p,"pct"))))+"% at\xe9 "+B.aM(B.ds(J.i(p,"up_to")),!1)
J.bh(q,l)}$.cLk=J.lB(q,", ")}else{k=B.az(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cLk=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$aVt,w)},
db6(d,e,f,g){return new A.pL(g,e,d,f)},
dgC(d){var x
if(typeof d=="number")x=d
else{x=B.fz(B.p(d))
if(x==null)x=0}return x},
dfw(d){var x
if(d==null)x=null
else{x=B.cP(B.p(d))
x=x==null?null:x.cY()}return x},
d1a(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cG(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cG(x==null?"":x))],y.s),new A.cGe(),y.U).a1(0," & ")
return x.length===0?"Cliente":x},
df8(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c9(a0),w=x.gV(a0);w.q();){v=w.gD(w)
f.j(0,B.a0(J.i(v,"id")),v)}u=new A.cFA(a2)
t=new A.cFB()
w=B.a([],y.P)
for(v=J.c9(a1),s=v.gV(a1);s.q();)w.push(new A.cFz(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gV(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.a0(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fz(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gV(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cJD(p,J.cG(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cP(B.p(m))
m=m==null?h:m.cY()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cG(l==null?"":l)
k=D.bGC.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fz(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G1(o,p,n,m,l,k,j,v==null?0:v))}return A.db6(g,d,w,e)},
cHq:function cHq(){},
G1:function G1(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
re:function re(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
pL:function pL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
buE:function buE(){},
buF:function buF(){},
buy:function buy(){},
buC:function buC(){},
buD:function buD(){},
bux:function bux(){},
buA:function buA(){},
buB:function buB(){},
buz:function buz(){},
cGe:function cGe(){},
cFA:function cFA(d){this.a=d},
cFB:function cFB(){},
cFz:function cFz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
JM:function JM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHo:function aHo(){this.c=this.a=this.d=null},
bYg:function bYg(d,e){this.a=d
this.b=e},
bYh:function bYh(d){this.a=d},
bYl:function bYl(d,e){this.a=d
this.b=e},
bYk:function bYk(d){this.a=d},
bYm:function bYm(d,e){this.a=d
this.b=e},
bYj:function bYj(d){this.a=d},
bYn:function bYn(d,e){this.a=d
this.b=e},
bYi:function bYi(d){this.a=d},
Zx:function Zx(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[288]
H=c[130]
E=c[68]
F=c[131]
A=a.updateHolder(c[113],A)
D=c[184]
I=c[419]
A.a6h.prototype={
k(d){var x,w,v="ParallelWaitError",u=this.c
if(u==null){u=this.d
x=u<=1
if(x)return v
return"ParallelWaitError("+u+" errors)"}x=this.d
w=x>1
if(w)x="("+x+" errors)"
else x=""
return v+x+": "+B.p(u.a)},
gmY(){var x=this.c
x=x==null?null:x.b
return x==null?B.f9.prototype.gmY.call(this):x}}
A.OX.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bnP(d){this.a.cH(new A.c_4(this,d),new A.c_5(this,d),y.d)}}
A.G1.prototype={
gFE(){var x=this.r-this.w
return x<0?0:x}}
A.re.prototype={
gbyr(){return this.e==="Pago"},
gpX(d){var x=this.z
return x>0?x:this.f}}
A.pL.prototype={
gaCe(){var x=this.d
return new B.a7(x,new A.buE(),B.a8(x).i("a7<1>")).cV(0,0,new A.buF())},
gayU(){return C.e.cV(this.c,0,new A.buy())},
gaCf(){var x=this.d
return new B.a7(x,new A.buC(),B.a8(x).i("a7<1>")).cV(0,0,new A.buD())},
gayV(){return C.e.cV(this.c,0,new A.bux())},
gbBz(){var x=this.d
return new B.a7(x,new A.buA(),B.a8(x).i("a7<1>")).cV(0,0,new A.buB())},
gaz9(){return C.e.cV(D.Ft,0,new A.buz())}}
A.JM.prototype={
R(){return new A.aHo()},
lY(d){return this.e.$0()}}
A.aHo.prototype={
zz(d,e){return this.bhN(d,e)},
bhN(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zz=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYg(r,d))
u=4
q=null
x=7
return B.d(A.dv5(new B.T(r.a.lY(0),B.de("files","")),y.e,y.z),$async$zz)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zz)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a3(D.c00)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYh(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zz,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lw(22),t=x.a.c,s=x.d
return B.x(w,B.w(B.a([new A.Zx(I.Pb,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYl(x,v),w),G.CG,new A.Zx(C.qE,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYm(x,v),w),G.CG,new A.Zx(C.oe,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYn(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ik,w,w,w)}}
A.Zx.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.x(C.H,B.b1(u.c,$.aB,t,t,20),C.r,t,t,new B.S(C.am,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.X(B.w(B.a([B.h(u.d,t,t,t,t,C.bK,t,t),B.h(u.e,t,t,t,t,C.hB,t,t)],x),C.G,C.h,C.k),1)
v=$.aB
return B.fx(!1,s,!0,new B.O(C.m_,B.G(B.a([p,C.ag,w,r?B.aD(B.RL(t,v,t,t,t,t,t,2,t,t),20,20):B.b1(C.vu,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(re)","W(W,re)","E<~>(pL)","W(W,G1)","W(W,db7)","re()"])
A.b93.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dE(0,new B.T(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jH(new A.a6h(new B.T(x,w),t,d,v.d.i("@<0>").b9(v.e).i("a6h<+(1?,2?),+(hi?,hi?)>")))}},
$S:11}
A.c_4.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bq(1)")}}
A.c_5.prototype={
$2(d,e){this.a.c=new B.hi(d,e)
this.b.$1(1)},
$S:26}
A.c_3.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cHq.prototype={
$1(d){return C.l.aD(d,1)===0?C.l.a5(d,0):C.l.a5(d,1)},
$S:166}
A.buE.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buF.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.buy.prototype={
$2(d,e){return d+e.gFE()},
$S:z+3}
A.buC.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buD.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.ls(x,w>0?w:x))},
$S:z+1}
A.bux.prototype={
$2(d,e){var x=e.gFE()
return d+(x+F.ls(x,e.r))},
$S:z+3}
A.buA.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buB.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.ls(x,w>0?w:x)},
$S:z+1}
A.buz.prototype={
$2(d,e){return C.l.aj(d,e.ga8g())},
$S:z+4}
A.cGe.prototype={
$1(d){return d.length!==0},
$S:6}
A.cFA.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.d1a(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cG(x==null?"Parceiro":x)}return x},
$S:537}
A.cFB.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cG(x==null?"":x)},
$S:537}
A.cFz.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.d1a(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cG(k)
k=l?p:J.i(m,"booking_number")
k=H.cJD(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bH8.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHj.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.dgC(n.h(o,"amount"))
s=A.dfw(n.h(o,"paid_at"))
r=A.dfw(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cG(o==null?"":o)
n=q.e.$1(m)
return new A.re(k,w,j,v,u,t,s,r,o,n,A.dgC(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYg.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYh.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYl.prototype={
$0(){return this.a.zz("pdf",new A.bYk(this.b))},
$S:0}
A.bYk.prototype={
$1(d){return this.aFp(d)},
aFp(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=3
return B.d(E.cQX(d,u.a),$async$$1)
case 3:t=f
B.ck("files")
s=E.d2z(d,"pdf")
B.ck("files")
v=B.a_v(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYm.prototype={
$0(){return this.a.zz("xlsx",new A.bYj(this.b))},
$S:0}
A.bYj.prototype={
$1(d){return this.aFo(d)},
aFo(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
t=E.dQw(d,u.a)
B.ck("files")
s=E.d2z(d,"xlsx")
B.ck("files")
v=B.a_v(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYn.prototype={
$0(){return this.a.zz("rec",new A.bYi(this.b))},
$S:0}
A.bYi.prototype={
$1(d){return this.aFn(d)},
aFn(d){var x=0,w=B.n(y.H),v=this,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:s=A.db6(d.c,d.b,d.d,"Comprovativos")
B.ck("files")
B.ck("files")
x=2
return B.d(E.cQK(d,v.a),$async$$1)
case 2:u=f
B.ck("files")
t=E.d2z(s,"pdf")
B.ck("files")
x=3
return B.d(B.a_v(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bD,[A.b93,A.c_4,A.c_3,A.cHq,A.buE,A.buC,A.buA,A.cGe,A.cFA,A.cFB,A.bYk,A.bYj,A.bYi])
w(A.a6h,B.f9)
x(B.N,[A.OX,A.G1,A.re,A.pL])
x(B.cM,[A.c_5,A.buF,A.buy,A.buD,A.bux,A.buB,A.buz])
x(B.bY,[A.cFz,A.bYg,A.bYh,A.bYl,A.bYm,A.bYn])
w(A.JM,B.J)
w(A.aHo,B.a2)
w(A.Zx,B.H)})()
B.bI(b.typeUniverse,JSON.parse('{"a6h":{"f9":[]},"JM":{"J":[],"e":[],"f":[]},"aHo":{"a2":["JM"]},"Zx":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("cb<c,c>"),b:x("r<G1>"),P:x("r<re>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OX<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bq"),e:x("pL"),N:x("c"),U:x("a7<c>"),q:x("dl"),i:x("W"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bzm=x([],B.C("r<dW_>"))
D.Ft=x([],B.C("r<db7>"))
D.bJe={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGC=new B.cb(D.bJe,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bIP={deposit:0,final_payment:1,guest_share:2}
D.bH8=new B.cb(D.bIP,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bJ4={paid:0,pending:1,failed:2,refunded:3}
D.bHj=new B.cb(D.bJ4,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c9T=new B.D("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c00=new B.bL(D.c9T,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["W3xY9Egas5+mSKngyUi33V+hksQ="]=a.current})($__dart_deferred_initializers__);