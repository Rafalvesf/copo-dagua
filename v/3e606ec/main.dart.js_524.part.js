((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dS_(d){var x=B.eL(new B.eA(new B.a6(P.Xy,new A.cOm(d),y.A),new A.cOn(),y.U))
return x},
cOm:function cOm(d){this.a=d},
cOn:function cOn(){},
dHi(){return new A.abc(null)},
aSN:function aSN(d,e){this.a=d
this.b=e},
abc:function abc(d){this.a=d},
aSM:function aSM(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cFU:function cFU(d){this.a=d},
cFI:function cFI(){},
cFJ:function cFJ(){},
cFK:function cFK(){},
cFT:function cFT(){},
cFL:function cFL(d,e){this.a=d
this.b=e},
cFM:function cFM(d){this.a=d},
cFH:function cFH(d){this.a=d},
cFN:function cFN(d){this.a=d},
cFG:function cFG(d){this.a=d},
cFO:function cFO(d,e){this.a=d
this.b=e},
cFP:function cFP(){},
cFQ:function cFQ(){},
cFR:function cFR(d,e){this.a=d
this.b=e},
cFS:function cFS(d,e){this.a=d
this.b=e},
cFF:function cFF(){},
aLU:function aLU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
PJ:function PJ(d){this.a=d},
aLV:function aLV(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ceN:function ceN(d){this.a=d},
ceM:function ceM(d,e){this.a=d
this.b=e},
ceO:function ceO(d){this.a=d},
ceL:function ceL(d,e){this.a=d
this.b=e},
ceP:function ceP(d,e){this.a=d
this.b=e},
ceK:function ceK(d){this.a=d},
ahm:function ahm(d){this.a=d},
cop:function cop(){},
coq:function coq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
coo:function coo(d){this.a=d},
dNh(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dS_(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dkX(d,e,f){var x,w=B.dn(e,0,null)
if(w.gdh(w)==="/partners"){x=w.ge7().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ag("/partners",new Q.Bb(x,!1),y.X)
return}B.ad(d).ag(e,null,y.X)},
R7(d,e,f){return A.dV_(d,e,f)},
dV_(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$R7=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uS().gaZ(),y.I)
if(!f.ax)j.Ok(f.a)
q=f.r
x=q==="parceiros"&&C.f.b0(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cE(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aY5(s,p),$async$R7)
case 11:r=h
if(d.e!=null){p=r.a
B.ad(d).ag("/chat/"+p,r,y.X)}x=1
break
u=2
x=10
break
case 8:u=7
i=t.pop()
x=10
break
case 7:x=2
break
case 10:case 6:case 4:p=f.ay
x=q==="pagamentos"&&p!=null?12:13
break
case 12:x=d.e!=null?14:15
break
case 14:x=16
return B.d(B.uK(d,e,p,null,null,null),$async$R7)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dvc().gd0(),y.e),$async$R7)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dNh(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.aae||l==null?18:19
break
case 18:x=20
return B.d(B.bK(null,new A.cSD(f,l),!1,d,!0,!1,null,y.N),$async$R7)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fv(f.a),$async$R7)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c1(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dkX(d,l,m)
case 22:x=1
break
case 19:if(q===C.aad)j.Xd(f.a)
A.dkX(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$R7,w)},
d02:function d02(){},
cSD:function cSD(d,e){this.a=d
this.b=e},
cSA:function cSA(d){this.a=d},
cSB:function cSB(d){this.a=d},
cSC:function cSC(d){this.a=d},
aY5(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aY5=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).eh(0),$async$aY5)
case 3:u=g
p=J.a7(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pd(d,t),$async$aY5)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eH(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iF)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aY5,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[142]
K=c[247]
L=c[168]
E=c[153]
F=c[177]
H=c[159]
M=c[331]
N=c[120]
O=c[112]
P=c[262]
Q=c[135]
I=c[83]
R=c[235]
A=a.updateHolder(c[53],A)
D=c[408]
A.aSN.prototype={
J(){return"_TasksTab."+this.b}}
A.abc.prototype={
R(){return new A.aSM(D.AU)}}
A.aSM.prototype={
af(){this.ar()
B.k0(new A.cFU(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.uS(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cFI(),a1))
C.e.c5(e,new A.cFJ())
x=f.b
w=x.length+new B.a6(d,new A.cFK(),a1).gA(0)
v=w+e.length
u=new A.cFT()
t=y.p
s=B.a([new B.tB(new A.cFL(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.F2(B.a([new F.id("Por fazer",r===D.AU,w,new A.cFM(h),g),new F.id("Feito",r===D.adN,e.length,new A.cFN(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pG(s,g),D.aIz,r,B.Lb(g,g,"O vosso plano",C.lb,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AU){e=B.a([D.cs_,D.aIb],t)
if(x.length===0)e.push(D.aI1)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.J)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.aaf?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ew(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Y(k,", ")
i=n.ax?g:D.aIo
s.push(new B.k3(D.aI_,n.e,k,i,!0,new A.cFO(h,n),!1,g))}e.push(B.ha(s,0))}e.push(D.aIa)
e.push(D.bLV)
x=B.a([],t)
if(!new B.a6(d,new A.cFP(),a1).gW(0).q())x.push(D.aI2)
else for(d=C.e.gW(d),a0=new B.eG(d,new A.cFQ(),a0.i("eG<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.k3(new I.La(!1,!1,new A.cFR(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.ha(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aI7)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.k3(R.Qu,n.e,new A.cFS(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aI9,B.ha(d,0)],t))}return B.cC(g,C.cT,B.lo(D.bXV,40,q,g,!0,!1),!0,g)},
LQ(d,e){return this.bkY(d,e)},
bkY(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LQ=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bK(null,new A.cFF(),!1,d,!0,!0,null,y.g),$async$LQ)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uS().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Nd(q.d,s,r,t),$async$LQ)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LQ,w)}}
A.aLU.prototype={}
A.PJ.prototype={
R(){var x=$.ac()
return new A.aLV(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aLV.prototype={
m(){var x=this.d,w=$.ac()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aO(d,w,y.w).w
return B.dX(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,H.zR(x.d,x.w,"T\xedtulo"),C.V,H.zR(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.dbp("Prazo (opcional)",new A.ceN(x),x.f),C.aE,new O.a2y(x.r,new A.ceO(x),w),C.a_,new B.hb("Adicionar",new A.ceP(x,d),!1,w)],y.p),C.B,C.h,C.I),C.x,w,new B.Y(20,20,20,v.f.d+20),w,C.av)}}
A.ahm.prototype={
M1(d,e,f,g){return this.bbT(0,e,f,g)},
bbT(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$M1=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d0k(g.a)
x=3
return B.d(f.a_(0,$.uQ().$1(g.a).gd0(),y.B),$async$M1)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Vs(e,u,!1),$async$M1)
case 4:case 1:return B.l(v,w)}})
return B.m($async$M1,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cD($.cE(),new A.cop(),y.v,r),r)
r=e.F($.d1i().$1(new B.ZZ(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dw(x))return C.a8
r=B.a([],y.G)
for(w=J.c0(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uQ().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.D8,B.w(B.a([D.bLw,D.bLx,G.d3U(K.yd,s,v,s,new A.coq(this,d,e,x),r,C.v)],y.p),C.B,C.h,C.j),s)}}
var z=a.updateTypes(["PJ(K)","B(nM)"])
A.cOm.prototype={
$1(d){return d.a===this.a},
$S:97}
A.cOn.prototype={
$1(d){return d.b},
$S:1581}
A.cFU.prototype={
$0(){return this.a.gP().a_(0,$.uS().gaZ(),y.I).m2()},
$S:1}
A.cFI.prototype={
$1(d){return d.x===C.IT},
$S:102}
A.cFJ.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bp(0,x==null?d.ch:x)},
$S:316}
A.cFK.prototype={
$1(d){return d.x===C.ly},
$S:102}
A.cFT.prototype={
$1(d){return C.f.aP(C.k.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.k.k(B.ak(d)),2,"0")},
$S:202}
A.cFL.prototype={
$0(){var x=this.a
return x.LQ(this.b,x.gP())},
$S:0}
A.cFM.prototype={
$0(){var x=this.a
return x.p(new A.cFH(x))},
$S:0}
A.cFH.prototype={
$0(){return this.a.w=D.AU},
$S:0}
A.cFN.prototype={
$0(){var x=this.a
return x.p(new A.cFG(x))},
$S:0}
A.cFG.prototype={
$0(){return this.a.w=D.adN},
$S:0}
A.cFO.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.R7(w,x.gP(),this.b)},
$S:0}
A.cFP.prototype={
$1(d){return d.x===C.ly},
$S:102}
A.cFQ.prototype={
$1(d){return d.x===C.ly},
$S:102}
A.cFR.prototype={
$0(){return this.a.gP().a_(0,$.uS().gaZ(),y.I).Fv(this.b.a)},
$S:0}
A.cFS.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cFF.prototype={
$1(d){return D.crK},
$S:z+0}
A.ceN.prototype={
$1(d){var x=this.a
return x.p(new A.ceM(x,d))},
$S:506}
A.ceM.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ceO.prototype={
$1(d){var x=this.a
return x.p(new A.ceL(x,d))},
$S:80}
A.ceL.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ceP.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ceK(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aLU(w,v,u.f,u.r))},
$S:0}
A.ceK.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cop.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:45}
A.coq.prototype={
$1(d){var x=this
return x.a.M1(0,x.b,x.c,J.d1K(x.d,new A.coo(d)))},
$S:272}
A.coo.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d02.prototype={
$1(d){return this.aIF(d)},
aIF(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cD(0),$async$$1)
case 7:s=f
r=B.H(y.N,y.c)
for(p=J.ag(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a_(J.i(o.a(q),"id")),B.dHh(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHT
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1582}
A.cSD.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.abm,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.f(C.f.B(w),x,x,x,x,D.c8a,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.Ep(D.aEJ,D.cjR,new A.cSA(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ap(B.hA(M.abN,new A.cSB(d),x),x)],v))
u.push(C.an)
u.push(new B.ap(B.cW(C.nb,x,x,new A.cSC(d),x,x),x))
return B.bL(!0,new B.N(C.Oj,B.w(u,C.B,C.h,C.I),x),x,C.a3,!0)},
$S:32}
A.cSA.prototype={
$0(){return B.ao(this.a,!1).an("done")},
$S:0}
A.cSB.prototype={
$0(){return B.ao(this.a,!1).an("open")},
$S:0}
A.cSC.prototype={
$0(){return B.ao(this.a,!1).bt()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bA,[A.cOm,A.cOn,A.cFI,A.cFK,A.cFT,A.cFP,A.cFQ,A.cFF,A.ceN,A.ceO,A.cop,A.coq,A.coo,A.d02,A.cSD])
w(A.aSN,B.fs)
w(A.abc,B.dI)
w(A.aSM,B.dB)
x(B.bQ,[A.cFU,A.cFL,A.cFM,A.cFH,A.cFN,A.cFG,A.cFO,A.cFR,A.cFS,A.ceM,A.ceL,A.ceP,A.ceK,A.cSA,A.cSB,A.cSC])
w(A.cFJ,B.cB)
w(A.aLU,B.P)
w(A.PJ,B.I)
w(A.aLV,B.Z)
w(A.ahm,B.eT)})()
B.bC(b.typeUniverse,JSON.parse('{"abc":{"I":[],"e":[],"h":[]},"PJ":{"I":[],"e":[],"h":[]},"aSM":{"Z":["abc"]},"aLV":{"Z":["PJ"]},"ahm":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.D
return{F:x("au<t<nM>?>"),D:x("au<dV?>"),R:x("eH"),v:x("eJ"),Z:x("pv"),e:x("E<a5<c,C5>>"),B:x("E<dV?>"),E:x("r<id>"),G:x("r<dV>"),s:x("r<c>"),p:x("r<e>"),r:x("a5<c,C5>"),P:x("a5<c,@>"),U:x("eA<+(c,c),c>"),w:x("dE"),N:x("c"),I:x("q3"),z:x("C4"),c:x("C5"),A:x("a6<+(c,c)>"),g:x("aLU"),q:x("di"),h:x("a5<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEJ=new B.aY(C.cv,null,null,null,null,null)
D.aI_=new I.La(!1,!1,null,null)
D.aI6=new B.k3(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.beJ=x([D.aI6],y.p)
D.aI1=new B.Uz(D.beJ,0,null)
D.aI2=new B.k3(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aI7=new B.k3(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aI9=new E.F3("Feito",null)
D.aIa=new E.F3("As vossas tarefas",null)
D.aIb=new E.F3("Pr\xf3ximas tarefas",null)
D.aIo=new B.eE("Nova",C.e_,null)
D.aIz=new B.k5("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHT=new B.c3(C.cx,[],B.D("c3<c,C5>"))
D.bLw=new B.N(C.bL,C.abw,null)
D.aug=new B.Y(20,2,20,10)
D.caZ=new B.C("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bLx=new B.N(D.aug,D.caZ,null)
D.cfc=new B.C("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bLV=new B.N(C.kQ,D.cfc,null)
D.cnm=B.ca("ahm")
D.bXV=new B.ff([D.cnm],B.D("ff<lz>"))
D.c8a=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjR=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.crK=new A.PJ(null)
D.cs_=new A.ahm(null)
D.AU=new A.aSN(0,"todo")
D.adN=new A.aSN(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e91","dvc",()=>B.ei(new A.d02(),null,!1,null,null,y.r))})()};
(a=>{a["3eEefpDT0TKmKuD9PF4awAmW6h4="]=a.current})($__dart_deferred_initializers__);