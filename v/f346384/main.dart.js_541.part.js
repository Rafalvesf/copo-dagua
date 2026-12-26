((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,K,E,L,G,M,N,O,P,Q,H,R,A={
dQi(d){var x=B.eI(new B.es(new B.a6(P.Xm,new A.cN1(d),y.A),new A.cN2(),y.U))
return x},
cN1:function cN1(d){this.a=d},
cN2:function cN2(){},
dFE(){return new A.aaS(null)},
aSf:function aSf(d,e){this.a=d
this.b=e},
aaS:function aaS(d){this.a=d},
aSe:function aSe(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cEz:function cEz(d){this.a=d},
cEn:function cEn(){},
cEo:function cEo(){},
cEp:function cEp(){},
cEy:function cEy(){},
cEq:function cEq(d,e){this.a=d
this.b=e},
cEr:function cEr(d){this.a=d},
cEm:function cEm(d){this.a=d},
cEs:function cEs(d){this.a=d},
cEl:function cEl(d){this.a=d},
cEt:function cEt(d,e){this.a=d
this.b=e},
cEu:function cEu(){},
cEv:function cEv(){},
cEw:function cEw(d,e){this.a=d
this.b=e},
cEx:function cEx(d,e){this.a=d
this.b=e},
cEk:function cEk(){},
aLm:function aLm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Px:function Px(d){this.a=d},
aLn:function aLn(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ceb:function ceb(d){this.a=d},
cea:function cea(d,e){this.a=d
this.b=e},
cec:function cec(d){this.a=d},
ce9:function ce9(d,e){this.a=d
this.b=e},
ced:function ced(d,e){this.a=d
this.b=e},
ce8:function ce8(d){this.a=d},
agT:function agT(d){this.a=d},
cn0:function cn0(){},
cn1:function cn1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cn_:function cn_(d){this.a=d},
dLC(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dQi(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
djp(d,e,f){var x,w=B.ds(e,0,null)
if(w.gdg(w)==="/partners"){x=w.ge7().h(0,"category")
if(x==null)x=f==null?null:f.w
B.af(d).ah("/partners",new Q.B3(x,!1),y.X)
return}B.af(d).ah(e,null,y.X)},
QS(d,e,f){return A.dTi(d,e,f)},
dTi(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$QS=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uL().gb1(),y.I)
if(!f.ax)j.O8(f.a)
q=f.r
x=q==="parceiros"&&C.f.b_(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cC(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aXw(s,p),$async$QS)
case 11:r=h
if(d.e!=null){p=r.a
B.af(d).ah("/chat/"+p,r,y.X)}x=1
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
return B.d(B.uD(d,e,p,null,null,null),$async$QS)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dtz().gdE(),y.e),$async$QS)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dLC(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.aa3||l==null?18:19
break
case 18:x=20
return B.d(B.bN(null,new A.cRe(f,l),!1,d,!0,!1,null,y.N),$async$QS)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fn(f.a),$async$QS)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c3(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.djp(d,l,m)
case 22:x=1
break
case 19:if(q===C.aa2)j.X3(f.a)
A.djp(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$QS,w)},
cZu:function cZu(){},
cRe:function cRe(d,e){this.a=d
this.b=e},
cRb:function cRb(d){this.a=d},
cRc:function cRc(d){this.a=d},
cRd:function cRd(d){this.a=d},
aXw(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aXw=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).eh(0),$async$aXw)
case 3:u=g
p=J.a7(u)
t=B.a0(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pd(d,t),$async$aXw)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eC(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iB)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aXw,w)}},D
J=c[1]
B=c[0]
C=c[2]
F=c[145]
I=c[250]
K=c[170]
E=c[155]
L=c[185]
G=c[161]
M=c[337]
N=c[124]
O=c[115]
P=c[266]
Q=c[139]
H=c[83]
R=c[238]
A=a.updateHolder(c[53],A)
D=c[412]
A.aSf.prototype={
J(){return"_TasksTab."+this.b}}
A.aaS.prototype={
P(){return new A.aSe(D.AM)}}
A.aSe.prototype={
af(){this.ar()
B.k4(new A.cEz(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uL(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cEn(),a1))
C.e.ce(e,new A.cEo())
x=f.b
w=x.length+new B.a6(d,new A.cEp(),a1).gA(0)
v=w+e.length
u=new A.cEy()
t=y.p
s=B.a([new B.tv(new A.cEq(h,a2),"Nova tarefa",g)],t)
r=h.w
r=L.tw(B.a([new B.fa("Por fazer",r===D.AM,w,new A.cEr(h),g),new B.fa("Feito",r===D.adF,e.length,new A.cEs(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pG(s,g),D.aIJ,r,B.KY(g,g,"O vosso plano",C.la,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AM){e=B.a([D.cra,D.aIm],t)
if(x.length===0)e.push(D.aIc)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.J)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.aa4?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ev(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aIz
s.push(new B.j7(D.aIa,n.e,k,i,!0,new A.cEt(h,n),!1,g))}e.push(B.fG(s,0))}e.push(D.aIl)
e.push(D.bLY)
x=B.a([],t)
if(!new B.a6(d,new A.cEu(),a1).gW(0).q())x.push(D.aId)
else for(d=C.e.gW(d),a0=new B.eX(d,new A.cEv(),a0.i("eX<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.j7(new H.KX(!1,!1,new A.cEw(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fG(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aIi)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.j7(R.Qi,n.e,new A.cEx(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aIk,B.fG(d,0)],t))}return B.cS(g,C.db,B.nS(D.bXX,40,q,g,!0,!1),!0,g)},
LH(d,e){return this.bkz(d,e)},
bkz(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LH=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bN(null,new A.cEk(),!1,d,!0,!0,null,y.g),$async$LH)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uL().gb1(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.N0(q.d,s,r,t),$async$LH)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LH,w)}}
A.aLm.prototype={}
A.Px.prototype={
P(){var x=$.ac()
return new A.aLn(new B.aJ(C.au,x),new B.aJ(C.au,x))}}
A.aLn.prototype={
m(){var x=this.d,w=$.ac()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dW(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aF(d).ok.r,w,w),C.Z,G.zJ(x.d,x.w,"T\xedtulo"),C.V,G.zJ(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.d9P("Prazo (opcional)",new A.ceb(x),x.f),C.aD,new O.a2e(x.r,new A.cec(x),w),C.Z,new B.fJ("Adicionar",new A.ced(x,d),!1,w)],y.p),C.D,C.h,C.I),C.x,w,new B.Y(20,20,20,v.f.d+20),w,C.aw)}}
A.agT.prototype={
LR(d,e,f,g){return this.bbB(0,e,f,g)},
bbB(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LR=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cZM(g.a)
x=3
return B.d(f.a_(0,$.uJ().$1(g.a).gdE(),y.B),$async$LR)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(K.Vb(e,u,!1),$async$LR)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LR,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cG($.cC(),new A.cn0(),y.v,r),r)
r=e.F($.d_H().$1(new B.ZG(s,4,q)),y.F)
x=r.gv(r)
if(x==null||J.dL(x))return C.a6
r=B.a([],y.G)
for(w=J.c0(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uJ().$1(t.a),u)
t=t.gv(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.D1,B.w(B.a([D.bLA,D.bLB,F.d2k(I.y4,s,v,s,new A.cn1(this,d,e,x),r,C.v)],y.p),C.D,C.h,C.j),s)}}
var z=a.updateTypes(["Px(K)","C(nJ)"])
A.cN1.prototype={
$1(d){return d.a===this.a},
$S:111}
A.cN2.prototype={
$1(d){return d.b},
$S:1567}
A.cEz.prototype={
$0(){return this.a.gR().a_(0,$.uL().gb1(),y.I).m2()},
$S:1}
A.cEn.prototype={
$1(d){return d.x===C.IN},
$S:97}
A.cEo.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bs(0,x==null?d.ch:x)},
$S:312}
A.cEp.prototype={
$1(d){return d.x===C.lt},
$S:97}
A.cEy.prototype={
$1(d){return C.f.aP(C.k.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.k.k(B.an(d)),2,"0")},
$S:148}
A.cEq.prototype={
$0(){var x=this.a
return x.LH(this.b,x.gR())},
$S:0}
A.cEr.prototype={
$0(){var x=this.a
return x.p(new A.cEm(x))},
$S:0}
A.cEm.prototype={
$0(){return this.a.w=D.AM},
$S:0}
A.cEs.prototype={
$0(){var x=this.a
return x.p(new A.cEl(x))},
$S:0}
A.cEl.prototype={
$0(){return this.a.w=D.adF},
$S:0}
A.cEt.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.QS(w,x.gR(),this.b)},
$S:0}
A.cEu.prototype={
$1(d){return d.x===C.lt},
$S:97}
A.cEv.prototype={
$1(d){return d.x===C.lt},
$S:97}
A.cEw.prototype={
$0(){return this.a.gR().a_(0,$.uL().gb1(),y.I).Fn(this.b.a)},
$S:0}
A.cEx.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cEk.prototype={
$1(d){return D.cqV},
$S:z+0}
A.ceb.prototype={
$1(d){var x=this.a
return x.p(new A.cea(x,d))},
$S:497}
A.cea.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cec.prototype={
$1(d){var x=this.a
return x.p(new A.ce9(x,d))},
$S:93}
A.ce9.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ced.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ce8(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aLm(w,v,u.f,u.r))},
$S:0}
A.ce8.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cn0.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:43}
A.cn1.prototype={
$1(d){var x=this
return x.a.LR(0,x.b,x.c,J.d0a(x.d,new A.cn_(d)))},
$S:269}
A.cn_.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.cZu.prototype={
$1(d){return this.aIp(d)},
aIp(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cD(0),$async$$1)
case 7:s=f
r=B.G(y.N,y.c)
for(p=J.ag(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a0(J.i(o.a(q),"id")),B.dFD(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHS
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1568}
A.cRe.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.abf,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c7X,x,x)],v))}u.push(C.bz)
u.push(new B.ap(B.K4(D.aES,D.cjn,new A.cRb(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ap(B.hn(M.abF,new A.cRc(d),x),x)],v))
u.push(C.an)
u.push(new B.ap(B.cY(C.na,x,x,new A.cRd(d),x,x),x))
return B.bI(!0,new B.N(C.O6,B.w(u,C.D,C.h,C.I),x),x,C.a0,!0)},
$S:30}
A.cRb.prototype={
$0(){return B.ao(this.a,!1).ap("done")},
$S:0}
A.cRc.prototype={
$0(){return B.ao(this.a,!1).ap("open")},
$S:0}
A.cRd.prototype={
$0(){return B.ao(this.a,!1).bt()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.cN1,A.cN2,A.cEn,A.cEp,A.cEy,A.cEu,A.cEv,A.cEk,A.ceb,A.cec,A.cn0,A.cn1,A.cn_,A.cZu,A.cRe])
w(A.aSf,B.fm)
w(A.aaS,B.dG)
w(A.aSe,B.dz)
x(B.bR,[A.cEz,A.cEq,A.cEr,A.cEm,A.cEs,A.cEl,A.cEt,A.cEw,A.cEx,A.cea,A.ce9,A.ced,A.ce8,A.cRb,A.cRc,A.cRd])
w(A.cEo,B.cz)
w(A.aLm,B.O)
w(A.Px,B.I)
w(A.aLn,B.Z)
w(A.agT,B.eR)})()
B.bC(b.typeUniverse,JSON.parse('{"aaS":{"I":[],"e":[],"f":[]},"Px":{"I":[],"e":[],"f":[]},"aSe":{"Z":["aaS"]},"aLn":{"Z":["Px"]},"agT":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.A
return{F:x("av<t<nJ>?>"),D:x("av<dU?>"),R:x("eC"),v:x("eG"),Z:x("pt"),e:x("E<a4<c,BY>>"),B:x("E<dU?>"),E:x("r<fa>"),G:x("r<dU>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BY>"),P:x("a4<c,@>"),U:x("es<+(c,c),c>"),w:x("dI"),N:x("c"),I:x("q1"),z:x("BX"),c:x("BY"),A:x("a6<+(c,c)>"),g:x("aLm"),q:x("dh"),h:x("a4<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aES=new B.aZ(C.cB,null,null,null,null,null)
D.aIa=new H.KX(!1,!1,null,null)
D.aIh=new B.j7(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.beP=x([D.aIh],y.p)
D.aIc=new B.Ui(D.beP,0,null)
D.aId=new B.j7(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aIi=new B.j7(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aIk=new E.EP("Feito",null)
D.aIl=new E.EP("As vossas tarefas",null)
D.aIm=new E.EP("Pr\xf3ximas tarefas",null)
D.aIz=new B.er("Nova",C.dg,null)
D.aIJ=new B.lU("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHS=new B.c1(C.cu,[],B.A("c1<c,BY>"))
D.bLA=new B.N(C.bE,C.abn,null)
D.auq=new B.Y(20,2,20,10)
D.caJ=new B.D("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bLB=new B.N(D.auq,D.caJ,null)
D.ceJ=new B.D("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bLY=new B.N(C.kR,D.ceJ,null)
D.cmS=B.ca("agT")
D.bXX=new B.ff([D.cmS],B.A("ff<ly>"))
D.c7X=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjn=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cqV=new A.Px(null)
D.cra=new A.agT(null)
D.AM=new A.aSf(0,"todo")
D.adF=new A.aSf(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7c","dtz",()=>B.ep(new A.cZu(),null,!1,null,null,y.r))})()};
(a=>{a["DkGUGtKov7o+0VIjgRWLnNNGJIo="]=a.current})($__dart_deferred_initializers__);