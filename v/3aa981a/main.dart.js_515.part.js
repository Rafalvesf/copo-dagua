((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,O,P,H,Q,A={
dM2(d){var x=B.eP(new B.ey(new B.a7(O.X9,new A.cJC(d),y.A),new A.cJD(),y.U))
return x},
cJC:function cJC(d){this.a=d},
cJD:function cJD(){},
dBx(){return new A.aaq(null)},
aR9:function aR9(d,e){this.a=d
this.b=e},
aaq:function aaq(d){this.a=d},
aR8:function aR8(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cBv:function cBv(d){this.a=d},
cBj:function cBj(){},
cBk:function cBk(){},
cBl:function cBl(){},
cBu:function cBu(){},
cBm:function cBm(d,e){this.a=d
this.b=e},
cBn:function cBn(d){this.a=d},
cBi:function cBi(d){this.a=d},
cBo:function cBo(d){this.a=d},
cBh:function cBh(d){this.a=d},
cBp:function cBp(d,e){this.a=d
this.b=e},
cBq:function cBq(){},
cBr:function cBr(){},
cBs:function cBs(d,e){this.a=d
this.b=e},
cBt:function cBt(d,e){this.a=d
this.b=e},
cBg:function cBg(){},
aKt:function aKt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ph:function Ph(d){this.a=d},
aKu:function aKu(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cci:function cci(d){this.a=d},
cch:function cch(d,e){this.a=d
this.b=e},
ccj:function ccj(d){this.a=d},
ccg:function ccg(d,e){this.a=d
this.b=e},
cck:function cck(d,e){this.a=d
this.b=e},
ccf:function ccf(d){this.a=d},
agf:function agf(d){this.a=d},
ckU:function ckU(){},
ckV:function ckV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ckT:function ckT(d){this.a=d},
dHu(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dM2(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dfA(d,e,f){var x,w=B.dq(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gel().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ah("/partners",new P.AQ(x,!1),y.X)
return}B.ae(d).ah(e,null,y.X)},
Qx(d,e,f){return A.dOZ(d,e,f)},
dOZ(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qx=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uE().gb3(),y.I)
if(!f.ax)j.O_(f.a)
q=f.r
x=q==="parceiros"&&C.f.b2(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cI(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aWl(s,p),$async$Qx)
case 11:r=h
if(d.e!=null){p=r.a
B.ae(d).ah("/chat/"+p,r,y.X)}x=1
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
return B.d(B.uw(d,e,p,null,null,null),$async$Qx)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dpu().gdD(),y.e),$async$Qx)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dHu(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9N||l==null?18:19
break
case 18:x=20
return B.d(B.bN(null,new A.cNJ(f,l),!1,d,!0,!1,null,y.N),$async$Qx)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fb(f.a),$async$Qx)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dfA(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9M)j.WT(f.a)
A.dfA(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qx,w)},
cVJ:function cVJ(){},
cNJ:function cNJ(d,e){this.a=d
this.b=e},
cNG:function cNG(d){this.a=d},
cNH:function cNH(d){this.a=d},
cNI:function cNI(d){this.a=d},
aWl(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWl=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ap(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).eg(0),$async$aWl)
case 3:u=g
p=J.a6(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p4(d,t),$async$aWl)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eB(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.it)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWl,w)}},D
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[161]
E=c[148]
K=c[175]
G=c[153]
L=c[325]
M=c[117]
N=c[109]
O=c[253]
P=c[133]
H=c[81]
Q=c[226]
A=a.updateHolder(c[52],A)
D=c[396]
A.aR9.prototype={
I(){return"_TasksTab."+this.b}}
A.aaq.prototype={
P(){return new A.aR8(D.Av)}}
A.aR8.prototype={
af(){this.av()
B.k0(new A.cBv(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().G($.uE(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cBj(),a1))
C.e.cs(e,new A.cBk())
x=f.b
w=x.length+new B.a7(d,new A.cBl(),a1).gA(0)
v=w+e.length
u=new A.cBu()
t=y.p
s=B.a([new B.tq(new A.cBm(h,a2),"Nova tarefa",g)],t)
r=h.w
r=K.vi(B.a([new B.fd("Por fazer",r===D.Av,w,new A.cBn(h),g),new B.fd("Feito",r===D.adn,e.length,new A.cBo(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pw(s,g),D.aHW,r,B.KL(g,g,"O vosso plano",C.kW,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Av){e=B.a([D.cpo,D.aHz],t)
if(x.length===0)e.push(D.aHp)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9O?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ez(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aHM
s.push(new B.iW(D.aHn,n.e,k,i,!0,new A.cBp(h,n),!1,g))}e.push(B.fc(s,0))}e.push(D.aHy)
e.push(D.bKY)
x=B.a([],t)
if(!new B.a7(d,new A.cBq(),a1).gV(0).q())x.push(D.aHq)
else for(d=C.e.gV(d),a0=new B.fr(d,new A.cBr(),a0.i("fr<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iW(new H.KK(!1,!1,new A.cBs(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fc(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHv)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iW(Q.Q7,n.e,new A.cBt(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHx,B.fc(d,0)],t))}return B.cS(g,C.d3,B.oo(D.bWF,40,q,g,!0,!1),!0,g)},
Lw(d,e){return this.bkd(d,e)},
bkd(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Lw=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bN(null,new A.cBg(),!1,d,!0,!0,null,y.g),$async$Lw)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uE().gb3(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.MS(q.d,s,r,t),$async$Lw)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Lw,w)}}
A.aKt.prototype={}
A.Ph.prototype={
P(){var x=$.ab()
return new A.aKu(new B.aJ(C.as,x),new B.aJ(C.as,x))}}
A.aKu.prototype={
m(){var x=this.d,w=$.ab()
x.Z$=w
x.X$=0
x=this.e
x.Z$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dU(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aF(d).ok.r,w,w),C.a0,G.zw(x.d,x.w,"T\xedtulo"),C.V,G.zw(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d6_("Prazo (opcional)",new A.cci(x),x.f),C.aD,new N.a1Q(x.r,new A.ccj(x),w),C.a0,new B.fZ("Adicionar",new A.cck(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.a0(20,20,20,v.f.d+20),w,C.av)}}
A.agf.prototype={
LH(d,e,f,g){return this.bbf(0,e,f,g)},
bbf(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LH=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cW0(g.a)
x=3
return B.d(f.a_(0,$.wB().$1(g.a).gdD(),y.B),$async$LH)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UN(e,u,!1),$async$LH)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LH,w)},
bd(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cO($.cI(),new A.ckU(),y.v,s),s)
s=e.G($.cWU().$1(new B.Zi(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dB(x))return C.aa
s=B.a([],y.G)
for(w=J.c9(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wB().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.P(C.CR,B.w(B.a([D.bKz,D.bKA,new F.LF(s,new A.ckV(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Ph(M)","~(dM)","B(nD)"])
A.cJC.prototype={
$1(d){return d.a===this.a},
$S:123}
A.cJD.prototype={
$1(d){return d.b},
$S:1540}
A.cBv.prototype={
$0(){return this.a.gR().a_(0,$.uE().gb3(),y.I).m3()},
$S:1}
A.cBj.prototype={
$1(d){return d.x===C.Iu},
$S:105}
A.cBk.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:524}
A.cBl.prototype={
$1(d){return d.x===C.lf},
$S:105}
A.cBu.prototype={
$1(d){return C.f.aP(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:155}
A.cBm.prototype={
$0(){var x=this.a
return x.Lw(this.b,x.gR())},
$S:0}
A.cBn.prototype={
$0(){var x=this.a
return x.p(new A.cBi(x))},
$S:0}
A.cBi.prototype={
$0(){return this.a.w=D.Av},
$S:0}
A.cBo.prototype={
$0(){var x=this.a
return x.p(new A.cBh(x))},
$S:0}
A.cBh.prototype={
$0(){return this.a.w=D.adn},
$S:0}
A.cBp.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qx(w,x.gR(),this.b)},
$S:0}
A.cBq.prototype={
$1(d){return d.x===C.lf},
$S:105}
A.cBr.prototype={
$1(d){return d.x===C.lf},
$S:105}
A.cBs.prototype={
$0(){return this.a.gR().a_(0,$.uE().gb3(),y.I).Fb(this.b.a)},
$S:0}
A.cBt.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cBg.prototype={
$1(d){return D.cp9},
$S:z+0}
A.cci.prototype={
$1(d){var x=this.a
return x.p(new A.cch(x,d))},
$S:484}
A.cch.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccj.prototype={
$1(d){var x=this.a
return x.p(new A.ccg(x,d))},
$S:126}
A.ccg.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cck.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccf(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ao(new A.aKt(w,v,u.f,u.r))},
$S:0}
A.ccf.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ckU.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:41}
A.ckV.prototype={
$1(d){var x=this
return x.a.LH(0,x.b,x.c,J.cXm(x.d,new A.ckT(d)))},
$S:z+1}
A.ckT.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cVJ.prototype={
$1(d){return this.aI2(d)},
aI2(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cD(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.am(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a_(J.i(o.a(q),"id")),B.dBw(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGT
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1541}
A.cNJ.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaW,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c6u,x,x)],v))}u.push(C.bJ)
u.push(new B.an(B.A2(D.aE5,D.chI,new A.cNG(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.ha(L.abm,new A.cNH(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mX,x,x,new A.cNI(d),x,x),x))
return B.bG(!0,new B.P(C.NS,B.w(u,C.E,C.h,C.I),x),x,C.a_,!0)},
$S:30}
A.cNG.prototype={
$0(){return B.ao(this.a,!1).ao("done")},
$S:0}
A.cNH.prototype={
$0(){return B.ao(this.a,!1).ao("open")},
$S:0}
A.cNI.prototype={
$0(){return B.ao(this.a,!1).bt()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bE,[A.cJC,A.cJD,A.cBj,A.cBl,A.cBu,A.cBq,A.cBr,A.cBg,A.cci,A.ccj,A.ckU,A.ckV,A.ckT,A.cVJ,A.cNJ])
w(A.aR9,B.fs)
w(A.aaq,B.dJ)
w(A.aR8,B.dE)
x(B.bY,[A.cBv,A.cBm,A.cBn,A.cBi,A.cBo,A.cBh,A.cBp,A.cBs,A.cBt,A.cch,A.ccg,A.cck,A.ccf,A.cNG,A.cNH,A.cNI])
w(A.cBk,B.cM)
w(A.aKt,B.N)
w(A.Ph,B.J)
w(A.aKu,B.a2)
w(A.agf,B.eZ)})()
B.bI(b.typeUniverse,JSON.parse('{"aaq":{"J":[],"e":[],"f":[]},"Ph":{"J":[],"e":[],"f":[]},"aR8":{"a2":["aaq"]},"aKu":{"a2":["Ph"]},"agf":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nD>?>"),D:x("ax<dM?>"),R:x("eB"),v:x("eD"),Z:x("pl"),e:x("E<a4<c,BJ>>"),B:x("E<dM?>"),E:x("r<fd>"),G:x("r<dM>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BJ>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dL"),N:x("c"),I:x("pV"),z:x("BI"),c:x("BJ"),A:x("a7<+(c,c)>"),g:x("aKt"),q:x("dl"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aE5=new B.b0(C.cE,null,null,null,null,null)
D.aHn=new H.KK(!1,!1,null,null)
D.aHu=new B.iW(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdS=x([D.aHu],y.p)
D.aHp=new B.TV(D.bdS,0,null)
D.aHq=new B.iW(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHv=new B.iW(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHx=new E.EB("Feito",null)
D.aHy=new E.EB("As vossas tarefas",null)
D.aHz=new E.EB("Pr\xf3ximas tarefas",null)
D.aHM=new B.eh("Nova",C.da,null)
D.aHW=new B.lL("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGT=new B.cb(C.cG,[],B.C("cb<c,BJ>"))
D.bKz=new B.P(C.bx,C.ab3,null)
D.atE=new B.a0(20,2,20,10)
D.c9e=new B.D("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKA=new B.P(D.atE,D.c9e,null)
D.cdb=new B.D("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKY=new B.P(C.kH,D.cdb,null)
D.cl7=B.ca("agf")
D.bWF=new B.fb([D.cl7],B.C("fb<ln>"))
D.c6u=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chI=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cp9=new A.Ph(null)
D.cpo=new A.agf(null)
D.Av=new A.aR9(0,"todo")
D.adn=new A.aR9(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2G","dpu",()=>B.eo(new A.cVJ(),null,!1,null,null,y.r))})()};
(a=>{a["k52F/oMlRs7NqNBTsNcAt9eDY88="]=a.current})($__dart_deferred_initializers__);