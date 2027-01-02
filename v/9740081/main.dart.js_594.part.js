((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
e6A(d){var x=B.dK(new B.eA(new B.a3(P.Zf,new A.d0a(d),y.A),new A.d0b(),y.U))
return x},
d0a:function d0a(d){this.a=d},
d0b:function d0b(){},
dWH(){return new A.adu(null)},
aWP:function aWP(d,e){this.a=d
this.b=e},
adu:function adu(d){this.a=d},
aWO:function aWO(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cSH:function cSH(d){this.a=d},
cSv:function cSv(){},
cSw:function cSw(){},
cSx:function cSx(){},
cSG:function cSG(){},
cSy:function cSy(d,e){this.a=d
this.b=e},
cSz:function cSz(d){this.a=d},
cSu:function cSu(d){this.a=d},
cSA:function cSA(d){this.a=d},
cSt:function cSt(d){this.a=d},
cSB:function cSB(d,e){this.a=d
this.b=e},
cSC:function cSC(){},
cSD:function cSD(){},
cSE:function cSE(d,e){this.a=d
this.b=e},
cSF:function cSF(d,e){this.a=d
this.b=e},
cSs:function cSs(){},
aPJ:function aPJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Rj:function Rj(d){this.a=d},
aPK:function aPK(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
coe:function coe(d){this.a=d},
cod:function cod(d,e){this.a=d
this.b=e},
cof:function cof(d){this.a=d},
coc:function coc(d,e){this.a=d
this.b=e},
cog:function cog(d,e){this.a=d
this.b=e},
cob:function cob(d){this.a=d},
ajX:function ajX(d){this.a=d},
cxT:function cxT(){},
cxU:function cxU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cxS:function cxS(d){this.a=d},
e1P(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.e6A(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dzG(d,e,f){var x,w=B.dj(e,0,null)
if(w.gdq(w)==="/partners"){x=w.gdU().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ag("/partners",new Q.Cj(x,!1),y.X)
return}B.ac(d).ag(e,null,y.X)},
SH(d,e,f){return A.e9K(d,e,f)},
e9K(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$SH=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.V(0,$.vQ().gaZ(),y.I)
if(!f.ax)j.PQ(f.a)
q=f.r
x=q==="parceiros"&&C.f.aM(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.V(0,$.cI(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.b1g(s,p),$async$SH)
case 11:r=h
if(d.e!=null){p=r.a
B.ac(d).ag("/chat/"+p,r,y.X)}x=1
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
return B.d(B.r8(d,e,p,null,null,null),$async$SH)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.V(0,$.dKh().gbR(),y.e),$async$SH)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.e1P(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.abV||l==null?18:19
break
case 18:x=20
return B.d(B.bC(null,new A.d4I(f,l),!1,d,!0,!1,null,y.N),$async$SH)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Gu(f.a),$async$SH)
case 24:if(d.e!=null)d.S(y.q).f.a2(B.c7(null,null,null,null,null,C.y,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.X,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dzG(d,l,m)
case 22:x=1
break
case 19:if(q===C.abU)j.Z7(f.a)
A.dzG(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$SH,w)},
ddK:function ddK(){},
d4I:function d4I(d,e){this.a=d
this.b=e},
d4F:function d4F(d){this.a=d},
d4G:function d4G(d){this.a=d},
d4H:function d4H(d){this.a=d},
b1g(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$b1g=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.P("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").T("id",e).e6(0),$async$b1g)
case 3:u=g
p=J.a7(u)
t=B.a1(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.oO(d,t),$async$b1g)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eN(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.is)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$b1g,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[178]
K=c[279]
L=c[193]
E=c[171]
F=c[196]
H=c[177]
M=c[380]
N=c[133]
O=c[123]
P=c[296]
Q=c[152]
I=c[92]
R=c[267]
A=a.updateHolder(c[53],A)
D=c[462]
A.aWP.prototype={
J(){return"_TasksTab."+this.b}}
A.adu.prototype={
R(){return new A.aWO(D.BP)}}
A.aWO.prototype={
ad(){this.ap()
B.jB(new A.cSH(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gN().E($.vQ(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a3<1>")
C.e.n(e,new B.a3(d,new A.cSv(),a1))
C.e.c9(e,new A.cSw())
x=f.b
w=x.length+new B.a3(d,new A.cSx(),a1).gA(0)
v=w+e.length
u=new A.cSG()
t=y.p
s=B.a([new B.ut(new A.cSy(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.Ge(B.a([new F.ip("Por fazer",r===D.BP,w,new A.cSz(h),g),new F.ip("Feito",r===D.afC,e.length,new A.cSA(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.qn(s,g),D.aL3,r,B.W8(g,g,"O vosso plano",C.n2,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.BP){e=B.a([D.cxb,D.aKG],t)
if(x.length===0)e.push(D.aKw)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.G)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.abW?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gI(C.f.eK(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aKS
s.push(new B.ks(D.aKu,n.e,k,i,!0,new A.cSB(h,n),!1,g))}e.push(B.hq(s,0))}e.push(D.aKF)
e.push(D.bPd)
x=B.a([],t)
if(!new B.a3(d,new A.cSC(),a1).gU(0).p())x.push(D.aKx)
else for(d=C.e.gU(d),a0=new B.eQ(d,new A.cSD(),a0.i("eQ<1>"));a0.p();){a1=d.gB(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.ks(new I.Mz(!1,!1,new A.cSE(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hq(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aKC)
else for(o=0;o<e.length;e.length===a0||(0,B.G)(e),++o){n=e[o]
d.push(new B.ks(R.S4,n.e,new A.cSF(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aKE,B.hq(d,0)],t))}return B.cw(g,C.cG,B.jE(D.c0C,40,q,g,!0,!1),!0,g)},
Nc(d,e){return this.brU(d,e)},
brU(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Nc=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bC(null,new A.cSs(),!1,d,!0,!0,null,y.g),$async$Nc)
case 3:q=g
if(q==null){x=1
break}u=e.V(0,$.vQ().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.OC(q.d,s,r,t),$async$Nc)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nc,w)}}
A.aPJ.prototype={}
A.Rj.prototype={
R(){var x=$.ad()
return new A.aPK(new B.aP(C.ax,x),new B.aP(C.ax,x))}}
A.aPK.prototype={
q(){var x=this.d,w=$.ad()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aL(d,w,y.w).w
return B.eb(B.x(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.Y,H.AT(x.d,x.w,"T\xedtulo"),C.R,H.AT(x.e,w,"Descri\xe7\xe3o (opcional)"),C.R,N.dpO("Prazo (opcional)",new A.coe(x),x.f),C.aC,new O.a4v(x.r,new A.cof(x),w),C.Y,new B.fN("Adicionar",new A.cog(x,d),!1,w)],y.p),C.C,C.h,C.J),C.y,w,w,new B.a_(20,20,20,v.f.d+20),w,C.aw)}}
A.ajX.prototype={
Np(d,e,f,g){return this.bis(0,e,f,g)},
bis(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Np=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.de1(g.a)
x=3
return B.d(f.V(0,$.rg().$1(g.a).gbR(),y.B),$async$Np)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.X4(e,u,!1),$async$Np)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Np,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.E(B.cH($.cI(),new A.cxT(),y.v,r),r)
r=e.E($.df1().$1(new B.a0O(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dz(x))return C.ae
r=B.a([],y.G)
for(w=J.bP(x),v=w.gU(x),u=y.D;v.p();){t=v.gB(v)
t=e.E($.rg().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aM(y.N)
for(w=w.gU(x);w.p();){u=w.gB(w)
if(u.f)v.D(0,u.a)}return new B.I(C.Ed,B.x(B.a([D.bOI,D.bOJ,G.dhN(K.z5,s,v,s,new A.cxU(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.i),s)}}
var z=a.updateTypes(["Rj(N)","C(of)"])
A.d0a.prototype={
$1(d){return d.a===this.a},
$S:95}
A.d0b.prototype={
$1(d){return d.b},
$S:1628}
A.cSH.prototype={
$0(){return this.a.gN().V(0,$.vQ().gaZ(),y.I).mj()},
$S:1}
A.cSv.prototype={
$1(d){return d.x===C.Ke},
$S:115}
A.cSw.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bn(0,x==null?d.ch:x)},
$S:439}
A.cSx.prototype={
$1(d){return d.x===C.m0},
$S:115}
A.cSG.prototype={
$1(d){return C.f.aI(C.k.k(B.as(d)),2,"0")+"/"+C.f.aI(C.k.k(B.ag(d)),2,"0")},
$S:134}
A.cSy.prototype={
$0(){var x=this.a
return x.Nc(this.b,x.gN())},
$S:0}
A.cSz.prototype={
$0(){var x=this.a
return x.m(new A.cSu(x))},
$S:0}
A.cSu.prototype={
$0(){return this.a.w=D.BP},
$S:0}
A.cSA.prototype={
$0(){var x=this.a
return x.m(new A.cSt(x))},
$S:0}
A.cSt.prototype={
$0(){return this.a.w=D.afC},
$S:0}
A.cSB.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.SH(w,x.gN(),this.b)},
$S:0}
A.cSC.prototype={
$1(d){return d.x===C.m0},
$S:115}
A.cSD.prototype={
$1(d){return d.x===C.m0},
$S:115}
A.cSE.prototype={
$0(){return this.a.gN().V(0,$.vQ().gaZ(),y.I).Gu(this.b.a)},
$S:0}
A.cSF.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cSs.prototype={
$1(d){return D.cwX},
$S:z+0}
A.coe.prototype={
$1(d){var x=this.a
return x.m(new A.cod(x,d))},
$S:495}
A.cod.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cof.prototype={
$1(d){var x=this.a
return x.m(new A.coc(x,d))},
$S:100}
A.coc.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cog.prototype={
$0(){var x,w,v,u=this.a
u.m(new A.cob(u))
if(u.w!=null)return
x=B.ai(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.af(new A.aPJ(w,v,u.f,u.r))},
$S:0}
A.cob.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cxT.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:48}
A.cxU.prototype={
$1(d){var x=this
return x.a.Np(0,x.b,x.c,J.dfv(x.d,new A.cxS(d)))},
$S:288}
A.cxS.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.ddK.prototype={
$1(d){return this.aN5(d)},
aN5(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.P("task_templates").ck(0),$async$$1)
case 7:s=f
r=B.J(y.N,y.c)
for(p=J.ab(s),o=y.P;p.p();){q=p.gB(p)
J.b5(r,B.a1(J.i(o.a(q),"id")),B.dWG(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bKP
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1629}
A.d4I.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.acZ,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.N,B.f(C.f.C(w),x,x,x,x,D.ccl,x,x)],v))}u.push(C.bu)
u.push(new B.aq(B.FA(D.aH3,D.coU,new A.d4F(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.N,new B.aq(B.fF(M.adr,new A.d4G(d),x),x)],v))
u.push(C.am)
u.push(new B.aq(B.d2(C.nJ,x,x,new A.d4H(d),x,x),x))
return B.bM(!0,new B.I(C.PM,B.x(u,C.C,C.h,C.J),x),x,C.a4,!0)},
$S:32}
A.d4F.prototype={
$0(){return B.ai(this.a,!1).af("done")},
$S:0}
A.d4G.prototype={
$0(){return B.ai(this.a,!1).af("open")},
$S:0}
A.d4H.prototype={
$0(){return B.ai(this.a,!1).bg()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bu,[A.d0a,A.d0b,A.cSv,A.cSx,A.cSG,A.cSC,A.cSD,A.cSs,A.coe,A.cof,A.cxT,A.cxU,A.cxS,A.ddK,A.d4I])
w(A.aWP,B.fd)
w(A.adu,B.dF)
w(A.aWO,B.dB)
x(B.bN,[A.cSH,A.cSy,A.cSz,A.cSu,A.cSA,A.cSt,A.cSB,A.cSE,A.cSF,A.cod,A.coc,A.cog,A.cob,A.d4F,A.d4G,A.d4H])
w(A.cSw,B.cj)
w(A.aPJ,B.O)
w(A.Rj,B.K)
w(A.aPK,B.a0)
w(A.ajX,B.ev)})()
B.bw(b.typeUniverse,JSON.parse('{"adu":{"K":[],"e":[],"h":[]},"Rj":{"K":[],"e":[],"h":[]},"aWO":{"a0":["adu"]},"aPK":{"a0":["Rj"]},"ajX":{"K":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("ar<r<of>?>"),D:x("ar<dy?>"),R:x("eN"),v:x("eU"),Z:x("qa"),e:x("E<a2<c,Da>>"),B:x("E<dy?>"),E:x("p<ip>"),G:x("p<dy>"),s:x("p<c>"),p:x("p<e>"),r:x("a2<c,Da>"),P:x("a2<c,@>"),U:x("eA<+(c,c),c>"),w:x("dx"),N:x("c"),I:x("qK"),z:x("D9"),c:x("Da"),A:x("a3<+(c,c)>"),g:x("aPJ"),q:x("dk"),h:x("a2<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aH3=new B.b0(C.cH,null,null,null,null,null)
D.aKu=new I.Mz(!1,!1,null,null)
D.aKB=new B.ks(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bhi=x([D.aKB],y.p)
D.aKw=new B.W7(D.bhi,0,null)
D.aKx=new B.ks(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aKC=new B.ks(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aKE=new E.Gf("Feito",null)
D.aKF=new E.Gf("As vossas tarefas",null)
D.aKG=new E.Gf("Pr\xf3ximas tarefas",null)
D.aKS=new B.eX("Nova",C.eq,null)
D.aL3=new B.k2("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bKP=new B.cb(C.cJ,[],B.B("cb<c,Da>"))
D.bOI=new B.I(C.bt,C.ada,null)
D.awn=new B.a_(20,2,20,10)
D.cfa=new B.A("Com base no que tens procurado.",null,C.H,null,null,null,null,null,null,null)
D.bOJ=new B.I(D.awn,D.cfa,null)
D.cjO=new B.A("Criadas por voc\xeas, sem limite.",null,C.H,null,null,null,null,null,null,null)
D.bPd=new B.I(C.kf,D.cjO,null)
D.csx=B.ch("ajX")
D.c0C=new B.fs([D.csx],B.B("fs<l3>"))
D.ccl=new B.Q(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.coU=new B.A("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cwX=new A.Rj(null)
D.cxb=new A.ajX(null)
D.BP=new A.aWP(0,"todo")
D.afC=new A.aWP(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"epr","dKh",()=>B.dW(new A.ddK(),null,!1,null,null,y.r))})()};
(a=>{a["bG2e/+t/YJ/fxAjTt2HDrhLgNK8="]=a.current})($__dart_deferred_initializers__);