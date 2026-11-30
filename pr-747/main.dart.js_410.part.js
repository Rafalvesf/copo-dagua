((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
djN(d,e,f){var x=e.i("@<0>").b0(f),w=new B.aR($.b_,x.i("aR<+(1,2)>")),v=new A.NF(d.a,e.i("NF<0>")),u=new A.NF(d.b,f.i("NF<0>"))
A.dsC(B.a([v,u],y.a),new A.b4G(new B.ahg(w,x.i("ahg<+(1,2)>")),v,u,e,f))
return w},
dsC(d,e){var x={},w=x.a=x.b=0,v=new A.bTc(x,d,e)
for(;w<2;++w)d[w].biA(v)},
b4G:function b4G(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a4x:function a4x(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
NF:function NF(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bTd:function bTd(d,e){this.a=d
this.b=e},
bTe:function bTe(d,e){this.a=d
this.b=e},
bTc:function bTc(d,e,f){this.a=d
this.b=e
this.c=f},
ajs(){var x=0,w=B.m(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$ajs=B.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.ajW(),$async$ajs)
case 6:t=e
$.cCx=B.dk(J.h(t,"platform_commission_percentage"))
$.cTq=B.b2Y(J.h(t,"organizer_fee_tiers"),$.cCx)
s=J.h(t,"partner_fee_tiers")
r=new A.cyF()
if(y.j.b(s)&&J.e9(s)){q=B.a([],y.s)
for(n=J.bg(s,y.f),m=B.t(n),n=new B.ai(n,n.gA(n),m.i("ai<U.E>")),m=m.i("U.E");n.t();){l=n.d
p=l==null?m.a(l):l
l=J.h(p,"up_to")==null?B.p(r.$1(B.dk(J.h(p,"pct"))))+"% acima":B.p(r.$1(B.dk(J.h(p,"pct"))))+"% at\xe9 "+B.aJ(B.dk(J.h(p,"up_to")),!1)
J.bl(q,l)}$.cCy=J.n2(q,", ")}else{k=B.aD(J.h(t,"partner_fee_percentage"))
o=k==null?0:k
$.cCy=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.l($async$ajs,w)},
cSW(d){var x
if(typeof d=="number")x=d
else{x=B.eY(B.p(d))
if(x==null)x=0}return x},
d58(d){var x
if(d==null)x=null
else{x=B.cT(B.p(d))
x=x==null?null:x.dB()}return x},
cxo(d){var x,w,v
if(d==null)return"Cliente"
x=J.a4(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cS(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a6(B.a([v,C.f.B(J.cS(x==null?"":x))],y.s),new A.cxv(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
cSr(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.M(g,y.c)
for(x=J.c9(a0),w=x.gX(a0);w.t();){v=w.gD(w)
f.k(0,B.Z(J.h(v,"id")),v)}u=new A.cwS(a2)
t=new A.cwT()
w=B.a([],y.P)
for(v=J.c9(a1),s=v.gX(a1);s.t();)w.push(new A.cwR(f,s.gD(s),a2,d,t).$0())
r=B.M(g,y.i)
for(g=v.gX(a1);g.t();){f=g.gD(g)
v=J.a4(f)
if(J.n(v.h(f,i),"paid")){q=B.Z(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.eY(B.p(f))
if(f==null)f=0}r.k(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gX(a0),x=y.Y;f.t();){v=f.gD(f)
s=J.a4(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.h(o,"business_name")
if(o==null)o=a2?d:""
o=H.cAT(p,J.cS(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cT(B.p(m))
m=m==null?h:m.dB()}l=x.a(s.h(v,"events"))
l=l==null?h:J.h(l,"location")
l=J.cS(l==null?"":l)
k=D.bFf.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.eY(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.F7(o,p,n,m,l,k,j,v==null?0:v))}return new A.lB(e,d,g,w,D.Vt,D.Vu,h)},
cyF:function cyF(){},
F7:function F7(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
qJ:function qJ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
lB:function lB(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bpw:function bpw(){},
bpx:function bpx(){},
bpq:function bpq(){},
bpu:function bpu(){},
bpv:function bpv(){},
bpp:function bpp(){},
bps:function bps(){},
bpt:function bpt(){},
bpr:function bpr(){},
cxv:function cxv(){},
cwS:function cwS(d){this.a=d},
cwT:function cwT(){},
cwR:function cwR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
D3:function D3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aDS:function aDS(){this.c=this.a=this.d=null},
bRp:function bRp(d,e){this.a=d
this.b=e},
bRq:function bRq(d){this.a=d},
bRu:function bRu(d,e){this.a=d
this.b=e},
bRt:function bRt(d){this.a=d},
bRv:function bRv(d,e){this.a=d
this.b=e},
bRs:function bRs(d){this.a=d},
bRw:function bRw(d,e){this.a=d
this.b=e},
bRr:function bRr(d){this.a=d},
XW:function XW(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[302]
H=c[150]
E=c[69]
F=c[151]
A=a.updateHolder(c[133],A)
D=c[445]
I=c[436]
A.a4x.prototype={
j(d){var x,w,v="ParallelWaitError",u=this.c
if(u==null){u=this.d
x=u<=1
if(x)return v
return"ParallelWaitError("+u+" errors)"}x=this.d
w=x>1
if(w)x="("+x+" errors)"
else x=""
return v+x+": "+B.p(u.a)},
gno(){var x=this.c
x=x==null?null:x.b
return x==null?B.f7.prototype.gno.call(this):x}}
A.NF.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
biA(d){this.a.cJ(new A.bTd(this,d),new A.bTe(this,d),y.d)}}
A.F7.prototype={
gEv(){var x=this.r-this.w
return x<0?0:x}}
A.qJ.prototype={
gbsu(){return this.e==="Pago"},
gpv(d){var x=this.z
return x>0?x:this.f}}
A.lB.prototype={
gaz9(){var x=this.d
return new B.a6(x,new A.bpw(),B.a7(x).i("a6<1>")).d0(0,0,new A.bpx())},
gavM(){return C.e.d0(this.c,0,new A.bpq())},
gaza(){var x=this.d
return new B.a6(x,new A.bpu(),B.a7(x).i("a6<1>")).d0(0,0,new A.bpv())},
gavN(){return C.e.d0(this.c,0,new A.bpp())},
gbvB(){var x=this.d
return new B.a6(x,new A.bps(),B.a7(x).i("a6<1>")).d0(0,0,new A.bpt())},
gavZ(){return C.e.d0(this.e,0,new A.bpr())}}
A.D3.prototype={
R(){return new A.aDS()},
lF(d){return this.e.$0()}}
A.aDS.prototype={
yM(d,e){return this.bcU(d,e)},
bcU(d,e){var x=0,w=B.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$yM=B.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.n(new A.bRp(r,d))
u=4
q=null
x=7
return B.d(A.djN(new B.Y(r.a.lF(0),B.d9("files","")),y.e,y.z),$async$yM)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$yM)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.P(y.q).f.a4(D.bYK)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new A.bRq(r))
x=s.pop()
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$yM,w)},
q(d){var x=this,w=null,v=x.a.d,u=B.lj(22),t=x.a.c,s=x.d
return B.x(w,B.v(B.a([new A.XW(I.O9,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bRu(x,v),w),G.C7,new A.XW(C.va,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bRv(x,v),w),G.C7,new A.XW(C.q4,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bRw(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.i3,w,w,w)}}
A.XW.prototype={
q(d){var x,w,v,u=this,t=null,s=B.a2(14),r=u.f,q=r?t:u.r,p=B.a2(12)
p=B.x(C.H,B.aT(u.c,$.ax,t,t,20),C.r,t,t,new B.Q(C.an,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a1(B.v(B.a([B.f(u.d,t,t,t,t,C.bz,t,t),B.f(u.e,t,t,t,t,C.hm,t,t)],x),C.G,C.h,C.k),1)
v=$.ax
return B.eV(!1,s,!0,new B.P(C.ni,B.I(B.a([p,C.aj,w,r?B.aE(B.Qg(t,v,t,t,t,t,t,2,t,t),20,20):B.aT(C.v4,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(qJ)","S(S,qJ)","F<~>(lB)","S(S,F7)","S(S,Lx)","qJ()"])
A.b4G.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dE(0,new B.Y(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jG(new A.a4x(new B.Y(x,w),t,d,v.d.i("@<0>").b0(v.e).i("a4x<+(1?,2?),+(hL?,hL?)>")))}},
$S:13}
A.bTd.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bs(1)")}}
A.bTe.prototype={
$2(d,e){this.a.c=new B.hL(d,e)
this.b.$1(1)},
$S:22}
A.bTc.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:13}
A.cyF.prototype={
$1(d){return C.l.az(d,1)===0?C.l.a7(d,0):C.l.a7(d,1)},
$S:183}
A.bpw.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bpx.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bpq.prototype={
$2(d,e){return d+e.gEv()},
$S:z+3}
A.bpu.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bpv.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lg(x,w>0?w:x))},
$S:z+1}
A.bpp.prototype={
$2(d,e){var x=e.gEv()
return d+(x+F.lg(x,e.r))},
$S:z+3}
A.bps.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bpt.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lg(x,w>0?w:x)},
$S:z+1}
A.bpr.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cxv.prototype={
$1(d){return d.length!==0},
$S:9}
A.cwS.prototype={
$1(d){var x=J.a4(d),w=y.Y
if(this.a)x=A.cxo(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.h(x,"business_name")
x=J.cS(x==null?"Parceiro":x)}return x},
$S:450}
A.cwT.prototype={
$1(d){var x=d==null?null:J.h(d,"proposals")
y.Y.a(x)
x=x==null?null:J.h(x,"title")
return J.cS(x==null?"":x)},
$S:450}
A.cwR.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a4(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.h(m,"events"),j=y.Y,i=A.cxo(j.a(k))
k=j.a(l?p:J.h(m,"partner_profiles"))
k=k==null?p:J.h(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cS(k)
k=l?p:J.h(m,"booking_number")
k=H.cAT(k,x,l?p:J.h(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bFL.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bFW.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.cSW(n.h(o,"amount"))
s=A.d58(n.h(o,"paid_at"))
r=A.d58(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cS(o==null?"":o)
n=q.e.$1(m)
return new A.qJ(k,w,j,v,u,t,s,r,o,n,A.cSW(l?p:J.h(m,"total_amount")))},
$S:z+5}
A.bRp.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bRq.prototype={
$0(){return this.a.d=null},
$S:0}
A.bRu.prototype={
$0(){return this.a.yM("pdf",new A.bRt(this.b))},
$S:0}
A.bRt.prototype={
$1(d){return this.aC2(d)},
aC2(d){var x=0,w=B.m(y.H),v,u=this,t,s
var $async$$1=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:B.ci("files")
B.ci("files")
x=3
return B.d(E.cHS(d,u.a),$async$$1)
case 3:t=f
B.ci("files")
s=E.cTP(d,"pdf")
B.ci("files")
v=B.YR(t,s,"application/pdf")
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$$1,w)},
$S:z+2}
A.bRv.prototype={
$0(){return this.a.yM("xlsx",new A.bRs(this.b))},
$S:0}
A.bRs.prototype={
$1(d){return this.aC1(d)},
aC1(d){var x=0,w=B.m(y.H),v,u=this,t,s
var $async$$1=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:B.ci("files")
B.ci("files")
t=E.dE6(d,u.a)
B.ci("files")
s=E.cTP(d,"xlsx")
B.ci("files")
v=B.YR(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$$1,w)},
$S:z+2}
A.bRw.prototype={
$0(){return this.a.yM("rec",new A.bRr(this.b))},
$S:0}
A.bRr.prototype={
$1(d){return this.aC0(d)},
aC0(d){var x=0,w=B.m(y.H),v=this,u,t
var $async$$1=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:B.ci("files")
B.ci("files")
x=2
return B.d(E.cHE(d,v.a),$async$$1)
case 2:u=f
B.ci("files")
t=E.cTP(new A.lB("Comprovativos",d.b,d.c,d.d,D.Vt,D.Vu,null),"pdf")
B.ci("files")
x=3
return B.d(B.YR(u,t,"application/pdf"),$async$$1)
case 3:return B.k(null,w)}})
return B.l($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.br,[A.b4G,A.bTd,A.bTc,A.cyF,A.bpw,A.bpu,A.bps,A.cxv,A.cwS,A.cwT,A.bRt,A.bRs,A.bRr])
w(A.a4x,B.f7)
x(B.L,[A.NF,A.F7,A.qJ,A.lB])
x(B.cF,[A.bTe,A.bpx,A.bpq,A.bpv,A.bpp,A.bpt,A.bpr])
x(B.bR,[A.cwR,A.bRp,A.bRq,A.bRu,A.bRv,A.bRw])
w(A.D3,B.E)
w(A.aDS,B.X)
w(A.XW,B.D)})()
B.bz(b.typeUniverse,JSON.parse('{"a4x":{"f7":[]},"D3":{"E":[],"e":[]},"aDS":{"X":["D3"]},"XW":{"D":[],"e":[]}}'))
var y=(function rtii(){var x=B.z
return{w:x("cb<c,c>"),b:x("q<F7>"),P:x("q<qJ>"),s:x("q<c>"),p:x("q<e>"),a:x("q<NF<@>>"),j:x("r<@>"),c:x("a5<c,@>"),f:x("a5<@,@>"),d:x("bs"),e:x("lB"),N:x("c"),U:x("a6<c>"),q:x("dj"),i:x("S"),z:x("@"),Y:x("a5<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Vu=x([],B.z("q<a6A>"))
D.Vt=x([],B.z("q<Lx>"))
D.bHO={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bFf=new B.cb(D.bHO,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bHp={deposit:0,final_payment:1,guest_share:2}
D.bFL=new B.cb(D.bHp,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bHF={paid:0,pending:1,failed:2,refunded:3}
D.bFW=new B.cb(D.bHF,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c7l=new B.C("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bYK=new B.bG(D.c7l,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.y,null)})()};
(a=>{a["Xa2KesqLGzeWHRO8kuwXSI/lDQ0="]=a.current})($__dart_deferred_initializers__);