((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dLV(d){var x=B.eQ(new B.ez(new B.a7(Q.WZ,new A.cJC(d),y.A),new A.cJD(),y.U))
return x},
cJC:function cJC(d){this.a=d},
cJD:function cJD(){},
dBp(){return new A.aak(null)},
aR5:function aR5(d,e){this.a=d
this.b=e},
aak:function aak(d){this.a=d},
aR4:function aR4(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cBn:function cBn(d){this.a=d},
cBb:function cBb(){},
cBc:function cBc(){},
cBd:function cBd(){},
cBm:function cBm(){},
cBe:function cBe(d,e){this.a=d
this.b=e},
cBf:function cBf(d){this.a=d},
cBa:function cBa(d){this.a=d},
cBg:function cBg(d){this.a=d},
cB9:function cB9(d){this.a=d},
cBh:function cBh(d,e){this.a=d
this.b=e},
cBi:function cBi(){},
cBj:function cBj(){},
cBk:function cBk(d,e){this.a=d
this.b=e},
cBl:function cBl(d,e){this.a=d
this.b=e},
cB8:function cB8(){},
aKq:function aKq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pe:function Pe(d){this.a=d},
aKr:function aKr(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ccJ:function ccJ(d){this.a=d},
ccI:function ccI(d,e){this.a=d
this.b=e},
ccK:function ccK(d){this.a=d},
ccH:function ccH(d,e){this.a=d
this.b=e},
ccL:function ccL(d,e){this.a=d
this.b=e},
ccG:function ccG(d){this.a=d},
ag9:function ag9(d){this.a=d},
cla:function cla(){},
clb:function clb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cl9:function cl9(d){this.a=d},
dHm(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dLV(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dft(d,e,f){var x,w=B.dn(e,0,null)
if(w.gdc(w)==="/partners"){x=w.gej().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ad("/partners",new N.AN(x,!1),y.X)
return}B.ae(d).ad(e,null,y.X)},
Qv(d,e,f){return A.dOQ(d,e,f)},
dOQ(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qv=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.Z(0,$.wH().gaX(),y.I)
if(!f.ax)j.Nz(f.a)
q=f.r
x=q==="parceiros"&&C.f.aZ(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.Z(0,$.co(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aWb(s,p),$async$Qv)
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
return B.d(B.rI(d,e,p,null,null,null),$async$Qv)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.Z(0,$.dpm().gdH(),y.e),$async$Qv)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dHm(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9w||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cNE(f,l),!1,d,!0,!1,null,y.N),$async$Qv)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EP(f.a),$async$Qv)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.S,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dft(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9v)j.Wp(f.a)
A.dft(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qv,w)},
cVC:function cVC(){},
cNE:function cNE(d,e){this.a=d
this.b=e},
cNB:function cNB(d){this.a=d},
cNC:function cNC(d){this.a=d},
cND:function cND(d){this.a=d},
aWb(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWb=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).e6(0),$async$aWb)
case 3:u=g
p=J.a6(u)
t=B.Y(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p7(d,t),$async$aWb)
case 4:r=g
p=s==null
q=B.x(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eB(r,q,t,B.x(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.is)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWb,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[164]
E=c[148]
K=c[183]
G=c[157]
L=c[336]
M=c[121]
N=c[135]
H=c[84]
O=c[241]
A=a.updateHolder(c[52],A)
D=c[406]
P=c[77]
Q=c[407]
A.aR5.prototype={
I(){return"_TasksTab."+this.b}}
A.aak.prototype={
R(){return new A.aR4(D.At)}}
A.aR4.prototype={
ag(){this.aq()
B.jJ(new A.cBn(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.wH(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cBb(),a1))
C.e.cj(e,new A.cBc())
x=f.b
w=x.length+new B.a7(d,new A.cBd(),a1).gA(0)
v=w+e.length
u=new A.cBm()
t=y.p
s=B.a([new B.qP(new A.cBe(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eF("Por fazer",r===D.At,w,new A.cBf(h),g),new B.eF("Feito",r===D.ad9,e.length,new A.cBg(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.oq(s,g),D.aHz,new K.n4(r,16,!1,g),B.xN(g,g,"O vosso plano",C.it,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.At){e=B.a([D.cow,D.aHa],t)
if(x.length===0)e.push(D.aH0)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.H)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9x?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ew(k,B.aT("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a1(k,", ")
i=n.ax?g:D.aHn
s.push(new B.iV(D.aGZ,n.e,k,i,!0,new A.cBh(h,n),!1,g))}e.push(B.f9(s,0))}e.push(D.aH9)
e.push(D.bKF)
x=B.a([],t)
if(!new B.a7(d,new A.cBi(),a1).gV(0).q())x.push(D.aH1)
else for(d=C.e.gV(d),a0=new B.f4(d,new A.cBj(),a0.i("f4<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iV(new H.KI(!1,!1,new A.cBk(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.f9(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aH6)
else for(o=0;o<e.length;e.length===a0||(0,B.H)(e),++o){n=e[o]
d.push(new B.iV(O.PX,n.e,new A.cBl(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aH8,B.f9(d,0)],t))}return B.cO(g,C.cO,B.nR(D.bW5,40,q,g,!0,!1),!0,g)},
L2(d,e){return this.bj7(d,e)},
bj7(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L2=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cB8(),!1,d,!0,!0,null,y.g),$async$L2)
case 3:q=g
if(q==null){x=1
break}u=e.Z(0,$.wH().gaX(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mo(q.d,s,r,t),$async$L2)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L2,w)}}
A.aKq.prototype={}
A.Pe.prototype={
R(){var x=$.ab()
return new A.aKr(new B.aK(C.as,x),new B.aK(C.as,x))}}
A.aKr.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dW(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.Z,G.zv(x.d,x.w,"T\xedtulo"),C.V,G.zv(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d5R("Prazo (opcional)",new A.ccJ(x),x.f),C.aC,new P.a1H(x.r,new A.ccK(x),w),C.Z,new B.fX("Adicionar",new A.ccL(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.a_(20,20,20,v.f.d+20),w,C.av)}}
A.ag9.prototype={
Ld(d,e,f,g){return this.ba9(0,e,f,g)},
ba9(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Ld=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cVT(g.a)
x=3
return B.d(f.Z(0,$.wF().$1(g.a).gdH(),y.B),$async$Ld)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UH(e,u,!1),$async$Ld)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Ld,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cz($.co(),new A.cla(),y.v,s),s)
s=e.F($.cWL().$1(new B.Zf(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dB(x))return C.aa
s=B.a([],y.G)
for(w=J.c7(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.wF().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aO(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.O(C.CN,B.w(B.a([D.bKf,D.bKg,new F.LC(s,new A.clb(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pe(M)","~(dJ)","C(nI)"])
A.cJC.prototype={
$1(d){return d.a===this.a},
$S:195}
A.cJD.prototype={
$1(d){return d.b},
$S:1537}
A.cBn.prototype={
$0(){return this.a.gP().Z(0,$.wH().gaX(),y.I).mG()},
$S:1}
A.cBb.prototype={
$1(d){return d.x===C.Ij},
$S:101}
A.cBc.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:310}
A.cBd.prototype={
$1(d){return d.x===C.lb},
$S:101}
A.cBm.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:157}
A.cBe.prototype={
$0(){var x=this.a
return x.L2(this.b,x.gP())},
$S:0}
A.cBf.prototype={
$0(){var x=this.a
return x.p(new A.cBa(x))},
$S:0}
A.cBa.prototype={
$0(){return this.a.w=D.At},
$S:0}
A.cBg.prototype={
$0(){var x=this.a
return x.p(new A.cB9(x))},
$S:0}
A.cB9.prototype={
$0(){return this.a.w=D.ad9},
$S:0}
A.cBh.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qv(w,x.gP(),this.b)},
$S:0}
A.cBi.prototype={
$1(d){return d.x===C.lb},
$S:101}
A.cBj.prototype={
$1(d){return d.x===C.lb},
$S:101}
A.cBk.prototype={
$0(){return this.a.gP().Z(0,$.wH().gaX(),y.I).EP(this.b.a)},
$S:0}
A.cBl.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cB8.prototype={
$1(d){return D.coh},
$S:z+0}
A.ccJ.prototype={
$1(d){var x=this.a
return x.p(new A.ccI(x,d))},
$S:518}
A.ccI.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccK.prototype={
$1(d){var x=this.a
return x.p(new A.ccH(x,d))},
$S:115}
A.ccH.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccL.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccG(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aKq(w,v,u.f,u.r))},
$S:0}
A.ccG.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cla.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.clb.prototype={
$1(d){var x=this
return x.a.Ld(0,x.b,x.c,J.cXd(x.d,new A.cl9(d)))},
$S:z+1}
A.cl9.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cVC.prototype={
$1(d){return this.aHc(d)},
aHc(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cs(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.ak(s),o=y.P;p.q();){q=p.gD(p)
J.b5(r,B.Y(J.i(o.a(q),"id")),B.dBo(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGy
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1538}
A.cNE.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaH,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c5S,x,x)],v))}u.push(C.bO)
u.push(new B.an(B.A0(D.aDJ,D.cgV,new A.cNB(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hl(L.ab8,new A.cNC(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mN,x,x,new A.cND(d),x,x),x))
return B.bG(!0,new B.O(C.NG,B.w(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:29}
A.cNB.prototype={
$0(){return B.ao(this.a,!1).an("done")},
$S:0}
A.cNC.prototype={
$0(){return B.ao(this.a,!1).an("open")},
$S:0}
A.cND.prototype={
$0(){return B.ao(this.a,!1).bq()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bu,[A.cJC,A.cJD,A.cBb,A.cBd,A.cBm,A.cBi,A.cBj,A.cB8,A.ccJ,A.ccK,A.cla,A.clb,A.cl9,A.cVC,A.cNE])
w(A.aR5,B.fk)
w(A.aak,B.dE)
w(A.aR4,B.dx)
x(B.bS,[A.cBn,A.cBe,A.cBf,A.cBa,A.cBg,A.cB9,A.cBh,A.cBk,A.cBl,A.ccI,A.ccH,A.ccL,A.ccG,A.cNB,A.cNC,A.cND])
w(A.cBc,B.cC)
w(A.aKq,B.N)
w(A.Pe,B.J)
w(A.aKr,B.a2)
w(A.ag9,B.eV)})()
B.bF(b.typeUniverse,JSON.parse('{"aak":{"J":[],"e":[],"f":[]},"Pe":{"J":[],"e":[],"f":[]},"aR4":{"a2":["aak"]},"aKr":{"a2":["Pe"]},"ag9":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("ax<t<nI>?>"),D:x("ax<dJ?>"),R:x("eB"),v:x("ex"),Z:x("pn"),e:x("D<a4<c,BG>>"),B:x("D<dJ?>"),E:x("r<eF>"),G:x("r<dJ>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BG>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dI"),N:x("c"),I:x("rm"),z:x("BF"),c:x("BG"),A:x("a7<+(c,c)>"),g:x("aKq"),q:x("df"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDJ=new B.b0(C.cD,null,null,null,null,null)
D.aGZ=new H.KI(!1,!1,null,null)
D.aH5=new B.iV(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdw=x([D.aH5],y.p)
D.aH0=new B.TR(D.bdw,0,null)
D.aH1=new B.iV(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aH6=new B.iV(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aH8=new E.EG("Feito",null)
D.aH9=new E.EG("As vossas tarefas",null)
D.aHa=new E.EG("Pr\xf3ximas tarefas",null)
D.aHn=new B.e7("Nova",C.cY,null)
D.aHz=new B.lf("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGy=new B.c8(C.cF,[],B.B("c8<c,BG>"))
D.bKf=new B.O(C.bx,C.aaQ,null)
D.ati=new B.a_(20,2,20,10)
D.c8B=new B.E("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKg=new B.O(D.ati,D.c8B,null)
D.ccv=new B.E("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKF=new B.O(C.kE,D.ccv,null)
D.ckh=B.cb("ag9")
D.bW5=new B.fd([D.ckh],B.B("fd<lo>"))
D.c5S=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgV=new B.E("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.coh=new A.Pe(null)
D.cow=new A.ag9(null)
D.At=new A.aR5(0,"todo")
D.ad9=new A.aR5(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2s","dpm",()=>B.et(new A.cVC(),null,!1,null,null,y.r))})()};
(a=>{a["UWtUeogb4p+BcvZaGEc4t2EaFy0="]=a.current})($__dart_deferred_initializers__);