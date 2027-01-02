((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dRR(d){var x=B.eD(new B.ez(new B.a6(P.XB,new A.cOe(d),y.A),new A.cOf(),y.U))
return x},
cOe:function cOe(d){this.a=d},
cOf:function cOf(){},
dH8(){return new A.abc(null)},
aSO:function aSO(d,e){this.a=d
this.b=e},
abc:function abc(d){this.a=d},
aSN:function aSN(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cFX:function cFX(d){this.a=d},
cFL:function cFL(){},
cFM:function cFM(){},
cFN:function cFN(){},
cFW:function cFW(){},
cFO:function cFO(d,e){this.a=d
this.b=e},
cFP:function cFP(d){this.a=d},
cFK:function cFK(d){this.a=d},
cFQ:function cFQ(d){this.a=d},
cFJ:function cFJ(d){this.a=d},
cFR:function cFR(d,e){this.a=d
this.b=e},
cFS:function cFS(){},
cFT:function cFT(){},
cFU:function cFU(d,e){this.a=d
this.b=e},
cFV:function cFV(d,e){this.a=d
this.b=e},
cFI:function cFI(){},
aLY:function aLY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
PG:function PG(d){this.a=d},
aLZ:function aLZ(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ceX:function ceX(d){this.a=d},
ceW:function ceW(d,e){this.a=d
this.b=e},
ceY:function ceY(d){this.a=d},
ceV:function ceV(d,e){this.a=d
this.b=e},
ceZ:function ceZ(d,e){this.a=d
this.b=e},
ceU:function ceU(d){this.a=d},
ahn:function ahn(d){this.a=d},
col:function col(){},
com:function com(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cok:function cok(d){this.a=d},
dN7(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dRR(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dkP(d,e,f){var x,w=B.dn(e,0,null)
if(w.gdh(w)==="/partners"){x=w.ge7().h(0,"category")
if(x==null)x=f==null?null:f.w
B.af(d).ai("/partners",new Q.Bd(x,!1),y.X)
return}B.af(d).ai(e,null,y.X)},
R4(d,e,f){return A.dUR(d,e,f)},
dUR(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$R4=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uT().gaZ(),y.I)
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
return B.d(A.aY4(s,p),$async$R4)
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
return B.d(B.uL(d,e,p,null,null,null),$async$R4)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dv2().gd_(),y.e),$async$R4)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dN7(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.aah||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cSt(f,l),!1,d,!0,!1,null,y.N),$async$R4)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fw(f.a),$async$R4)
case 24:if(d.e!=null)d.P(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dkP(d,l,m)
case 22:x=1
break
case 19:if(q===C.aag)j.Xg(f.a)
A.dkP(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$R4,w)},
d_U:function d_U(){},
cSt:function cSt(d,e){this.a=d
this.b=e},
cSq:function cSq(d){this.a=d},
cSr:function cSr(d){this.a=d},
cSs:function cSs(d){this.a=d},
aY4(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aY4=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).eh(0),$async$aY4)
case 3:u=g
p=J.a7(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pe(d,t),$async$aY4)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eH(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iE)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aY4,w)}},D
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
A.aSO.prototype={
J(){return"_TasksTab."+this.b}}
A.abc.prototype={
O(){return new A.aSN(D.AT)}}
A.aSN.prototype={
af(){this.ar()
B.k0(new A.cFX(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uT(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cFL(),a1))
C.e.ci(e,new A.cFM())
x=f.b
w=x.length+new B.a6(d,new A.cFN(),a1).gA(0)
v=w+e.length
u=new A.cFW()
t=y.p
s=B.a([new B.tC(new A.cFO(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.F1(B.a([new F.ic("Por fazer",r===D.AT,w,new A.cFP(h),g),new F.ic("Feito",r===D.adO,e.length,new A.cFQ(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pG(s,g),D.aIw,r,B.L8(g,g,"O vosso plano",C.lc,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AT){e=B.a([D.crP,D.aI8],t)
if(x.length===0)e.push(D.aHZ)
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
i=n.ax?g:D.aIl
s.push(new B.k4(D.aHX,n.e,k,i,!0,new A.cFR(h,n),!1,g))}e.push(B.h9(s,0))}e.push(D.aI7)
e.push(D.bLT)
x=B.a([],t)
if(!new B.a6(d,new A.cFS(),a1).gW(0).q())x.push(D.aI_)
else for(d=C.e.gW(d),a0=new B.eG(d,new A.cFT(),a0.i("eG<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.k4(new I.L7(!1,!1,new A.cFU(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.h9(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aI4)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.k4(R.Qw,n.e,new A.cFV(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aI6,B.h9(d,0)],t))}return B.cq(g,C.cB,B.k3(D.bXP,40,q,g,!0,!1),!0,g)},
LS(d,e){return this.bkZ(d,e)},
bkZ(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LS=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cFI(),!1,d,!0,!0,null,y.g),$async$LS)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uT().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Nf(q.d,s,r,t),$async$LS)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LS,w)}}
A.aLY.prototype={}
A.PG.prototype={
O(){var x=$.ab()
return new A.aLZ(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aLZ.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aO(d,w,y.w).w
return B.e3(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,H.zU(x.d,x.w,"T\xedtulo"),C.V,H.zU(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.dbi("Prazo (opcional)",new A.ceX(x),x.f),C.aE,new O.a2y(x.r,new A.ceY(x),w),C.a_,new B.ha("Adicionar",new A.ceZ(x,d),!1,w)],y.p),C.C,C.h,C.I),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.aw)}}
A.ahn.prototype={
M3(d,e,f,g){return this.bbT(0,e,f,g)},
bbT(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$M3=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d0b(g.a)
x=3
return B.d(f.a_(0,$.uR().$1(g.a).gd_(),y.B),$async$M3)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Vo(e,u,!1),$async$M3)
case 4:case 1:return B.l(v,w)}})
return B.m($async$M3,w)},
ba(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cI($.cD(),new A.col(),y.v,r),r)
r=e.F($.d19().$1(new B.ZX(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dF(x))return C.a8
r=B.a([],y.G)
for(w=J.c1(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uR().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.D8,B.w(B.a([D.bLu,D.bLv,G.d3M(K.ye,s,v,s,new A.com(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.j),s)}}
var z=a.updateTypes(["PG(K)","B(nM)"])
A.cOe.prototype={
$1(d){return d.a===this.a},
$S:97}
A.cOf.prototype={
$1(d){return d.b},
$S:1576}
A.cFX.prototype={
$0(){return this.a.gR().a_(0,$.uT().gaZ(),y.I).m2()},
$S:1}
A.cFL.prototype={
$1(d){return d.x===C.IR},
$S:108}
A.cFM.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bv(0,x==null?d.ch:x)},
$S:312}
A.cFN.prototype={
$1(d){return d.x===C.lx},
$S:108}
A.cFW.prototype={
$1(d){return C.f.aP(C.k.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.k.k(B.aj(d)),2,"0")},
$S:198}
A.cFO.prototype={
$0(){var x=this.a
return x.LS(this.b,x.gR())},
$S:0}
A.cFP.prototype={
$0(){var x=this.a
return x.p(new A.cFK(x))},
$S:0}
A.cFK.prototype={
$0(){return this.a.w=D.AT},
$S:0}
A.cFQ.prototype={
$0(){var x=this.a
return x.p(new A.cFJ(x))},
$S:0}
A.cFJ.prototype={
$0(){return this.a.w=D.adO},
$S:0}
A.cFR.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.R4(w,x.gR(),this.b)},
$S:0}
A.cFS.prototype={
$1(d){return d.x===C.lx},
$S:108}
A.cFT.prototype={
$1(d){return d.x===C.lx},
$S:108}
A.cFU.prototype={
$0(){return this.a.gR().a_(0,$.uT().gaZ(),y.I).Fw(this.b.a)},
$S:0}
A.cFV.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cFI.prototype={
$1(d){return D.crA},
$S:z+0}
A.ceX.prototype={
$1(d){var x=this.a
return x.p(new A.ceW(x,d))},
$S:300}
A.ceW.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ceY.prototype={
$1(d){var x=this.a
return x.p(new A.ceV(x,d))},
$S:83}
A.ceV.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ceZ.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ceU(u))
if(u.w!=null)return
x=B.al(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aLY(w,v,u.f,u.r))},
$S:0}
A.ceU.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.col.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:45}
A.com.prototype={
$1(d){var x=this
return x.a.M3(0,x.b,x.c,J.d1B(x.d,new A.cok(d)))},
$S:268}
A.cok.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d_U.prototype={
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
J.b4(r,B.a_(J.i(o.a(q),"id")),B.dH7(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHR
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
A.cSt.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.abm,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.f(C.f.B(w),x,x,x,x,D.c84,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.Eo(D.aEG,D.cjH,new A.cSq(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ap(B.hA(M.abN,new A.cSr(d),x),x)],v))
u.push(C.ao)
u.push(new B.ap(B.cW(C.nc,x,x,new A.cSs(d),x,x),x))
return B.bJ(!0,new B.N(C.Om,B.w(u,C.C,C.h,C.I),x),x,C.a3,!0)},
$S:29}
A.cSq.prototype={
$0(){return B.al(this.a,!1).an("done")},
$S:0}
A.cSr.prototype={
$0(){return B.al(this.a,!1).an("open")},
$S:0}
A.cSs.prototype={
$0(){return B.al(this.a,!1).bo()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cOe,A.cOf,A.cFL,A.cFN,A.cFW,A.cFS,A.cFT,A.cFI,A.ceX,A.ceY,A.col,A.com,A.cok,A.d_U,A.cSt])
w(A.aSO,B.fn)
w(A.abc,B.dI)
w(A.aSN,B.dA)
x(B.bQ,[A.cFX,A.cFO,A.cFP,A.cFK,A.cFQ,A.cFJ,A.cFR,A.cFU,A.cFV,A.ceW,A.ceV,A.ceZ,A.ceU,A.cSq,A.cSr,A.cSs])
w(A.cFM,B.cy)
w(A.aLY,B.O)
w(A.PG,B.I)
w(A.aLZ,B.Y)
w(A.ahn,B.eT)})()
B.bD(b.typeUniverse,JSON.parse('{"abc":{"I":[],"e":[],"h":[]},"PG":{"I":[],"e":[],"h":[]},"aSN":{"Y":["abc"]},"aLZ":{"Y":["PG"]},"ahn":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.D
return{F:x("av<t<nM>?>"),D:x("av<dW?>"),R:x("eH"),v:x("eJ"),Z:x("pv"),e:x("E<a4<c,C5>>"),B:x("E<dW?>"),E:x("r<ic>"),G:x("r<dW>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,C5>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dK"),N:x("c"),I:x("q3"),z:x("C4"),c:x("C5"),A:x("a6<+(c,c)>"),g:x("aLY"),q:x("di"),h:x("a4<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEG=new B.aY(C.cv,null,null,null,null,null)
D.aHX=new I.L7(!1,!1,null,null)
D.aI3=new B.k4(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.beH=x([D.aI3],y.p)
D.aHZ=new B.Uv(D.beH,0,null)
D.aI_=new B.k4(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aI4=new B.k4(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aI6=new E.F2("Feito",null)
D.aI7=new E.F2("As vossas tarefas",null)
D.aI8=new E.F2("Pr\xf3ximas tarefas",null)
D.aIl=new B.eE("Nova",C.dZ,null)
D.aIw=new B.jN("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHR=new B.c3(C.cx,[],B.D("c3<c,C5>"))
D.bLu=new B.N(C.bL,C.abw,null)
D.auc=new B.Z(20,2,20,10)
D.caR=new B.C("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bLv=new B.N(D.auc,D.caR,null)
D.cf4=new B.C("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bLT=new B.N(C.kR,D.cf4,null)
D.cnc=B.ca("ahn")
D.bXP=new B.fg([D.cnc],B.D("fg<ly>"))
D.c84=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjH=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.crA=new A.PG(null)
D.crP=new A.ahn(null)
D.AT=new A.aSO(0,"todo")
D.adO=new A.aSO(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8R","dv2",()=>B.eo(new A.d_U(),null,!1,null,null,y.r))})()};
(a=>{a["RHYQUPf/W7A7+TqYYIDyGozGNJk="]=a.current})($__dart_deferred_initializers__);