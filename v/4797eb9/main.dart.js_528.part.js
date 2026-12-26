((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dJY(d){var x=B.eV(new B.ez(new B.a7(Q.WD,new A.cHS(d),y.A),new A.cHT(),y.U))
return x},
cHS:function cHS(d){this.a=d},
cHT:function cHT(){},
dzo(){return new A.aa5(null)},
aQF:function aQF(d,e){this.a=d
this.b=e},
aa5:function aa5(d){this.a=d},
aQE:function aQE(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
czB:function czB(d){this.a=d},
czp:function czp(){},
czq:function czq(){},
czr:function czr(){},
czA:function czA(){},
czs:function czs(d,e){this.a=d
this.b=e},
czt:function czt(d){this.a=d},
czo:function czo(d){this.a=d},
czu:function czu(d){this.a=d},
czn:function czn(d){this.a=d},
czv:function czv(d,e){this.a=d
this.b=e},
czw:function czw(){},
czx:function czx(){},
czy:function czy(d,e){this.a=d
this.b=e},
czz:function czz(d,e){this.a=d
this.b=e},
czm:function czm(){},
aJZ:function aJZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P9:function P9(d){this.a=d},
aK_:function aK_(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cbs:function cbs(d){this.a=d},
cbr:function cbr(d,e){this.a=d
this.b=e},
cbt:function cbt(d){this.a=d},
cbq:function cbq(d,e){this.a=d
this.b=e},
cbu:function cbu(d,e){this.a=d
this.b=e},
cbp:function cbp(d){this.a=d},
afS:function afS(d){this.a=d},
cjs:function cjs(){},
cjt:function cjt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cjr:function cjr(d){this.a=d},
dFm(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dJY(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
ddx(d,e,f){var x,w=B.dx(e,0,null)
if(w.gda(w)==="/partners"){x=w.gek().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ad("/partners",new N.LB(x,!1),y.X)
return}B.ae(d).ad(e,null,y.X)},
Qp(d,e,f){return A.dMR(d,e,f)},
dMR(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qp=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.wE().gb2(),y.I)
if(!f.ax)j.Nu(f.a)
q=f.r
x=q==="parceiros"&&C.f.b1(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cq(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aVL(s,p),$async$Qp)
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
return B.d(B.rz(d,e,p,null,null,null),$async$Qp)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dnn().gdL(),y.e),$async$Qp)
case 17:n=h
p=f.c
m=p==null?null:J.h(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFm(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a97||l==null?18:19
break
case 18:x=20
return B.d(B.bP(null,new A.cLR(f,l),!1,d,!0,!1,null,y.N),$async$Qp)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EO(f.a),$async$Qp)
case 24:if(d.e!=null)d.O(y.q).f.a4(B.c6(null,null,null,null,null,C.x,null,B.i('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.S,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.ddx(d,l,m)
case 22:x=1
break
case 19:if(q===C.a96)j.Wc(f.a)
A.ddx(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qp,w)},
cTL:function cTL(){},
cLR:function cLR(d,e){this.a=d
this.b=e},
cLO:function cLO(d){this.a=d},
cLP:function cLP(d){this.a=d},
cLQ:function cLQ(d){this.a=d},
aVL(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aVL=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e7(0),$async$aVL)
case 3:u=g
p=J.a6(u)
t=B.X(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p7(d,t),$async$aVL)
case 4:r=g
p=s==null
q=B.w(p?null:J.h(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eB(r,q,t,B.w(p?null:J.h(s,"cover_photo_url")),d,t,null,null,0,null,null,C.ij)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aVL,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[137]
I=c[162]
E=c[146]
K=c[179]
G=c[156]
L=c[331]
M=c[122]
N=c[133]
H=c[84]
O=c[237]
A=a.updateHolder(c[52],A)
D=c[403]
P=c[77]
Q=c[404]
A.aQF.prototype={
I(){return"_TasksTab."+this.b}}
A.aa5.prototype={
P(){return new A.aQE(D.Ak)}}
A.aQE.prototype={
ag(){this.av()
B.jG(new A.czB(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().G($.wE(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.czp(),a1))
C.e.cl(e,new A.czq())
x=f.b
w=x.length+new B.a7(d,new A.czr(),a1).gA(0)
v=w+e.length
u=new A.czA()
t=y.p
s=B.a([new B.qJ(new A.czs(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eF("Por fazer",r===D.Ak,w,new A.czt(h),g),new B.eF("Feito",r===D.acJ,e.length,new A.czu(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.op(s,g),D.aH0,new K.n1(r,16,!1,g),B.xK(g,g,"O vosso plano",C.ik,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Ak){e=B.a([D.cnp,D.aGB],t)
if(x.length===0)e.push(D.aGr)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.H)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a98?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.eA(k,B.aR("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a1(k,", ")
i=n.ax?g:D.aGP
s.push(new B.io(D.aGp,n.e,k,i,!0,new A.czv(h,n),!1,g))}e.push(B.eO(s,0))}e.push(D.aGA)
e.push(D.bK4)
x=B.a([],t)
if(!new B.a7(d,new A.czw(),a1).gW(0).q())x.push(D.aGs)
else for(d=C.e.gW(d),a0=new B.f2(d,new A.czx(),a0.i("f2<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.io(new H.KD(!1,!1,new A.czy(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eO(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGx)
else for(o=0;o<e.length;e.length===a0||(0,B.H)(e),++o){n=e[o]
d.push(new B.io(O.PC,n.e,new A.czz(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGz,B.eO(d,0)],t))}return B.cO(g,C.cP,B.nO(D.bVg,40,q,g,!0,!1),!0,g)},
KX(d,e){return this.biF(d,e)},
biF(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$KX=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bP(null,new A.czm(),!1,d,!0,!0,null,y.g),$async$KX)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.wE().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mi(q.d,s,r,t),$async$KX)
case 4:case 1:return B.l(v,w)}})
return B.m($async$KX,w)}}
A.aJZ.prototype={}
A.P9.prototype={
P(){var x=$.ac()
return new A.aK_(new B.aL(C.as,x),new B.aL(C.as,x))}}
A.aK_.prototype={
m(){var x=this.d,w=$.ac()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aS(d,w,y.w).w
return B.e_(B.x(B.a([B.i("Nova tarefa",w,w,w,w,B.aF(d).ok.r,w,w),C.a0,G.zs(x.d,x.w,"T\xedtulo"),C.U,G.zs(x.e,w,"Descri\xe7\xe3o (opcional)"),C.U,M.d3Z("Prazo (opcional)",new A.cbs(x),x.f),C.aE,new P.a1t(x.r,new A.cbt(x),w),C.a0,new B.fU("Adicionar",new A.cbu(x,d),!1,w)],y.p),C.E,C.h,C.J),C.x,w,new B.a_(20,20,20,v.f.d+20),w,C.av)}}
A.afS.prototype={
L7(d,e,f,g){return this.b9K(0,e,f,g)},
b9K(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$L7=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cU1(g.a)
x=3
return B.d(f.a_(0,$.wB().$1(g.a).gdL(),y.B),$async$L7)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.Uw(e,u,!1),$async$L7)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L7,w)},
b7(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cx($.cq(),new A.cjs(),y.v,s),s)
s=e.G($.cUW().$1(new B.Z4(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dE(x))return C.a9
s=B.a([],y.G)
for(w=J.c7(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wB().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.Q(C.CI,B.x(B.a([D.bJF,D.bJG,new F.Lx(s,new A.cjt(this,d,e,x),v,null)],y.p),C.E,C.h,C.l),null)}}
var z=a.updateTypes(["P9(N)","~(dH)","B(nE)"])
A.cHS.prototype={
$1(d){return d.a===this.a},
$S:268}
A.cHT.prototype={
$1(d){return d.b},
$S:1530}
A.czB.prototype={
$0(){return this.a.gS().a_(0,$.wE().gb2(),y.I).mF()},
$S:1}
A.czp.prototype={
$1(d){return d.x===C.I6},
$S:96}
A.czq.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:307}
A.czr.prototype={
$1(d){return d.x===C.l2},
$S:96}
A.czA.prototype={
$1(d){return C.f.aP(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ao(d)),2,"0")},
$S:157}
A.czs.prototype={
$0(){var x=this.a
return x.KX(this.b,x.gS())},
$S:0}
A.czt.prototype={
$0(){var x=this.a
return x.p(new A.czo(x))},
$S:0}
A.czo.prototype={
$0(){return this.a.w=D.Ak},
$S:0}
A.czu.prototype={
$0(){var x=this.a
return x.p(new A.czn(x))},
$S:0}
A.czn.prototype={
$0(){return this.a.w=D.acJ},
$S:0}
A.czv.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qp(w,x.gS(),this.b)},
$S:0}
A.czw.prototype={
$1(d){return d.x===C.l2},
$S:96}
A.czx.prototype={
$1(d){return d.x===C.l2},
$S:96}
A.czy.prototype={
$0(){return this.a.gS().a_(0,$.wE().gb2(),y.I).EO(this.b.a)},
$S:0}
A.czz.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.czm.prototype={
$1(d){return D.cna},
$S:z+0}
A.cbs.prototype={
$1(d){var x=this.a
return x.p(new A.cbr(x,d))},
$S:519}
A.cbr.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cbt.prototype={
$1(d){var x=this.a
return x.p(new A.cbq(x,d))},
$S:113}
A.cbq.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cbu.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cbp(u))
if(u.w!=null)return
x=B.ap(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aJZ(w,v,u.f,u.r))},
$S:0}
A.cbp.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cjs.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.cjt.prototype={
$1(d){var x=this
return x.a.L7(0,x.b,x.c,J.cVn(x.d,new A.cjr(d)))},
$S:z+1}
A.cjr.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cTL.prototype={
$1(d){return this.aGU(d)},
aGU(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").cs(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.al(s),o=y.P;p.q();){q=p.gD(p)
J.b6(r,B.X(J.h(o.a(q),"id")),B.dzn(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bFY
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1531}
A.cLR.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.i(w.e,x,x,x,x,C.aah,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.i(C.f.B(w),x,x,x,x,D.c4U,x,x)],v))}u.push(C.bS)
u.push(new B.an(B.A_(D.aDf,D.cfN,new A.cLO(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hs(L.aaJ,new A.cLP(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mG,x,x,new A.cLQ(d),x,x),x))
return B.bE(!0,new B.Q(C.Ng,B.x(u,C.E,C.h,C.J),x),x,C.Z,!0)},
$S:29}
A.cLO.prototype={
$0(){return B.ap(this.a,!1).ap("done")},
$S:0}
A.cLP.prototype={
$0(){return B.ap(this.a,!1).ap("open")},
$S:0}
A.cLQ.prototype={
$0(){return B.ap(this.a,!1).bz()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.cHS,A.cHT,A.czp,A.czr,A.czA,A.czw,A.czx,A.czm,A.cbs,A.cbt,A.cjs,A.cjt,A.cjr,A.cTL,A.cLR])
w(A.aQF,B.fi)
w(A.aa5,B.dF)
w(A.aQE,B.dB)
x(B.bS,[A.czB,A.czs,A.czt,A.czo,A.czu,A.czn,A.czv,A.czy,A.czz,A.cbr,A.cbq,A.cbu,A.cbp,A.cLO,A.cLP,A.cLQ])
w(A.czq,B.cJ)
w(A.aJZ,B.M)
w(A.P9,B.I)
w(A.aK_,B.a2)
w(A.afS,B.eT)})()
B.bF(b.typeUniverse,JSON.parse('{"aa5":{"I":[],"e":[],"f":[]},"P9":{"I":[],"e":[],"f":[]},"aQE":{"a2":["aa5"]},"aK_":{"a2":["P9"]},"afS":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nE>?>"),D:x("ax<dH?>"),R:x("eB"),v:x("ex"),Z:x("pm"),e:x("D<a4<c,BB>>"),B:x("D<dH?>"),E:x("r<eF>"),G:x("r<dH>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BB>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dS"),N:x("c"),I:x("rf"),z:x("BA"),c:x("BB"),A:x("a7<+(c,c)>"),g:x("aJZ"),q:x("df"),h:x("a4<c,@>?"),X:x("M?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDf=new B.b2(C.cK,null,null,null,null,null)
D.aGp=new H.KD(!1,!1,null,null)
D.aGw=new B.io(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bcY=x([D.aGw],y.p)
D.aGr=new B.TG(D.bcY,0,null)
D.aGs=new B.io(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGx=new B.io(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGz=new E.Ez("Feito",null)
D.aGA=new E.Ez("As vossas tarefas",null)
D.aGB=new E.Ez("Pr\xf3ximas tarefas",null)
D.aGP=new B.dY("Nova",C.cS,null)
D.aH0=new B.ld("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bFY=new B.c8(C.cF,[],B.C("c8<c,BB>"))
D.bJF=new B.Q(C.bu,C.aar,null)
D.asK=new B.a_(20,2,20,10)
D.c7z=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bJG=new B.Q(D.asK,D.c7z,null)
D.cbq=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bK4=new B.Q(C.kB,D.cbq,null)
D.cj8=B.c9("afS")
D.bVg=new B.fc([D.cj8],B.C("fc<lm>"))
D.c4U=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfN=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cna=new A.P9(null)
D.cnp=new A.afS(null)
D.Ak=new A.aQF(0,"todo")
D.acJ=new A.aQF(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0t","dnn",()=>B.eu(new A.cTL(),null,!1,null,null,y.r))})()};
(a=>{a["f31nAjV2JvVOj7W1xzuoJu1Hh9s="]=a.current})($__dart_deferred_initializers__);