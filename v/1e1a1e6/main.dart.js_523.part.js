((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dRk(d){var x=B.eK(new B.eA(new B.a6(P.Xw,new A.cNL(d),y.A),new A.cNM(),y.U))
return x},
cNL:function cNL(d){this.a=d},
cNM:function cNM(){},
dGE(){return new A.ab7(null)},
aSF:function aSF(d,e){this.a=d
this.b=e},
ab7:function ab7(d){this.a=d},
aSE:function aSE(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cFh:function cFh(d){this.a=d},
cF5:function cF5(){},
cF6:function cF6(){},
cF7:function cF7(){},
cFg:function cFg(){},
cF8:function cF8(d,e){this.a=d
this.b=e},
cF9:function cF9(d){this.a=d},
cF4:function cF4(d){this.a=d},
cFa:function cFa(d){this.a=d},
cF3:function cF3(d){this.a=d},
cFb:function cFb(d,e){this.a=d
this.b=e},
cFc:function cFc(){},
cFd:function cFd(){},
cFe:function cFe(d,e){this.a=d
this.b=e},
cFf:function cFf(d,e){this.a=d
this.b=e},
cF2:function cF2(){},
aLM:function aLM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
PE:function PE(d){this.a=d},
aLN:function aLN(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ceC:function ceC(d){this.a=d},
ceB:function ceB(d,e){this.a=d
this.b=e},
ceD:function ceD(d){this.a=d},
ceA:function ceA(d,e){this.a=d
this.b=e},
ceE:function ceE(d,e){this.a=d
this.b=e},
cez:function cez(d){this.a=d},
ahg:function ahg(d){this.a=d},
cnO:function cnO(){},
cnP:function cnP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cnN:function cnN(d){this.a=d},
dMC(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dRk(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dkj(d,e,f){var x,w=B.dn(e,0,null)
if(w.gdh(w)==="/partners"){x=w.ge7().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ag("/partners",new Q.B8(x,!1),y.X)
return}B.ad(d).ag(e,null,y.X)},
R1(d,e,f){return A.dUk(d,e,f)},
dUk(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$R1=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uS().gb1(),y.I)
if(!f.ax)j.Oh(f.a)
q=f.r
x=q==="parceiros"&&C.f.b_(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cD(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aXW(s,p),$async$R1)
case 11:r=h
if(d.e!=null){p=r.a
B.ad(d).ag("/chat/"+p,r,y.X)}x=1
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
return B.d(B.uJ(d,e,p,null,null,null),$async$R1)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.duA().gd0(),y.e),$async$R1)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dMC(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.aab||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cS1(f,l),!1,d,!0,!1,null,y.N),$async$R1)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Ft(f.a),$async$R1)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c1(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dkj(d,l,m)
case 22:x=1
break
case 19:if(q===C.aaa)j.Xb(f.a)
A.dkj(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$R1,w)},
d_o:function d_o(){},
cS1:function cS1(d,e){this.a=d
this.b=e},
cRZ:function cRZ(d){this.a=d},
cS_:function cS_(d){this.a=d},
cS0:function cS0(d){this.a=d},
aXW(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aXW=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).eh(0),$async$aXW)
case 3:u=g
p=J.a7(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pd(d,t),$async$aXW)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eG(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iD)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aXW,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[142]
K=c[247]
L=c[168]
E=c[153]
F=c[177]
H=c[159]
M=c[331]
N=c[120]
O=c[112]
P=c[262]
Q=c[135]
I=c[83]
R=c[235]
A=a.updateHolder(c[53],A)
D=c[407]
A.aSF.prototype={
J(){return"_TasksTab."+this.b}}
A.ab7.prototype={
R(){return new A.aSE(D.AS)}}
A.aSE.prototype={
af(){this.ar()
B.k0(new A.cFh(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.uS(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cF5(),a1))
C.e.c5(e,new A.cF6())
x=f.b
w=x.length+new B.a6(d,new A.cF7(),a1).gA(0)
v=w+e.length
u=new A.cFg()
t=y.p
s=B.a([new B.tA(new A.cF8(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.EY(B.a([new F.id("Por fazer",r===D.AS,w,new A.cF9(h),g),new F.id("Feito",r===D.adL,e.length,new A.cFa(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pG(s,g),D.aIt,r,B.L6(g,g,"O vosso plano",C.la,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AS){e=B.a([D.crH,D.aI5],t)
if(x.length===0)e.push(D.aHW)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.J)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.aac?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ew(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aIi
s.push(new B.k3(D.aHU,n.e,k,i,!0,new A.cFb(h,n),!1,g))}e.push(B.ha(s,0))}e.push(D.aI4)
e.push(D.bLL)
x=B.a([],t)
if(!new B.a6(d,new A.cFc(),a1).gW(0).q())x.push(D.aHX)
else for(d=C.e.gW(d),a0=new B.eR(d,new A.cFd(),a0.i("eR<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.k3(new I.L5(!1,!1,new A.cFe(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.ha(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aI1)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.k3(R.Qs,n.e,new A.cFf(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aI3,B.ha(d,0)],t))}return B.cE(g,C.dd,B.mn(D.bXL,40,q,g,!0,!1),!0,g)},
LO(d,e){return this.bkT(d,e)},
bkT(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LO=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cF2(),!1,d,!0,!0,null,y.g),$async$LO)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uS().gb1(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Na(q.d,s,r,t),$async$LO)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LO,w)}}
A.aLM.prototype={}
A.PE.prototype={
R(){var x=$.ac()
return new A.aLN(new B.aM(C.av,x),new B.aM(C.av,x))}}
A.aLN.prototype={
m(){var x=this.d,w=$.ac()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aO(d,w,y.w).w
return B.dX(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,H.zN(x.d,x.w,"T\xedtulo"),C.V,H.zN(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.daM("Prazo (opcional)",new A.ceC(x),x.f),C.aE,new O.a2s(x.r,new A.ceD(x),w),C.a_,new B.hb("Adicionar",new A.ceE(x,d),!1,w)],y.p),C.C,C.h,C.I),C.x,w,new B.Y(20,20,20,v.f.d+20),w,C.aw)}}
A.ahg.prototype={
LZ(d,e,f,g){return this.bbR(0,e,f,g)},
bbR(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LZ=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d_G(g.a)
x=3
return B.d(f.a_(0,$.uP().$1(g.a).gd0(),y.B),$async$LZ)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Vm(e,u,!1),$async$LZ)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LZ,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cC($.cD(),new A.cnO(),y.v,r),r)
r=e.F($.d0E().$1(new B.ZT(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dw(x))return C.a8
r=B.a([],y.G)
for(w=J.c0(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uP().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.D7,B.w(B.a([D.bLm,D.bLn,G.d3g(K.y9,s,v,s,new A.cnP(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.j),s)}}
var z=a.updateTypes(["PE(K)","B(nM)"])
A.cNL.prototype={
$1(d){return d.a===this.a},
$S:112}
A.cNM.prototype={
$1(d){return d.b},
$S:1579}
A.cFh.prototype={
$0(){return this.a.gP().a_(0,$.uS().gb1(),y.I).m2()},
$S:1}
A.cF5.prototype={
$1(d){return d.x===C.IT},
$S:106}
A.cF6.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bp(0,x==null?d.ch:x)},
$S:430}
A.cF7.prototype={
$1(d){return d.x===C.lw},
$S:106}
A.cFg.prototype={
$1(d){return C.f.aP(C.k.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.k.k(B.ak(d)),2,"0")},
$S:182}
A.cF8.prototype={
$0(){var x=this.a
return x.LO(this.b,x.gP())},
$S:0}
A.cF9.prototype={
$0(){var x=this.a
return x.p(new A.cF4(x))},
$S:0}
A.cF4.prototype={
$0(){return this.a.w=D.AS},
$S:0}
A.cFa.prototype={
$0(){var x=this.a
return x.p(new A.cF3(x))},
$S:0}
A.cF3.prototype={
$0(){return this.a.w=D.adL},
$S:0}
A.cFb.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.R1(w,x.gP(),this.b)},
$S:0}
A.cFc.prototype={
$1(d){return d.x===C.lw},
$S:106}
A.cFd.prototype={
$1(d){return d.x===C.lw},
$S:106}
A.cFe.prototype={
$0(){return this.a.gP().a_(0,$.uS().gb1(),y.I).Ft(this.b.a)},
$S:0}
A.cFf.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cF2.prototype={
$1(d){return D.crr},
$S:z+0}
A.ceC.prototype={
$1(d){var x=this.a
return x.p(new A.ceB(x,d))},
$S:491}
A.ceB.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ceD.prototype={
$1(d){var x=this.a
return x.p(new A.ceA(x,d))},
$S:96}
A.ceA.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ceE.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cez(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aLM(w,v,u.f,u.r))},
$S:0}
A.cez.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cnO.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:43}
A.cnP.prototype={
$1(d){var x=this
return x.a.LZ(0,x.b,x.c,J.d16(x.d,new A.cnN(d)))},
$S:273}
A.cnN.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d_o.prototype={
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
J.b4(r,B.a_(J.i(o.a(q),"id")),B.dGD(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHJ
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
A.cS1.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.abj,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.f(C.f.B(w),x,x,x,x,D.c8_,x,x)],v))}u.push(C.bu)
u.push(new B.ap(B.El(D.aED,D.cjB,new A.cRZ(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ap(B.hA(M.abK,new A.cS_(d),x),x)],v))
u.push(C.an)
u.push(new B.ap(B.cW(C.n8,x,x,new A.cS0(d),x,x),x))
return B.bK(!0,new B.N(C.Oh,B.w(u,C.C,C.h,C.I),x),x,C.a2,!0)},
$S:31}
A.cRZ.prototype={
$0(){return B.ao(this.a,!1).an("done")},
$S:0}
A.cS_.prototype={
$0(){return B.ao(this.a,!1).an("open")},
$S:0}
A.cS0.prototype={
$0(){return B.ao(this.a,!1).bt()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bA,[A.cNL,A.cNM,A.cF5,A.cF7,A.cFg,A.cFc,A.cFd,A.cF2,A.ceC,A.ceD,A.cnO,A.cnP,A.cnN,A.d_o,A.cS1])
w(A.aSF,B.fs)
w(A.ab7,B.dI)
w(A.aSE,B.dB)
x(B.bQ,[A.cFh,A.cF8,A.cF9,A.cF4,A.cFa,A.cF3,A.cFb,A.cFe,A.cFf,A.ceB,A.ceA,A.ceE,A.cez,A.cRZ,A.cS_,A.cS0])
w(A.cF6,B.cA)
w(A.aLM,B.O)
w(A.PE,B.I)
w(A.aLN,B.Z)
w(A.ahg,B.eT)})()
B.bC(b.typeUniverse,JSON.parse('{"ab7":{"I":[],"e":[],"h":[]},"PE":{"I":[],"e":[],"h":[]},"aSE":{"Z":["ab7"]},"aLN":{"Z":["PE"]},"ahg":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("au<t<nM>?>"),D:x("au<dV?>"),R:x("eG"),v:x("eI"),Z:x("pv"),e:x("E<a5<c,C2>>"),B:x("E<dV?>"),E:x("r<id>"),G:x("r<dV>"),s:x("r<c>"),p:x("r<e>"),r:x("a5<c,C2>"),P:x("a5<c,@>"),U:x("eA<+(c,c),c>"),w:x("dE"),N:x("c"),I:x("q3"),z:x("C1"),c:x("C2"),A:x("a6<+(c,c)>"),g:x("aLM"),q:x("di"),h:x("a5<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aED=new B.aY(C.cB,null,null,null,null,null)
D.aHU=new I.L5(!1,!1,null,null)
D.aI0=new B.k3(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.beA=x([D.aI0],y.p)
D.aHW=new B.Uu(D.beA,0,null)
D.aHX=new B.k3(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aI1=new B.k3(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aI3=new E.EZ("Feito",null)
D.aI4=new E.EZ("As vossas tarefas",null)
D.aI5=new E.EZ("Pr\xf3ximas tarefas",null)
D.aIi=new B.eE("Nova",C.dW,null)
D.aIt=new B.kX("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHJ=new B.c3(C.cv,[],B.C("c3<c,C2>"))
D.bLm=new B.N(C.bL,C.abt,null)
D.auc=new B.Y(20,2,20,10)
D.caO=new B.D("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bLn=new B.N(D.auc,D.caO,null)
D.ceY=new B.D("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bLL=new B.N(C.kQ,D.ceY,null)
D.cn3=B.ca("ahg")
D.bXL=new B.fe([D.cn3],B.C("fe<ly>"))
D.c8_=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjB=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.crr=new A.PE(null)
D.crH=new A.ahg(null)
D.AS=new A.aSF(0,"todo")
D.adL=new A.aSF(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8m","duA",()=>B.ei(new A.d_o(),null,!1,null,null,y.r))})()};
(a=>{a["eCyoL1fuDUZtvQyKLrawQVmKCkc="]=a.current})($__dart_deferred_initializers__);