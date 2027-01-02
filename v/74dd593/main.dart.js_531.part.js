((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dRB(d){var x=B.eK(new B.ez(new B.a6(P.XA,new A.cNZ(d),y.A),new A.cO_(),y.U))
return x},
cNZ:function cNZ(d){this.a=d},
cO_:function cO_(){},
dGT(){return new A.aba(null)},
aSK:function aSK(d,e){this.a=d
this.b=e},
aba:function aba(d){this.a=d},
aSJ:function aSJ(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cFI:function cFI(d){this.a=d},
cFw:function cFw(){},
cFx:function cFx(){},
cFy:function cFy(){},
cFH:function cFH(){},
cFz:function cFz(d,e){this.a=d
this.b=e},
cFA:function cFA(d){this.a=d},
cFv:function cFv(d){this.a=d},
cFB:function cFB(d){this.a=d},
cFu:function cFu(d){this.a=d},
cFC:function cFC(d,e){this.a=d
this.b=e},
cFD:function cFD(){},
cFE:function cFE(){},
cFF:function cFF(d,e){this.a=d
this.b=e},
cFG:function cFG(d,e){this.a=d
this.b=e},
cFt:function cFt(){},
aLV:function aLV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
PG:function PG(d){this.a=d},
aLW:function aLW(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ceN:function ceN(d){this.a=d},
ceM:function ceM(d,e){this.a=d
this.b=e},
ceO:function ceO(d){this.a=d},
ceL:function ceL(d,e){this.a=d
this.b=e},
ceP:function ceP(d,e){this.a=d
this.b=e},
ceK:function ceK(d){this.a=d},
ahl:function ahl(d){this.a=d},
co9:function co9(){},
coa:function coa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
co8:function co8(d){this.a=d},
dMS(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dRB(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dkz(d,e,f){var x,w=B.dn(e,0,null)
if(w.gdh(w)==="/partners"){x=w.ge7().h(0,"category")
if(x==null)x=f==null?null:f.w
B.af(d).ai("/partners",new Q.Bc(x,!1),y.X)
return}B.af(d).ai(e,null,y.X)},
R4(d,e,f){return A.dUB(d,e,f)},
dUB(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$R4=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uS().gaZ(),y.I)
if(!f.ax)j.Ol(f.a)
q=f.r
x=q==="parceiros"&&C.f.b0(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cD(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aY0(s,p),$async$R4)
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
return B.d(B.uK(d,e,p,null,null,null),$async$R4)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.duN().gd_(),y.e),$async$R4)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dMS(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.aag||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cSd(f,l),!1,d,!0,!1,null,y.N),$async$R4)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fw(f.a),$async$R4)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dkz(d,l,m)
case 22:x=1
break
case 19:if(q===C.aaf)j.Xf(f.a)
A.dkz(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$R4,w)},
d_E:function d_E(){},
cSd:function cSd(d,e){this.a=d
this.b=e},
cSa:function cSa(d){this.a=d},
cSb:function cSb(d){this.a=d},
cSc:function cSc(d){this.a=d},
aY0(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aY0=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).eh(0),$async$aY0)
case 3:u=g
p=J.a7(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pe(d,t),$async$aY0)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eG(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iD)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aY0,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[142]
K=c[248]
L=c[168]
E=c[153]
F=c[177]
H=c[159]
M=c[333]
N=c[120]
O=c[112]
P=c[264]
Q=c[135]
I=c[83]
R=c[236]
A=a.updateHolder(c[53],A)
D=c[410]
A.aSK.prototype={
J(){return"_TasksTab."+this.b}}
A.aba.prototype={
P(){return new A.aSJ(D.AT)}}
A.aSJ.prototype={
af(){this.ar()
B.k0(new A.cFI(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uS(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cFw(),a1))
C.e.ci(e,new A.cFx())
x=f.b
w=x.length+new B.a6(d,new A.cFy(),a1).gA(0)
v=w+e.length
u=new A.cFH()
t=y.p
s=B.a([new B.tC(new A.cFz(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.F0(B.a([new F.ic("Por fazer",r===D.AT,w,new A.cFA(h),g),new F.ic("Feito",r===D.adO,e.length,new A.cFB(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pG(s,g),D.aIu,r,B.L8(g,g,"O vosso plano",C.lb,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AT){e=B.a([D.crM,D.aI6],t)
if(x.length===0)e.push(D.aHX)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.J)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.aah?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ev(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aIj
s.push(new B.k4(D.aHV,n.e,k,i,!0,new A.cFC(h,n),!1,g))}e.push(B.h9(s,0))}e.push(D.aI5)
e.push(D.bLR)
x=B.a([],t)
if(!new B.a6(d,new A.cFD(),a1).gW(0).q())x.push(D.aHY)
else for(d=C.e.gW(d),a0=new B.eF(d,new A.cFE(),a0.i("eF<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.k4(new I.L7(!1,!1,new A.cFF(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.h9(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aI2)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.k4(R.Qv,n.e,new A.cFG(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aI4,B.h9(d,0)],t))}return B.cq(g,C.cB,B.k3(D.bXN,40,q,g,!0,!1),!0,g)},
LR(d,e){return this.bkW(d,e)},
bkW(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LR=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cFt(),!1,d,!0,!0,null,y.g),$async$LR)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uS().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Ne(q.d,s,r,t),$async$LR)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LR,w)}}
A.aLV.prototype={}
A.PG.prototype={
P(){var x=$.ab()
return new A.aLW(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aLW.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aO(d,w,y.w).w
return B.e3(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,H.zT(x.d,x.w,"T\xedtulo"),C.V,H.zT(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.db2("Prazo (opcional)",new A.ceN(x),x.f),C.aE,new O.a2w(x.r,new A.ceO(x),w),C.a_,new B.ha("Adicionar",new A.ceP(x,d),!1,w)],y.p),C.C,C.h,C.I),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.aw)}}
A.ahl.prototype={
M2(d,e,f,g){return this.bbR(0,e,f,g)},
bbR(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$M2=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d_W(g.a)
x=3
return B.d(f.a_(0,$.uQ().$1(g.a).gd_(),y.B),$async$M2)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Vo(e,u,!1),$async$M2)
case 4:case 1:return B.l(v,w)}})
return B.m($async$M2,w)},
ba(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cI($.cD(),new A.co9(),y.v,r),r)
r=e.F($.d0U().$1(new B.ZW(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dF(x))return C.a8
r=B.a([],y.G)
for(w=J.c1(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uQ().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.D8,B.w(B.a([D.bLs,D.bLt,G.d3w(K.yc,s,v,s,new A.coa(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.j),s)}}
var z=a.updateTypes(["PG(K)","B(nM)"])
A.cNZ.prototype={
$1(d){return d.a===this.a},
$S:93}
A.cO_.prototype={
$1(d){return d.b},
$S:1576}
A.cFI.prototype={
$0(){return this.a.gR().a_(0,$.uS().gaZ(),y.I).m2()},
$S:1}
A.cFw.prototype={
$1(d){return d.x===C.IQ},
$S:106}
A.cFx.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bv(0,x==null?d.ch:x)},
$S:312}
A.cFy.prototype={
$1(d){return d.x===C.lx},
$S:106}
A.cFH.prototype={
$1(d){return C.f.aP(C.k.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.k.k(B.aj(d)),2,"0")},
$S:198}
A.cFz.prototype={
$0(){var x=this.a
return x.LR(this.b,x.gR())},
$S:0}
A.cFA.prototype={
$0(){var x=this.a
return x.p(new A.cFv(x))},
$S:0}
A.cFv.prototype={
$0(){return this.a.w=D.AT},
$S:0}
A.cFB.prototype={
$0(){var x=this.a
return x.p(new A.cFu(x))},
$S:0}
A.cFu.prototype={
$0(){return this.a.w=D.adO},
$S:0}
A.cFC.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.R4(w,x.gR(),this.b)},
$S:0}
A.cFD.prototype={
$1(d){return d.x===C.lx},
$S:106}
A.cFE.prototype={
$1(d){return d.x===C.lx},
$S:106}
A.cFF.prototype={
$0(){return this.a.gR().a_(0,$.uS().gaZ(),y.I).Fw(this.b.a)},
$S:0}
A.cFG.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cFt.prototype={
$1(d){return D.crx},
$S:z+0}
A.ceN.prototype={
$1(d){var x=this.a
return x.p(new A.ceM(x,d))},
$S:300}
A.ceM.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ceO.prototype={
$1(d){var x=this.a
return x.p(new A.ceL(x,d))},
$S:83}
A.ceL.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ceP.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ceK(u))
if(u.w!=null)return
x=B.al(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aLV(w,v,u.f,u.r))},
$S:0}
A.ceK.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.co9.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:44}
A.coa.prototype={
$1(d){var x=this
return x.a.M2(0,x.b,x.c,J.d1l(x.d,new A.co8(d)))},
$S:268}
A.co8.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d_E.prototype={
$1(d){return this.aID(d)},
aID(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cD(0),$async$$1)
case 7:s=f
r=B.H(y.N,y.c)
for(p=J.ag(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a_(J.i(o.a(q),"id")),B.dGS(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHP
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1577}
A.cSd.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.abm,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.f(C.f.B(w),x,x,x,x,D.c82,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.En(D.aEE,D.cjE,new A.cSa(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ap(B.hA(M.abN,new A.cSb(d),x),x)],v))
u.push(C.aq)
u.push(new B.ap(B.cW(C.nc,x,x,new A.cSc(d),x,x),x))
return B.bJ(!0,new B.N(C.Ok,B.w(u,C.C,C.h,C.I),x),x,C.a3,!0)},
$S:30}
A.cSa.prototype={
$0(){return B.al(this.a,!1).an("done")},
$S:0}
A.cSb.prototype={
$0(){return B.al(this.a,!1).an("open")},
$S:0}
A.cSc.prototype={
$0(){return B.al(this.a,!1).bs()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cNZ,A.cO_,A.cFw,A.cFy,A.cFH,A.cFD,A.cFE,A.cFt,A.ceN,A.ceO,A.co9,A.coa,A.co8,A.d_E,A.cSd])
w(A.aSK,B.fn)
w(A.aba,B.dI)
w(A.aSJ,B.dA)
x(B.bQ,[A.cFI,A.cFz,A.cFA,A.cFv,A.cFB,A.cFu,A.cFC,A.cFF,A.cFG,A.ceM,A.ceL,A.ceP,A.ceK,A.cSa,A.cSb,A.cSc])
w(A.cFx,B.cy)
w(A.aLV,B.O)
w(A.PG,B.I)
w(A.aLW,B.Y)
w(A.ahl,B.eT)})()
B.bD(b.typeUniverse,JSON.parse('{"aba":{"I":[],"e":[],"h":[]},"PG":{"I":[],"e":[],"h":[]},"aSJ":{"Y":["aba"]},"aLW":{"Y":["PG"]},"ahl":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.D
return{F:x("av<t<nM>?>"),D:x("av<dW?>"),R:x("eG"),v:x("eI"),Z:x("pv"),e:x("E<a4<c,C4>>"),B:x("E<dW?>"),E:x("r<ic>"),G:x("r<dW>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,C4>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dK"),N:x("c"),I:x("q3"),z:x("C3"),c:x("C4"),A:x("a6<+(c,c)>"),g:x("aLV"),q:x("di"),h:x("a4<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEE=new B.aY(C.cv,null,null,null,null,null)
D.aHV=new I.L7(!1,!1,null,null)
D.aI1=new B.k4(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.beF=x([D.aI1],y.p)
D.aHX=new B.Uv(D.beF,0,null)
D.aHY=new B.k4(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aI2=new B.k4(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aI4=new E.F1("Feito",null)
D.aI5=new E.F1("As vossas tarefas",null)
D.aI6=new E.F1("Pr\xf3ximas tarefas",null)
D.aIj=new B.eD("Nova",C.dZ,null)
D.aIu=new B.jN("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHP=new B.c3(C.cx,[],B.D("c3<c,C4>"))
D.bLs=new B.N(C.bL,C.abw,null)
D.aub=new B.Z(20,2,20,10)
D.caP=new B.C("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bLt=new B.N(D.aub,D.caP,null)
D.cf1=new B.C("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bLR=new B.N(C.kQ,D.cf1,null)
D.cn9=B.ca("ahl")
D.bXN=new B.ff([D.cn9],B.D("ff<ly>"))
D.c82=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjE=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.crx=new A.PG(null)
D.crM=new A.ahl(null)
D.AT=new A.aSK(0,"todo")
D.adO=new A.aSK(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8B","duN",()=>B.en(new A.d_E(),null,!1,null,null,y.r))})()};
(a=>{a["VhhNfNgkM4gHlFPemrA9tef1pwY="]=a.current})($__dart_deferred_initializers__);