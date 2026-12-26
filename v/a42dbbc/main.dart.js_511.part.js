((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,O,P,H,Q,A={
dN_(d){var x=B.eM(new B.ey(new B.a7(O.Xc,new A.cKp(d),y.A),new A.cKq(),y.U))
return x},
cKp:function cKp(d){this.a=d},
cKq:function cKq(){},
dCu(){return new A.aas(null)},
aRj:function aRj(d,e){this.a=d
this.b=e},
aas:function aas(d){this.a=d},
aRi:function aRi(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cCf:function cCf(d){this.a=d},
cC3:function cC3(){},
cC4:function cC4(){},
cC5:function cC5(){},
cCe:function cCe(){},
cC6:function cC6(d,e){this.a=d
this.b=e},
cC7:function cC7(d){this.a=d},
cC2:function cC2(d){this.a=d},
cC8:function cC8(d){this.a=d},
cC1:function cC1(d){this.a=d},
cC9:function cC9(d,e){this.a=d
this.b=e},
cCa:function cCa(){},
cCb:function cCb(){},
cCc:function cCc(d,e){this.a=d
this.b=e},
cCd:function cCd(d,e){this.a=d
this.b=e},
cC0:function cC0(){},
aKC:function aKC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pk:function Pk(d){this.a=d},
aKD:function aKD(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ccR:function ccR(d){this.a=d},
ccQ:function ccQ(d,e){this.a=d
this.b=e},
ccS:function ccS(d){this.a=d},
ccP:function ccP(d,e){this.a=d
this.b=e},
ccT:function ccT(d,e){this.a=d
this.b=e},
ccO:function ccO(d){this.a=d},
agl:function agl(d){this.a=d},
clD:function clD(){},
clE:function clE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
clC:function clC(d){this.a=d},
dIr(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dN_(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dgr(d,e,f){var x,w=B.dr(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gel().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ad("/partners",new P.AT(x,!1),y.X)
return}B.ac(d).ad(e,null,y.X)},
QB(d,e,f){return A.dPX(d,e,f)},
dPX(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$QB=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uH().gb0(),y.I)
if(!f.ax)j.O4(f.a)
q=f.r
x=q==="parceiros"&&C.f.b3(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cy(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aWx(s,p),$async$QB)
case 11:r=h
if(d.e!=null){p=r.a
B.ac(d).ad("/chat/"+p,r,y.X)}x=1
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
return B.d(B.uz(d,e,p,null,null,null),$async$QB)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dqq().gdB(),y.e),$async$QB)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dIr(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9S||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cOx(f,l),!1,d,!0,!1,null,y.N),$async$QB)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fh(f.a),$async$QB)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dgr(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9R)j.WV(f.a)
A.dgr(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$QB,w)},
cWB:function cWB(){},
cOx:function cOx(d,e){this.a=d
this.b=e},
cOu:function cOu(d){this.a=d},
cOv:function cOv(d){this.a=d},
cOw:function cOw(d){this.a=d},
aWx(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWx=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ap(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).ef(0),$async$aWx)
case 3:u=g
p=J.a6(u)
t=B.Z(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p5(d,t),$async$aWx)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eB(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iv)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWx,w)}},D
J=c[1]
B=c[0]
C=c[2]
F=c[138]
I=c[160]
E=c[147]
K=c[174]
G=c[152]
L=c[324]
M=c[117]
N=c[109]
O=c[252]
P=c[132]
H=c[81]
Q=c[225]
A=a.updateHolder(c[52],A)
D=c[395]
A.aRj.prototype={
J(){return"_TasksTab."+this.b}}
A.aas.prototype={
R(){return new A.aRi(D.Ay)}}
A.aRi.prototype={
ag(){this.av()
B.k0(new A.cCf(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.uH(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cC3(),a1))
C.e.co(e,new A.cC4())
x=f.b
w=x.length+new B.a7(d,new A.cC5(),a1).gA(0)
v=w+e.length
u=new A.cCe()
t=y.p
s=B.a([new B.ts(new A.cC6(h,a2),"Nova tarefa",g)],t)
r=h.w
r=K.tt(B.a([new B.f7("Por fazer",r===D.Ay,w,new A.cC7(h),g),new B.f7("Feito",r===D.ads,e.length,new A.cC8(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.px(s,g),D.aIa,r,B.KO(g,g,"O vosso plano",C.l0,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Ay){e=B.a([D.cpU,D.aHO],t)
if(x.length===0)e.push(D.aHE)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9T?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ez(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a0(k,", ")
i=n.ax?g:D.aI0
s.push(new B.iY(D.aHC,n.e,k,i,!0,new A.cC9(h,n),!1,g))}e.push(B.fg(s,0))}e.push(D.aHN)
e.push(D.bLj)
x=B.a([],t)
if(!new B.a7(d,new A.cCa(),a1).gV(0).q())x.push(D.aHF)
else for(d=C.e.gV(d),a0=new B.fb(d,new A.cCb(),a0.i("fb<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iY(new H.KN(!1,!1,new A.cCc(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fg(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHK)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iY(Q.Qa,n.e,new A.cCd(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHM,B.fg(d,0)],t))}return B.cT(g,C.d4,B.op(D.bX1,40,q,g,!0,!1),!0,g)},
LC(d,e){return this.bkk(d,e)},
bkk(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LC=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.cC0(),!1,d,!0,!0,null,y.g),$async$LC)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uH().gb0(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.MX(q.d,s,r,t),$async$LC)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LC,w)}}
A.aKC.prototype={}
A.Pk.prototype={
R(){var x=$.ab()
return new A.aKD(new B.aJ(C.as,x),new B.aJ(C.as,x))}}
A.aKD.prototype={
m(){var x=this.d,w=$.ab()
x.Z$=w
x.X$=0
x=this.e
x.Z$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dV(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aF(d).ok.r,w,w),C.a_,G.zA(x.d,x.w,"T\xedtulo"),C.V,G.zA(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d6R("Prazo (opcional)",new A.ccR(x),x.f),C.aD,new N.a1U(x.r,new A.ccS(x),w),C.a_,new B.fK("Adicionar",new A.ccT(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.X(20,20,20,v.f.d+20),w,C.av)}}
A.agl.prototype={
LN(d,e,f,g){return this.bbm(0,e,f,g)},
bbm(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LN=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cWT(g.a)
x=3
return B.d(f.a_(0,$.uF().$1(g.a).gdB(),y.B),$async$LN)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.US(e,u,!1),$async$LN)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LN,w)},
ba(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cN($.cy(),new A.clD(),y.v,s),s)
s=e.F($.cXM().$1(new B.Zo(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dx(x))return C.a7
s=B.a([],y.G)
for(w=J.c6(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uF().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.CS,B.w(B.a([D.bKV,D.bKW,new F.LJ(s,new A.clE(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pk(M)","B(nF)"])
A.cKp.prototype={
$1(d){return d.a===this.a},
$S:101}
A.cKq.prototype={
$1(d){return d.b},
$S:1551}
A.cCf.prototype={
$0(){return this.a.gP().a_(0,$.uH().gb0(),y.I).m2()},
$S:1}
A.cC3.prototype={
$1(d){return d.x===C.IA},
$S:97}
A.cC4.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:312}
A.cC5.prototype={
$1(d){return d.x===C.lk},
$S:97}
A.cCe.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:100}
A.cC6.prototype={
$0(){var x=this.a
return x.LC(this.b,x.gP())},
$S:0}
A.cC7.prototype={
$0(){var x=this.a
return x.p(new A.cC2(x))},
$S:0}
A.cC2.prototype={
$0(){return this.a.w=D.Ay},
$S:0}
A.cC8.prototype={
$0(){var x=this.a
return x.p(new A.cC1(x))},
$S:0}
A.cC1.prototype={
$0(){return this.a.w=D.ads},
$S:0}
A.cC9.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.QB(w,x.gP(),this.b)},
$S:0}
A.cCa.prototype={
$1(d){return d.x===C.lk},
$S:97}
A.cCb.prototype={
$1(d){return d.x===C.lk},
$S:97}
A.cCc.prototype={
$0(){return this.a.gP().a_(0,$.uH().gb0(),y.I).Fh(this.b.a)},
$S:0}
A.cCd.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cC0.prototype={
$1(d){return D.cpF},
$S:z+0}
A.ccR.prototype={
$1(d){var x=this.a
return x.p(new A.ccQ(x,d))},
$S:501}
A.ccQ.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccS.prototype={
$1(d){var x=this.a
return x.p(new A.ccP(x,d))},
$S:125}
A.ccP.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccT.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccO(u))
if(u.w!=null)return
x=B.an(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aKC(w,v,u.f,u.r))},
$S:0}
A.ccO.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.clD.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:42}
A.clE.prototype={
$1(d){var x=this
return x.a.LN(0,x.b,x.c,J.cYf(x.d,new A.clC(d)))},
$S:269}
A.clC.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.cWB.prototype={
$1(d){return this.aIb(d)},
aIb(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cE(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.aj(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.Z(J.i(o.a(q),"id")),B.dCt(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHc
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1552}
A.cOx.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.ab0,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c6V,x,x)],v))}u.push(C.by)
u.push(new B.ao(B.A5(D.aEl,D.cib,new A.cOu(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ao(B.hb(L.abr,new A.cOv(d),x),x)],v))
u.push(C.aw)
u.push(new B.ao(B.cU(C.n0,x,x,new A.cOw(d),x,x),x))
return B.bG(!0,new B.N(C.NW,B.w(u,C.E,C.h,C.I),x),x,C.Z,!0)},
$S:29}
A.cOu.prototype={
$0(){return B.an(this.a,!1).an("done")},
$S:0}
A.cOv.prototype={
$0(){return B.an(this.a,!1).an("open")},
$S:0}
A.cOw.prototype={
$0(){return B.an(this.a,!1).bv()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bE,[A.cKp,A.cKq,A.cC3,A.cC5,A.cCe,A.cCa,A.cCb,A.cC0,A.ccR,A.ccS,A.clD,A.clE,A.clC,A.cWB,A.cOx])
w(A.aRj,B.ft)
w(A.aas,B.dJ)
w(A.aRi,B.dE)
x(B.bY,[A.cCf,A.cC6,A.cC7,A.cC2,A.cC8,A.cC1,A.cC9,A.cCc,A.cCd,A.ccQ,A.ccP,A.ccT,A.ccO,A.cOu,A.cOv,A.cOw])
w(A.cC4,B.cS)
w(A.aKC,B.P)
w(A.Pk,B.J)
w(A.aKD,B.a2)
w(A.agl,B.eT)})()
B.bI(b.typeUniverse,JSON.parse('{"aas":{"J":[],"e":[],"f":[]},"Pk":{"J":[],"e":[],"f":[]},"aRi":{"a2":["aas"]},"aKD":{"a2":["Pk"]},"agl":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.D
return{F:x("aw<t<nF>?>"),D:x("aw<dT?>"),R:x("eB"),v:x("eE"),Z:x("pm"),e:x("E<a4<c,BM>>"),B:x("E<dT?>"),E:x("r<f7>"),G:x("r<dT>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BM>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dL"),N:x("c"),I:x("pW"),z:x("BL"),c:x("BM"),A:x("a7<+(c,c)>"),g:x("aKC"),q:x("dl"),h:x("a4<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEl=new B.b0(C.cz,null,null,null,null,null)
D.aHC=new H.KN(!1,!1,null,null)
D.aHJ=new B.iY(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bec=x([D.aHJ],y.p)
D.aHE=new B.TZ(D.bec,0,null)
D.aHF=new B.iY(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHK=new B.iY(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHM=new E.EE("Feito",null)
D.aHN=new E.EE("As vossas tarefas",null)
D.aHO=new E.EE("Pr\xf3ximas tarefas",null)
D.aI0=new B.ei("Nova",C.da,null)
D.aIa=new B.lN("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHc=new B.c7(C.cA,[],B.D("c7<c,BM>"))
D.bKV=new B.N(C.bx,C.ab8,null)
D.atS=new B.X(20,2,20,10)
D.c9H=new B.C("Com base no que tens procurado.",null,C.K,null,null,null,null,null,null,null)
D.bKW=new B.N(D.atS,D.c9H,null)
D.cdG=new B.C("Criadas por voc\xeas, sem limite.",null,C.K,null,null,null,null,null,null,null)
D.bLj=new B.N(C.kK,D.cdG,null)
D.clC=B.c9("agl")
D.bX1=new B.ff([D.clC],B.D("ff<lp>"))
D.c6V=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cib=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cpF=new A.Pk(null)
D.cpU=new A.agl(null)
D.Ay=new A.aRj(0,"todo")
D.ads=new A.aRj(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e3H","dqq",()=>B.eh(new A.cWB(),null,!1,null,null,y.r))})()};
(a=>{a["JHhOiaqxKRns8ZmjufO/OFBbd2w="]=a.current})($__dart_deferred_initializers__);