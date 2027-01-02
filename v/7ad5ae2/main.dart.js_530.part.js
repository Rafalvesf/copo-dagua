((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dRZ(d){var x=B.eD(new B.eA(new B.a6(P.XG,new A.cOk(d),y.A),new A.cOl(),y.U))
return x},
cOk:function cOk(d){this.a=d},
cOl:function cOl(){},
dHg(){return new A.abe(null)},
aSO:function aSO(d,e){this.a=d
this.b=e},
abe:function abe(d){this.a=d},
aSN:function aSN(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cG2:function cG2(d){this.a=d},
cFR:function cFR(){},
cFS:function cFS(){},
cFT:function cFT(){},
cG1:function cG1(){},
cFU:function cFU(d,e){this.a=d
this.b=e},
cFV:function cFV(d){this.a=d},
cFQ:function cFQ(d){this.a=d},
cFW:function cFW(d){this.a=d},
cFP:function cFP(d){this.a=d},
cFX:function cFX(d,e){this.a=d
this.b=e},
cFY:function cFY(){},
cFZ:function cFZ(){},
cG_:function cG_(d,e){this.a=d
this.b=e},
cG0:function cG0(d,e){this.a=d
this.b=e},
cFO:function cFO(){},
aLY:function aLY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
PH:function PH(d){this.a=d},
aLZ:function aLZ(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cf0:function cf0(d){this.a=d},
cf_:function cf_(d,e){this.a=d
this.b=e},
cf1:function cf1(d){this.a=d},
ceZ:function ceZ(d,e){this.a=d
this.b=e},
cf2:function cf2(d,e){this.a=d
this.b=e},
ceY:function ceY(d){this.a=d},
ahp:function ahp(d){this.a=d},
cor:function cor(){},
cos:function cos(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
coq:function coq(d){this.a=d},
dNf(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dRZ(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dkX(d,e,f){var x,w=B.dp(e,0,null)
if(w.gdh(w)==="/partners"){x=w.ge7().h(0,"category")
if(x==null)x=f==null?null:f.w
B.af(d).ai("/partners",new Q.Bd(x,!1),y.X)
return}B.af(d).ai(e,null,y.X)},
R5(d,e,f){return A.dUZ(d,e,f)},
dUZ(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$R5=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.uT().gaZ(),y.I)
if(!f.ax)j.Om(f.a)
q=f.r
x=q==="parceiros"&&C.f.b0(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a0(0,$.cD(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aY5(s,p),$async$R5)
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
return B.d(B.uL(d,e,p,null,null,null),$async$R5)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.dva().gd_(),y.e),$async$R5)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dNf(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.aam||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cSz(f,l),!1,d,!0,!1,null,y.N),$async$R5)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fw(f.a),$async$R5)
case 24:if(d.e!=null)d.P(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dkX(d,l,m)
case 22:x=1
break
case 19:if(q===C.aal)j.Xg(f.a)
A.dkX(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$R5,w)},
d0_:function d0_(){},
cSz:function cSz(d,e){this.a=d
this.b=e},
cSw:function cSw(d){this.a=d},
cSx:function cSx(d){this.a=d},
cSy:function cSy(d){this.a=d},
aY5(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aY5=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).eh(0),$async$aY5)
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
v=new B.eI(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iD)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aY5,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[142]
K=c[248]
L=c[168]
E=c[153]
F=c[177]
H=c[159]
M=c[334]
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
A.abe.prototype={
O(){return new A.aSN(D.AS)}}
A.aSN.prototype={
af(){this.ar()
B.k0(new A.cG2(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uT(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cFR(),a1))
C.e.ci(e,new A.cFS())
x=f.b
w=x.length+new B.a6(d,new A.cFT(),a1).gA(0)
v=w+e.length
u=new A.cG1()
t=y.p
s=B.a([new B.tC(new A.cFU(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.F2(B.a([new F.ic("Por fazer",r===D.AS,w,new A.cFV(h),g),new F.ic("Feito",r===D.adT,e.length,new A.cFW(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pG(s,g),D.aIF,r,B.L9(g,g,"O vosso plano",C.lg,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AS){e=B.a([D.cs2,D.aIh],t)
if(x.length===0)e.push(D.aI7)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.J)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.aan?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ev(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Y(k,", ")
i=n.ax?g:D.aIu
s.push(new B.k4(D.aI5,n.e,k,i,!0,new A.cFX(h,n),!1,g))}e.push(B.h9(s,0))}e.push(D.aIg)
e.push(D.bM2)
x=B.a([],t)
if(!new B.a6(d,new A.cFY(),a1).gW(0).q())x.push(D.aI8)
else for(d=C.e.gW(d),a0=new B.eH(d,new A.cFZ(),a0.i("eH<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.k4(new I.L8(!1,!1,new A.cG_(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.h9(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aId)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.k4(R.QA,n.e,new A.cG0(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aIf,B.h9(d,0)],t))}return B.cq(g,C.cD,B.k3(D.bXZ,40,q,g,!0,!1),!0,g)},
LS(d,e){return this.bkY(d,e)},
bkY(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LS=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cFO(),!1,d,!0,!0,null,y.g),$async$LS)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.uT().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Nf(q.d,s,r,t),$async$LS)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LS,w)}}
A.aLY.prototype={}
A.PH.prototype={
O(){var x=$.ab()
return new A.aLZ(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aLZ.prototype={
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aO(d,w,y.w).w
return B.e3(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,H.zT(x.d,x.w,"T\xedtulo"),C.V,H.zT(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.dbq("Prazo (opcional)",new A.cf0(x),x.f),C.aE,new O.a2A(x.r,new A.cf1(x),w),C.a_,new B.ha("Adicionar",new A.cf2(x,d),!1,w)],y.p),C.C,C.h,C.I),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.aw)}}
A.ahp.prototype={
M3(d,e,f,g){return this.bbT(0,e,f,g)},
bbT(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$M3=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d0h(g.a)
x=3
return B.d(f.a0(0,$.uR().$1(g.a).gd_(),y.B),$async$M3)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Vp(e,u,!1),$async$M3)
case 4:case 1:return B.l(v,w)}})
return B.m($async$M3,w)},
ba(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cI($.cD(),new A.cor(),y.v,r),r)
r=e.F($.d1f().$1(new B.ZZ(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dF(x))return C.a8
r=B.a([],y.G)
for(w=J.c1(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uR().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.D7,B.w(B.a([D.bLE,D.bLF,G.d3S(K.yd,s,v,s,new A.cos(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.j),s)}}
var z=a.updateTypes(["PH(K)","B(nM)"])
A.cOk.prototype={
$1(d){return d.a===this.a},
$S:97}
A.cOl.prototype={
$1(d){return d.b},
$S:1579}
A.cG2.prototype={
$0(){return this.a.gR().a0(0,$.uT().gaZ(),y.I).m2()},
$S:1}
A.cFR.prototype={
$1(d){return d.x===C.IT},
$S:111}
A.cFS.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bv(0,x==null?d.ch:x)},
$S:312}
A.cFT.prototype={
$1(d){return d.x===C.lA},
$S:111}
A.cG1.prototype={
$1(d){return C.f.aP(C.k.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.k.k(B.aj(d)),2,"0")},
$S:192}
A.cFU.prototype={
$0(){var x=this.a
return x.LS(this.b,x.gR())},
$S:0}
A.cFV.prototype={
$0(){var x=this.a
return x.p(new A.cFQ(x))},
$S:0}
A.cFQ.prototype={
$0(){return this.a.w=D.AS},
$S:0}
A.cFW.prototype={
$0(){var x=this.a
return x.p(new A.cFP(x))},
$S:0}
A.cFP.prototype={
$0(){return this.a.w=D.adT},
$S:0}
A.cFX.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.R5(w,x.gR(),this.b)},
$S:0}
A.cFY.prototype={
$1(d){return d.x===C.lA},
$S:111}
A.cFZ.prototype={
$1(d){return d.x===C.lA},
$S:111}
A.cG_.prototype={
$0(){return this.a.gR().a0(0,$.uT().gaZ(),y.I).Fw(this.b.a)},
$S:0}
A.cG0.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cFO.prototype={
$1(d){return D.crO},
$S:z+0}
A.cf0.prototype={
$1(d){var x=this.a
return x.p(new A.cf_(x,d))},
$S:300}
A.cf_.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cf1.prototype={
$1(d){var x=this.a
return x.p(new A.ceZ(x,d))},
$S:83}
A.ceZ.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cf2.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ceY(u))
if(u.w!=null)return
x=B.al(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aLY(w,v,u.f,u.r))},
$S:0}
A.ceY.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cor.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:47}
A.cos.prototype={
$1(d){var x=this
return x.a.M3(0,x.b,x.c,J.d1H(x.d,new A.coq(d)))},
$S:268}
A.coq.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d0_.prototype={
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
J.b5(r,B.a_(J.i(o.a(q),"id")),B.dHf(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bI0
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
A.cSz.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.abr,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.f(C.f.B(w),x,x,x,x,D.c8i,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.Ep(D.aEO,D.cjV,new A.cSw(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ap(B.hA(M.abS,new A.cSx(d),x),x)],v))
u.push(C.ao)
u.push(new B.ap(B.cX(C.nc,x,x,new A.cSy(d),x,x),x))
return B.bK(!0,new B.N(C.Op,B.w(u,C.C,C.h,C.I),x),x,C.a3,!0)},
$S:29}
A.cSw.prototype={
$0(){return B.al(this.a,!1).an("done")},
$S:0}
A.cSx.prototype={
$0(){return B.al(this.a,!1).an("open")},
$S:0}
A.cSy.prototype={
$0(){return B.al(this.a,!1).bo()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cOk,A.cOl,A.cFR,A.cFT,A.cG1,A.cFY,A.cFZ,A.cFO,A.cf0,A.cf1,A.cor,A.cos,A.coq,A.d0_,A.cSz])
w(A.aSO,B.fo)
w(A.abe,B.dJ)
w(A.aSN,B.dA)
x(B.bQ,[A.cG2,A.cFU,A.cFV,A.cFQ,A.cFW,A.cFP,A.cFX,A.cG_,A.cG0,A.cf_,A.ceZ,A.cf2,A.ceY,A.cSw,A.cSx,A.cSy])
w(A.cFS,B.cy)
w(A.aLY,B.P)
w(A.PH,B.I)
w(A.aLZ,B.Y)
w(A.ahp,B.eU)})()
B.bD(b.typeUniverse,JSON.parse('{"abe":{"I":[],"e":[],"h":[]},"PH":{"I":[],"e":[],"h":[]},"aSN":{"Y":["abe"]},"aLZ":{"Y":["PH"]},"ahp":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.D
return{F:x("av<t<nM>?>"),D:x("av<dW?>"),R:x("eI"),v:x("eK"),Z:x("pv"),e:x("E<a4<c,C4>>"),B:x("E<dW?>"),E:x("r<ic>"),G:x("r<dW>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,C4>"),P:x("a4<c,@>"),U:x("eA<+(c,c),c>"),w:x("dL"),N:x("c"),I:x("q4"),z:x("C3"),c:x("C4"),A:x("a6<+(c,c)>"),g:x("aLY"),q:x("di"),h:x("a4<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEO=new B.aY(C.cw,null,null,null,null,null)
D.aI5=new I.L8(!1,!1,null,null)
D.aIc=new B.k4(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.beQ=x([D.aIc],y.p)
D.aI7=new B.Uw(D.beQ,0,null)
D.aI8=new B.k4(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aId=new B.k4(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aIf=new E.F3("Feito",null)
D.aIg=new E.F3("As vossas tarefas",null)
D.aIh=new E.F3("Pr\xf3ximas tarefas",null)
D.aIu=new B.eE("Nova",C.e_,null)
D.aIF=new B.jO("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bI0=new B.c3(C.cz,[],B.D("c3<c,C4>"))
D.bLE=new B.N(C.bL,C.abB,null)
D.aul=new B.Z(20,2,20,10)
D.cb4=new B.C("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bLF=new B.N(D.aul,D.cb4,null)
D.cfi=new B.C("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bM2=new B.N(C.kR,D.cfi,null)
D.cnq=B.ca("ahp")
D.bXZ=new B.fg([D.cnq],B.D("fg<lx>"))
D.c8i=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjV=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.crO=new A.PH(null)
D.cs2=new A.ahp(null)
D.AS=new A.aSO(0,"todo")
D.adT=new A.aSO(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8Z","dva",()=>B.eo(new A.d0_(),null,!1,null,null,y.r))})()};
(a=>{a["soGkDNBtD4UIaHcDTSvRO7/IN/s="]=a.current})($__dart_deferred_initializers__);