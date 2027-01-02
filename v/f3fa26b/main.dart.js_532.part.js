((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dSv(d){var x=B.eD(new B.eA(new B.a6(P.XP,new A.cOO(d),y.A),new A.cOP(),y.U))
return x},
cOO:function cOO(d){this.a=d},
cOP:function cOP(){},
dHN(){return new A.abi(null)},
aST:function aST(d,e){this.a=d
this.b=e},
abi:function abi(d){this.a=d},
aSS:function aSS(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cGy:function cGy(d){this.a=d},
cGm:function cGm(){},
cGn:function cGn(){},
cGo:function cGo(){},
cGx:function cGx(){},
cGp:function cGp(d,e){this.a=d
this.b=e},
cGq:function cGq(d){this.a=d},
cGl:function cGl(d){this.a=d},
cGr:function cGr(d){this.a=d},
cGk:function cGk(d){this.a=d},
cGs:function cGs(d,e){this.a=d
this.b=e},
cGt:function cGt(){},
cGu:function cGu(){},
cGv:function cGv(d,e){this.a=d
this.b=e},
cGw:function cGw(d,e){this.a=d
this.b=e},
cGj:function cGj(){},
aM3:function aM3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
PK:function PK(d){this.a=d},
aM4:function aM4(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cfw:function cfw(d){this.a=d},
cfv:function cfv(d,e){this.a=d
this.b=e},
cfx:function cfx(d){this.a=d},
cfu:function cfu(d,e){this.a=d
this.b=e},
cfy:function cfy(d,e){this.a=d
this.b=e},
cft:function cft(d){this.a=d},
ahu:function ahu(d){this.a=d},
coX:function coX(){},
coY:function coY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
coW:function coW(d){this.a=d},
dNM(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dSv(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dlt(d,e,f){var x,w=B.dp(e,0,null)
if(w.gdi(w)==="/partners"){x=w.ge7().h(0,"category")
if(x==null)x=f==null?null:f.w
B.af(d).ai("/partners",new Q.Bd(x,!1),y.X)
return}B.af(d).ai(e,null,y.X)},
R7(d,e,f){return A.dVv(d,e,f)},
dVv(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$R7=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.uU().gaZ(),y.I)
if(!f.ax)j.On(f.a)
q=f.r
x=q==="parceiros"&&C.f.b0(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a0(0,$.cE(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aYa(s,p),$async$R7)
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
return B.d(B.uM(d,e,p,null,null,null),$async$R7)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.dvH().gd_(),y.e),$async$R7)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dNM(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.aay||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cT2(f,l),!1,d,!0,!1,null,y.N),$async$R7)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fx(f.a),$async$R7)
case 24:if(d.e!=null)d.P(y.q).f.a3(B.c2(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dlt(d,l,m)
case 22:x=1
break
case 19:if(q===C.aax)j.Xj(f.a)
A.dlt(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$R7,w)},
d0u:function d0u(){},
cT2:function cT2(d,e){this.a=d
this.b=e},
cT_:function cT_(d){this.a=d},
cT0:function cT0(d){this.a=d},
cT1:function cT1(d){this.a=d},
aYa(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aYa=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).eh(0),$async$aYa)
case 3:u=g
p=J.a7(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pe(d,t),$async$aYa)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eJ(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iE)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aYa,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[142]
K=c[249]
L=c[168]
E=c[153]
F=c[177]
H=c[159]
M=c[336]
N=c[120]
O=c[112]
P=c[265]
Q=c[135]
I=c[83]
R=c[237]
A=a.updateHolder(c[53],A)
D=c[411]
A.aST.prototype={
J(){return"_TasksTab."+this.b}}
A.abi.prototype={
O(){return new A.aSS(D.AT)}}
A.aSS.prototype={
af(){this.ar()
B.k1(new A.cGy(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uU(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cGm(),a1))
C.e.ci(e,new A.cGn())
x=f.b
w=x.length+new B.a6(d,new A.cGo(),a1).gA(0)
v=w+e.length
u=new A.cGx()
t=y.p
s=B.a([new B.tC(new A.cGp(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.F1(B.a([new F.ic("Por fazer",r===D.AT,w,new A.cGq(h),g),new F.ic("Feito",r===D.ae4,e.length,new A.cGr(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pG(s,g),D.aIY,r,B.Ld(g,g,"O vosso plano",C.lg,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AT){e=B.a([D.csm,D.aIA],t)
if(x.length===0)e.push(D.aIq)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.J)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.aaz?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ev(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Y(k,", ")
i=n.ax?g:D.aIN
s.push(new B.k5(D.aIo,n.e,k,i,!0,new A.cGs(h,n),!1,g))}e.push(B.h9(s,0))}e.push(D.aIz)
e.push(D.bMn)
x=B.a([],t)
if(!new B.a6(d,new A.cGt(),a1).gW(0).q())x.push(D.aIr)
else for(d=C.e.gW(d),a0=new B.eH(d,new A.cGu(),a0.i("eH<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.k5(new I.Lc(!1,!1,new A.cGv(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.h9(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aIw)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.k5(R.QI,n.e,new A.cGw(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aIy,B.h9(d,0)],t))}return B.cq(g,C.cD,B.k4(D.bYi,40,q,g,!0,!1),!0,g)},
LT(d,e){return this.bl4(d,e)},
bl4(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LT=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cGj(),!1,d,!0,!0,null,y.g),$async$LT)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.uU().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Ng(q.d,s,r,t),$async$LT)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LT,w)}}
A.aM3.prototype={}
A.PK.prototype={
O(){var x=$.ab()
return new A.aM4(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aM4.prototype={
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aO(d,w,y.w).w
return B.e_(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,H.zT(x.d,x.w,"T\xedtulo"),C.V,H.zT(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.dbW("Prazo (opcional)",new A.cfw(x),x.f),C.aE,new O.a2A(x.r,new A.cfx(x),w),C.a_,new B.hb("Adicionar",new A.cfy(x,d),!1,w)],y.p),C.B,C.h,C.I),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.aw)}}
A.ahu.prototype={
M4(d,e,f,g){return this.bc_(0,e,f,g)},
bc_(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$M4=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d0M(g.a)
x=3
return B.d(f.a0(0,$.uS().$1(g.a).gd_(),y.B),$async$M4)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Vr(e,u,!1),$async$M4)
case 4:case 1:return B.l(v,w)}})
return B.m($async$M4,w)},
ba(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cD($.cE(),new A.coX(),y.v,r),r)
r=e.F($.d1J().$1(new B.a__(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dH(x))return C.a9
r=B.a([],y.G)
for(w=J.c0(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uS().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.M(C.Da,B.w(B.a([D.bLY,D.bLZ,G.d4m(K.yf,s,v,s,new A.coY(this,d,e,x),r,C.v)],y.p),C.B,C.h,C.j),s)}}
var z=a.updateTypes(["PK(K)","B(nM)"])
A.cOO.prototype={
$1(d){return d.a===this.a},
$S:97}
A.cOP.prototype={
$1(d){return d.b},
$S:1579}
A.cGy.prototype={
$0(){return this.a.gR().a0(0,$.uU().gaZ(),y.I).m2()},
$S:1}
A.cGm.prototype={
$1(d){return d.x===C.IX},
$S:111}
A.cGn.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bv(0,x==null?d.ch:x)},
$S:312}
A.cGo.prototype={
$1(d){return d.x===C.lA},
$S:111}
A.cGx.prototype={
$1(d){return C.f.aP(C.k.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.k.k(B.aj(d)),2,"0")},
$S:192}
A.cGp.prototype={
$0(){var x=this.a
return x.LT(this.b,x.gR())},
$S:0}
A.cGq.prototype={
$0(){var x=this.a
return x.p(new A.cGl(x))},
$S:0}
A.cGl.prototype={
$0(){return this.a.w=D.AT},
$S:0}
A.cGr.prototype={
$0(){var x=this.a
return x.p(new A.cGk(x))},
$S:0}
A.cGk.prototype={
$0(){return this.a.w=D.ae4},
$S:0}
A.cGs.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.R7(w,x.gR(),this.b)},
$S:0}
A.cGt.prototype={
$1(d){return d.x===C.lA},
$S:111}
A.cGu.prototype={
$1(d){return d.x===C.lA},
$S:111}
A.cGv.prototype={
$0(){return this.a.gR().a0(0,$.uU().gaZ(),y.I).Fx(this.b.a)},
$S:0}
A.cGw.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cGj.prototype={
$1(d){return D.cs7},
$S:z+0}
A.cfw.prototype={
$1(d){var x=this.a
return x.p(new A.cfv(x,d))},
$S:300}
A.cfv.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cfx.prototype={
$1(d){var x=this.a
return x.p(new A.cfu(x,d))},
$S:84}
A.cfu.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cfy.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cft(u))
if(u.w!=null)return
x=B.ak(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.am(new A.aM3(w,v,u.f,u.r))},
$S:0}
A.cft.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.coX.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:47}
A.coY.prototype={
$1(d){var x=this
return x.a.M4(0,x.b,x.c,J.d2a(x.d,new A.coW(d)))},
$S:268}
A.coW.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d0u.prototype={
$1(d){return this.aIM(d)},
aIM(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cD(0),$async$$1)
case 7:s=f
r=B.H(y.N,y.c)
for(p=J.ag(s),o=y.P;p.q();){q=p.gD(p)
J.b6(r,B.a_(J.i(o.a(q),"id")),B.dHM(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bIk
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
A.cT2.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.abD,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.f(C.f.B(w),x,x,x,x,D.c8C,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.Ep(D.aF7,D.ckf,new A.cT_(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ap(B.hp(M.ac2,new A.cT0(d),x),x)],v))
u.push(C.ao)
u.push(new B.ap(B.cX(C.nh,x,x,new A.cT1(d),x,x),x))
return B.bJ(!0,new B.M(C.Ou,B.w(u,C.B,C.h,C.I),x),x,C.a3,!0)},
$S:29}
A.cT_.prototype={
$0(){return B.ak(this.a,!1).am("done")},
$S:0}
A.cT0.prototype={
$0(){return B.ak(this.a,!1).am("open")},
$S:0}
A.cT1.prototype={
$0(){return B.ak(this.a,!1).bo()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cOO,A.cOP,A.cGm,A.cGo,A.cGx,A.cGt,A.cGu,A.cGj,A.cfw,A.cfx,A.coX,A.coY,A.coW,A.d0u,A.cT2])
w(A.aST,B.fo)
w(A.abi,B.dK)
w(A.aSS,B.dB)
x(B.bQ,[A.cGy,A.cGp,A.cGq,A.cGl,A.cGr,A.cGk,A.cGs,A.cGv,A.cGw,A.cfv,A.cfu,A.cfy,A.cft,A.cT_,A.cT0,A.cT1])
w(A.cGn,B.cx)
w(A.aM3,B.P)
w(A.PK,B.I)
w(A.aM4,B.Y)
w(A.ahu,B.eQ)})()
B.bC(b.typeUniverse,JSON.parse('{"abi":{"I":[],"e":[],"h":[]},"PK":{"I":[],"e":[],"h":[]},"aSS":{"Y":["abi"]},"aM4":{"Y":["PK"]},"ahu":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.D
return{F:x("av<t<nM>?>"),D:x("av<dW?>"),R:x("eJ"),v:x("eL"),Z:x("pv"),e:x("E<a4<c,C4>>"),B:x("E<dW?>"),E:x("r<ic>"),G:x("r<dW>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,C4>"),P:x("a4<c,@>"),U:x("eA<+(c,c),c>"),w:x("dM"),N:x("c"),I:x("q4"),z:x("C3"),c:x("C4"),A:x("a6<+(c,c)>"),g:x("aM3"),q:x("di"),h:x("a4<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aF7=new B.aY(C.cw,null,null,null,null,null)
D.aIo=new I.Lc(!1,!1,null,null)
D.aIv=new B.k5(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bf7=x([D.aIv],y.p)
D.aIq=new B.Uy(D.bf7,0,null)
D.aIr=new B.k5(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aIw=new B.k5(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aIy=new E.F2("Feito",null)
D.aIz=new E.F2("As vossas tarefas",null)
D.aIA=new E.F2("Pr\xf3ximas tarefas",null)
D.aIN=new B.eE("Nova",C.e1,null)
D.aIY=new B.jO("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bIk=new B.c3(C.cz,[],B.D("c3<c,C4>"))
D.bLY=new B.M(C.bM,C.abN,null)
D.auD=new B.Z(20,2,20,10)
D.cbo=new B.C("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bLZ=new B.M(D.auD,D.cbo,null)
D.cfC=new B.C("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bMn=new B.M(C.kR,D.cfC,null)
D.cnK=B.cb("ahu")
D.bYi=new B.fh([D.cnK],B.D("fh<lx>"))
D.c8C=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ckf=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cs7=new A.PK(null)
D.csm=new A.ahu(null)
D.AT=new A.aST(0,"todo")
D.ae4=new A.aST(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e9w","dvH",()=>B.eo(new A.d0u(),null,!1,null,null,y.r))})()};
(a=>{a["dusILw/8rZ9H3Oj6JxPROx+t1rs="]=a.current})($__dart_deferred_initializers__);