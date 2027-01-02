((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dSs(d){var x=B.ew(new B.eB(new B.a6(P.XR,new A.cOK(d),y.A),new A.cOL(),y.U))
return x},
cOK:function cOK(d){this.a=d},
cOL:function cOL(){},
dHL(){return new A.abd(null)},
aSP:function aSP(d,e){this.a=d
this.b=e},
abd:function abd(d){this.a=d},
aSO:function aSO(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cGu:function cGu(d){this.a=d},
cGi:function cGi(){},
cGj:function cGj(){},
cGk:function cGk(){},
cGt:function cGt(){},
cGl:function cGl(d,e){this.a=d
this.b=e},
cGm:function cGm(d){this.a=d},
cGh:function cGh(d){this.a=d},
cGn:function cGn(d){this.a=d},
cGg:function cGg(d){this.a=d},
cGo:function cGo(d,e){this.a=d
this.b=e},
cGp:function cGp(){},
cGq:function cGq(){},
cGr:function cGr(d,e){this.a=d
this.b=e},
cGs:function cGs(d,e){this.a=d
this.b=e},
cGf:function cGf(){},
aLZ:function aLZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
PK:function PK(d){this.a=d},
aM_:function aM_(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cfr:function cfr(d){this.a=d},
cfq:function cfq(d,e){this.a=d
this.b=e},
cfs:function cfs(d){this.a=d},
cfp:function cfp(d,e){this.a=d
this.b=e},
cft:function cft(d,e){this.a=d
this.b=e},
cfo:function cfo(d){this.a=d},
ahr:function ahr(d){this.a=d},
coT:function coT(){},
coU:function coU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
coS:function coS(d){this.a=d},
dNJ(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dSs(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dlt(d,e,f){var x,w=B.dp(e,0,null)
if(w.gdi(w)==="/partners"){x=w.ge6().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ag("/partners",new Q.Be(x,!1),y.X)
return}B.ad(d).ag(e,null,y.X)},
R7(d,e,f){return A.dVs(d,e,f)},
dVs(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$R7=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uV().gaZ(),y.I)
if(!f.ax)j.Om(f.a)
q=f.r
x=q==="parceiros"&&C.f.b0(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cE(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aY6(s,p),$async$R7)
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
return B.d(B.uM(d,e,p,null,null,null),$async$R7)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dvF().gd_(),y.e),$async$R7)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dNJ(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.aay||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cSZ(f,l),!1,d,!0,!1,null,y.N),$async$R7)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fu(f.a),$async$R7)
case 24:if(d.e!=null)d.R(y.q).f.a3(B.c1(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.V,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dlt(d,l,m)
case 22:x=1
break
case 19:if(q===C.aax)j.Xh(f.a)
A.dlt(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$R7,w)},
d0s:function d0s(){},
cSZ:function cSZ(d,e){this.a=d
this.b=e},
cSW:function cSW(d){this.a=d},
cSX:function cSX(d){this.a=d},
cSY:function cSY(d){this.a=d},
aY6(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aY6=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).eh(0),$async$aY6)
case 3:u=g
p=J.a7(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pe(d,t),$async$aY6)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eK(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iD)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aY6,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[145]
K=c[253]
L=c[177]
E=c[156]
F=c[180]
H=c[162]
M=c[343]
N=c[122]
O=c[114]
P=c[269]
Q=c[138]
I=c[84]
R=c[241]
A=a.updateHolder(c[53],A)
D=c[417]
A.aSP.prototype={
J(){return"_TasksTab."+this.b}}
A.abd.prototype={
P(){return new A.aSO(D.AS)}}
A.aSO.prototype={
af(){this.au()
B.k1(new A.cGu(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gO().F($.uV(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.m(e,new B.a6(d,new A.cGi(),a1))
C.e.cd(e,new A.cGj())
x=f.b
w=x.length+new B.a6(d,new A.cGk(),a1).gA(0)
v=w+e.length
u=new A.cGt()
t=y.p
s=B.a([new B.tD(new A.cGl(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.F3(B.a([new F.ic("Por fazer",r===D.AS,w,new A.cGm(h),g),new F.ic("Feito",r===D.ae4,e.length,new A.cGn(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pF(s,g),D.aIX,r,B.Lf(g,g,"O vosso plano",C.lh,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AS){e=B.a([D.csn,D.aIy],t)
if(x.length===0)e.push(D.aIo)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.J)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.aaz?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ew(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aIL
s.push(new B.k4(D.aIm,n.e,k,i,!0,new A.cGo(h,n),!1,g))}e.push(B.h9(s,0))}e.push(D.aIx)
e.push(D.bMl)
x=B.a([],t)
if(!new B.a6(d,new A.cGp(),a1).gW(0).q())x.push(D.aIp)
else for(d=C.e.gW(d),a0=new B.eI(d,new A.cGq(),a0.i("eI<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.k4(new I.Le(!1,!1,new A.cGr(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.h9(x,0))
C.e.m(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aIu)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.k4(R.QK,n.e,new A.cGs(n,u).$0(),g,!1,g,!0,g))}C.e.m(q,B.a([D.aIw,B.h9(d,0)],t))}return B.cr(g,C.cD,B.jO(D.bYg,40,q,g,!0,!1),!0,g)},
LQ(d,e){return this.bkR(d,e)},
bkR(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LQ=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cGf(),!1,d,!0,!0,null,y.g),$async$LQ)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uV().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Nd(q.d,s,r,t),$async$LQ)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LQ,w)}}
A.aLZ.prototype={}
A.PK.prototype={
P(){var x=$.ac()
return new A.aM_(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aM_.prototype={
n(){var x=this.d,w=$.ac()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aO(d,w,y.w).w
return B.dZ(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,H.zT(x.d,x.w,"T\xedtulo"),C.U,H.zT(x.e,w,"Descri\xe7\xe3o (opcional)"),C.U,N.dbW("Prazo (opcional)",new A.cfr(x),x.f),C.aE,new O.a2z(x.r,new A.cfs(x),w),C.a_,new B.hb("Adicionar",new A.cft(x,d),!1,w)],y.p),C.B,C.h,C.I),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.aw)}}
A.ahr.prototype={
M1(d,e,f,g){return this.bbP(0,e,f,g)},
bbP(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$M1=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d0K(g.a)
x=3
return B.d(f.a_(0,$.uS().$1(g.a).gd_(),y.B),$async$M1)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Vq(e,u,!1),$async$M1)
case 4:case 1:return B.l(v,w)}})
return B.m($async$M1,w)},
ba(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cD($.cE(),new A.coT(),y.v,r),r)
r=e.F($.d1H().$1(new B.ZZ(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dJ(x))return C.a9
r=B.a([],y.G)
for(w=J.c_(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uS().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.M(C.Db,B.w(B.a([D.bLW,D.bLX,G.d4l(K.ye,s,v,s,new A.coU(this,d,e,x),r,C.v)],y.p),C.B,C.h,C.i),s)}}
var z=a.updateTypes(["PK(K)","B(nM)"])
A.cOK.prototype={
$1(d){return d.a===this.a},
$S:91}
A.cOL.prototype={
$1(d){return d.b},
$S:1579}
A.cGu.prototype={
$0(){return this.a.gO().a_(0,$.uV().gaZ(),y.I).m2()},
$S:1}
A.cGi.prototype={
$1(d){return d.x===C.J_},
$S:102}
A.cGj.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bt(0,x==null?d.ch:x)},
$S:313}
A.cGk.prototype={
$1(d){return d.x===C.lA},
$S:102}
A.cGt.prototype={
$1(d){return C.f.aP(C.k.k(B.av(d)),2,"0")+"/"+C.f.aP(C.k.k(B.aj(d)),2,"0")},
$S:198}
A.cGl.prototype={
$0(){var x=this.a
return x.LQ(this.b,x.gO())},
$S:0}
A.cGm.prototype={
$0(){var x=this.a
return x.p(new A.cGh(x))},
$S:0}
A.cGh.prototype={
$0(){return this.a.w=D.AS},
$S:0}
A.cGn.prototype={
$0(){var x=this.a
return x.p(new A.cGg(x))},
$S:0}
A.cGg.prototype={
$0(){return this.a.w=D.ae4},
$S:0}
A.cGo.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.R7(w,x.gO(),this.b)},
$S:0}
A.cGp.prototype={
$1(d){return d.x===C.lA},
$S:102}
A.cGq.prototype={
$1(d){return d.x===C.lA},
$S:102}
A.cGr.prototype={
$0(){return this.a.gO().a_(0,$.uV().gaZ(),y.I).Fu(this.b.a)},
$S:0}
A.cGs.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cGf.prototype={
$1(d){return D.cs8},
$S:z+0}
A.cfr.prototype={
$1(d){var x=this.a
return x.p(new A.cfq(x,d))},
$S:503}
A.cfq.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cfs.prototype={
$1(d){var x=this.a
return x.p(new A.cfp(x,d))},
$S:87}
A.cfp.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cft.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cfo(u))
if(u.w!=null)return
x=B.ak(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.al(new A.aLZ(w,v,u.f,u.r))},
$S:0}
A.cfo.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.coT.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:46}
A.coU.prototype={
$1(d){var x=this
return x.a.M1(0,x.b,x.c,J.d29(x.d,new A.coS(d)))},
$S:268}
A.coS.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d0s.prototype={
$1(d){return this.aIG(d)},
aIG(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cD(0),$async$$1)
case 7:s=f
r=B.H(y.N,y.c)
for(p=J.ag(s),o=y.P;p.q();){q=p.gD(p)
J.b6(r,B.a_(J.i(o.a(q),"id")),B.dHK(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bIi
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
A.cSZ.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.abD,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.m(u,B.a([C.M,B.f(C.f.B(w),x,x,x,x,D.c8A,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.Er(D.aF5,D.ckd,new A.cSW(d),x),x))
if(this.b!=null)C.e.m(u,B.a([C.M,new B.ap(B.ho(M.ac2,new A.cSX(d),x),x)],v))
u.push(C.ao)
u.push(new B.ap(B.cW(C.ni,x,x,new A.cSY(d),x,x),x))
return B.bK(!0,new B.M(C.Ov,B.w(u,C.B,C.h,C.I),x),x,C.a3,!0)},
$S:31}
A.cSW.prototype={
$0(){return B.ak(this.a,!1).al("done")},
$S:0}
A.cSX.prototype={
$0(){return B.ak(this.a,!1).al("open")},
$S:0}
A.cSY.prototype={
$0(){return B.ak(this.a,!1).bn()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bw,[A.cOK,A.cOL,A.cGi,A.cGk,A.cGt,A.cGp,A.cGq,A.cGf,A.cfr,A.cfs,A.coT,A.coU,A.coS,A.d0s,A.cSZ])
w(A.aSP,B.fo)
w(A.abd,B.dE)
w(A.aSO,B.dy)
x(B.bP,[A.cGu,A.cGl,A.cGm,A.cGh,A.cGn,A.cGg,A.cGo,A.cGr,A.cGs,A.cfq,A.cfp,A.cft,A.cfo,A.cSW,A.cSX,A.cSY])
w(A.cGj,B.cq)
w(A.aLZ,B.O)
w(A.PK,B.I)
w(A.aM_,B.Y)
w(A.ahr,B.eE)})()
B.bz(b.typeUniverse,JSON.parse('{"abd":{"I":[],"e":[],"h":[]},"PK":{"I":[],"e":[],"h":[]},"aSO":{"Y":["abd"]},"aM_":{"Y":["PK"]},"ahr":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.A
return{F:x("au<t<nM>?>"),D:x("au<dA?>"),R:x("eK"),v:x("eM"),Z:x("pv"),e:x("E<a4<c,C4>>"),B:x("E<dA?>"),E:x("r<ic>"),G:x("r<dA>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,C4>"),P:x("a4<c,@>"),U:x("eB<+(c,c),c>"),w:x("dN"),N:x("c"),I:x("q2"),z:x("C3"),c:x("C4"),A:x("a6<+(c,c)>"),g:x("aLZ"),q:x("di"),h:x("a4<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aF5=new B.aY(C.cw,null,null,null,null,null)
D.aIm=new I.Le(!1,!1,null,null)
D.aIt=new B.k4(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bf6=x([D.aIt],y.p)
D.aIo=new B.Uy(D.bf6,0,null)
D.aIp=new B.k4(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aIu=new B.k4(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aIw=new E.F4("Feito",null)
D.aIx=new E.F4("As vossas tarefas",null)
D.aIy=new E.F4("Pr\xf3ximas tarefas",null)
D.aIL=new B.eF("Nova",C.e1,null)
D.aIX=new B.jq("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bIi=new B.c4(C.cz,[],B.A("c4<c,C4>"))
D.bLW=new B.M(C.bL,C.abN,null)
D.auC=new B.Z(20,2,20,10)
D.cbm=new B.D("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bLX=new B.M(D.auC,D.cbm,null)
D.cfA=new B.D("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bMl=new B.M(C.kT,D.cfA,null)
D.cnI=B.cc("ahr")
D.bYg=new B.fh([D.cnI],B.A("fh<lw>"))
D.c8A=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ckd=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cs8=new A.PK(null)
D.csn=new A.ahr(null)
D.AS=new A.aSP(0,"todo")
D.ae4=new A.aSP(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e9u","dvF",()=>B.ep(new A.d0s(),null,!1,null,null,y.r))})()};
(a=>{a["1KFyMCvYJvEC+Sf0qdI4fJvhPC0="]=a.current})($__dart_deferred_initializers__);