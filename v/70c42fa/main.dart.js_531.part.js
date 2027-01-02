((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dRI(d){var x=B.eD(new B.ez(new B.a6(P.XB,new A.cO5(d),y.A),new A.cO6(),y.U))
return x},
cO5:function cO5(d){this.a=d},
cO6:function cO6(){},
dH_(){return new A.aba(null)},
aSL:function aSL(d,e){this.a=d
this.b=e},
aba:function aba(d){this.a=d},
aSK:function aSK(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cFP:function cFP(d){this.a=d},
cFD:function cFD(){},
cFE:function cFE(){},
cFF:function cFF(){},
cFO:function cFO(){},
cFG:function cFG(d,e){this.a=d
this.b=e},
cFH:function cFH(d){this.a=d},
cFC:function cFC(d){this.a=d},
cFI:function cFI(d){this.a=d},
cFB:function cFB(d){this.a=d},
cFJ:function cFJ(d,e){this.a=d
this.b=e},
cFK:function cFK(){},
cFL:function cFL(){},
cFM:function cFM(d,e){this.a=d
this.b=e},
cFN:function cFN(d,e){this.a=d
this.b=e},
cFA:function cFA(){},
aLV:function aLV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
PG:function PG(d){this.a=d},
aLW:function aLW(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ceU:function ceU(d){this.a=d},
ceT:function ceT(d,e){this.a=d
this.b=e},
ceV:function ceV(d){this.a=d},
ceS:function ceS(d,e){this.a=d
this.b=e},
ceW:function ceW(d,e){this.a=d
this.b=e},
ceR:function ceR(d){this.a=d},
ahl:function ahl(d){this.a=d},
cog:function cog(){},
coh:function coh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cof:function cof(d){this.a=d},
dMZ(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dRI(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dkG(d,e,f){var x,w=B.dn(e,0,null)
if(w.gdh(w)==="/partners"){x=w.ge7().h(0,"category")
if(x==null)x=f==null?null:f.w
B.af(d).ai("/partners",new Q.Bc(x,!1),y.X)
return}B.af(d).ai(e,null,y.X)},
R3(d,e,f){return A.dUI(d,e,f)},
dUI(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$R3=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uS().gaZ(),y.I)
if(!f.ax)j.Om(f.a)
q=f.r
x=q==="parceiros"&&C.f.b0(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cD(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aY1(s,p),$async$R3)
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
return B.d(B.uK(d,e,p,null,null,null),$async$R3)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.duU().gd_(),y.e),$async$R3)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dMZ(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.aah||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cSk(f,l),!1,d,!0,!1,null,y.N),$async$R3)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fw(f.a),$async$R3)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dkG(d,l,m)
case 22:x=1
break
case 19:if(q===C.aag)j.Xf(f.a)
A.dkG(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$R3,w)},
d_L:function d_L(){},
cSk:function cSk(d,e){this.a=d
this.b=e},
cSh:function cSh(d){this.a=d},
cSi:function cSi(d){this.a=d},
cSj:function cSj(d){this.a=d},
aY1(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aY1=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).eh(0),$async$aY1)
case 3:u=g
p=J.a7(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pe(d,t),$async$aY1)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eH(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iE)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aY1,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[142]
K=c[248]
L=c[168]
E=c[153]
F=c[177]
H=c[159]
M=c[333]
N=c[120]
O=c[112]
P=c[264]
Q=c[135]
I=c[83]
R=c[236]
A=a.updateHolder(c[53],A)
D=c[410]
A.aSL.prototype={
J(){return"_TasksTab."+this.b}}
A.aba.prototype={
P(){return new A.aSK(D.AT)}}
A.aSK.prototype={
af(){this.ar()
B.k0(new A.cFP(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uS(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cFD(),a1))
C.e.ci(e,new A.cFE())
x=f.b
w=x.length+new B.a6(d,new A.cFF(),a1).gA(0)
v=w+e.length
u=new A.cFO()
t=y.p
s=B.a([new B.tC(new A.cFG(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.F0(B.a([new F.ic("Por fazer",r===D.AT,w,new A.cFH(h),g),new F.ic("Feito",r===D.adO,e.length,new A.cFI(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pG(s,g),D.aIu,r,B.L8(g,g,"O vosso plano",C.lb,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AT){e=B.a([D.crM,D.aI6],t)
if(x.length===0)e.push(D.aHX)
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
i=n.ax?g:D.aIj
s.push(new B.k4(D.aHV,n.e,k,i,!0,new A.cFJ(h,n),!1,g))}e.push(B.h9(s,0))}e.push(D.aI5)
e.push(D.bLR)
x=B.a([],t)
if(!new B.a6(d,new A.cFK(),a1).gW(0).q())x.push(D.aHY)
else for(d=C.e.gW(d),a0=new B.eG(d,new A.cFL(),a0.i("eG<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.k4(new I.L7(!1,!1,new A.cFM(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.h9(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aI2)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.k4(R.Qw,n.e,new A.cFN(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aI4,B.h9(d,0)],t))}return B.cq(g,C.cB,B.k3(D.bXN,40,q,g,!0,!1),!0,g)},
LS(d,e){return this.bkX(d,e)},
bkX(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LS=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cFA(),!1,d,!0,!0,null,y.g),$async$LS)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uS().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Nf(q.d,s,r,t),$async$LS)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LS,w)}}
A.aLV.prototype={}
A.PG.prototype={
P(){var x=$.ab()
return new A.aLW(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aLW.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aO(d,w,y.w).w
return B.e3(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,H.zT(x.d,x.w,"T\xedtulo"),C.V,H.zT(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.db9("Prazo (opcional)",new A.ceU(x),x.f),C.aE,new O.a2w(x.r,new A.ceV(x),w),C.a_,new B.ha("Adicionar",new A.ceW(x,d),!1,w)],y.p),C.C,C.h,C.I),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.aw)}}
A.ahl.prototype={
M3(d,e,f,g){return this.bbS(0,e,f,g)},
bbS(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$M3=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d02(g.a)
x=3
return B.d(f.a_(0,$.uQ().$1(g.a).gd_(),y.B),$async$M3)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Vn(e,u,!1),$async$M3)
case 4:case 1:return B.l(v,w)}})
return B.m($async$M3,w)},
ba(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cI($.cD(),new A.cog(),y.v,r),r)
r=e.F($.d10().$1(new B.ZV(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dF(x))return C.a8
r=B.a([],y.G)
for(w=J.c1(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uQ().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.D8,B.w(B.a([D.bLs,D.bLt,G.d3D(K.yc,s,v,s,new A.coh(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.j),s)}}
var z=a.updateTypes(["PG(K)","B(nM)"])
A.cO5.prototype={
$1(d){return d.a===this.a},
$S:93}
A.cO6.prototype={
$1(d){return d.b},
$S:1576}
A.cFP.prototype={
$0(){return this.a.gR().a_(0,$.uS().gaZ(),y.I).m2()},
$S:1}
A.cFD.prototype={
$1(d){return d.x===C.IQ},
$S:107}
A.cFE.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bv(0,x==null?d.ch:x)},
$S:312}
A.cFF.prototype={
$1(d){return d.x===C.lx},
$S:107}
A.cFO.prototype={
$1(d){return C.f.aP(C.k.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.k.k(B.aj(d)),2,"0")},
$S:198}
A.cFG.prototype={
$0(){var x=this.a
return x.LS(this.b,x.gR())},
$S:0}
A.cFH.prototype={
$0(){var x=this.a
return x.p(new A.cFC(x))},
$S:0}
A.cFC.prototype={
$0(){return this.a.w=D.AT},
$S:0}
A.cFI.prototype={
$0(){var x=this.a
return x.p(new A.cFB(x))},
$S:0}
A.cFB.prototype={
$0(){return this.a.w=D.adO},
$S:0}
A.cFJ.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.R3(w,x.gR(),this.b)},
$S:0}
A.cFK.prototype={
$1(d){return d.x===C.lx},
$S:107}
A.cFL.prototype={
$1(d){return d.x===C.lx},
$S:107}
A.cFM.prototype={
$0(){return this.a.gR().a_(0,$.uS().gaZ(),y.I).Fw(this.b.a)},
$S:0}
A.cFN.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cFA.prototype={
$1(d){return D.crx},
$S:z+0}
A.ceU.prototype={
$1(d){var x=this.a
return x.p(new A.ceT(x,d))},
$S:300}
A.ceT.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ceV.prototype={
$1(d){var x=this.a
return x.p(new A.ceS(x,d))},
$S:83}
A.ceS.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ceW.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ceR(u))
if(u.w!=null)return
x=B.al(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aLV(w,v,u.f,u.r))},
$S:0}
A.ceR.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cog.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:44}
A.coh.prototype={
$1(d){var x=this
return x.a.M3(0,x.b,x.c,J.d1s(x.d,new A.cof(d)))},
$S:268}
A.cof.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d_L.prototype={
$1(d){return this.aIE(d)},
aIE(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cD(0),$async$$1)
case 7:s=f
r=B.H(y.N,y.c)
for(p=J.ag(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a_(J.i(o.a(q),"id")),B.dGZ(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHP
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1577}
A.cSk.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.abm,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.f(C.f.B(w),x,x,x,x,D.c82,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.En(D.aEE,D.cjE,new A.cSh(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ap(B.hA(M.abN,new A.cSi(d),x),x)],v))
u.push(C.aq)
u.push(new B.ap(B.cW(C.nc,x,x,new A.cSj(d),x,x),x))
return B.bJ(!0,new B.N(C.Ol,B.w(u,C.C,C.h,C.I),x),x,C.a3,!0)},
$S:30}
A.cSh.prototype={
$0(){return B.al(this.a,!1).an("done")},
$S:0}
A.cSi.prototype={
$0(){return B.al(this.a,!1).an("open")},
$S:0}
A.cSj.prototype={
$0(){return B.al(this.a,!1).bs()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cO5,A.cO6,A.cFD,A.cFF,A.cFO,A.cFK,A.cFL,A.cFA,A.ceU,A.ceV,A.cog,A.coh,A.cof,A.d_L,A.cSk])
w(A.aSL,B.fn)
w(A.aba,B.dI)
w(A.aSK,B.dA)
x(B.bQ,[A.cFP,A.cFG,A.cFH,A.cFC,A.cFI,A.cFB,A.cFJ,A.cFM,A.cFN,A.ceT,A.ceS,A.ceW,A.ceR,A.cSh,A.cSi,A.cSj])
w(A.cFE,B.cy)
w(A.aLV,B.O)
w(A.PG,B.I)
w(A.aLW,B.Y)
w(A.ahl,B.eT)})()
B.bD(b.typeUniverse,JSON.parse('{"aba":{"I":[],"e":[],"h":[]},"PG":{"I":[],"e":[],"h":[]},"aSK":{"Y":["aba"]},"aLW":{"Y":["PG"]},"ahl":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.D
return{F:x("av<t<nM>?>"),D:x("av<dW?>"),R:x("eH"),v:x("eJ"),Z:x("pv"),e:x("E<a4<c,C4>>"),B:x("E<dW?>"),E:x("r<ic>"),G:x("r<dW>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,C4>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dK"),N:x("c"),I:x("q3"),z:x("C3"),c:x("C4"),A:x("a6<+(c,c)>"),g:x("aLV"),q:x("di"),h:x("a4<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEE=new B.aY(C.cv,null,null,null,null,null)
D.aHV=new I.L7(!1,!1,null,null)
D.aI1=new B.k4(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.beF=x([D.aI1],y.p)
D.aHX=new B.Uu(D.beF,0,null)
D.aHY=new B.k4(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aI2=new B.k4(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aI4=new E.F1("Feito",null)
D.aI5=new E.F1("As vossas tarefas",null)
D.aI6=new E.F1("Pr\xf3ximas tarefas",null)
D.aIj=new B.eE("Nova",C.dZ,null)
D.aIu=new B.jN("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHP=new B.c3(C.cx,[],B.D("c3<c,C4>"))
D.bLs=new B.N(C.bL,C.abw,null)
D.aub=new B.Z(20,2,20,10)
D.caP=new B.C("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bLt=new B.N(D.aub,D.caP,null)
D.cf2=new B.C("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bLR=new B.N(C.kQ,D.cf2,null)
D.cn9=B.ca("ahl")
D.bXN=new B.fg([D.cn9],B.D("fg<ly>"))
D.c82=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjE=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.crx=new A.PG(null)
D.crM=new A.ahl(null)
D.AT=new A.aSL(0,"todo")
D.adO=new A.aSL(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8I","duU",()=>B.en(new A.d_L(),null,!1,null,null,y.r))})()};
(a=>{a["WDxRhAosvuXEWhRgz76TUJuWsZ4="]=a.current})($__dart_deferred_initializers__);