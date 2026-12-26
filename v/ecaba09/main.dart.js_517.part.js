((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,O,P,H,Q,A={
dMz(d){var x=B.eM(new B.ey(new B.a7(O.Xd,new A.cK6(d),y.A),new A.cK7(),y.U))
return x},
cK6:function cK6(d){this.a=d},
cK7:function cK7(){},
dC3(){return new A.aas(null)},
aRk:function aRk(d,e){this.a=d
this.b=e},
aas:function aas(d){this.a=d},
aRj:function aRj(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cC_:function cC_(d){this.a=d},
cBO:function cBO(){},
cBP:function cBP(){},
cBQ:function cBQ(){},
cBZ:function cBZ(){},
cBR:function cBR(d,e){this.a=d
this.b=e},
cBS:function cBS(d){this.a=d},
cBN:function cBN(d){this.a=d},
cBT:function cBT(d){this.a=d},
cBM:function cBM(d){this.a=d},
cBU:function cBU(d,e){this.a=d
this.b=e},
cBV:function cBV(){},
cBW:function cBW(){},
cBX:function cBX(d,e){this.a=d
this.b=e},
cBY:function cBY(d,e){this.a=d
this.b=e},
cBL:function cBL(){},
aKD:function aKD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pj:function Pj(d){this.a=d},
aKE:function aKE(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ccK:function ccK(d){this.a=d},
ccJ:function ccJ(d,e){this.a=d
this.b=e},
ccL:function ccL(d){this.a=d},
ccI:function ccI(d,e){this.a=d
this.b=e},
ccM:function ccM(d,e){this.a=d
this.b=e},
ccH:function ccH(d){this.a=d},
agl:function agl(d){this.a=d},
cll:function cll(){},
clm:function clm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
clk:function clk(d){this.a=d},
dI0(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dMz(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dg5(d,e,f){var x,w=B.dq(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gel().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ad("/partners",new P.AR(x,!1),y.X)
return}B.ad(d).ad(e,null,y.X)},
Qz(d,e,f){return A.dPv(d,e,f)},
dPv(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qz=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uF().gb0(),y.I)
if(!f.ax)j.O1(f.a)
q=f.r
x=q==="parceiros"&&C.f.b3(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cz(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aWw(s,p),$async$Qz)
case 11:r=h
if(d.e!=null){p=r.a
B.ad(d).ad("/chat/"+p,r,y.X)}x=1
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
return B.d(B.uy(d,e,p,null,null,null),$async$Qz)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dq0().gdD(),y.e),$async$Qz)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dI0(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9R||l==null?18:19
break
case 18:x=20
return B.d(B.bN(null,new A.cOd(f,l),!1,d,!0,!1,null,y.N),$async$Qz)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fe(f.a),$async$Qz)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dg5(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9Q)j.WT(f.a)
A.dg5(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qz,w)},
cWd:function cWd(){},
cOd:function cOd(d,e){this.a=d
this.b=e},
cOa:function cOa(d){this.a=d},
cOb:function cOb(d){this.a=d},
cOc:function cOc(d){this.a=d},
aWw(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWw=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ap(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).eg(0),$async$aWw)
case 3:u=g
p=J.a6(u)
t=B.a0(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p5(d,t),$async$aWw)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eB(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iu)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWw,w)}},D
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[162]
E=c[148]
K=c[176]
G=c[153]
L=c[327]
M=c[118]
N=c[110]
O=c[254]
P=c[133]
H=c[81]
Q=c[227]
A=a.updateHolder(c[52],A)
D=c[398]
A.aRk.prototype={
J(){return"_TasksTab."+this.b}}
A.aas.prototype={
R(){return new A.aRj(D.Aw)}}
A.aRj.prototype={
ag(){this.av()
B.k0(new A.cC_(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().G($.uF(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cBO(),a1))
C.e.co(e,new A.cBP())
x=f.b
w=x.length+new B.a7(d,new A.cBQ(),a1).gA(0)
v=w+e.length
u=new A.cBZ()
t=y.p
s=B.a([new B.ts(new A.cBR(h,a2),"Nova tarefa",g)],t)
r=h.w
r=K.vk(B.a([new B.fd("Por fazer",r===D.Aw,w,new A.cBS(h),g),new B.fd("Feito",r===D.adr,e.length,new A.cBT(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.px(s,g),D.aI3,r,B.KN(g,g,"O vosso plano",C.kZ,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Aw){e=B.a([D.cpA,D.aHH],t)
if(x.length===0)e.push(D.aHx)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9S?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ez(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a1(k,", ")
i=n.ax?g:D.aHU
s.push(new B.iX(D.aHv,n.e,k,i,!0,new A.cBU(h,n),!1,g))}e.push(B.fc(s,0))}e.push(D.aHG)
e.push(D.bL4)
x=B.a([],t)
if(!new B.a7(d,new A.cBV(),a1).gV(0).q())x.push(D.aHy)
else for(d=C.e.gV(d),a0=new B.fr(d,new A.cBW(),a0.i("fr<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iX(new H.KM(!1,!1,new A.cBX(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fc(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHD)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iX(Q.Qb,n.e,new A.cBY(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHF,B.fc(d,0)],t))}return B.cS(g,C.d4,B.op(D.bWL,40,q,g,!0,!1),!0,g)},
Ly(d,e){return this.bkd(d,e)},
bkd(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Ly=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bN(null,new A.cBL(),!1,d,!0,!0,null,y.g),$async$Ly)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uF().gb0(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.MU(q.d,s,r,t),$async$Ly)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Ly,w)}}
A.aKD.prototype={}
A.Pj.prototype={
R(){var x=$.ab()
return new A.aKE(new B.aJ(C.as,x),new B.aJ(C.as,x))}}
A.aKE.prototype={
m(){var x=this.d,w=$.ab()
x.Z$=w
x.X$=0
x=this.e
x.Z$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dV(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aF(d).ok.r,w,w),C.a_,G.zy(x.d,x.w,"T\xedtulo"),C.V,G.zy(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d6u("Prazo (opcional)",new A.ccK(x),x.f),C.aD,new N.a1S(x.r,new A.ccL(x),w),C.a_,new B.fZ("Adicionar",new A.ccM(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.a_(20,20,20,v.f.d+20),w,C.av)}}
A.agl.prototype={
LJ(d,e,f,g){return this.bbf(0,e,f,g)},
bbf(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LJ=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cWv(g.a)
x=3
return B.d(f.a_(0,$.wE().$1(g.a).gdD(),y.B),$async$LJ)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UQ(e,u,!1),$async$LJ)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LJ,w)},
bc(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cO($.cz(),new A.cll(),y.v,s),s)
s=e.G($.cXo().$1(new B.Zk(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dB(x))return C.a7
s=B.a([],y.G)
for(w=J.c9(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wE().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.O(C.CS,B.w(B.a([D.bKG,D.bKH,new F.LH(s,new A.clm(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pj(M)","~(dM)","B(nF)"])
A.cK6.prototype={
$1(d){return d.a===this.a},
$S:125}
A.cK7.prototype={
$1(d){return d.b},
$S:1541}
A.cC_.prototype={
$0(){return this.a.gP().a_(0,$.uF().gb0(),y.I).m3()},
$S:1}
A.cBO.prototype={
$1(d){return d.x===C.Iy},
$S:100}
A.cBP.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bz(0,x==null?d.ch:x)},
$S:422}
A.cBQ.prototype={
$1(d){return d.x===C.li},
$S:100}
A.cBZ.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:102}
A.cBR.prototype={
$0(){var x=this.a
return x.Ly(this.b,x.gP())},
$S:0}
A.cBS.prototype={
$0(){var x=this.a
return x.p(new A.cBN(x))},
$S:0}
A.cBN.prototype={
$0(){return this.a.w=D.Aw},
$S:0}
A.cBT.prototype={
$0(){var x=this.a
return x.p(new A.cBM(x))},
$S:0}
A.cBM.prototype={
$0(){return this.a.w=D.adr},
$S:0}
A.cBU.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qz(w,x.gP(),this.b)},
$S:0}
A.cBV.prototype={
$1(d){return d.x===C.li},
$S:100}
A.cBW.prototype={
$1(d){return d.x===C.li},
$S:100}
A.cBX.prototype={
$0(){return this.a.gP().a_(0,$.uF().gb0(),y.I).Fe(this.b.a)},
$S:0}
A.cBY.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cBL.prototype={
$1(d){return D.cpl},
$S:z+0}
A.ccK.prototype={
$1(d){var x=this.a
return x.p(new A.ccJ(x,d))},
$S:484}
A.ccJ.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccL.prototype={
$1(d){var x=this.a
return x.p(new A.ccI(x,d))},
$S:112}
A.ccI.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccM.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccH(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ao(new A.aKD(w,v,u.f,u.r))},
$S:0}
A.ccH.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cll.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:40}
A.clm.prototype={
$1(d){var x=this
return x.a.LJ(0,x.b,x.c,J.cXS(x.d,new A.clk(d)))},
$S:z+1}
A.clk.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cWd.prototype={
$1(d){return this.aI2(d)},
aI2(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cE(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.al(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a0(J.i(o.a(q),"id")),B.dC2(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bH_
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1542}
A.cOd.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.ab_,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c6D,x,x)],v))}u.push(C.bJ)
u.push(new B.an(B.A3(D.aEe,D.chS,new A.cOa(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.ha(L.abq,new A.cOb(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.n0,x,x,new A.cOc(d),x,x),x))
return B.bG(!0,new B.O(C.NW,B.w(u,C.E,C.h,C.I),x),x,C.a0,!0)},
$S:29}
A.cOa.prototype={
$0(){return B.ao(this.a,!1).ao("done")},
$S:0}
A.cOb.prototype={
$0(){return B.ao(this.a,!1).ao("open")},
$S:0}
A.cOc.prototype={
$0(){return B.ao(this.a,!1).bt()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bD,[A.cK6,A.cK7,A.cBO,A.cBQ,A.cBZ,A.cBV,A.cBW,A.cBL,A.ccK,A.ccL,A.cll,A.clm,A.clk,A.cWd,A.cOd])
w(A.aRk,B.fs)
w(A.aas,B.dJ)
w(A.aRj,B.dE)
x(B.bY,[A.cC_,A.cBR,A.cBS,A.cBN,A.cBT,A.cBM,A.cBU,A.cBX,A.cBY,A.ccJ,A.ccI,A.ccM,A.ccH,A.cOa,A.cOb,A.cOc])
w(A.cBP,B.cM)
w(A.aKD,B.N)
w(A.Pj,B.J)
w(A.aKE,B.a2)
w(A.agl,B.eU)})()
B.bI(b.typeUniverse,JSON.parse('{"aas":{"J":[],"e":[],"f":[]},"Pj":{"J":[],"e":[],"f":[]},"aRj":{"a2":["aas"]},"aKE":{"a2":["Pj"]},"agl":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nF>?>"),D:x("ax<dM?>"),R:x("eB"),v:x("eE"),Z:x("pm"),e:x("E<a4<c,BK>>"),B:x("E<dM?>"),E:x("r<fd>"),G:x("r<dM>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BK>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dL"),N:x("c"),I:x("pW"),z:x("BJ"),c:x("BK"),A:x("a7<+(c,c)>"),g:x("aKD"),q:x("dl"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEe=new B.b0(C.cE,null,null,null,null,null)
D.aHv=new H.KM(!1,!1,null,null)
D.aHC=new B.iX(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.be_=x([D.aHC],y.p)
D.aHx=new B.TY(D.be_,0,null)
D.aHy=new B.iX(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHD=new B.iX(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHF=new E.EC("Feito",null)
D.aHG=new E.EC("As vossas tarefas",null)
D.aHH=new E.EC("Pr\xf3ximas tarefas",null)
D.aHU=new B.eh("Nova",C.da,null)
D.aI3=new B.lN("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bH_=new B.cb(C.cG,[],B.C("cb<c,BK>"))
D.bKG=new B.O(C.bx,C.ab7,null)
D.atM=new B.a_(20,2,20,10)
D.c9p=new B.D("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKH=new B.O(D.atM,D.c9p,null)
D.cdm=new B.D("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bL4=new B.O(C.kJ,D.cdm,null)
D.cli=B.ca("agl")
D.bWL=new B.fb([D.cli],B.C("fb<lo>"))
D.c6D=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chS=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cpl=new A.Pj(null)
D.cpA=new A.agl(null)
D.Aw=new A.aRk(0,"todo")
D.adr=new A.aRk(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e3b","dq0",()=>B.ep(new A.cWd(),null,!1,null,null,y.r))})()};
(a=>{a["khkf0DntFW3HD9EELBtagOhdE1M="]=a.current})($__dart_deferred_initializers__);