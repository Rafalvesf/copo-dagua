((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dL_(d){var x=B.eV(new B.ez(new B.a7(Q.WQ,new A.cIM(d),y.A),new A.cIN(),y.U))
return x},
cIM:function cIM(d){this.a=d},
cIN:function cIN(){},
dAu(){return new A.aad(null)},
aQU:function aQU(d,e){this.a=d
this.b=e},
aad:function aad(d){this.a=d},
aQT:function aQT(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cAE:function cAE(d){this.a=d},
cAs:function cAs(){},
cAt:function cAt(){},
cAu:function cAu(){},
cAD:function cAD(){},
cAv:function cAv(d,e){this.a=d
this.b=e},
cAw:function cAw(d){this.a=d},
cAr:function cAr(d){this.a=d},
cAx:function cAx(d){this.a=d},
cAq:function cAq(d){this.a=d},
cAy:function cAy(d,e){this.a=d
this.b=e},
cAz:function cAz(){},
cAA:function cAA(){},
cAB:function cAB(d,e){this.a=d
this.b=e},
cAC:function cAC(d,e){this.a=d
this.b=e},
cAp:function cAp(){},
aKd:function aKd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pa:function Pa(d){this.a=d},
aKe:function aKe(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cc1:function cc1(d){this.a=d},
cc0:function cc0(d,e){this.a=d
this.b=e},
cc2:function cc2(d){this.a=d},
cc_:function cc_(d,e){this.a=d
this.b=e},
cc3:function cc3(d,e){this.a=d
this.b=e},
cbZ:function cbZ(d){this.a=d},
ag3:function ag3(d){this.a=d},
ckr:function ckr(){},
cks:function cks(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ckq:function ckq(d){this.a=d},
dGr(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dL_(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dew(d,e,f){var x,w=B.dn(e,0,null)
if(w.gdc(w)==="/partners"){x=w.gej().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ad("/partners",new N.AM(x,!1),y.X)
return}B.ae(d).ad(e,null,y.X)},
Qt(d,e,f){return A.dNU(d,e,f)},
dNU(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qt=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.wH().gb0(),y.I)
if(!f.ax)j.Nv(f.a)
q=f.r
x=q==="parceiros"&&C.f.b2(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.co(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aW_(s,p),$async$Qt)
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
return B.d(B.rF(d,e,p,null,null,null),$async$Qt)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dor().gdL(),y.e),$async$Qt)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dGr(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9m||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cMM(f,l),!1,d,!0,!1,null,y.N),$async$Qt)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EP(f.a),$async$Qt)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c6(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dew(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9l)j.Wj(f.a)
A.dew(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qt,w)},
cUJ:function cUJ(){},
cMM:function cMM(d,e){this.a=d
this.b=e},
cMJ:function cMJ(d){this.a=d},
cMK:function cMK(d){this.a=d},
cML:function cML(d){this.a=d},
aW_(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aW_=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e6(0),$async$aW_)
case 3:u=g
p=J.a6(u)
t=B.X(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p6(d,t),$async$aW_)
case 4:r=g
p=s==null
q=B.x(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eB(r,q,t,B.x(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.ip)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aW_,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[138]
I=c[163]
E=c[147]
K=c[181]
G=c[156]
L=c[330]
M=c[122]
N=c[134]
H=c[84]
O=c[239]
A=a.updateHolder(c[52],A)
D=c[400]
P=c[77]
Q=c[401]
A.aQU.prototype={
I(){return"_TasksTab."+this.b}}
A.aad.prototype={
R(){return new A.aQT(D.Ap)}}
A.aQT.prototype={
ag(){this.aq()
B.jJ(new A.cAE(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.wH(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cAs(),a1))
C.e.cj(e,new A.cAt())
x=f.b
w=x.length+new B.a7(d,new A.cAu(),a1).gA(0)
v=w+e.length
u=new A.cAD()
t=y.p
s=B.a([new B.qN(new A.cAv(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eF("Por fazer",r===D.Ap,w,new A.cAw(h),g),new B.eF("Feito",r===D.ad_,e.length,new A.cAx(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.op(s,g),D.aHr,new K.n4(r,16,!1,g),B.xM(g,g,"O vosso plano",C.iq,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Ap){e=B.a([D.cof,D.aH2],t)
if(x.length===0)e.push(D.aGT)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.H)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9n?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ew(k,B.aT("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aHf
s.push(new B.iG(D.aGR,n.e,k,i,!0,new A.cAy(h,n),!1,g))}e.push(B.f2(s,0))}e.push(D.aH1)
e.push(D.bKy)
x=B.a([],t)
if(!new B.a7(d,new A.cAz(),a1).gW(0).q())x.push(D.aGU)
else for(d=C.e.gW(d),a0=new B.fg(d,new A.cAA(),a0.i("fg<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iG(new H.KF(!1,!1,new A.cAB(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.f2(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGZ)
else for(o=0;o<e.length;e.length===a0||(0,B.H)(e),++o){n=e[o]
d.push(new B.iG(O.PO,n.e,new A.cAC(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aH0,B.f2(d,0)],t))}return B.cO(g,C.cP,B.nP(D.bVV,40,q,g,!0,!1),!0,g)},
KZ(d,e){return this.biX(d,e)},
biX(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$KZ=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.cAp(),!1,d,!0,!0,null,y.g),$async$KZ)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.wH().gb0(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mk(q.d,s,r,t),$async$KZ)
case 4:case 1:return B.l(v,w)}})
return B.m($async$KZ,w)}}
A.aKd.prototype={}
A.Pa.prototype={
R(){var x=$.ab()
return new A.aKe(new B.aL(C.ar,x),new B.aL(C.ar,x))}}
A.aKe.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dZ(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.Z,G.zu(x.d,x.w,"T\xedtulo"),C.V,G.zu(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d4W("Prazo (opcional)",new A.cc1(x),x.f),C.aC,new P.a1A(x.r,new A.cc2(x),w),C.Z,new B.fX("Adicionar",new A.cc3(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.av)}}
A.ag3.prototype={
L9(d,e,f,g){return this.ba1(0,e,f,g)},
ba1(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$L9=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cV_(g.a)
x=3
return B.d(f.a_(0,$.wF().$1(g.a).gdL(),y.B),$async$L9)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UF(e,u,!1),$async$L9)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L9,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cy($.co(),new A.ckr(),y.v,s),s)
s=e.F($.cVU().$1(new B.Zd(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dE(x))return C.a9
s=B.a([],y.G)
for(w=J.c7(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.wF().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.P(C.CK,B.w(B.a([D.bK8,D.bK9,new F.Lz(s,new A.cks(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pa(M)","~(dH)","B(nG)"])
A.cIM.prototype={
$1(d){return d.a===this.a},
$S:162}
A.cIN.prototype={
$1(d){return d.b},
$S:1531}
A.cAE.prototype={
$0(){return this.a.gP().a_(0,$.wH().gb0(),y.I).mG()},
$S:1}
A.cAs.prototype={
$1(d){return d.x===C.Ia},
$S:99}
A.cAt.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:308}
A.cAu.prototype={
$1(d){return d.x===C.l7},
$S:99}
A.cAD.prototype={
$1(d){return C.f.aP(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:150}
A.cAv.prototype={
$0(){var x=this.a
return x.KZ(this.b,x.gP())},
$S:0}
A.cAw.prototype={
$0(){var x=this.a
return x.p(new A.cAr(x))},
$S:0}
A.cAr.prototype={
$0(){return this.a.w=D.Ap},
$S:0}
A.cAx.prototype={
$0(){var x=this.a
return x.p(new A.cAq(x))},
$S:0}
A.cAq.prototype={
$0(){return this.a.w=D.ad_},
$S:0}
A.cAy.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qt(w,x.gP(),this.b)},
$S:0}
A.cAz.prototype={
$1(d){return d.x===C.l7},
$S:99}
A.cAA.prototype={
$1(d){return d.x===C.l7},
$S:99}
A.cAB.prototype={
$0(){return this.a.gP().a_(0,$.wH().gb0(),y.I).EP(this.b.a)},
$S:0}
A.cAC.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cAp.prototype={
$1(d){return D.co0},
$S:z+0}
A.cc1.prototype={
$1(d){var x=this.a
return x.p(new A.cc0(x,d))},
$S:518}
A.cc0.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cc2.prototype={
$1(d){var x=this.a
return x.p(new A.cc_(x,d))},
$S:125}
A.cc_.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cc3.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cbZ(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aKd(w,v,u.f,u.r))},
$S:0}
A.cbZ.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ckr.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.cks.prototype={
$1(d){var x=this
return x.a.L9(0,x.b,x.c,J.cWl(x.d,new A.ckq(d)))},
$S:z+1}
A.ckq.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cUJ.prototype={
$1(d){return this.aH5(d)},
aH5(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cs(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.ak(s),o=y.P;p.q();){q=p.gD(p)
J.b5(r,B.X(J.i(o.a(q),"id")),B.dAt(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGr
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1532}
A.cMM.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aax,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c5D,x,x)],v))}u.push(C.bS)
u.push(new B.an(B.A0(D.aDD,D.cgD,new A.cMJ(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hw(L.aaZ,new A.cMK(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mK,x,x,new A.cML(d),x,x),x))
return B.bF(!0,new B.P(C.Nt,B.w(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:29}
A.cMJ.prototype={
$0(){return B.ao(this.a,!1).ap("done")},
$S:0}
A.cMK.prototype={
$0(){return B.ao(this.a,!1).ap("open")},
$S:0}
A.cML.prototype={
$0(){return B.ao(this.a,!1).bu()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.cIM,A.cIN,A.cAs,A.cAu,A.cAD,A.cAz,A.cAA,A.cAp,A.cc1,A.cc2,A.ckr,A.cks,A.ckq,A.cUJ,A.cMM])
w(A.aQU,B.fi)
w(A.aad,B.dF)
w(A.aQT,B.dC)
x(B.bS,[A.cAE,A.cAv,A.cAw,A.cAr,A.cAx,A.cAq,A.cAy,A.cAB,A.cAC,A.cc0,A.cc_,A.cc3,A.cbZ,A.cMJ,A.cMK,A.cML])
w(A.cAt,B.cI)
w(A.aKd,B.N)
w(A.Pa,B.I)
w(A.aKe,B.a2)
w(A.ag3,B.eT)})()
B.bG(b.typeUniverse,JSON.parse('{"aad":{"I":[],"e":[],"f":[]},"Pa":{"I":[],"e":[],"f":[]},"aQT":{"a2":["aad"]},"aKe":{"a2":["Pa"]},"ag3":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nG>?>"),D:x("ax<dH?>"),R:x("eB"),v:x("ex"),Z:x("pm"),e:x("D<a4<c,BF>>"),B:x("D<dH?>"),E:x("r<eF>"),G:x("r<dH>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BF>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dQ"),N:x("c"),I:x("rk"),z:x("BE"),c:x("BF"),A:x("a7<+(c,c)>"),g:x("aKd"),q:x("dj"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDD=new B.b0(C.cD,null,null,null,null,null)
D.aGR=new H.KF(!1,!1,null,null)
D.aGY=new B.iG(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdo=x([D.aGY],y.p)
D.aGT=new B.TQ(D.bdo,0,null)
D.aGU=new B.iG(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGZ=new B.iG(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aH0=new E.EF("Feito",null)
D.aH1=new E.EF("As vossas tarefas",null)
D.aH2=new E.EF("Pr\xf3ximas tarefas",null)
D.aHf=new B.e7("Nova",C.cW,null)
D.aHr=new B.lf("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGr=new B.c8(C.cF,[],B.C("c8<c,BF>"))
D.bK8=new B.P(C.bx,C.aaG,null)
D.atb=new B.Z(20,2,20,10)
D.c8l=new B.E("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bK9=new B.P(D.atb,D.c8l,null)
D.ccf=new B.E("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKy=new B.P(C.kC,D.ccf,null)
D.ck0=B.ca("ag3")
D.bVV=new B.fb([D.ck0],B.C("fb<lo>"))
D.c5D=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgD=new B.E("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.co0=new A.Pa(null)
D.cof=new A.ag3(null)
D.Ap=new A.aQU(0,"todo")
D.ad_=new A.aQU(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1w","dor",()=>B.et(new A.cUJ(),null,!1,null,null,y.r))})()};
(a=>{a["l6I/IpKVGzLE+JZelf8buz54smc="]=a.current})($__dart_deferred_initializers__);