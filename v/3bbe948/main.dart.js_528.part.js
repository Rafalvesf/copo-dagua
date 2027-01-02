((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dLy(d){var x=B.eW(new B.ez(new B.a7(Q.WT,new A.cJh(d),y.A),new A.cJi(),y.U))
return x},
cJh:function cJh(d){this.a=d},
cJi:function cJi(){},
dB2(){return new A.aah(null)},
aR3:function aR3(d,e){this.a=d
this.b=e},
aah:function aah(d){this.a=d},
aR2:function aR2(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cB3:function cB3(d){this.a=d},
cAS:function cAS(){},
cAT:function cAT(){},
cAU:function cAU(){},
cB2:function cB2(){},
cAV:function cAV(d,e){this.a=d
this.b=e},
cAW:function cAW(d){this.a=d},
cAR:function cAR(d){this.a=d},
cAX:function cAX(d){this.a=d},
cAQ:function cAQ(d){this.a=d},
cAY:function cAY(d,e){this.a=d
this.b=e},
cAZ:function cAZ(){},
cB_:function cB_(){},
cB0:function cB0(d,e){this.a=d
this.b=e},
cB1:function cB1(d,e){this.a=d
this.b=e},
cAP:function cAP(){},
aKo:function aKo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pd:function Pd(d){this.a=d},
aKp:function aKp(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ccp:function ccp(d){this.a=d},
cco:function cco(d,e){this.a=d
this.b=e},
ccq:function ccq(d){this.a=d},
ccn:function ccn(d,e){this.a=d
this.b=e},
ccr:function ccr(d,e){this.a=d
this.b=e},
ccm:function ccm(d){this.a=d},
ag6:function ag6(d){this.a=d},
ckR:function ckR(){},
ckS:function ckS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ckQ:function ckQ(d){this.a=d},
dH_(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dLy(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
df5(d,e,f){var x,w=B.dn(e,0,null)
if(w.gdc(w)==="/partners"){x=w.gej().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ad("/partners",new N.AN(x,!1),y.X)
return}B.ae(d).ad(e,null,y.X)},
Qu(d,e,f){return A.dOt(d,e,f)},
dOt(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qu=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.wH().gb1(),y.I)
if(!f.ax)j.Nu(f.a)
q=f.r
x=q==="parceiros"&&C.f.aY(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.co(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aW9(s,p),$async$Qu)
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
return B.d(B.rI(d,e,p,null,null,null),$async$Qu)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dp_().gdH(),y.e),$async$Qu)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dH_(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9q||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cNj(f,l),!1,d,!0,!1,null,y.N),$async$Qu)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EP(f.a),$async$Qu)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c7(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.df5(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9p)j.Wj(f.a)
A.df5(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qu,w)},
cVg:function cVg(){},
cNj:function cNj(d,e){this.a=d
this.b=e},
cNg:function cNg(d){this.a=d},
cNh:function cNh(d){this.a=d},
cNi:function cNi(d){this.a=d},
aW9(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aW9=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).e6(0),$async$aW9)
case 3:u=g
p=J.a6(u)
t=B.X(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p6(d,t),$async$aW9)
case 4:r=g
p=s==null
q=B.x(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eB(r,q,t,B.x(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.is)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aW9,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[164]
E=c[148]
K=c[182]
G=c[157]
L=c[333]
M=c[122]
N=c[135]
H=c[84]
O=c[240]
A=a.updateHolder(c[52],A)
D=c[402]
P=c[77]
Q=c[403]
A.aR3.prototype={
I(){return"_TasksTab."+this.b}}
A.aah.prototype={
R(){return new A.aR2(D.As)}}
A.aR2.prototype={
ag(){this.aq()
B.jJ(new A.cB3(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.wH(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cAS(),a1))
C.e.cj(e,new A.cAT())
x=f.b
w=x.length+new B.a7(d,new A.cAU(),a1).gA(0)
v=w+e.length
u=new A.cB2()
t=y.p
s=B.a([new B.qP(new A.cAV(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eF("Por fazer",r===D.As,w,new A.cAW(h),g),new B.eF("Feito",r===D.ad3,e.length,new A.cAX(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.op(s,g),D.aHu,new K.n4(r,16,!1,g),B.xM(g,g,"O vosso plano",C.it,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.As){e=B.a([D.com,D.aH5],t)
if(x.length===0)e.push(D.aGW)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.H)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9r?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ew(k,B.aT("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aHi
s.push(new B.iV(D.aGU,n.e,k,i,!0,new A.cAY(h,n),!1,g))}e.push(B.f9(s,0))}e.push(D.aH4)
e.push(D.bKA)
x=B.a([],t)
if(!new B.a7(d,new A.cAZ(),a1).gV(0).q())x.push(D.aGX)
else for(d=C.e.gV(d),a0=new B.f4(d,new A.cB_(),a0.i("f4<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iV(new H.KH(!1,!1,new A.cB0(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.f9(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aH1)
else for(o=0;o<e.length;e.length===a0||(0,B.H)(e),++o){n=e[o]
d.push(new B.iV(O.PR,n.e,new A.cB1(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aH3,B.f9(d,0)],t))}return B.cO(g,C.cO,B.nQ(D.bW_,40,q,g,!0,!1),!0,g)},
KY(d,e){return this.biW(d,e)},
biW(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$KY=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.cAP(),!1,d,!0,!0,null,y.g),$async$KY)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.wH().gb1(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mj(q.d,s,r,t),$async$KY)
case 4:case 1:return B.l(v,w)}})
return B.m($async$KY,w)}}
A.aKo.prototype={}
A.Pd.prototype={
R(){var x=$.ab()
return new A.aKp(new B.aL(C.ar,x),new B.aL(C.ar,x))}}
A.aKp.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dZ(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.Z,G.zu(x.d,x.w,"T\xedtulo"),C.V,G.zu(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d5u("Prazo (opcional)",new A.ccp(x),x.f),C.aC,new P.a1E(x.r,new A.ccq(x),w),C.Z,new B.fX("Adicionar",new A.ccr(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.a_(20,20,20,v.f.d+20),w,C.aw)}}
A.ag6.prototype={
L8(d,e,f,g){return this.ba0(0,e,f,g)},
ba0(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$L8=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cVx(g.a)
x=3
return B.d(f.a_(0,$.wF().$1(g.a).gdH(),y.B),$async$L8)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UG(e,u,!1),$async$L8)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L8,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cy($.co(),new A.ckR(),y.v,s),s)
s=e.F($.cWp().$1(new B.Ze(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dE(x))return C.a9
s=B.a([],y.G)
for(w=J.c6(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.wF().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aO(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.O(C.CM,B.w(B.a([D.bKa,D.bKb,new F.LB(s,new A.ckS(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pd(M)","~(dH)","C(nH)"])
A.cJh.prototype={
$1(d){return d.a===this.a},
$S:174}
A.cJi.prototype={
$1(d){return d.b},
$S:1535}
A.cB3.prototype={
$0(){return this.a.gP().a_(0,$.wH().gb1(),y.I).mG()},
$S:1}
A.cAS.prototype={
$1(d){return d.x===C.If},
$S:93}
A.cAT.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:395}
A.cAU.prototype={
$1(d){return d.x===C.la},
$S:93}
A.cB2.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:130}
A.cAV.prototype={
$0(){var x=this.a
return x.KY(this.b,x.gP())},
$S:0}
A.cAW.prototype={
$0(){var x=this.a
return x.p(new A.cAR(x))},
$S:0}
A.cAR.prototype={
$0(){return this.a.w=D.As},
$S:0}
A.cAX.prototype={
$0(){var x=this.a
return x.p(new A.cAQ(x))},
$S:0}
A.cAQ.prototype={
$0(){return this.a.w=D.ad3},
$S:0}
A.cAY.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qu(w,x.gP(),this.b)},
$S:0}
A.cAZ.prototype={
$1(d){return d.x===C.la},
$S:93}
A.cB_.prototype={
$1(d){return d.x===C.la},
$S:93}
A.cB0.prototype={
$0(){return this.a.gP().a_(0,$.wH().gb1(),y.I).EP(this.b.a)},
$S:0}
A.cB1.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cAP.prototype={
$1(d){return D.co7},
$S:z+0}
A.ccp.prototype={
$1(d){var x=this.a
return x.p(new A.cco(x,d))},
$S:528}
A.cco.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccq.prototype={
$1(d){var x=this.a
return x.p(new A.ccn(x,d))},
$S:109}
A.ccn.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccr.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccm(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ao(new A.aKo(w,v,u.f,u.r))},
$S:0}
A.ccm.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ckR.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.ckS.prototype={
$1(d){var x=this
return x.a.L8(0,x.b,x.c,J.cWS(x.d,new A.ckQ(d)))},
$S:z+1}
A.ckQ.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cVg.prototype={
$1(d){return this.aH5(d)},
aH5(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cs(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.ak(s),o=y.P;p.q();){q=p.gD(p)
J.b5(r,B.X(J.i(o.a(q),"id")),B.dB1(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGt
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
A.cNj.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaB,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c5L,x,x)],v))}u.push(C.bS)
u.push(new B.an(B.A0(D.aDF,D.cgL,new A.cNg(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hw(L.ab2,new A.cNh(d),x),x)],v))
u.push(C.av)
u.push(new B.an(B.cU(C.mK,x,x,new A.cNi(d),x,x),x))
return B.bF(!0,new B.O(C.NA,B.w(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:29}
A.cNg.prototype={
$0(){return B.ao(this.a,!1).ao("done")},
$S:0}
A.cNh.prototype={
$0(){return B.ao(this.a,!1).ao("open")},
$S:0}
A.cNi.prototype={
$0(){return B.ao(this.a,!1).bu()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.cJh,A.cJi,A.cAS,A.cAU,A.cB2,A.cAZ,A.cB_,A.cAP,A.ccp,A.ccq,A.ckR,A.ckS,A.ckQ,A.cVg,A.cNj])
w(A.aR3,B.fj)
w(A.aah,B.dF)
w(A.aR2,B.dC)
x(B.bS,[A.cB3,A.cAV,A.cAW,A.cAR,A.cAX,A.cAQ,A.cAY,A.cB0,A.cB1,A.cco,A.ccn,A.ccr,A.ccm,A.cNg,A.cNh,A.cNi])
w(A.cAT,B.cG)
w(A.aKo,B.N)
w(A.Pd,B.I)
w(A.aKp,B.a2)
w(A.ag6,B.eT)})()
B.bH(b.typeUniverse,JSON.parse('{"aah":{"I":[],"e":[],"f":[]},"Pd":{"I":[],"e":[],"f":[]},"aR2":{"a2":["aah"]},"aKp":{"a2":["Pd"]},"ag6":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("ax<t<nH>?>"),D:x("ax<dH?>"),R:x("eB"),v:x("ex"),Z:x("pm"),e:x("D<a4<c,BF>>"),B:x("D<dH?>"),E:x("r<eF>"),G:x("r<dH>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BF>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dQ"),N:x("c"),I:x("rm"),z:x("BE"),c:x("BF"),A:x("a7<+(c,c)>"),g:x("aKo"),q:x("dk"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDF=new B.b0(C.cD,null,null,null,null,null)
D.aGU=new H.KH(!1,!1,null,null)
D.aH0=new B.iV(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdr=x([D.aH0],y.p)
D.aGW=new B.TQ(D.bdr,0,null)
D.aGX=new B.iV(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aH1=new B.iV(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aH3=new E.EF("Feito",null)
D.aH4=new E.EF("As vossas tarefas",null)
D.aH5=new E.EF("Pr\xf3ximas tarefas",null)
D.aHi=new B.e7("Nova",C.cW,null)
D.aHu=new B.lf("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGt=new B.c8(C.cF,[],B.B("c8<c,BF>"))
D.bKa=new B.O(C.bx,C.aaK,null)
D.ate=new B.a_(20,2,20,10)
D.c8u=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKb=new B.O(D.ate,D.c8u,null)
D.cco=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKA=new B.O(C.kD,D.cco,null)
D.ck7=B.ca("ag6")
D.bW_=new B.fd([D.ck7],B.B("fd<lo>"))
D.c5L=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgL=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.co7=new A.Pd(null)
D.com=new A.ag6(null)
D.As=new A.aR3(0,"todo")
D.ad3=new A.aR3(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e25","dp_",()=>B.et(new A.cVg(),null,!1,null,null,y.r))})()};
(a=>{a["y9UcX6W+ZihZmYSZt8fnevxF0CI="]=a.current})($__dart_deferred_initializers__);