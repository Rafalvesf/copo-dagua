((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dRK(d){var x=B.eK(new B.ez(new B.a6(P.XA,new A.cO4(d),y.A),new A.cO5(),y.U))
return x},
cO4:function cO4(d){this.a=d},
cO5:function cO5(){},
dH1(){return new A.abb(null)},
aSM:function aSM(d,e){this.a=d
this.b=e},
abb:function abb(d){this.a=d},
aSL:function aSL(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cFO:function cFO(d){this.a=d},
cFC:function cFC(){},
cFD:function cFD(){},
cFE:function cFE(){},
cFN:function cFN(){},
cFF:function cFF(d,e){this.a=d
this.b=e},
cFG:function cFG(d){this.a=d},
cFB:function cFB(d){this.a=d},
cFH:function cFH(d){this.a=d},
cFA:function cFA(d){this.a=d},
cFI:function cFI(d,e){this.a=d
this.b=e},
cFJ:function cFJ(){},
cFK:function cFK(){},
cFL:function cFL(d,e){this.a=d
this.b=e},
cFM:function cFM(d,e){this.a=d
this.b=e},
cFz:function cFz(){},
aLX:function aLX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
PH:function PH(d){this.a=d},
aLY:function aLY(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ceR:function ceR(d){this.a=d},
ceQ:function ceQ(d,e){this.a=d
this.b=e},
ceS:function ceS(d){this.a=d},
ceP:function ceP(d,e){this.a=d
this.b=e},
ceT:function ceT(d,e){this.a=d
this.b=e},
ceO:function ceO(d){this.a=d},
ahm:function ahm(d){this.a=d},
cod:function cod(){},
coe:function coe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
coc:function coc(d){this.a=d},
dN0(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dRK(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dkH(d,e,f){var x,w=B.dn(e,0,null)
if(w.gdh(w)==="/partners"){x=w.ge7().h(0,"category")
if(x==null)x=f==null?null:f.w
B.af(d).ai("/partners",new Q.Bd(x,!1),y.X)
return}B.af(d).ai(e,null,y.X)},
R6(d,e,f){return A.dUK(d,e,f)},
dUK(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$R6=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uS().gaZ(),y.I)
if(!f.ax)j.Ol(f.a)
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
return B.d(A.aY2(s,p),$async$R6)
case 11:r=h
if(d.e!=null){p=r.a
B.af(d).ai("/chat/"+p,r,y.X)}x=1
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
return B.d(B.uK(d,e,p,null,null,null),$async$R6)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.duW().gd0(),y.e),$async$R6)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dN0(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.aah||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cSl(f,l),!1,d,!0,!1,null,y.N),$async$R6)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fw(f.a),$async$R6)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dkH(d,l,m)
case 22:x=1
break
case 19:if(q===C.aag)j.Xf(f.a)
A.dkH(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$R6,w)},
d_M:function d_M(){},
cSl:function cSl(d,e){this.a=d
this.b=e},
cSi:function cSi(d){this.a=d},
cSj:function cSj(d){this.a=d},
cSk:function cSk(d){this.a=d},
aY2(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aY2=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).eh(0),$async$aY2)
case 3:u=g
p=J.a7(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pf(d,t),$async$aY2)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eG(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iD)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aY2,w)}},D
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
A.aSM.prototype={
J(){return"_TasksTab."+this.b}}
A.abb.prototype={
P(){return new A.aSL(D.AV)}}
A.aSL.prototype={
af(){this.ar()
B.k2(new A.cFO(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uS(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.m(e,new B.a6(d,new A.cFC(),a1))
C.e.ci(e,new A.cFD())
x=f.b
w=x.length+new B.a6(d,new A.cFE(),a1).gA(0)
v=w+e.length
u=new A.cFN()
t=y.p
s=B.a([new B.tD(new A.cFF(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.F0(B.a([new F.ic("Por fazer",r===D.AV,w,new A.cFG(h),g),new F.ic("Feito",r===D.adQ,e.length,new A.cFH(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pG(s,g),D.aIx,r,B.L9(g,g,"O vosso plano",C.lc,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AV){e=B.a([D.crR,D.aI9],t)
if(x.length===0)e.push(D.aI_)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.J)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.aai?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ev(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aIm
s.push(new B.k6(D.aHY,n.e,k,i,!0,new A.cFI(h,n),!1,g))}e.push(B.h9(s,0))}e.push(D.aI8)
e.push(D.bLV)
x=B.a([],t)
if(!new B.a6(d,new A.cFJ(),a1).gW(0).q())x.push(D.aI0)
else for(d=C.e.gW(d),a0=new B.eF(d,new A.cFK(),a0.i("eF<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.k6(new I.L8(!1,!1,new A.cFL(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.h9(x,0))
C.e.m(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aI5)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.k6(R.Qv,n.e,new A.cFM(n,u).$0(),g,!1,g,!0,g))}C.e.m(q,B.a([D.aI7,B.h9(d,0)],t))}return B.cr(g,C.cB,B.k5(D.bXS,40,q,g,!0,!1),!0,g)},
LR(d,e){return this.bkZ(d,e)},
bkZ(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LR=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cFz(),!1,d,!0,!0,null,y.g),$async$LR)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uS().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Ne(q.d,s,r,t),$async$LR)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LR,w)}}
A.aLX.prototype={}
A.PH.prototype={
P(){var x=$.ab()
return new A.aLY(new B.aK(C.at,x),new B.aK(C.at,x))}}
A.aLY.prototype={
n(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aO(d,w,y.w).w
return B.e3(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,H.zT(x.d,x.w,"T\xedtulo"),C.T,H.zT(x.e,w,"Descri\xe7\xe3o (opcional)"),C.T,N.dba("Prazo (opcional)",new A.ceR(x),x.f),C.aE,new O.a2x(x.r,new A.ceS(x),w),C.a_,new B.ha("Adicionar",new A.ceT(x,d),!1,w)],y.p),C.C,C.h,C.I),C.x,w,new B.Y(20,20,20,v.f.d+20),w,C.aw)}}
A.ahm.prototype={
M2(d,e,f,g){return this.bbU(0,e,f,g)},
bbU(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$M2=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d03(g.a)
x=3
return B.d(f.a_(0,$.uQ().$1(g.a).gd0(),y.B),$async$M2)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Vq(e,u,!1),$async$M2)
case 4:case 1:return B.l(v,w)}})
return B.m($async$M2,w)},
ba(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cD($.cE(),new A.cod(),y.v,r),r)
r=e.F($.d11().$1(new B.ZY(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dA(x))return C.a8
r=B.a([],y.G)
for(w=J.c1(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uQ().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.Db,B.w(B.a([D.bLv,D.bLw,G.d3E(K.yf,s,v,s,new A.coe(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.j),s)}}
var z=a.updateTypes(["PH(K)","B(nM)"])
A.cO4.prototype={
$1(d){return d.a===this.a},
$S:93}
A.cO5.prototype={
$1(d){return d.b},
$S:1577}
A.cFO.prototype={
$0(){return this.a.gR().a_(0,$.uS().gaZ(),y.I).m2()},
$S:1}
A.cFC.prototype={
$1(d){return d.x===C.IT},
$S:106}
A.cFD.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bv(0,x==null?d.ch:x)},
$S:312}
A.cFE.prototype={
$1(d){return d.x===C.lx},
$S:106}
A.cFN.prototype={
$1(d){return C.f.aP(C.k.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.k.k(B.aj(d)),2,"0")},
$S:198}
A.cFF.prototype={
$0(){var x=this.a
return x.LR(this.b,x.gR())},
$S:0}
A.cFG.prototype={
$0(){var x=this.a
return x.p(new A.cFB(x))},
$S:0}
A.cFB.prototype={
$0(){return this.a.w=D.AV},
$S:0}
A.cFH.prototype={
$0(){var x=this.a
return x.p(new A.cFA(x))},
$S:0}
A.cFA.prototype={
$0(){return this.a.w=D.adQ},
$S:0}
A.cFI.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.R6(w,x.gR(),this.b)},
$S:0}
A.cFJ.prototype={
$1(d){return d.x===C.lx},
$S:106}
A.cFK.prototype={
$1(d){return d.x===C.lx},
$S:106}
A.cFL.prototype={
$0(){return this.a.gR().a_(0,$.uS().gaZ(),y.I).Fw(this.b.a)},
$S:0}
A.cFM.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cFz.prototype={
$1(d){return D.crC},
$S:z+0}
A.ceR.prototype={
$1(d){var x=this.a
return x.p(new A.ceQ(x,d))},
$S:300}
A.ceQ.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ceS.prototype={
$1(d){var x=this.a
return x.p(new A.ceP(x,d))},
$S:83}
A.ceP.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ceT.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ceO(u))
if(u.w!=null)return
x=B.al(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aLX(w,v,u.f,u.r))},
$S:0}
A.ceO.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cod.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:44}
A.coe.prototype={
$1(d){var x=this
return x.a.M2(0,x.b,x.c,J.d1t(x.d,new A.coc(d)))},
$S:268}
A.coc.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d_M.prototype={
$1(d){return this.aIG(d)},
aIG(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cD(0),$async$$1)
case 7:s=f
r=B.H(y.N,y.c)
for(p=J.ag(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a_(J.i(o.a(q),"id")),B.dH0(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHS
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1578}
A.cSl.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.abn,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.m(u,B.a([C.M,B.f(C.f.B(w),x,x,x,x,D.c87,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.Ap(D.aEH,D.cjJ,new A.cSi(d),x),x))
if(this.b!=null)C.e.m(u,B.a([C.M,new B.ap(B.hA(M.abO,new A.cSj(d),x),x)],v))
u.push(C.ao)
u.push(new B.ap(B.cW(C.nb,x,x,new A.cSk(d),x,x),x))
return B.bJ(!0,new B.N(C.Om,B.w(u,C.C,C.h,C.I),x),x,C.a3,!0)},
$S:30}
A.cSi.prototype={
$0(){return B.al(this.a,!1).an("done")},
$S:0}
A.cSj.prototype={
$0(){return B.al(this.a,!1).an("open")},
$S:0}
A.cSk.prototype={
$0(){return B.al(this.a,!1).bs()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cO4,A.cO5,A.cFC,A.cFE,A.cFN,A.cFJ,A.cFK,A.cFz,A.ceR,A.ceS,A.cod,A.coe,A.coc,A.d_M,A.cSl])
w(A.aSM,B.fn)
w(A.abb,B.dI)
w(A.aSL,B.dB)
x(B.bQ,[A.cFO,A.cFF,A.cFG,A.cFB,A.cFH,A.cFA,A.cFI,A.cFL,A.cFM,A.ceQ,A.ceP,A.ceT,A.ceO,A.cSi,A.cSj,A.cSk])
w(A.cFD,B.cy)
w(A.aLX,B.O)
w(A.PH,B.I)
w(A.aLY,B.Z)
w(A.ahm,B.eT)})()
B.bD(b.typeUniverse,JSON.parse('{"abb":{"I":[],"e":[],"h":[]},"PH":{"I":[],"e":[],"h":[]},"aSL":{"Z":["abb"]},"aLY":{"Z":["PH"]},"ahm":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.D
return{F:x("av<t<nM>?>"),D:x("av<dW?>"),R:x("eG"),v:x("eI"),Z:x("pv"),e:x("E<a4<c,C5>>"),B:x("E<dW?>"),E:x("r<ic>"),G:x("r<dW>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,C5>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dK"),N:x("c"),I:x("q3"),z:x("C4"),c:x("C5"),A:x("a6<+(c,c)>"),g:x("aLX"),q:x("di"),h:x("a4<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEH=new B.aY(C.cv,null,null,null,null,null)
D.aHY=new I.L8(!1,!1,null,null)
D.aI4=new B.k6(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.beI=x([D.aI4],y.p)
D.aI_=new B.Ux(D.beI,0,null)
D.aI0=new B.k6(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aI5=new B.k6(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aI7=new E.F1("Feito",null)
D.aI8=new E.F1("As vossas tarefas",null)
D.aI9=new E.F1("Pr\xf3ximas tarefas",null)
D.aIm=new B.eD("Nova",C.dZ,null)
D.aIx=new B.jN("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHS=new B.c3(C.cx,[],B.D("c3<c,C5>"))
D.bLv=new B.N(C.bL,C.abx,null)
D.aue=new B.Y(20,2,20,10)
D.caU=new B.C("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bLw=new B.N(D.aue,D.caU,null)
D.cf7=new B.C("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bLV=new B.N(C.kS,D.cf7,null)
D.cne=B.cb("ahm")
D.bXS=new B.ff([D.cne],B.D("ff<ly>"))
D.c87=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjJ=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.crC=new A.PH(null)
D.crR=new A.ahm(null)
D.AV=new A.aSM(0,"todo")
D.adQ=new A.aSM(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8L","duW",()=>B.ei(new A.d_M(),null,!1,null,null,y.r))})()};
(a=>{a["IDbHerxt/FvRbkJaZF6EUxRKu4Q="]=a.current})($__dart_deferred_initializers__);