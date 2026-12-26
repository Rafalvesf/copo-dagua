((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dLa(d){var x=B.f2(new B.ez(new B.a7(Q.WV,new A.cIY(d),y.A),new A.cIZ(),y.U))
return x},
cIY:function cIY(d){this.a=d},
cIZ:function cIZ(){},
dAG(){return new A.aaq(null)},
aRg:function aRg(d,e){this.a=d
this.b=e},
aaq:function aaq(d){this.a=d},
aRf:function aRf(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cAP:function cAP(d){this.a=d},
cAD:function cAD(){},
cAE:function cAE(){},
cAF:function cAF(){},
cAO:function cAO(){},
cAG:function cAG(d,e){this.a=d
this.b=e},
cAH:function cAH(d){this.a=d},
cAC:function cAC(d){this.a=d},
cAI:function cAI(d){this.a=d},
cAB:function cAB(d){this.a=d},
cAJ:function cAJ(d,e){this.a=d
this.b=e},
cAK:function cAK(){},
cAL:function cAL(){},
cAM:function cAM(d,e){this.a=d
this.b=e},
cAN:function cAN(d,e){this.a=d
this.b=e},
cAA:function cAA(){},
aKv:function aKv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pj:function Pj(d){this.a=d},
aKw:function aKw(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ccE:function ccE(d){this.a=d},
ccD:function ccD(d,e){this.a=d
this.b=e},
ccF:function ccF(d){this.a=d},
ccC:function ccC(d,e){this.a=d
this.b=e},
ccG:function ccG(d,e){this.a=d
this.b=e},
ccB:function ccB(d){this.a=d},
agi:function agi(d){this.a=d},
ckJ:function ckJ(){},
ckK:function ckK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ckI:function ckI(d){this.a=d},
dGC(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dLa(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
deN(d,e,f){var x,w=B.dz(e,0,null)
if(w.gde(w)==="/partners"){x=w.gem().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ag("/partners",new N.LJ(x,!1),y.X)
return}B.ae(d).ag(e,null,y.X)},
QB(d,e,f){return A.dO2(d,e,f)},
dO2(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$QB=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.wK().gb1(),y.I)
if(!f.ax)j.NC(f.a)
q=f.r
x=q==="parceiros"&&C.f.b2(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cs(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aWm(s,p),$async$QB)
case 11:r=h
if(d.e!=null){p=r.a
B.ae(d).ag("/chat/"+p,r,y.X)}x=1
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
return B.d(B.rF(d,e,p,null,null,null),$async$QB)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.doD().gdP(),y.e),$async$QB)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dGC(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9v||l==null?18:19
break
case 18:x=20
return B.d(B.bQ(null,new A.cMY(f,l),!1,d,!0,!1,null,y.N),$async$QB)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.ER(f.a),$async$QB)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c8(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.deN(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9u)j.Wn(f.a)
A.deN(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$QB,w)},
cUS:function cUS(){},
cMY:function cMY(d,e){this.a=d
this.b=e},
cMV:function cMV(d){this.a=d},
cMW:function cMW(d){this.a=d},
cMX:function cMX(d){this.a=d},
aWm(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWm=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e8(0),$async$aWm)
case 3:u=g
p=J.a6(u)
t=B.Y(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.qc(d,t),$async$aWm)
case 4:r=g
p=s==null
q=B.w(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eC(r,q,t,B.w(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.j9)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWm,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[164]
E=c[148]
K=c[181]
G=c[157]
L=c[338]
M=c[123]
N=c[135]
H=c[85]
O=c[244]
A=a.updateHolder(c[52],A)
D=c[409]
P=c[78]
Q=c[410]
A.aRg.prototype={
I(){return"_TasksTab."+this.b}}
A.aaq.prototype={
P(){return new A.aRf(D.An)}}
A.aRf.prototype={
ae(){this.ar()
B.jI(new A.cAP(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().F($.wK(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cAD(),a1))
C.e.cu(e,new A.cAE())
x=f.b
w=x.length+new B.a7(d,new A.cAF(),a1).gA(0)
v=w+e.length
u=new A.cAO()
t=y.p
s=B.a([new B.qN(new A.cAG(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eB("Por fazer",r===D.An,w,new A.cAH(h),g),new B.eB("Feito",r===D.ad6,e.length,new A.cAI(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pv(s,g),D.aHZ,new K.n2(r,16,!1,g),B.xO(g,g,"O vosso plano",C.io,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.An){e=B.a([D.coI,D.aHz],t)
if(x.length===0)e.push(D.aHp)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9w?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ew(k,B.aT("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aHN
s.push(new B.iq(D.aHn,n.e,k,i,!0,new A.cAJ(h,n),!1,g))}e.push(B.eR(s,0))}e.push(D.aHy)
e.push(D.bLg)
x=B.a([],t)
if(!new B.a7(d,new A.cAK(),a1).gW(0).q())x.push(D.aHq)
else for(d=C.e.gW(d),a0=new B.fl(d,new A.cAL(),a0.i("fl<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iq(new H.KK(!1,!1,new A.cAM(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eR(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHv)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iq(O.PV,n.e,new A.cAN(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHx,B.eR(d,0)],t))}return B.cN(g,C.cQ,B.nR(D.bWr,40,q,g,!0,!1),!0,g)},
L1(d,e){return this.bj2(d,e)},
bj2(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L1=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bQ(null,new A.cAA(),!1,d,!0,!0,null,y.g),$async$L1)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.wK().gb1(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mn(q.d,s,r,t),$async$L1)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L1,w)}}
A.aKv.prototype={}
A.Pj.prototype={
P(){var x=$.aa()
return new A.aKw(new B.aI(C.ap,x),new B.aI(C.ap,x))}}
A.aKw.prototype={
m(){var x=this.d,w=$.aa()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aS(d,w,y.w).w
return B.dW(B.x(B.a([B.h("Nova tarefa",w,w,w,w,B.aB(d).ok.r,w,w),C.a_,G.zw(x.d,x.w,"T\xedtulo"),C.S,G.zw(x.e,w,"Descri\xe7\xe3o (opcional)"),C.S,M.d5a("Prazo (opcional)",new A.ccE(x),x.f),C.aE,new P.a1S(x.r,new A.ccF(x),w),C.a_,new B.fZ("Adicionar",new A.ccG(x,d),!1,w)],y.p),C.E,C.h,C.J),C.x,w,new B.a0(20,20,20,v.f.d+20),w,C.av)}}
A.agi.prototype={
Ld(d,e,f,g){return this.ba5(0,e,f,g)},
ba5(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Ld=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cV8(g.a)
x=3
return B.d(f.a_(0,$.wH().$1(g.a).gdP(),y.B),$async$Ld)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UL(e,u,!1),$async$Ld)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Ld,w)},
b7(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cB($.cs(),new A.ckJ(),y.v,s),s)
s=e.F($.cW2().$1(new B.Zq(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dG(x))return C.a7
s=B.a([],y.G)
for(w=J.c5(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.wH().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.Q(C.CO,B.x(B.a([D.bKR,D.bKS,new F.LF(s,new A.ckK(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pj(M)","~(dK)","B(nH)"])
A.cIY.prototype={
$1(d){return d.a===this.a},
$S:481}
A.cIZ.prototype={
$1(d){return d.b},
$S:1532}
A.cAP.prototype={
$0(){return this.a.gS().a_(0,$.wK().gb1(),y.I).mM()},
$S:1}
A.cAD.prototype={
$1(d){return d.x===C.Ij},
$S:97}
A.cAE.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:307}
A.cAF.prototype={
$1(d){return d.x===C.l3},
$S:97}
A.cAO.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ao(d)),2,"0")},
$S:155}
A.cAG.prototype={
$0(){var x=this.a
return x.L1(this.b,x.gS())},
$S:0}
A.cAH.prototype={
$0(){var x=this.a
return x.p(new A.cAC(x))},
$S:0}
A.cAC.prototype={
$0(){return this.a.w=D.An},
$S:0}
A.cAI.prototype={
$0(){var x=this.a
return x.p(new A.cAB(x))},
$S:0}
A.cAB.prototype={
$0(){return this.a.w=D.ad6},
$S:0}
A.cAJ.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.QB(w,x.gS(),this.b)},
$S:0}
A.cAK.prototype={
$1(d){return d.x===C.l3},
$S:97}
A.cAL.prototype={
$1(d){return d.x===C.l3},
$S:97}
A.cAM.prototype={
$0(){return this.a.gS().a_(0,$.wK().gb1(),y.I).ER(this.b.a)},
$S:0}
A.cAN.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cAA.prototype={
$1(d){return D.cos},
$S:z+0}
A.ccE.prototype={
$1(d){var x=this.a
return x.p(new A.ccD(x,d))},
$S:515}
A.ccD.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccF.prototype={
$1(d){var x=this.a
return x.p(new A.ccC(x,d))},
$S:106}
A.ccC.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccG.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccB(u))
if(u.w!=null)return
x=B.ap(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aKv(w,v,u.f,u.r))},
$S:0}
A.ccB.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ckJ.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:38}
A.ckK.prototype={
$1(d){var x=this
return x.a.Ld(0,x.b,x.c,J.cWu(x.d,new A.ckI(d)))},
$S:z+1}
A.ckI.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cUS.prototype={
$1(d){return this.aHf(d)},
aHf(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").ct(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.an(s),o=y.P;p.q();){q=p.gD(p)
J.b6(r,B.Y(J.i(o.a(q),"id")),B.dAF(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHb
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1533}
A.cMY.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaG,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c64,x,x)],v))}u.push(C.bU)
u.push(new B.am(B.A2(D.aEe,D.ch4,new A.cMV(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.am(B.hu(L.ab5,new A.cMW(d),x),x)],v))
u.push(C.aw)
u.push(new B.am(B.cT(C.mG,x,x,new A.cMX(d),x,x),x))
return B.bG(!0,new B.Q(C.Ny,B.x(u,C.E,C.h,C.J),x),x,C.Z,!0)},
$S:31}
A.cMV.prototype={
$0(){return B.ap(this.a,!1).ap("done")},
$S:0}
A.cMW.prototype={
$0(){return B.ap(this.a,!1).ap("open")},
$S:0}
A.cMX.prototype={
$0(){return B.ap(this.a,!1).bA()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.by,[A.cIY,A.cIZ,A.cAD,A.cAF,A.cAO,A.cAK,A.cAL,A.cAA,A.ccE,A.ccF,A.ckJ,A.ckK,A.ckI,A.cUS,A.cMY])
w(A.aRg,B.fm)
w(A.aaq,B.dH)
w(A.aRf,B.dB)
x(B.bR,[A.cAP,A.cAG,A.cAH,A.cAC,A.cAI,A.cAB,A.cAJ,A.cAM,A.cAN,A.ccD,A.ccC,A.ccG,A.ccB,A.cMV,A.cMW,A.cMX])
w(A.cAE,B.cJ)
w(A.aKv,B.N)
w(A.Pj,B.H)
w(A.aKw,B.a_)
w(A.agi,B.eQ)})()
B.bE(b.typeUniverse,JSON.parse('{"aaq":{"H":[],"e":[],"f":[]},"Pj":{"H":[],"e":[],"f":[]},"aRf":{"a_":["aaq"]},"aKw":{"a_":["Pj"]},"agi":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nH>?>"),D:x("ax<dK?>"),R:x("eC"),v:x("ey"),Z:x("pl"),e:x("D<a4<c,BF>>"),B:x("D<dK?>"),E:x("r<eB>"),G:x("r<dK>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BF>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dU"),N:x("c"),I:x("u3"),z:x("BE"),c:x("BF"),A:x("a7<+(c,c)>"),g:x("aKv"),q:x("dk"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEe=new B.b2(C.cN,null,null,null,null,null)
D.aHn=new H.KK(!1,!1,null,null)
D.aHu=new B.iq(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdZ=x([D.aHu],y.p)
D.aHp=new B.TT(D.bdZ,0,null)
D.aHq=new B.iq(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHv=new B.iq(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHx=new E.EG("Feito",null)
D.aHy=new E.EG("As vossas tarefas",null)
D.aHz=new E.EG("Pr\xf3ximas tarefas",null)
D.aHN=new B.e_("Nova",C.cT,null)
D.aHZ=new B.lh("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHb=new B.ca(C.cI,[],B.C("ca<c,BF>"))
D.cbH=new B.E("Sugest\xf5es para ti",null,C.b6,null,null,null,null,null,null,null)
D.bKR=new B.Q(C.bx,D.cbH,null)
D.atG=new B.a0(20,2,20,10)
D.c8L=new B.E("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKS=new B.Q(D.atG,D.c8L,null)
D.ccG=new B.E("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bLg=new B.Q(C.kD,D.ccG,null)
D.ckr=B.cb("agi")
D.bWr=new B.ff([D.ckr],B.C("ff<kY>"))
D.c64=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ch4=new B.E("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cos=new A.Pj(null)
D.coI=new A.agi(null)
D.An=new A.aRg(0,"todo")
D.ad6=new A.aRg(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1G","doD",()=>B.ev(new A.cUS(),null,!1,null,null,y.r))})()};
(a=>{a["uSzteufesCgDm+bGJBqZSxnvZVM="]=a.current})($__dart_deferred_initializers__);