((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
e8o(d){var x=B.dC(new B.eD(new B.a3(P.Zs,new A.d1p(d),y.A),new A.d1q(),y.U))
return x},
d1p:function d1p(d){this.a=d},
d1q:function d1q(){},
dYr(){return new A.adF(null)},
aX6:function aX6(d,e){this.a=d
this.b=e},
adF:function adF(d){this.a=d},
aX5:function aX5(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cTR:function cTR(d){this.a=d},
cTF:function cTF(){},
cTG:function cTG(){},
cTH:function cTH(){},
cTQ:function cTQ(){},
cTI:function cTI(d,e){this.a=d
this.b=e},
cTJ:function cTJ(d){this.a=d},
cTE:function cTE(d){this.a=d},
cTK:function cTK(d){this.a=d},
cTD:function cTD(d){this.a=d},
cTL:function cTL(d,e){this.a=d
this.b=e},
cTM:function cTM(){},
cTN:function cTN(){},
cTO:function cTO(d,e){this.a=d
this.b=e},
cTP:function cTP(d,e){this.a=d
this.b=e},
cTC:function cTC(){},
aQ4:function aQ4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Rq:function Rq(d){this.a=d},
aQ5:function aQ5(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cp7:function cp7(d){this.a=d},
cp6:function cp6(d,e){this.a=d
this.b=e},
cp8:function cp8(d){this.a=d},
cp5:function cp5(d,e){this.a=d
this.b=e},
cp9:function cp9(d,e){this.a=d
this.b=e},
cp4:function cp4(d){this.a=d},
aka:function aka(d){this.a=d},
cyY:function cyY(){},
cyZ:function cyZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cyX:function cyX(d){this.a=d},
e3C(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.e8o(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dBl(d,e,f){var x,w=B.dg(e,0,null)
if(w.gdq(w)==="/partners"){x=w.gdN().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ah("/partners",new Q.Co(x,!1),y.X)
return}B.ac(d).ah(e,null,y.X)},
SR(d,e,f){return A.eby(d,e,f)},
eby(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$SR=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.X(0,$.vU().gaZ(),y.I)
if(!f.ax)j.PU(f.a)
q=f.r
x=q==="parceiros"&&C.f.aM(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.X(0,$.cN(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.b1z(s,p),$async$SR)
case 11:r=h
if(d.e!=null){p=r.a
B.ac(d).ah("/chat/"+p,r,y.X)}x=1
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
return B.d(B.rg(d,e,p,null,null,null),$async$SR)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.X(0,$.dM0().gbT(),y.e),$async$SR)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.e3C(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.ac7||l==null?18:19
break
case 18:x=20
return B.d(B.bB(null,new A.d6_(f,l),!1,d,!0,!1,null,y.N),$async$SR)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Gx(f.a),$async$SR)
case 24:if(d.e!=null)d.S(y.q).f.a2(B.c4(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dBl(d,l,m)
case 22:x=1
break
case 19:if(q===C.ac6)j.Zh(f.a)
A.dBl(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$SR,w)},
dfd:function dfd(){},
d6_:function d6_(d,e){this.a=d
this.b=e},
d5X:function d5X(d){this.a=d},
d5Y:function d5Y(d){this.a=d},
d5Z:function d5Z(d){this.a=d},
b1z(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$b1z=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").T("id",e).e8(0),$async$b1z)
case 3:u=g
p=J.a7(u)
t=B.a1(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.oM(d,t),$async$b1z)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eT(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.it)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$b1z,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[181]
K=c[282]
L=c[196]
E=c[174]
F=c[200]
H=c[180]
M=c[384]
N=c[136]
O=c[126]
P=c[297]
Q=c[155]
I=c[93]
R=c[270]
A=a.updateHolder(c[54],A)
D=c[467]
A.aX6.prototype={
J(){return"_TasksTab."+this.b}}
A.adF.prototype={
P(){return new A.aX5(D.BT)}}
A.aX5.prototype={
ac(){this.an()
B.jI(new A.cTR(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gN().E($.vU(),y.z),e=B.X(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a3<1>")
C.e.n(e,new B.a3(d,new A.cTF(),a1))
C.e.c9(e,new A.cTG())
x=f.b
w=x.length+new B.a3(d,new A.cTH(),a1).gA(0)
v=w+e.length
u=new A.cTQ()
t=y.p
s=B.a([new B.uy(new A.cTI(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.Gj(B.a([new F.iq("Por fazer",r===D.BT,w,new A.cTJ(h),g),new F.iq("Feito",r===D.afQ,e.length,new A.cTK(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.qq(s,g),D.aLf,r,B.Wf(g,g,"O vosso plano",C.n5,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.BT){e=B.a([D.cxt,D.aKS],t)
if(x.length===0)e.push(D.aKI)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.G)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.ac8?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gI(C.f.eK(k,B.aW("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aL3
s.push(new B.kr(D.aKG,n.e,k,i,!0,new A.cTL(h,n),!1,g))}e.push(B.hs(s,0))}e.push(D.aKR)
e.push(D.bPp)
x=B.a([],t)
if(!new B.a3(d,new A.cTM(),a1).gU(0).p())x.push(D.aKJ)
else for(d=C.e.gU(d),a0=new B.eU(d,new A.cTN(),a0.i("eU<1>"));a0.p();){a1=d.gB(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.kr(new I.MH(!1,!1,new A.cTO(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hs(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aKO)
else for(o=0;o<e.length;e.length===a0||(0,B.G)(e),++o){n=e[o]
d.push(new B.kr(R.Sg,n.e,new A.cTP(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aKQ,B.hs(d,0)],t))}return B.cx(g,C.cJ,B.jK(D.c0L,40,q,g,!0,!1),!0,g)},
Nf(d,e){return this.bsy(d,e)},
bsy(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Nf=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bB(null,new A.cTC(),!1,d,!0,!0,null,y.g),$async$Nf)
case 3:q=g
if(q==null){x=1
break}u=e.X(0,$.vU().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.OH(q.d,s,r,t),$async$Nf)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nf,w)}}
A.aQ4.prototype={}
A.Rq.prototype={
P(){var x=$.ae()
return new A.aQ5(new B.aO(C.ax,x),new B.aO(C.ax,x))}}
A.aQ5.prototype={
q(){var x=this.d,w=$.ae()
x.a0$=w
x.W$=0
x=this.e
x.a0$=w
x.W$=0
this.a8()},
t(d){var x=this,w=null,v=B.aF(d,w,y.w).w
return B.e8(B.w(B.a([B.f("Nova tarefa",w,w,w,w,w,B.aI(d).ok.r,w,w),C.Z,H.AW(x.d,x.w,"T\xedtulo"),C.R,H.AW(x.e,w,"Descri\xe7\xe3o (opcional)"),C.R,N.drt("Prazo (opcional)",new A.cp7(x),x.f),C.aB,new O.a4C(x.r,new A.cp8(x),w),C.Z,new B.fQ("Adicionar",new A.cp9(x,d),!1,w)],y.p),C.B,w,C.h,C.I),C.x,w,w,new B.Z(20,20,20,v.f.d+20),w,C.aw)}}
A.aka.prototype={
Nt(d,e,f,g){return this.bja(0,e,f,g)},
bja(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Nt=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.dfv(g.a)
x=3
return B.d(f.X(0,$.ro().$1(g.a).gbT(),y.B),$async$Nt)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Xb(e,u,!1),$async$Nt)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nt,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.E(B.cE($.cN(),new A.cyY(),y.v,r),r)
r=e.E($.dgw().$1(new B.a0V(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dj(x))return C.ac
r=B.a([],y.G)
for(w=J.bP(x),v=w.gU(x),u=y.D;v.p();){t=v.gB(v)
t=e.E($.ro().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aM(y.N)
for(w=w.gU(x);w.p();){u=w.gB(w)
if(u.f)v.D(0,u.a)}return new B.I(C.Eh,B.w(B.a([D.bOV,D.bOW,G.djf(K.zd,s,v,s,new A.cyZ(this,d,e,x),r,C.v)],y.p),C.B,s,C.h,C.i),s)}}
var z=a.updateTypes(["Rq(N)","C(oe)"])
A.d1p.prototype={
$1(d){return d.a===this.a},
$S:101}
A.d1q.prototype={
$1(d){return d.b},
$S:1634}
A.cTR.prototype={
$0(){return this.a.gN().X(0,$.vU().gaZ(),y.I).mj()},
$S:1}
A.cTF.prototype={
$1(d){return d.x===C.Km},
$S:118}
A.cTG.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bn(0,x==null?d.ch:x)},
$S:441}
A.cTH.prototype={
$1(d){return d.x===C.m2},
$S:118}
A.cTQ.prototype={
$1(d){return C.f.aJ(C.k.k(B.au(d)),2,"0")+"/"+C.f.aJ(C.k.k(B.aj(d)),2,"0")},
$S:127}
A.cTI.prototype={
$0(){var x=this.a
return x.Nf(this.b,x.gN())},
$S:0}
A.cTJ.prototype={
$0(){var x=this.a
return x.m(new A.cTE(x))},
$S:0}
A.cTE.prototype={
$0(){return this.a.w=D.BT},
$S:0}
A.cTK.prototype={
$0(){var x=this.a
return x.m(new A.cTD(x))},
$S:0}
A.cTD.prototype={
$0(){return this.a.w=D.afQ},
$S:0}
A.cTL.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.SR(w,x.gN(),this.b)},
$S:0}
A.cTM.prototype={
$1(d){return d.x===C.m2},
$S:118}
A.cTN.prototype={
$1(d){return d.x===C.m2},
$S:118}
A.cTO.prototype={
$0(){return this.a.gN().X(0,$.vU().gaZ(),y.I).Gx(this.b.a)},
$S:0}
A.cTP.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cTC.prototype={
$1(d){return D.cxe},
$S:z+0}
A.cp7.prototype={
$1(d){var x=this.a
return x.m(new A.cp6(x,d))},
$S:499}
A.cp6.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cp8.prototype={
$1(d){var x=this.a
return x.m(new A.cp5(x,d))},
$S:94}
A.cp5.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cp9.prototype={
$0(){var x,w,v,u=this.a
u.m(new A.cp4(u))
if(u.w!=null)return
x=B.ah(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.ag(new A.aQ4(w,v,u.f,u.r))},
$S:0}
A.cp4.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cyY.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:49}
A.cyZ.prototype={
$1(d){var x=this
return x.a.Nt(0,x.b,x.c,J.dh_(x.d,new A.cyX(d)))},
$S:280}
A.cyX.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.dfd.prototype={
$1(d){return this.aNp(d)},
aNp(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").ck(0),$async$$1)
case 7:s=f
r=B.J(y.N,y.c)
for(p=J.ab(s),o=y.P;p.p();){q=p.gB(p)
J.b7(r,B.a1(J.i(o.a(q),"id")),B.dYq(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bL2
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1635}
A.d6_.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,x,C.adc,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.O,B.f(C.f.C(w),x,x,x,x,x,D.cct,x,x)],v))}u.push(C.br)
u.push(new B.aq(B.FF(D.aHb,D.cpd,new A.d5X(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.O,new B.aq(B.fv(M.adE,new A.d5Y(d),x),x)],v))
u.push(C.ak)
u.push(new B.aq(B.d2(C.nK,x,x,new A.d5Z(d),x,x),x))
return B.bN(!0,new B.I(C.PV,B.w(u,C.B,x,C.h,C.I),x),x,C.a5,!0)},
$S:28}
A.d5X.prototype={
$0(){return B.ah(this.a,!1).ag("done")},
$S:0}
A.d5Y.prototype={
$0(){return B.ah(this.a,!1).ag("open")},
$S:0}
A.d5Z.prototype={
$0(){return B.ah(this.a,!1).bd()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bt,[A.d1p,A.d1q,A.cTF,A.cTH,A.cTQ,A.cTM,A.cTN,A.cTC,A.cp7,A.cp8,A.cyY,A.cyZ,A.cyX,A.dfd,A.d6_])
w(A.aX6,B.ff)
w(A.adF,B.dH)
w(A.aX5,B.dB)
x(B.bO,[A.cTR,A.cTI,A.cTJ,A.cTE,A.cTK,A.cTD,A.cTL,A.cTO,A.cTP,A.cp6,A.cp5,A.cp9,A.cp4,A.d5X,A.d5Y,A.d5Z])
w(A.cTG,B.ck)
w(A.aQ4,B.P)
w(A.Rq,B.K)
w(A.aQ5,B.a0)
w(A.aka,B.ey)})()
B.bu(b.typeUniverse,JSON.parse('{"adF":{"K":[],"e":[],"h":[]},"Rq":{"K":[],"e":[],"h":[]},"aX5":{"a0":["adF"]},"aQ5":{"a0":["Rq"]},"aka":{"K":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("as<q<oe>?>"),D:x("as<dz?>"),R:x("eT"),v:x("eX"),Z:x("qd"),e:x("E<a2<c,Dg>>"),B:x("E<dz?>"),E:x("p<iq>"),G:x("p<dz>"),s:x("p<c>"),p:x("p<e>"),r:x("a2<c,Dg>"),P:x("a2<c,@>"),U:x("eD<+(c,c),c>"),w:x("dx"),N:x("c"),I:x("qQ"),z:x("Df"),c:x("Dg"),A:x("a3<+(c,c)>"),g:x("aQ4"),q:x("di"),h:x("a2<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHb=new B.b0(C.cA,null,null,null,null,null)
D.aKG=new I.MH(!1,!1,null,null)
D.aKN=new B.kr(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bhs=x([D.aKN],y.p)
D.aKI=new B.We(D.bhs,0,null)
D.aKJ=new B.kr(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aKO=new B.kr(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aKQ=new E.Gk("Feito",null)
D.aKR=new E.Gk("As vossas tarefas",null)
D.aKS=new E.Gk("Pr\xf3ximas tarefas",null)
D.aL3=new B.f_("Nova",C.et,null)
D.aLf=new B.k7("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bL2=new B.cd(C.cN,[],B.B("cd<c,Dg>"))
D.bOV=new B.I(C.bt,C.ado,null)
D.awz=new B.Z(20,2,20,10)
D.cfi=new B.A("Com base no que tens procurado.",null,C.G,null,null,null,null,null,null,null)
D.bOW=new B.I(D.awz,D.cfi,null)
D.cjX=new B.A("Criadas por voc\xeas, sem limite.",null,C.G,null,null,null,null,null,null,null)
D.bPp=new B.I(C.kj,D.cjX,null)
D.csQ=B.cj("aka")
D.c0L=new B.fF([D.csQ],B.B("fF<l4>"))
D.cct=new B.Q(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cpd=new B.A("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cxe=new A.Rq(null)
D.cxt=new A.aka(null)
D.BT=new A.aX6(0,"todo")
D.afQ=new A.aX6(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"erj","dM0",()=>B.dY(new A.dfd(),null,!1,null,null,y.r))})()};
(a=>{a["eywGWf0sHnfQ/Tr07rtpEHLwfnA="]=a.current})($__dart_deferred_initializers__);