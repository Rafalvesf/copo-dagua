((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dlo(d,e,f){var x=e.i("@<0>").b2(f),w=new B.aS($.b2,x.i("aS<+(1,2)>")),v=new A.NJ(d.a,e.i("NJ<0>")),u=new A.NJ(d.b,f.i("NJ<0>"))
A.duh(B.a([v,u],y.a),new A.b4O(new B.ahj(w,x.i("ahj<+(1,2)>")),v,u,e,f))
return w},
duh(d,e){var x={},w=x.a=x.b=0,v=new A.bSW(x,d,e)
for(;w<2;++w)d[w].bk7(v)},
b4O:function b4O(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a4A:function a4A(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
NJ:function NJ(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bSX:function bSX(d,e){this.a=d
this.b=e},
bSY:function bSY(d,e){this.a=d
this.b=e},
bSW:function bSW(d,e,f){this.a=d
this.b=e
this.c=f},
aRW(){var x=0,w=B.m(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$aRW=B.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.Z6(),$async$aRW)
case 6:t=e
$.cDO=B.dk(J.h(t,"platform_commission_percentage"))
$.cV1=B.b35(J.h(t,"organizer_fee_tiers"),$.cDO)
s=J.h(t,"partner_fee_tiers")
r=new A.czW()
if(y.j.b(s)&&J.e3(s)){q=B.a([],y.s)
for(n=J.bc(s,y.f),m=B.t(n),n=new B.ac(n,n.gA(n),m.i("ac<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.h(p,"up_to")==null?B.o(r.$1(B.dk(J.h(p,"pct"))))+"% acima":B.o(r.$1(B.dk(J.h(p,"pct"))))+"% at\xe9 "+B.aK(B.dk(J.h(p,"up_to")),!1)
J.bf(q,l)}$.cDP=J.md(q,", ")}else{k=B.ax(J.h(t,"partner_fee_percentage"))
o=k==null?0:k
$.cDP=o>0?B.o(r.$1(o))+"%":""}v=1
x=5
break
case 3:v=2
i=u.pop()
x=5
break
case 2:x=1
break
case 5:return B.k(null,w)
case 1:return B.j(u.at(-1),w)}})
return B.l($async$aRW,w)},
d2K(d,e,f,g){return new A.po(g,e,d,f)},
d7L(d){var x
if(typeof d=="number")x=d
else{x=B.fs(B.o(d))
if(x==null)x=0}return x},
d6G(d){var x
if(d==null)x=null
else{x=B.cK(B.o(d))
x=x==null?null:x.cQ()}return x},
cU6(d){var x,w,v
if(d==null)return"Cliente"
x=J.a4(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cX(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a6(B.a([v,C.f.B(J.cX(x==null?"":x))],y.s),new A.cyL(),y.U).a3(0," & ")
return x.length===0?"Cliente":x},
d6h(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.L(g,y.c)
for(x=J.c9(a0),w=x.gY(a0);w.q();){v=w.gC(w)
f.k(0,B.Z(J.h(v,"id")),v)}u=new A.cy9(a2)
t=new A.cya()
w=B.a([],y.P)
for(v=J.c9(a1),s=v.gY(a1);s.q();)w.push(new A.cy8(f,s.gC(s),a2,d,t).$0())
r=B.L(g,y.i)
for(g=v.gY(a1);g.q();){f=g.gC(g)
v=J.a4(f)
if(J.n(v.h(f,i),"paid")){q=B.Z(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fs(B.o(f))
if(f==null)f=0}r.k(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gY(a0),x=y.Y;f.q();){v=f.gC(f)
s=J.a4(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.h(o,"business_name")
if(o==null)o=a2?d:""
o=H.cC8(p,J.cX(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cK(B.o(m))
m=m==null?h:m.cQ()}l=x.a(s.h(v,"events"))
l=l==null?h:J.h(l,"location")
l=J.cX(l==null?"":l)
k=D.bFv.h(0,s.h(v,i))
if(k==null)k=B.o(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fs(B.o(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.Fd(o,p,n,m,l,k,j,v==null?0:v))}return A.d2K(g,d,w,e)},
czW:function czW(){},
Fd:function Fd(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
qP:function qP(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
po:function po(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bpI:function bpI(){},
bpJ:function bpJ(){},
bpC:function bpC(){},
bpG:function bpG(){},
bpH:function bpH(){},
bpB:function bpB(){},
bpE:function bpE(){},
bpF:function bpF(){},
bpD:function bpD(){},
cyL:function cyL(){},
cy9:function cy9(d){this.a=d},
cya:function cya(){},
cy8:function cy8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
IM:function IM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aDZ:function aDZ(){this.c=this.a=this.d=null},
bR8:function bR8(d,e){this.a=d
this.b=e},
bR9:function bR9(d){this.a=d},
bRd:function bRd(d,e){this.a=d
this.b=e},
bRc:function bRc(d){this.a=d},
bRe:function bRe(d,e){this.a=d
this.b=e},
bRb:function bRb(d){this.a=d},
bRf:function bRf(d,e){this.a=d
this.b=e},
bRa:function bRa(d){this.a=d},
XU:function XU(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[286]
H=c[130]
E=c[68]
F=c[131]
A=a.updateHolder(c[112],A)
D=c[183]
I=c[416]
A.a4A.prototype={
j(d){var x,w,v="ParallelWaitError",u=this.c
if(u==null){u=this.d
x=u<=1
if(x)return v
return"ParallelWaitError("+u+" errors)"}x=this.d
w=x>1
if(w)x="("+x+" errors)"
else x=""
return v+x+": "+B.o(u.a)},
gni(){var x=this.c
x=x==null?null:x.b
return x==null?B.f0.prototype.gni.call(this):x}}
A.NJ.prototype={
gu(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bk7(d){this.a.cM(new A.bSX(this,d),new A.bSY(this,d),y.d)}}
A.Fd.prototype={
gEQ(){var x=this.r-this.w
return x<0?0:x}}
A.qP.prototype={
gbua(){return this.e==="Pago"},
gpu(d){var x=this.z
return x>0?x:this.f}}
A.po.prototype={
gaA1(){var x=this.d
return new B.a6(x,new A.bpI(),B.a7(x).i("a6<1>")).d4(0,0,new A.bpJ())},
gawD(){return C.e.d4(this.c,0,new A.bpC())},
gaA2(){var x=this.d
return new B.a6(x,new A.bpG(),B.a7(x).i("a6<1>")).d4(0,0,new A.bpH())},
gawE(){return C.e.d4(this.c,0,new A.bpB())},
gbxj(){var x=this.d
return new B.a6(x,new A.bpE(),B.a7(x).i("a6<1>")).d4(0,0,new A.bpF())},
gawQ(){return C.e.d4(D.EW,0,new A.bpD())}}
A.IM.prototype={
R(){return new A.aDZ()},
lD(d){return this.e.$0()}}
A.aDZ.prototype={
yQ(d,e){return this.beb(d,e)},
beb(d,e){var x=0,w=B.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$yQ=B.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.n(new A.bR8(r,d))
u=4
q=null
x=7
return B.d(A.dlo(new B.S(r.a.lD(0),B.da("files","")),y.e,y.z),$async$yQ)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$yQ)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.P(y.q).f.a2(D.bZM)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new A.bR9(r))
x=s.pop()
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$yQ,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.le(22),t=x.a.c,s=x.d
return B.w(w,B.v(B.a([new A.XU(I.Ov,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bRd(x,v),w),G.Ce,new A.XU(C.qo,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bRe(x,v),w),G.Ce,new A.XU(C.nZ,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bRf(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ib,w,w,w)}}
A.XU.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a3(14),r=u.f,q=r?t:u.r,p=B.a3(12)
p=B.w(C.H,B.aX(u.c,$.az,t,t,20),C.r,t,t,new B.Q(C.am,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.W(B.v(B.a([B.f(u.d,t,t,t,t,C.bJ,t,t),B.f(u.e,t,t,t,t,C.ht,t,t)],x),C.G,C.h,C.k),1)
v=$.az
return B.fq(!1,s,!0,new B.N(C.lJ,B.D(B.a([p,C.ag,w,r?B.aB(B.Qn(t,v,t,t,t,t,t,2,t,t),20,20):B.aX(C.v8,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["C(qP)","V(V,qP)","F<~>(po)","V(V,Fd)","V(V,d2L)","qP()"])
A.b4O.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dH(0,new B.S(t.gu(0),s.gu(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jH(new A.a4A(new B.S(x,w),t,d,v.d.i("@<0>").b2(v.e).i("a4A<+(1?,2?),+(hK?,hK?)>")))}},
$S:11}
A.bSX.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bv(1)")}}
A.bSY.prototype={
$2(d,e){this.a.c=new B.hK(d,e)
this.b.$1(1)},
$S:24}
A.bSW.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.czW.prototype={
$1(d){return C.l.aA(d,1)===0?C.l.a5(d,0):C.l.a5(d,1)},
$S:191}
A.bpI.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bpJ.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bpC.prototype={
$2(d,e){return d+e.gEQ()},
$S:z+3}
A.bpG.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bpH.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lb(x,w>0?w:x))},
$S:z+1}
A.bpB.prototype={
$2(d,e){var x=e.gEQ()
return d+(x+F.lb(x,e.r))},
$S:z+3}
A.bpE.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bpF.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lb(x,w>0?w:x)},
$S:z+1}
A.bpD.prototype={
$2(d,e){return C.l.al(d,e.ga6I())},
$S:z+4}
A.cyL.prototype={
$1(d){return d.length!==0},
$S:8}
A.cy9.prototype={
$1(d){var x=J.a4(d),w=y.Y
if(this.a)x=A.cU6(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.h(x,"business_name")
x=J.cX(x==null?"Parceiro":x)}return x},
$S:458}
A.cya.prototype={
$1(d){var x=d==null?null:J.h(d,"proposals")
y.Y.a(x)
x=x==null?null:J.h(x,"title")
return J.cX(x==null?"":x)},
$S:458}
A.cy8.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a4(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.h(m,"events"),j=y.Y,i=A.cU6(j.a(k))
k=j.a(l?p:J.h(m,"partner_profiles"))
k=k==null?p:J.h(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cX(k)
k=l?p:J.h(m,"booking_number")
k=H.cC8(k,x,l?p:J.h(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bG0.h(0,n.h(o,"type"))
if(v==null)v=B.o(n.h(o,"type"))
u=D.bGb.h(0,n.h(o,"status"))
if(u==null)u=B.o(n.h(o,"status"))
t=A.d7L(n.h(o,"amount"))
s=A.d6G(n.h(o,"paid_at"))
r=A.d6G(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cX(o==null?"":o)
n=q.e.$1(m)
return new A.qP(k,w,j,v,u,t,s,r,o,n,A.d7L(l?p:J.h(m,"total_amount")))},
$S:z+5}
A.bR8.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bR9.prototype={
$0(){return this.a.d=null},
$S:0}
A.bRd.prototype={
$0(){return this.a.yQ("pdf",new A.bRc(this.b))},
$S:0}
A.bRc.prototype={
$1(d){return this.aCU(d)},
aCU(d){var x=0,w=B.m(y.H),v,u=this,t,s
var $async$$1=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
x=3
return B.d(E.cJm(d,u.a),$async$$1)
case 3:t=f
B.ch("files")
s=E.cVs(d,"pdf")
B.ch("files")
v=B.YS(t,s,"application/pdf")
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$$1,w)},
$S:z+2}
A.bRe.prototype={
$0(){return this.a.yQ("xlsx",new A.bRb(this.b))},
$S:0}
A.bRb.prototype={
$1(d){return this.aCT(d)},
aCT(d){var x=0,w=B.m(y.H),v,u=this,t,s
var $async$$1=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
t=E.dFT(d,u.a)
B.ch("files")
s=E.cVs(d,"xlsx")
B.ch("files")
v=B.YS(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$$1,w)},
$S:z+2}
A.bRf.prototype={
$0(){return this.a.yQ("rec",new A.bRa(this.b))},
$S:0}
A.bRa.prototype={
$1(d){return this.aCS(d)},
aCS(d){var x=0,w=B.m(y.H),v=this,u,t,s
var $async$$1=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:s=A.d2K(d.c,d.b,d.d,"Comprovativos")
B.ch("files")
B.ch("files")
x=2
return B.d(E.cJ9(d,v.a),$async$$1)
case 2:u=f
B.ch("files")
t=E.cVs(s,"pdf")
B.ch("files")
x=3
return B.d(B.YS(u,t,"application/pdf"),$async$$1)
case 3:return B.k(null,w)}})
return B.l($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bA,[A.b4O,A.bSX,A.bSW,A.czW,A.bpI,A.bpG,A.bpE,A.cyL,A.cy9,A.cya,A.bRc,A.bRb,A.bRa])
w(A.a4A,B.f0)
x(B.O,[A.NJ,A.Fd,A.qP,A.po])
x(B.cG,[A.bSY,A.bpJ,A.bpC,A.bpH,A.bpB,A.bpF,A.bpD])
x(B.bW,[A.cy8,A.bR8,A.bR9,A.bRd,A.bRe,A.bRf])
w(A.IM,B.G)
w(A.aDZ,B.a0)
w(A.XU,B.E)})()
B.bH(b.typeUniverse,JSON.parse('{"a4A":{"f0":[]},"IM":{"G":[],"e":[]},"aDZ":{"a0":["IM"]},"XU":{"E":[],"e":[]}}'))
var y=(function rtii(){var x=B.A
return{w:x("cd<c,c>"),b:x("q<Fd>"),P:x("q<qP>"),s:x("q<c>"),p:x("q<e>"),a:x("q<NJ<@>>"),j:x("r<@>"),c:x("a5<c,@>"),f:x("a5<@,@>"),d:x("bv"),e:x("po"),N:x("c"),U:x("a6<c>"),q:x("dh"),i:x("V"),z:x("@"),Y:x("a5<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.byc=x([],B.A("q<dL6>"))
D.EW=x([],B.A("q<d2L>"))
D.bI3={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bFv=new B.cd(D.bI3,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bHF={deposit:0,final_payment:1,guest_share:2}
D.bG0=new B.cd(D.bHF,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bHV={paid:0,pending:1,failed:2,refunded:3}
D.bGb=new B.cd(D.bHV,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c8A=new B.B("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZM=new B.bK(D.c8A,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["x+tHelgtr9GJvoTjVHX8SB/0UVs="]=a.current})($__dart_deferred_initializers__);