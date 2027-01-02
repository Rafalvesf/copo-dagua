((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dS1(d){var x=B.eL(new B.eA(new B.a6(P.XA,new A.cOl(d),y.A),new A.cOm(),y.U))
return x},
cOl:function cOl(d){this.a=d},
cOm:function cOm(){},
dHi(){return new A.abb(null)},
aSN:function aSN(d,e){this.a=d
this.b=e},
abb:function abb(d){this.a=d},
aSM:function aSM(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cFT:function cFT(d){this.a=d},
cFH:function cFH(){},
cFI:function cFI(){},
cFJ:function cFJ(){},
cFS:function cFS(){},
cFK:function cFK(d,e){this.a=d
this.b=e},
cFL:function cFL(d){this.a=d},
cFG:function cFG(d){this.a=d},
cFM:function cFM(d){this.a=d},
cFF:function cFF(d){this.a=d},
cFN:function cFN(d,e){this.a=d
this.b=e},
cFO:function cFO(){},
cFP:function cFP(){},
cFQ:function cFQ(d,e){this.a=d
this.b=e},
cFR:function cFR(d,e){this.a=d
this.b=e},
cFE:function cFE(){},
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
ceM:function ceM(d){this.a=d},
ceL:function ceL(d,e){this.a=d
this.b=e},
ceN:function ceN(d){this.a=d},
ceK:function ceK(d,e){this.a=d
this.b=e},
ceO:function ceO(d,e){this.a=d
this.b=e},
ceJ:function ceJ(d){this.a=d},
ahl:function ahl(d){this.a=d},
coo:function coo(){},
cop:function cop(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
con:function con(d){this.a=d},
dNh(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dS1(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dkX(d,e,f){var x,w=B.dn(e,0,null)
if(w.gdh(w)==="/partners"){x=w.ge7().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ag("/partners",new Q.Bc(x,!1),y.X)
return}B.ad(d).ag(e,null,y.X)},
R7(d,e,f){return A.dV1(d,e,f)},
dV1(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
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
x=q===C.aag||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cSC(f,l),!1,d,!0,!1,null,y.N),$async$R7)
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
case 19:if(q===C.aaf)j.Xd(f.a)
A.dkX(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$R7,w)},
d01:function d01(){},
cSC:function cSC(d,e){this.a=d
this.b=e},
cSz:function cSz(d){this.a=d},
cSA:function cSA(d){this.a=d},
cSB:function cSB(d){this.a=d},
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
return B.d(B.pe(d,t),$async$aY5)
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
G=c[141]
K=c[246]
L=c[167]
E=c[152]
F=c[176]
H=c[158]
M=c[330]
N=c[119]
O=c[111]
P=c[261]
Q=c[134]
I=c[83]
R=c[234]
A=a.updateHolder(c[53],A)
D=c[407]
A.aSN.prototype={
J(){return"_TasksTab."+this.b}}
A.abb.prototype={
R(){return new A.aSM(D.AV)}}
A.aSM.prototype={
af(){this.ar()
B.k0(new A.cFT(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.uS(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cFH(),a1))
C.e.c5(e,new A.cFI())
x=f.b
w=x.length+new B.a6(d,new A.cFJ(),a1).gA(0)
v=w+e.length
u=new A.cFS()
t=y.p
s=B.a([new B.tC(new A.cFK(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.F2(B.a([new F.id("Por fazer",r===D.AV,w,new A.cFL(h),g),new F.id("Feito",r===D.adQ,e.length,new A.cFM(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pH(s,g),D.aIA,r,B.Lb(g,g,"O vosso plano",C.lb,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AV){e=B.a([D.crZ,D.aIc],t)
if(x.length===0)e.push(D.aI2)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.J)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.aah?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ew(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Y(k,", ")
i=n.ax?g:D.aIp
s.push(new B.k3(D.aI0,n.e,k,i,!0,new A.cFN(h,n),!1,g))}e.push(B.ha(s,0))}e.push(D.aIb)
e.push(D.bLW)
x=B.a([],t)
if(!new B.a6(d,new A.cFO(),a1).gW(0).q())x.push(D.aI3)
else for(d=C.e.gW(d),a0=new B.eG(d,new A.cFP(),a0.i("eG<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.k3(new I.La(!1,!1,new A.cFQ(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.ha(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aI8)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.k3(R.Qw,n.e,new A.cFR(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aIa,B.ha(d,0)],t))}return B.cs(g,C.cG,B.ky(D.bXW,40,q,g,!0,!1),!0,g)},
LQ(d,e){return this.bkY(d,e)},
bkY(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LQ=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cFE(),!1,d,!0,!0,null,y.g),$async$LQ)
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
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.e3(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,H.zT(x.d,x.w,"T\xedtulo"),C.V,H.zT(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.dbp("Prazo (opcional)",new A.ceM(x),x.f),C.aE,new O.a2w(x.r,new A.ceN(x),w),C.a_,new B.hb("Adicionar",new A.ceO(x,d),!1,w)],y.p),C.C,C.h,C.I),C.x,w,new B.Y(20,20,20,v.f.d+20),w,C.aw)}}
A.ahl.prototype={
M1(d,e,f,g){return this.bbT(0,e,f,g)},
bbT(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$M1=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d0j(g.a)
x=3
return B.d(f.a_(0,$.uQ().$1(g.a).gd0(),y.B),$async$M1)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Vr(e,u,!1),$async$M1)
case 4:case 1:return B.l(v,w)}})
return B.m($async$M1,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cD($.cE(),new A.coo(),y.v,r),r)
r=e.F($.d1h().$1(new B.ZY(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dw(x))return C.a8
r=B.a([],y.G)
for(w=J.c0(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uQ().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.D8,B.w(B.a([D.bLx,D.bLy,G.d3U(K.ye,s,v,s,new A.cop(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.j),s)}}
var z=a.updateTypes(["PJ(K)","B(nM)"])
A.cOl.prototype={
$1(d){return d.a===this.a},
$S:97}
A.cOm.prototype={
$1(d){return d.b},
$S:1581}
A.cFT.prototype={
$0(){return this.a.gP().a_(0,$.uS().gaZ(),y.I).m2()},
$S:1}
A.cFH.prototype={
$1(d){return d.x===C.IT},
$S:101}
A.cFI.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bp(0,x==null?d.ch:x)},
$S:315}
A.cFJ.prototype={
$1(d){return d.x===C.ly},
$S:101}
A.cFS.prototype={
$1(d){return C.f.aP(C.k.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.k.k(B.ak(d)),2,"0")},
$S:197}
A.cFK.prototype={
$0(){var x=this.a
return x.LQ(this.b,x.gP())},
$S:0}
A.cFL.prototype={
$0(){var x=this.a
return x.p(new A.cFG(x))},
$S:0}
A.cFG.prototype={
$0(){return this.a.w=D.AV},
$S:0}
A.cFM.prototype={
$0(){var x=this.a
return x.p(new A.cFF(x))},
$S:0}
A.cFF.prototype={
$0(){return this.a.w=D.adQ},
$S:0}
A.cFN.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.R7(w,x.gP(),this.b)},
$S:0}
A.cFO.prototype={
$1(d){return d.x===C.ly},
$S:101}
A.cFP.prototype={
$1(d){return d.x===C.ly},
$S:101}
A.cFQ.prototype={
$0(){return this.a.gP().a_(0,$.uS().gaZ(),y.I).Fv(this.b.a)},
$S:0}
A.cFR.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cFE.prototype={
$1(d){return D.crJ},
$S:z+0}
A.ceM.prototype={
$1(d){var x=this.a
return x.p(new A.ceL(x,d))},
$S:505}
A.ceL.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ceN.prototype={
$1(d){var x=this.a
return x.p(new A.ceK(x,d))},
$S:80}
A.ceK.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ceO.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ceJ(u))
if(u.w!=null)return
x=B.an(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aLU(w,v,u.f,u.r))},
$S:0}
A.ceJ.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.coo.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:45}
A.cop.prototype={
$1(d){var x=this
return x.a.M1(0,x.b,x.c,J.d1J(x.d,new A.con(d)))},
$S:272}
A.con.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d01.prototype={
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
v=D.bHU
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
A.cSC.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.abo,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.f(C.f.B(w),x,x,x,x,D.c8b,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.Ep(D.aEK,D.cjQ,new A.cSz(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ap(B.hA(M.abP,new A.cSA(d),x),x)],v))
u.push(C.ao)
u.push(new B.ap(B.cW(C.nb,x,x,new A.cSB(d),x,x),x))
return B.bK(!0,new B.N(C.Ol,B.w(u,C.C,C.h,C.I),x),x,C.a3,!0)},
$S:32}
A.cSz.prototype={
$0(){return B.an(this.a,!1).an("done")},
$S:0}
A.cSA.prototype={
$0(){return B.an(this.a,!1).an("open")},
$S:0}
A.cSB.prototype={
$0(){return B.an(this.a,!1).bt()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bA,[A.cOl,A.cOm,A.cFH,A.cFJ,A.cFS,A.cFO,A.cFP,A.cFE,A.ceM,A.ceN,A.coo,A.cop,A.con,A.d01,A.cSC])
w(A.aSN,B.fs)
w(A.abb,B.dH)
w(A.aSM,B.dB)
x(B.bQ,[A.cFT,A.cFK,A.cFL,A.cFG,A.cFM,A.cFF,A.cFN,A.cFQ,A.cFR,A.ceL,A.ceK,A.ceO,A.ceJ,A.cSz,A.cSA,A.cSB])
w(A.cFI,B.cC)
w(A.aLU,B.P)
w(A.PJ,B.I)
w(A.aLV,B.Z)
w(A.ahl,B.eT)})()
B.bD(b.typeUniverse,JSON.parse('{"abb":{"I":[],"e":[],"h":[]},"PJ":{"I":[],"e":[],"h":[]},"aSM":{"Z":["abb"]},"aLV":{"Z":["PJ"]},"ahl":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.D
return{F:x("au<t<nM>?>"),D:x("au<dV?>"),R:x("eH"),v:x("eJ"),Z:x("pw"),e:x("E<a5<c,C5>>"),B:x("E<dV?>"),E:x("r<id>"),G:x("r<dV>"),s:x("r<c>"),p:x("r<e>"),r:x("a5<c,C5>"),P:x("a5<c,@>"),U:x("eA<+(c,c),c>"),w:x("dJ"),N:x("c"),I:x("q4"),z:x("C4"),c:x("C5"),A:x("a6<+(c,c)>"),g:x("aLU"),q:x("di"),h:x("a5<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEK=new B.aY(C.cv,null,null,null,null,null)
D.aI0=new I.La(!1,!1,null,null)
D.aI7=new B.k3(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.beK=x([D.aI7],y.p)
D.aI2=new B.Uy(D.beK,0,null)
D.aI3=new B.k3(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aI8=new B.k3(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aIa=new E.F3("Feito",null)
D.aIb=new E.F3("As vossas tarefas",null)
D.aIc=new E.F3("Pr\xf3ximas tarefas",null)
D.aIp=new B.eE("Nova",C.e0,null)
D.aIA=new B.k5("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHU=new B.c3(C.cx,[],B.D("c3<c,C5>"))
D.bLx=new B.N(C.bL,C.aby,null)
D.auh=new B.Y(20,2,20,10)
D.cb_=new B.C("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bLy=new B.N(D.auh,D.cb_,null)
D.cfc=new B.C("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bLW=new B.N(C.kQ,D.cfc,null)
D.cnl=B.ca("ahl")
D.bXW=new B.ff([D.cnl],B.D("ff<lz>"))
D.c8b=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjQ=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.crJ=new A.PJ(null)
D.crZ=new A.ahl(null)
D.AV=new A.aSN(0,"todo")
D.adQ=new A.aSN(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e93","dvc",()=>B.ej(new A.d01(),null,!1,null,null,y.r))})()};
(a=>{a["tjIMOp5k1pLBBo7addKwalH6gM4="]=a.current})($__dart_deferred_initializers__);