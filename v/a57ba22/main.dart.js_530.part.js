((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dS3(d){var x=B.eD(new B.eA(new B.a6(P.XH,new A.cOn(d),y.A),new A.cOo(),y.U))
return x},
cOn:function cOn(d){this.a=d},
cOo:function cOo(){},
dHl(){return new A.abg(null)},
aSQ:function aSQ(d,e){this.a=d
this.b=e},
abg:function abg(d){this.a=d},
aSP:function aSP(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cG5:function cG5(d){this.a=d},
cFU:function cFU(){},
cFV:function cFV(){},
cFW:function cFW(){},
cG4:function cG4(){},
cFX:function cFX(d,e){this.a=d
this.b=e},
cFY:function cFY(d){this.a=d},
cFT:function cFT(d){this.a=d},
cFZ:function cFZ(d){this.a=d},
cFS:function cFS(d){this.a=d},
cG_:function cG_(d,e){this.a=d
this.b=e},
cG0:function cG0(){},
cG1:function cG1(){},
cG2:function cG2(d,e){this.a=d
this.b=e},
cG3:function cG3(d,e){this.a=d
this.b=e},
cFR:function cFR(){},
aM0:function aM0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
PH:function PH(d){this.a=d},
aM1:function aM1(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cf3:function cf3(d){this.a=d},
cf2:function cf2(d,e){this.a=d
this.b=e},
cf4:function cf4(d){this.a=d},
cf1:function cf1(d,e){this.a=d
this.b=e},
cf5:function cf5(d,e){this.a=d
this.b=e},
cf0:function cf0(d){this.a=d},
ahr:function ahr(d){this.a=d},
cou:function cou(){},
cov:function cov(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cot:function cot(d){this.a=d},
dNk(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dS3(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dl0(d,e,f){var x,w=B.dp(e,0,null)
if(w.gdh(w)==="/partners"){x=w.ge7().h(0,"category")
if(x==null)x=f==null?null:f.w
B.af(d).ai("/partners",new Q.Bd(x,!1),y.X)
return}B.af(d).ai(e,null,y.X)},
R5(d,e,f){return A.dV3(d,e,f)},
dV3(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$R5=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.uS().gaZ(),y.I)
if(!f.ax)j.Om(f.a)
q=f.r
x=q==="parceiros"&&C.f.b0(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a0(0,$.cD(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aY7(s,p),$async$R5)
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
return B.d(B.uK(d,e,p,null,null,null),$async$R5)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.dvf().gd_(),y.e),$async$R5)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dNk(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.aan||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cSC(f,l),!1,d,!0,!1,null,y.N),$async$R5)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fw(f.a),$async$R5)
case 24:if(d.e!=null)d.P(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dl0(d,l,m)
case 22:x=1
break
case 19:if(q===C.aam)j.Xg(f.a)
A.dl0(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$R5,w)},
d03:function d03(){},
cSC:function cSC(d,e){this.a=d
this.b=e},
cSz:function cSz(d){this.a=d},
cSA:function cSA(d){this.a=d},
cSB:function cSB(d){this.a=d},
aY7(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aY7=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).eh(0),$async$aY7)
case 3:u=g
p=J.a7(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pd(d,t),$async$aY7)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eI(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iE)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aY7,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[142]
K=c[248]
L=c[168]
E=c[153]
F=c[177]
H=c[159]
M=c[334]
N=c[120]
O=c[112]
P=c[264]
Q=c[135]
I=c[83]
R=c[236]
A=a.updateHolder(c[53],A)
D=c[410]
A.aSQ.prototype={
J(){return"_TasksTab."+this.b}}
A.abg.prototype={
O(){return new A.aSP(D.AR)}}
A.aSP.prototype={
af(){this.ar()
B.k1(new A.cG5(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uS(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cFU(),a1))
C.e.ci(e,new A.cFV())
x=f.b
w=x.length+new B.a6(d,new A.cFW(),a1).gA(0)
v=w+e.length
u=new A.cG4()
t=y.p
s=B.a([new B.tB(new A.cFX(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.F2(B.a([new F.ic("Por fazer",r===D.AR,w,new A.cFY(h),g),new F.ic("Feito",r===D.adU,e.length,new A.cFZ(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pF(s,g),D.aIJ,r,B.La(g,g,"O vosso plano",C.lf,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AR){e=B.a([D.cs8,D.aIl],t)
if(x.length===0)e.push(D.aIb)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.J)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.aao?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ev(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Y(k,", ")
i=n.ax?g:D.aIy
s.push(new B.k5(D.aI9,n.e,k,i,!0,new A.cG_(h,n),!1,g))}e.push(B.h9(s,0))}e.push(D.aIk)
e.push(D.bM9)
x=B.a([],t)
if(!new B.a6(d,new A.cG0(),a1).gW(0).q())x.push(D.aIc)
else for(d=C.e.gW(d),a0=new B.eH(d,new A.cG1(),a0.i("eH<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.k5(new I.L9(!1,!1,new A.cG2(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.h9(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aIh)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.k5(R.QB,n.e,new A.cG3(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aIj,B.h9(d,0)],t))}return B.cq(g,C.cD,B.k4(D.bY4,40,q,g,!0,!1),!0,g)},
LS(d,e){return this.bkZ(d,e)},
bkZ(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LS=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cFR(),!1,d,!0,!0,null,y.g),$async$LS)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.uS().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Nf(q.d,s,r,t),$async$LS)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LS,w)}}
A.aM0.prototype={}
A.PH.prototype={
O(){var x=$.ab()
return new A.aM1(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aM1.prototype={
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aO(d,w,y.w).w
return B.dZ(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,H.zT(x.d,x.w,"T\xedtulo"),C.V,H.zT(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.dbu("Prazo (opcional)",new A.cf3(x),x.f),C.aE,new O.a2A(x.r,new A.cf4(x),w),C.a_,new B.ha("Adicionar",new A.cf5(x,d),!1,w)],y.p),C.B,C.h,C.I),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.aw)}}
A.ahr.prototype={
M3(d,e,f,g){return this.bbU(0,e,f,g)},
bbU(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$M3=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d0l(g.a)
x=3
return B.d(f.a0(0,$.uQ().$1(g.a).gd_(),y.B),$async$M3)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Vp(e,u,!1),$async$M3)
case 4:case 1:return B.l(v,w)}})
return B.m($async$M3,w)},
ba(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cI($.cD(),new A.cou(),y.v,r),r)
r=e.F($.d1j().$1(new B.ZZ(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dF(x))return C.a8
r=B.a([],y.G)
for(w=J.c1(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uQ().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.D6,B.w(B.a([D.bLL,D.bLM,G.d3W(K.yd,s,v,s,new A.cov(this,d,e,x),r,C.v)],y.p),C.B,C.h,C.j),s)}}
var z=a.updateTypes(["PH(K)","B(nM)"])
A.cOn.prototype={
$1(d){return d.a===this.a},
$S:94}
A.cOo.prototype={
$1(d){return d.b},
$S:1580}
A.cG5.prototype={
$0(){return this.a.gR().a0(0,$.uS().gaZ(),y.I).m2()},
$S:1}
A.cFU.prototype={
$1(d){return d.x===C.IT},
$S:102}
A.cFV.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bv(0,x==null?d.ch:x)},
$S:459}
A.cFW.prototype={
$1(d){return d.x===C.lz},
$S:102}
A.cG4.prototype={
$1(d){return C.f.aP(C.k.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.k.k(B.aj(d)),2,"0")},
$S:173}
A.cFX.prototype={
$0(){var x=this.a
return x.LS(this.b,x.gR())},
$S:0}
A.cFY.prototype={
$0(){var x=this.a
return x.p(new A.cFT(x))},
$S:0}
A.cFT.prototype={
$0(){return this.a.w=D.AR},
$S:0}
A.cFZ.prototype={
$0(){var x=this.a
return x.p(new A.cFS(x))},
$S:0}
A.cFS.prototype={
$0(){return this.a.w=D.adU},
$S:0}
A.cG_.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.R5(w,x.gR(),this.b)},
$S:0}
A.cG0.prototype={
$1(d){return d.x===C.lz},
$S:102}
A.cG1.prototype={
$1(d){return d.x===C.lz},
$S:102}
A.cG2.prototype={
$0(){return this.a.gR().a0(0,$.uS().gaZ(),y.I).Fw(this.b.a)},
$S:0}
A.cG3.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cFR.prototype={
$1(d){return D.crU},
$S:z+0}
A.cf3.prototype={
$1(d){var x=this.a
return x.p(new A.cf2(x,d))},
$S:488}
A.cf2.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cf4.prototype={
$1(d){var x=this.a
return x.p(new A.cf1(x,d))},
$S:83}
A.cf1.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cf5.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cf0(u))
if(u.w!=null)return
x=B.al(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aM0(w,v,u.f,u.r))},
$S:0}
A.cf0.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cou.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:43}
A.cov.prototype={
$1(d){var x=this
return x.a.M3(0,x.b,x.c,J.d1L(x.d,new A.cot(d)))},
$S:261}
A.cot.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d03.prototype={
$1(d){return this.aIF(d)},
aIF(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cD(0),$async$$1)
case 7:s=f
r=B.H(y.N,y.c)
for(p=J.ag(s),o=y.P;p.q();){q=p.gD(p)
J.b6(r,B.a_(J.i(o.a(q),"id")),B.dHk(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bI6
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1581}
A.cSC.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.abs,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.f(C.f.B(w),x,x,x,x,D.c8o,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.Ep(D.aES,D.ck0,new A.cSz(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ap(B.hB(M.abT,new A.cSA(d),x),x)],v))
u.push(C.ao)
u.push(new B.ap(B.cX(C.nd,x,x,new A.cSB(d),x,x),x))
return B.bK(!0,new B.N(C.Oq,B.w(u,C.B,C.h,C.I),x),x,C.a3,!0)},
$S:29}
A.cSz.prototype={
$0(){return B.al(this.a,!1).an("done")},
$S:0}
A.cSA.prototype={
$0(){return B.al(this.a,!1).an("open")},
$S:0}
A.cSB.prototype={
$0(){return B.al(this.a,!1).bo()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cOn,A.cOo,A.cFU,A.cFW,A.cG4,A.cG0,A.cG1,A.cFR,A.cf3,A.cf4,A.cou,A.cov,A.cot,A.d03,A.cSC])
w(A.aSQ,B.fo)
w(A.abg,B.dJ)
w(A.aSP,B.dA)
x(B.bQ,[A.cG5,A.cFX,A.cFY,A.cFT,A.cFZ,A.cFS,A.cG_,A.cG2,A.cG3,A.cf2,A.cf1,A.cf5,A.cf0,A.cSz,A.cSA,A.cSB])
w(A.cFV,B.cx)
w(A.aM0,B.P)
w(A.PH,B.I)
w(A.aM1,B.Y)
w(A.ahr,B.eT)})()
B.bE(b.typeUniverse,JSON.parse('{"abg":{"I":[],"e":[],"h":[]},"PH":{"I":[],"e":[],"h":[]},"aSP":{"Y":["abg"]},"aM1":{"Y":["PH"]},"ahr":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.D
return{F:x("av<t<nM>?>"),D:x("av<dW?>"),R:x("eI"),v:x("eK"),Z:x("pu"),e:x("E<a4<c,C4>>"),B:x("E<dW?>"),E:x("r<ic>"),G:x("r<dW>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,C4>"),P:x("a4<c,@>"),U:x("eA<+(c,c),c>"),w:x("dL"),N:x("c"),I:x("q3"),z:x("C3"),c:x("C4"),A:x("a6<+(c,c)>"),g:x("aM0"),q:x("di"),h:x("a4<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aES=new B.aY(C.cw,null,null,null,null,null)
D.aI9=new I.L9(!1,!1,null,null)
D.aIg=new B.k5(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.beU=x([D.aIg],y.p)
D.aIb=new B.Uw(D.beU,0,null)
D.aIc=new B.k5(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aIh=new B.k5(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aIj=new E.F3("Feito",null)
D.aIk=new E.F3("As vossas tarefas",null)
D.aIl=new E.F3("Pr\xf3ximas tarefas",null)
D.aIy=new B.eE("Nova",C.e_,null)
D.aIJ=new B.jO("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bI6=new B.c3(C.cz,[],B.D("c3<c,C4>"))
D.bLL=new B.N(C.bL,C.abC,null)
D.auo=new B.Z(20,2,20,10)
D.cba=new B.C("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bLM=new B.N(D.auo,D.cba,null)
D.cfo=new B.C("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bM9=new B.N(C.kQ,D.cfo,null)
D.cnw=B.ca("ahr")
D.bY4=new B.fh([D.cnw],B.D("fh<lx>"))
D.c8o=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ck0=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.crU=new A.PH(null)
D.cs8=new A.ahr(null)
D.AR=new A.aSQ(0,"todo")
D.adU=new A.aSQ(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e94","dvf",()=>B.eo(new A.d03(),null,!1,null,null,y.r))})()};
(a=>{a["fFXClKP1v8WnvB6IfdXBP8qXKaM="]=a.current})($__dart_deferred_initializers__);