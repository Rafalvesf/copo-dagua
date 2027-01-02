((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dRQ(d){var x=B.eK(new B.ez(new B.a6(P.XA,new A.cO6(d),y.A),new A.cO7(),y.U))
return x},
cO6:function cO6(d){this.a=d},
cO7:function cO7(){},
dH7(){return new A.abc(null)},
aSN:function aSN(d,e){this.a=d
this.b=e},
abc:function abc(d){this.a=d},
aSM:function aSM(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cFQ:function cFQ(d){this.a=d},
cFE:function cFE(){},
cFF:function cFF(){},
cFG:function cFG(){},
cFP:function cFP(){},
cFH:function cFH(d,e){this.a=d
this.b=e},
cFI:function cFI(d){this.a=d},
cFD:function cFD(d){this.a=d},
cFJ:function cFJ(d){this.a=d},
cFC:function cFC(d){this.a=d},
cFK:function cFK(d,e){this.a=d
this.b=e},
cFL:function cFL(){},
cFM:function cFM(){},
cFN:function cFN(d,e){this.a=d
this.b=e},
cFO:function cFO(d,e){this.a=d
this.b=e},
cFB:function cFB(){},
aLY:function aLY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
PI:function PI(d){this.a=d},
aLZ:function aLZ(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ceT:function ceT(d){this.a=d},
ceS:function ceS(d,e){this.a=d
this.b=e},
ceU:function ceU(d){this.a=d},
ceR:function ceR(d,e){this.a=d
this.b=e},
ceV:function ceV(d,e){this.a=d
this.b=e},
ceQ:function ceQ(d){this.a=d},
ahn:function ahn(d){this.a=d},
cof:function cof(){},
cog:function cog(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
coe:function coe(d){this.a=d},
dN6(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dRQ(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dkM(d,e,f){var x,w=B.dn(e,0,null)
if(w.gdh(w)==="/partners"){x=w.ge7().h(0,"category")
if(x==null)x=f==null?null:f.w
B.af(d).ai("/partners",new Q.Be(x,!1),y.X)
return}B.af(d).ai(e,null,y.X)},
R7(d,e,f){return A.dUQ(d,e,f)},
dUQ(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$R7=B.j(function(g,h){if(g===1){t.push(h)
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
return B.d(A.aY3(s,p),$async$R7)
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
return B.d(B.uK(d,e,p,null,null,null),$async$R7)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dv1().gd0(),y.e),$async$R7)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dN6(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.aah||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cSp(f,l),!1,d,!0,!1,null,y.N),$async$R7)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fw(f.a),$async$R7)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dkM(d,l,m)
case 22:x=1
break
case 19:if(q===C.aag)j.Xf(f.a)
A.dkM(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$R7,w)},
d_Q:function d_Q(){},
cSp:function cSp(d,e){this.a=d
this.b=e},
cSm:function cSm(d){this.a=d},
cSn:function cSn(d){this.a=d},
cSo:function cSo(d){this.a=d},
aY3(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aY3=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).eh(0),$async$aY3)
case 3:u=g
p=J.a7(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pf(d,t),$async$aY3)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eG(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iD)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aY3,w)}},D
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
P(){return new A.aSM(D.AV)}}
A.aSM.prototype={
af(){this.ar()
B.k2(new A.cFQ(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uS(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.m(e,new B.a6(d,new A.cFE(),a1))
C.e.ci(e,new A.cFF())
x=f.b
w=x.length+new B.a6(d,new A.cFG(),a1).gA(0)
v=w+e.length
u=new A.cFP()
t=y.p
s=B.a([new B.tD(new A.cFH(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.F1(B.a([new F.ic("Por fazer",r===D.AV,w,new A.cFI(h),g),new F.ic("Feito",r===D.adQ,e.length,new A.cFJ(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pG(s,g),D.aIx,r,B.La(g,g,"O vosso plano",C.lc,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AV){e=B.a([D.crT,D.aI9],t)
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
k=k.length===0?g:C.e.Y(k,", ")
i=n.ax?g:D.aIm
s.push(new B.k6(D.aHY,n.e,k,i,!0,new A.cFK(h,n),!1,g))}e.push(B.h9(s,0))}e.push(D.aI8)
e.push(D.bLV)
x=B.a([],t)
if(!new B.a6(d,new A.cFL(),a1).gW(0).q())x.push(D.aI0)
else for(d=C.e.gW(d),a0=new B.eF(d,new A.cFM(),a0.i("eF<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.k6(new I.L9(!1,!1,new A.cFN(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.h9(x,0))
C.e.m(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aI5)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.k6(R.Qv,n.e,new A.cFO(n,u).$0(),g,!1,g,!0,g))}C.e.m(q,B.a([D.aI7,B.h9(d,0)],t))}return B.cr(g,C.cB,B.k5(D.bXT,40,q,g,!0,!1),!0,g)},
LR(d,e){return this.bl_(d,e)},
bl_(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LR=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cFB(),!1,d,!0,!0,null,y.g),$async$LR)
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
A.aLY.prototype={}
A.PI.prototype={
P(){var x=$.ab()
return new A.aLZ(new B.aK(C.at,x),new B.aK(C.at,x))}}
A.aLZ.prototype={
n(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aO(d,w,y.w).w
return B.e3(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,H.zU(x.d,x.w,"T\xedtulo"),C.T,H.zU(x.e,w,"Descri\xe7\xe3o (opcional)"),C.T,N.dbe("Prazo (opcional)",new A.ceT(x),x.f),C.aE,new O.a2y(x.r,new A.ceU(x),w),C.a_,new B.ha("Adicionar",new A.ceV(x,d),!1,w)],y.p),C.C,C.h,C.I),C.x,w,new B.Y(20,20,20,v.f.d+20),w,C.aw)}}
A.ahn.prototype={
M2(d,e,f,g){return this.bbV(0,e,f,g)},
bbV(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$M2=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d07(g.a)
x=3
return B.d(f.a_(0,$.uQ().$1(g.a).gd0(),y.B),$async$M2)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Vr(e,u,!1),$async$M2)
case 4:case 1:return B.l(v,w)}})
return B.m($async$M2,w)},
ba(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cD($.cE(),new A.cof(),y.v,r),r)
r=e.F($.d15().$1(new B.ZZ(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dw(x))return C.a8
r=B.a([],y.G)
for(w=J.c1(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uQ().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.Db,B.w(B.a([D.bLv,D.bLw,G.d3I(K.yf,s,v,s,new A.cog(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.j),s)}}
var z=a.updateTypes(["PI(K)","B(nM)"])
A.cO6.prototype={
$1(d){return d.a===this.a},
$S:96}
A.cO7.prototype={
$1(d){return d.b},
$S:1579}
A.cFQ.prototype={
$0(){return this.a.gR().a_(0,$.uS().gaZ(),y.I).m2()},
$S:1}
A.cFE.prototype={
$1(d){return d.x===C.IT},
$S:112}
A.cFF.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bv(0,x==null?d.ch:x)},
$S:397}
A.cFG.prototype={
$1(d){return d.x===C.lx},
$S:112}
A.cFP.prototype={
$1(d){return C.f.aP(C.k.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.k.k(B.aj(d)),2,"0")},
$S:191}
A.cFH.prototype={
$0(){var x=this.a
return x.LR(this.b,x.gR())},
$S:0}
A.cFI.prototype={
$0(){var x=this.a
return x.p(new A.cFD(x))},
$S:0}
A.cFD.prototype={
$0(){return this.a.w=D.AV},
$S:0}
A.cFJ.prototype={
$0(){var x=this.a
return x.p(new A.cFC(x))},
$S:0}
A.cFC.prototype={
$0(){return this.a.w=D.adQ},
$S:0}
A.cFK.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.R7(w,x.gR(),this.b)},
$S:0}
A.cFL.prototype={
$1(d){return d.x===C.lx},
$S:112}
A.cFM.prototype={
$1(d){return d.x===C.lx},
$S:112}
A.cFN.prototype={
$0(){return this.a.gR().a_(0,$.uS().gaZ(),y.I).Fw(this.b.a)},
$S:0}
A.cFO.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cFB.prototype={
$1(d){return D.crE},
$S:z+0}
A.ceT.prototype={
$1(d){var x=this.a
return x.p(new A.ceS(x,d))},
$S:433}
A.ceS.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ceU.prototype={
$1(d){var x=this.a
return x.p(new A.ceR(x,d))},
$S:85}
A.ceR.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ceV.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ceQ(u))
if(u.w!=null)return
x=B.al(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aLY(w,v,u.f,u.r))},
$S:0}
A.ceQ.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cof.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:48}
A.cog.prototype={
$1(d){var x=this
return x.a.M2(0,x.b,x.c,J.d1x(x.d,new A.coe(d)))},
$S:247}
A.coe.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d_Q.prototype={
$1(d){return this.aIH(d)},
aIH(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cD(0),$async$$1)
case 7:s=f
r=B.H(y.N,y.c)
for(p=J.ag(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a_(J.i(o.a(q),"id")),B.dH6(q))}v=r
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
$S:1580}
A.cSp.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.abn,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.m(u,B.a([C.M,B.f(C.f.B(w),x,x,x,x,D.c88,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.Aq(D.aEH,D.cjL,new A.cSm(d),x),x))
if(this.b!=null)C.e.m(u,B.a([C.M,new B.ap(B.hA(M.abO,new A.cSn(d),x),x)],v))
u.push(C.ao)
u.push(new B.ap(B.cW(C.nb,x,x,new A.cSo(d),x,x),x))
return B.bJ(!0,new B.N(C.Om,B.w(u,C.C,C.h,C.I),x),x,C.a3,!0)},
$S:31}
A.cSm.prototype={
$0(){return B.al(this.a,!1).an("done")},
$S:0}
A.cSn.prototype={
$0(){return B.al(this.a,!1).an("open")},
$S:0}
A.cSo.prototype={
$0(){return B.al(this.a,!1).bs()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cO6,A.cO7,A.cFE,A.cFG,A.cFP,A.cFL,A.cFM,A.cFB,A.ceT,A.ceU,A.cof,A.cog,A.coe,A.d_Q,A.cSp])
w(A.aSN,B.fn)
w(A.abc,B.dI)
w(A.aSM,B.dB)
x(B.bQ,[A.cFQ,A.cFH,A.cFI,A.cFD,A.cFJ,A.cFC,A.cFK,A.cFN,A.cFO,A.ceS,A.ceR,A.ceV,A.ceQ,A.cSm,A.cSn,A.cSo])
w(A.cFF,B.cy)
w(A.aLY,B.O)
w(A.PI,B.I)
w(A.aLZ,B.Z)
w(A.ahn,B.eT)})()
B.bD(b.typeUniverse,JSON.parse('{"abc":{"I":[],"e":[],"h":[]},"PI":{"I":[],"e":[],"h":[]},"aSM":{"Z":["abc"]},"aLZ":{"Z":["PI"]},"ahn":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.D
return{F:x("au<t<nM>?>"),D:x("au<dW?>"),R:x("eG"),v:x("eI"),Z:x("pv"),e:x("E<a4<c,C6>>"),B:x("E<dW?>"),E:x("r<ic>"),G:x("r<dW>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,C6>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dK"),N:x("c"),I:x("q3"),z:x("C5"),c:x("C6"),A:x("a6<+(c,c)>"),g:x("aLY"),q:x("di"),h:x("a4<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEH=new B.aY(C.cv,null,null,null,null,null)
D.aHY=new I.L9(!1,!1,null,null)
D.aI4=new B.k6(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.beI=x([D.aI4],y.p)
D.aI_=new B.Uy(D.beI,0,null)
D.aI0=new B.k6(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aI5=new B.k6(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aI7=new E.F2("Feito",null)
D.aI8=new E.F2("As vossas tarefas",null)
D.aI9=new E.F2("Pr\xf3ximas tarefas",null)
D.aIm=new B.eD("Nova",C.dZ,null)
D.aIx=new B.jN("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHS=new B.c3(C.cx,[],B.D("c3<c,C6>"))
D.bLv=new B.N(C.bL,C.abx,null)
D.aue=new B.Y(20,2,20,10)
D.caV=new B.C("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bLw=new B.N(D.aue,D.caV,null)
D.cf9=new B.C("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bLV=new B.N(C.kS,D.cf9,null)
D.cng=B.cb("ahn")
D.bXT=new B.ff([D.cng],B.D("ff<ly>"))
D.c88=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjL=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.crE=new A.PI(null)
D.crT=new A.ahn(null)
D.AV=new A.aSN(0,"todo")
D.adQ=new A.aSN(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8S","dv1",()=>B.ee(new A.d_Q(),null,!1,null,null,y.r))})()};
(a=>{a["7V2Q2wEbERZO5c+o6xZIZqEs/l8="]=a.current})($__dart_deferred_initializers__);