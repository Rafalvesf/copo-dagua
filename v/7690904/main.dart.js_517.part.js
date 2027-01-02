((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,O,P,H,Q,A={
dMv(d){var x=B.eM(new B.ey(new B.a7(O.Xd,new A.cK2(d),y.A),new A.cK3(),y.U))
return x},
cK2:function cK2(d){this.a=d},
cK3:function cK3(){},
dC_(){return new A.aar(null)},
aRj:function aRj(d,e){this.a=d
this.b=e},
aar:function aar(d){this.a=d},
aRi:function aRi(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cBW:function cBW(d){this.a=d},
cBK:function cBK(){},
cBL:function cBL(){},
cBM:function cBM(){},
cBV:function cBV(){},
cBN:function cBN(d,e){this.a=d
this.b=e},
cBO:function cBO(d){this.a=d},
cBJ:function cBJ(d){this.a=d},
cBP:function cBP(d){this.a=d},
cBI:function cBI(d){this.a=d},
cBQ:function cBQ(d,e){this.a=d
this.b=e},
cBR:function cBR(){},
cBS:function cBS(){},
cBT:function cBT(d,e){this.a=d
this.b=e},
cBU:function cBU(d,e){this.a=d
this.b=e},
cBH:function cBH(){},
aKC:function aKC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pj:function Pj(d){this.a=d},
aKD:function aKD(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ccG:function ccG(d){this.a=d},
ccF:function ccF(d,e){this.a=d
this.b=e},
ccH:function ccH(d){this.a=d},
ccE:function ccE(d,e){this.a=d
this.b=e},
ccI:function ccI(d,e){this.a=d
this.b=e},
ccD:function ccD(d){this.a=d},
agk:function agk(d){this.a=d},
clh:function clh(){},
cli:function cli(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
clg:function clg(d){this.a=d},
dHX(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dMv(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dg1(d,e,f){var x,w=B.dq(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gel().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ad("/partners",new P.AR(x,!1),y.X)
return}B.ad(d).ad(e,null,y.X)},
Qz(d,e,f){return A.dPr(d,e,f)},
dPr(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qz=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uF().gb0(),y.I)
if(!f.ax)j.O0(f.a)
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
return B.d(A.aWv(s,p),$async$Qz)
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
return B.d(e.a_(0,$.dpX().gdD(),y.e),$async$Qz)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dHX(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9R||l==null?18:19
break
case 18:x=20
return B.d(B.bN(null,new A.cO9(f,l),!1,d,!0,!1,null,y.N),$async$Qz)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fd(f.a),$async$Qz)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dg1(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9Q)j.WT(f.a)
A.dg1(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qz,w)},
cW9:function cW9(){},
cO9:function cO9(d,e){this.a=d
this.b=e},
cO6:function cO6(d){this.a=d},
cO7:function cO7(d){this.a=d},
cO8:function cO8(d){this.a=d},
aWv(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWv=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ap(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).eg(0),$async$aWv)
case 3:u=g
p=J.a6(u)
t=B.a0(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p5(d,t),$async$aWv)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eB(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iu)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWv,w)}},D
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
A.aRj.prototype={
J(){return"_TasksTab."+this.b}}
A.aar.prototype={
R(){return new A.aRi(D.Aw)}}
A.aRi.prototype={
ag(){this.av()
B.k0(new A.cBW(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().G($.uF(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cBK(),a1))
C.e.co(e,new A.cBL())
x=f.b
w=x.length+new B.a7(d,new A.cBM(),a1).gA(0)
v=w+e.length
u=new A.cBV()
t=y.p
s=B.a([new B.ts(new A.cBN(h,a2),"Nova tarefa",g)],t)
r=h.w
r=K.vk(B.a([new B.fd("Por fazer",r===D.Aw,w,new A.cBO(h),g),new B.fd("Feito",r===D.adr,e.length,new A.cBP(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.px(s,g),D.aI4,r,B.KN(g,g,"O vosso plano",C.kZ,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Aw){e=B.a([D.cpD,D.aHI],t)
if(x.length===0)e.push(D.aHy)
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
i=n.ax?g:D.aHV
s.push(new B.iX(D.aHw,n.e,k,i,!0,new A.cBQ(h,n),!1,g))}e.push(B.fc(s,0))}e.push(D.aHH)
e.push(D.bL6)
x=B.a([],t)
if(!new B.a7(d,new A.cBR(),a1).gV(0).q())x.push(D.aHz)
else for(d=C.e.gV(d),a0=new B.fr(d,new A.cBS(),a0.i("fr<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iX(new H.KM(!1,!1,new A.cBT(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fc(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHE)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iX(Q.Qb,n.e,new A.cBU(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHG,B.fc(d,0)],t))}return B.cS(g,C.d4,B.op(D.bWP,40,q,g,!0,!1),!0,g)},
Lx(d,e){return this.bkd(d,e)},
bkd(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Lx=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bN(null,new A.cBH(),!1,d,!0,!0,null,y.g),$async$Lx)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uF().gb0(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.MT(q.d,s,r,t),$async$Lx)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Lx,w)}}
A.aKC.prototype={}
A.Pj.prototype={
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
return B.dV(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aF(d).ok.r,w,w),C.a_,G.zy(x.d,x.w,"T\xedtulo"),C.V,G.zy(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d6q("Prazo (opcional)",new A.ccG(x),x.f),C.aD,new N.a1Q(x.r,new A.ccH(x),w),C.a_,new B.fZ("Adicionar",new A.ccI(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.a_(20,20,20,v.f.d+20),w,C.av)}}
A.agk.prototype={
LI(d,e,f,g){return this.bbf(0,e,f,g)},
bbf(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LI=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cWr(g.a)
x=3
return B.d(f.a_(0,$.wE().$1(g.a).gdD(),y.B),$async$LI)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UP(e,u,!1),$async$LI)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LI,w)},
ba(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cO($.cz(),new A.clh(),y.v,s),s)
s=e.G($.cXk().$1(new B.Zi(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dB(x))return C.a7
s=B.a([],y.G)
for(w=J.c9(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wE().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.O(C.CS,B.w(B.a([D.bKI,D.bKJ,new F.LH(s,new A.cli(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pj(M)","~(dM)","B(nF)"])
A.cK2.prototype={
$1(d){return d.a===this.a},
$S:125}
A.cK3.prototype={
$1(d){return d.b},
$S:1541}
A.cBW.prototype={
$0(){return this.a.gP().a_(0,$.uF().gb0(),y.I).m3()},
$S:1}
A.cBK.prototype={
$1(d){return d.x===C.Iy},
$S:100}
A.cBL.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bz(0,x==null?d.ch:x)},
$S:422}
A.cBM.prototype={
$1(d){return d.x===C.li},
$S:100}
A.cBV.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:102}
A.cBN.prototype={
$0(){var x=this.a
return x.Lx(this.b,x.gP())},
$S:0}
A.cBO.prototype={
$0(){var x=this.a
return x.p(new A.cBJ(x))},
$S:0}
A.cBJ.prototype={
$0(){return this.a.w=D.Aw},
$S:0}
A.cBP.prototype={
$0(){var x=this.a
return x.p(new A.cBI(x))},
$S:0}
A.cBI.prototype={
$0(){return this.a.w=D.adr},
$S:0}
A.cBQ.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qz(w,x.gP(),this.b)},
$S:0}
A.cBR.prototype={
$1(d){return d.x===C.li},
$S:100}
A.cBS.prototype={
$1(d){return d.x===C.li},
$S:100}
A.cBT.prototype={
$0(){return this.a.gP().a_(0,$.uF().gb0(),y.I).Fd(this.b.a)},
$S:0}
A.cBU.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cBH.prototype={
$1(d){return D.cpo},
$S:z+0}
A.ccG.prototype={
$1(d){var x=this.a
return x.p(new A.ccF(x,d))},
$S:484}
A.ccF.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccH.prototype={
$1(d){var x=this.a
return x.p(new A.ccE(x,d))},
$S:112}
A.ccE.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccI.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccD(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ao(new A.aKC(w,v,u.f,u.r))},
$S:0}
A.ccD.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.clh.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:40}
A.cli.prototype={
$1(d){var x=this
return x.a.LI(0,x.b,x.c,J.cXN(x.d,new A.clg(d)))},
$S:z+1}
A.clg.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cW9.prototype={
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
J.b4(r,B.a0(J.i(o.a(q),"id")),B.dBZ(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bH1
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
A.cO9.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.ab_,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c6G,x,x)],v))}u.push(C.bJ)
u.push(new B.an(B.A3(D.aEe,D.chW,new A.cO6(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.ha(L.abq,new A.cO7(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.n0,x,x,new A.cO8(d),x,x),x))
return B.bG(!0,new B.O(C.NW,B.w(u,C.E,C.h,C.I),x),x,C.a0,!0)},
$S:29}
A.cO6.prototype={
$0(){return B.ao(this.a,!1).ao("done")},
$S:0}
A.cO7.prototype={
$0(){return B.ao(this.a,!1).ao("open")},
$S:0}
A.cO8.prototype={
$0(){return B.ao(this.a,!1).bt()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bD,[A.cK2,A.cK3,A.cBK,A.cBM,A.cBV,A.cBR,A.cBS,A.cBH,A.ccG,A.ccH,A.clh,A.cli,A.clg,A.cW9,A.cO9])
w(A.aRj,B.fs)
w(A.aar,B.dJ)
w(A.aRi,B.dE)
x(B.bY,[A.cBW,A.cBN,A.cBO,A.cBJ,A.cBP,A.cBI,A.cBQ,A.cBT,A.cBU,A.ccF,A.ccE,A.ccI,A.ccD,A.cO6,A.cO7,A.cO8])
w(A.cBL,B.cM)
w(A.aKC,B.N)
w(A.Pj,B.J)
w(A.aKD,B.a2)
w(A.agk,B.eU)})()
B.bI(b.typeUniverse,JSON.parse('{"aar":{"J":[],"e":[],"f":[]},"Pj":{"J":[],"e":[],"f":[]},"aRi":{"a2":["aar"]},"aKD":{"a2":["Pj"]},"agk":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nF>?>"),D:x("ax<dM?>"),R:x("eB"),v:x("eE"),Z:x("pm"),e:x("E<a4<c,BK>>"),B:x("E<dM?>"),E:x("r<fd>"),G:x("r<dM>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BK>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dL"),N:x("c"),I:x("pW"),z:x("BJ"),c:x("BK"),A:x("a7<+(c,c)>"),g:x("aKC"),q:x("dl"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEe=new B.b_(C.cE,null,null,null,null,null)
D.aHw=new H.KM(!1,!1,null,null)
D.aHD=new B.iX(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.be0=x([D.aHD],y.p)
D.aHy=new B.TX(D.be0,0,null)
D.aHz=new B.iX(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHE=new B.iX(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHG=new E.EC("Feito",null)
D.aHH=new E.EC("As vossas tarefas",null)
D.aHI=new E.EC("Pr\xf3ximas tarefas",null)
D.aHV=new B.eh("Nova",C.da,null)
D.aI4=new B.lN("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bH1=new B.cb(C.cG,[],B.C("cb<c,BK>"))
D.bKI=new B.O(C.bx,C.ab7,null)
D.atM=new B.a_(20,2,20,10)
D.c9s=new B.D("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKJ=new B.O(D.atM,D.c9s,null)
D.cdp=new B.D("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bL6=new B.O(C.kJ,D.cdp,null)
D.cll=B.ca("agk")
D.bWP=new B.fb([D.cll],B.C("fb<lo>"))
D.c6G=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chW=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cpo=new A.Pj(null)
D.cpD=new A.agk(null)
D.Aw=new A.aRj(0,"todo")
D.adr=new A.aRj(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e37","dpX",()=>B.eo(new A.cW9(),null,!1,null,null,y.r))})()};
(a=>{a["LIHa/XCe2YARyJGZwtJkV6uwAtA="]=a.current})($__dart_deferred_initializers__);