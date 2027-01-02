((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dLs(d){var x=B.f3(new B.ez(new B.a7(Q.WW,new A.cJc(d),y.A),new A.cJd(),y.U))
return x},
cJc:function cJc(d){this.a=d},
cJd:function cJd(){},
dAY(){return new A.aap(null)},
aRh:function aRh(d,e){this.a=d
this.b=e},
aap:function aap(d){this.a=d},
aRg:function aRg(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cB0:function cB0(d){this.a=d},
cAP:function cAP(){},
cAQ:function cAQ(){},
cAR:function cAR(){},
cB_:function cB_(){},
cAS:function cAS(d,e){this.a=d
this.b=e},
cAT:function cAT(d){this.a=d},
cAO:function cAO(d){this.a=d},
cAU:function cAU(d){this.a=d},
cAN:function cAN(d){this.a=d},
cAV:function cAV(d,e){this.a=d
this.b=e},
cAW:function cAW(){},
cAX:function cAX(){},
cAY:function cAY(d,e){this.a=d
this.b=e},
cAZ:function cAZ(d,e){this.a=d
this.b=e},
cAM:function cAM(){},
aKx:function aKx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pi:function Pi(d){this.a=d},
aKy:function aKy(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ccL:function ccL(d){this.a=d},
ccK:function ccK(d,e){this.a=d
this.b=e},
ccM:function ccM(d){this.a=d},
ccJ:function ccJ(d,e){this.a=d
this.b=e},
ccN:function ccN(d,e){this.a=d
this.b=e},
ccI:function ccI(d){this.a=d},
agh:function agh(d){this.a=d},
ckQ:function ckQ(){},
ckR:function ckR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ckP:function ckP(d){this.a=d},
dGU(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dLs(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
df3(d,e,f){var x,w=B.dA(e,0,null)
if(w.gde(w)==="/partners"){x=w.gem().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ad("/partners",new N.LI(x,!1),y.X)
return}B.ae(d).ad(e,null,y.X)},
QA(d,e,f){return A.dOk(d,e,f)},
dOk(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$QA=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.wL().gb2(),y.I)
if(!f.ax)j.NC(f.a)
q=f.r
x=q==="parceiros"&&C.f.b1(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cs(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aWo(s,p),$async$QA)
case 11:r=h
if(d.e!=null){p=r.a
B.ae(d).ad("/chat/"+p,r,y.X)}x=1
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
return B.d(B.rG(d,e,p,null,null,null),$async$QA)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.doV().gdP(),y.e),$async$QA)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dGU(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9w||l==null?18:19
break
case 18:x=20
return B.d(B.bP(null,new A.cNd(f,l),!1,d,!0,!1,null,y.N),$async$QA)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.ES(f.a),$async$QA)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c8(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.df3(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9v)j.Wn(f.a)
A.df3(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$QA,w)},
cV7:function cV7(){},
cNd:function cNd(d,e){this.a=d
this.b=e},
cNa:function cNa(d){this.a=d},
cNb:function cNb(d){this.a=d},
cNc:function cNc(d){this.a=d},
aWo(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWo=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e8(0),$async$aWo)
case 3:u=g
p=J.a6(u)
t=B.X(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.qf(d,t),$async$aWo)
case 4:r=g
p=s==null
q=B.w(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eC(r,q,t,B.w(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.j9)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWo,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[140]
I=c[165]
E=c[149]
K=c[182]
G=c[158]
L=c[340]
M=c[124]
N=c[136]
H=c[86]
O=c[246]
A=a.updateHolder(c[52],A)
D=c[410]
P=c[79]
Q=c[411]
A.aRh.prototype={
I(){return"_TasksTab."+this.b}}
A.aap.prototype={
P(){return new A.aRg(D.Ar)}}
A.aRg.prototype={
af(){this.ar()
B.jJ(new A.cB0(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().F($.wL(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cAP(),a1))
C.e.cn(e,new A.cAQ())
x=f.b
w=x.length+new B.a7(d,new A.cAR(),a1).gA(0)
v=w+e.length
u=new A.cB_()
t=y.p
s=B.a([new B.qQ(new A.cAS(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eB("Por fazer",r===D.Ar,w,new A.cAT(h),g),new B.eB("Feito",r===D.ad9,e.length,new A.cAU(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pw(s,g),D.aI2,new K.n3(r,16,!1,g),B.xQ(g,g,"O vosso plano",C.io,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Ar){e=B.a([D.coR,D.aHD],t)
if(x.length===0)e.push(D.aHt)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9x?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ew(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a1(k,", ")
i=n.ax?g:D.aHR
s.push(new B.ir(D.aHr,n.e,k,i,!0,new A.cAV(h,n),!1,g))}e.push(B.eR(s,0))}e.push(D.aHC)
e.push(D.bLn)
x=B.a([],t)
if(!new B.a7(d,new A.cAW(),a1).gW(0).q())x.push(D.aHu)
else for(d=C.e.gW(d),a0=new B.fl(d,new A.cAX(),a0.i("fl<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.ir(new H.KK(!1,!1,new A.cAY(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eR(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHz)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.ir(O.PX,n.e,new A.cAZ(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHB,B.eR(d,0)],t))}return B.cN(g,C.cQ,B.nR(D.bWA,40,q,g,!0,!1),!0,g)},
L1(d,e){return this.bj5(d,e)},
bj5(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L1=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bP(null,new A.cAM(),!1,d,!0,!0,null,y.g),$async$L1)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.wL().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mn(q.d,s,r,t),$async$L1)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L1,w)}}
A.aKx.prototype={}
A.Pi.prototype={
P(){var x=$.ab()
return new A.aKy(new B.aJ(C.aq,x),new B.aJ(C.aq,x))}}
A.aKy.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aS(d,w,y.w).w
return B.dX(B.x(B.a([B.h("Nova tarefa",w,w,w,w,B.aB(d).ok.r,w,w),C.a_,G.zy(x.d,x.w,"T\xedtulo"),C.S,G.zy(x.e,w,"Descri\xe7\xe3o (opcional)"),C.S,M.d5t("Prazo (opcional)",new A.ccL(x),x.f),C.aE,new P.a1R(x.r,new A.ccM(x),w),C.a_,new B.fZ("Adicionar",new A.ccN(x,d),!1,w)],y.p),C.E,C.h,C.J),C.x,w,new B.a1(20,20,20,v.f.d+20),w,C.av)}}
A.agh.prototype={
Ld(d,e,f,g){return this.ba8(0,e,f,g)},
ba8(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Ld=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cVo(g.a)
x=3
return B.d(f.a_(0,$.wI().$1(g.a).gdP(),y.B),$async$Ld)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UK(e,u,!1),$async$Ld)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Ld,w)},
b7(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cB($.cs(),new A.ckQ(),y.v,s),s)
s=e.F($.cWi().$1(new B.Zq(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dG(x))return C.a7
s=B.a([],y.G)
for(w=J.c5(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.wI().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.Q(C.CS,B.x(B.a([D.bKY,D.bKZ,new F.LE(s,new A.ckR(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pi(N)","~(dK)","C(nI)"])
A.cJc.prototype={
$1(d){return d.a===this.a},
$S:460}
A.cJd.prototype={
$1(d){return d.b},
$S:1535}
A.cB0.prototype={
$0(){return this.a.gS().a_(0,$.wL().gb2(),y.I).mM()},
$S:1}
A.cAP.prototype={
$1(d){return d.x===C.Im},
$S:97}
A.cAQ.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:436}
A.cAR.prototype={
$1(d){return d.x===C.l5},
$S:97}
A.cB_.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ao(d)),2,"0")},
$S:154}
A.cAS.prototype={
$0(){var x=this.a
return x.L1(this.b,x.gS())},
$S:0}
A.cAT.prototype={
$0(){var x=this.a
return x.p(new A.cAO(x))},
$S:0}
A.cAO.prototype={
$0(){return this.a.w=D.Ar},
$S:0}
A.cAU.prototype={
$0(){var x=this.a
return x.p(new A.cAN(x))},
$S:0}
A.cAN.prototype={
$0(){return this.a.w=D.ad9},
$S:0}
A.cAV.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.QA(w,x.gS(),this.b)},
$S:0}
A.cAW.prototype={
$1(d){return d.x===C.l5},
$S:97}
A.cAX.prototype={
$1(d){return d.x===C.l5},
$S:97}
A.cAY.prototype={
$0(){return this.a.gS().a_(0,$.wL().gb2(),y.I).ES(this.b.a)},
$S:0}
A.cAZ.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cAM.prototype={
$1(d){return D.coC},
$S:z+0}
A.ccL.prototype={
$1(d){var x=this.a
return x.p(new A.ccK(x,d))},
$S:514}
A.ccK.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccM.prototype={
$1(d){var x=this.a
return x.p(new A.ccJ(x,d))},
$S:98}
A.ccJ.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccN.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccI(u))
if(u.w!=null)return
x=B.ap(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aKx(w,v,u.f,u.r))},
$S:0}
A.ccI.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ckQ.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:38}
A.ckR.prototype={
$1(d){var x=this
return x.a.Ld(0,x.b,x.c,J.cWK(x.d,new A.ckP(d)))},
$S:z+1}
A.ckP.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cV7.prototype={
$1(d){return this.aHg(d)},
aHg(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").cu(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.am(s),o=y.P;p.q();){q=p.gD(p)
J.b6(r,B.X(J.i(o.a(q),"id")),B.dAX(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHh
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1536}
A.cNd.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaH,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c6d,x,x)],v))}u.push(C.bU)
u.push(new B.an(B.A4(D.aEg,D.chd,new A.cNa(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hu(L.ab7,new A.cNb(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mI,x,x,new A.cNc(d),x,x),x))
return B.bG(!0,new B.Q(C.NB,B.x(u,C.E,C.h,C.J),x),x,C.Z,!0)},
$S:32}
A.cNa.prototype={
$0(){return B.ap(this.a,!1).ap("done")},
$S:0}
A.cNb.prototype={
$0(){return B.ap(this.a,!1).ap("open")},
$S:0}
A.cNc.prototype={
$0(){return B.ap(this.a,!1).bz()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bw,[A.cJc,A.cJd,A.cAP,A.cAR,A.cB_,A.cAW,A.cAX,A.cAM,A.ccL,A.ccM,A.ckQ,A.ckR,A.ckP,A.cV7,A.cNd])
w(A.aRh,B.fm)
w(A.aap,B.dH)
w(A.aRg,B.dC)
x(B.bQ,[A.cB0,A.cAS,A.cAT,A.cAO,A.cAU,A.cAN,A.cAV,A.cAY,A.cAZ,A.ccK,A.ccJ,A.ccN,A.ccI,A.cNa,A.cNb,A.cNc])
w(A.cAQ,B.cJ)
w(A.aKx,B.M)
w(A.Pi,B.H)
w(A.aKy,B.a_)
w(A.agh,B.eQ)})()
B.bE(b.typeUniverse,JSON.parse('{"aap":{"H":[],"e":[],"f":[]},"Pi":{"H":[],"e":[],"f":[]},"aRg":{"a_":["aap"]},"aKy":{"a_":["Pi"]},"agh":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("ax<t<nI>?>"),D:x("ax<dK?>"),R:x("eC"),v:x("ey"),Z:x("pm"),e:x("D<a4<c,BI>>"),B:x("D<dK?>"),E:x("r<eB>"),G:x("r<dK>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BI>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dU"),N:x("c"),I:x("u4"),z:x("BH"),c:x("BI"),A:x("a7<+(c,c)>"),g:x("aKx"),q:x("dj"),h:x("a4<c,@>?"),X:x("M?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEg=new B.b0(C.cN,null,null,null,null,null)
D.aHr=new H.KK(!1,!1,null,null)
D.aHy=new B.ir(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.be4=x([D.aHy],y.p)
D.aHt=new B.TS(D.be4,0,null)
D.aHu=new B.ir(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHz=new B.ir(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHB=new E.EJ("Feito",null)
D.aHC=new E.EJ("As vossas tarefas",null)
D.aHD=new E.EJ("Pr\xf3ximas tarefas",null)
D.aHR=new B.e_("Nova",C.cT,null)
D.aI2=new B.li("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHh=new B.ca(C.cI,[],B.B("ca<c,BI>"))
D.bKY=new B.Q(C.bx,C.aaQ,null)
D.atI=new B.a1(20,2,20,10)
D.c8U=new B.E("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKZ=new B.Q(D.atI,D.c8U,null)
D.ccO=new B.E("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bLn=new B.Q(C.kG,D.ccO,null)
D.ckB=B.cb("agh")
D.bWA=new B.ff([D.ckB],B.B("ff<l_>"))
D.c6d=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chd=new B.E("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.coC=new A.Pi(null)
D.coR=new A.agh(null)
D.Ar=new A.aRh(0,"todo")
D.ad9=new A.aRh(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1Z","doV",()=>B.ev(new A.cV7(),null,!1,null,null,y.r))})()};
(a=>{a["UaXGFJXrTy3gy7IRBt6s5Oi70y8="]=a.current})($__dart_deferred_initializers__);