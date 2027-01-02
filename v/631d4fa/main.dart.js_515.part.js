((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,O,P,H,Q,A={
dMr(d){var x=B.eM(new B.ey(new B.a7(O.Xc,new A.cJW(d),y.A),new A.cJX(),y.U))
return x},
cJW:function cJW(d){this.a=d},
cJX:function cJX(){},
dBW(){return new A.aap(null)},
aRf:function aRf(d,e){this.a=d
this.b=e},
aap:function aap(d){this.a=d},
aRe:function aRe(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cBO:function cBO(d){this.a=d},
cBC:function cBC(){},
cBD:function cBD(){},
cBE:function cBE(){},
cBN:function cBN(){},
cBF:function cBF(d,e){this.a=d
this.b=e},
cBG:function cBG(d){this.a=d},
cBB:function cBB(d){this.a=d},
cBH:function cBH(d){this.a=d},
cBA:function cBA(d){this.a=d},
cBI:function cBI(d,e){this.a=d
this.b=e},
cBJ:function cBJ(){},
cBK:function cBK(){},
cBL:function cBL(d,e){this.a=d
this.b=e},
cBM:function cBM(d,e){this.a=d
this.b=e},
cBz:function cBz(){},
aKy:function aKy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pj:function Pj(d){this.a=d},
aKz:function aKz(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ccE:function ccE(d){this.a=d},
ccD:function ccD(d,e){this.a=d
this.b=e},
ccF:function ccF(d){this.a=d},
ccC:function ccC(d,e){this.a=d
this.b=e},
ccG:function ccG(d,e){this.a=d
this.b=e},
ccB:function ccB(d){this.a=d},
agh:function agh(d){this.a=d},
clf:function clf(){},
clg:function clg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cle:function cle(d){this.a=d},
dHT(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dMr(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dfV(d,e,f){var x,w=B.dq(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gel().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ad("/partners",new P.AQ(x,!1),y.X)
return}B.ac(d).ad(e,null,y.X)},
Qz(d,e,f){return A.dPn(d,e,f)},
dPn(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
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
return B.d(A.aWr(s,p),$async$Qz)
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
return B.d(B.uy(d,e,p,null,null,null),$async$Qz)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dpS().gdB(),y.e),$async$Qz)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dHT(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9Q||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cO2(f,l),!1,d,!0,!1,null,y.N),$async$Qz)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fg(f.a),$async$Qz)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c1(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dfV(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9P)j.WT(f.a)
A.dfV(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qz,w)},
cW3:function cW3(){},
cO2:function cO2(d,e){this.a=d
this.b=e},
cO_:function cO_(d){this.a=d},
cO0:function cO0(d){this.a=d},
cO1:function cO1(d){this.a=d},
aWr(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWr=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ap(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).ef(0),$async$aWr)
case 3:u=g
p=J.a6(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p5(d,t),$async$aWr)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eB(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iu)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWr,w)}},D
J=c[1]
B=c[0]
C=c[2]
F=c[138]
I=c[161]
E=c[147]
K=c[175]
G=c[152]
L=c[325]
M=c[117]
N=c[109]
O=c[253]
P=c[132]
H=c[81]
Q=c[226]
A=a.updateHolder(c[52],A)
D=c[396]
A.aRf.prototype={
J(){return"_TasksTab."+this.b}}
A.aap.prototype={
R(){return new A.aRe(D.Av)}}
A.aRe.prototype={
ag(){this.av()
B.k0(new A.cBO(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.uF(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cBC(),a1))
C.e.co(e,new A.cBD())
x=f.b
w=x.length+new B.a7(d,new A.cBE(),a1).gA(0)
v=w+e.length
u=new A.cBN()
t=y.p
s=B.a([new B.ts(new A.cBF(h,a2),"Nova tarefa",g)],t)
r=h.w
r=K.vk(B.a([new B.fd("Por fazer",r===D.Av,w,new A.cBG(h),g),new B.fd("Feito",r===D.adq,e.length,new A.cBH(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.px(s,g),D.aI3,r,B.KM(g,g,"O vosso plano",C.kZ,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Av){e=B.a([D.cpD,D.aHH],t)
if(x.length===0)e.push(D.aHx)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9R?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ez(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a1(k,", ")
i=n.ax?g:D.aHU
s.push(new B.iX(D.aHv,n.e,k,i,!0,new A.cBI(h,n),!1,g))}e.push(B.fc(s,0))}e.push(D.aHG)
e.push(D.bL7)
x=B.a([],t)
if(!new B.a7(d,new A.cBJ(),a1).gV(0).q())x.push(D.aHy)
else for(d=C.e.gV(d),a0=new B.fr(d,new A.cBK(),a0.i("fr<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iX(new H.KL(!1,!1,new A.cBL(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fc(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHD)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iX(Q.Qa,n.e,new A.cBM(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHF,B.fc(d,0)],t))}return B.cS(g,C.d4,B.op(D.bWO,40,q,g,!0,!1),!0,g)},
Lz(d,e){return this.bkd(d,e)},
bkd(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Lz=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cBz(),!1,d,!0,!0,null,y.g),$async$Lz)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uF().gb0(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.MU(q.d,s,r,t),$async$Lz)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Lz,w)}}
A.aKy.prototype={}
A.Pj.prototype={
R(){var x=$.ab()
return new A.aKz(new B.aJ(C.as,x),new B.aJ(C.as,x))}}
A.aKz.prototype={
m(){var x=this.d,w=$.ab()
x.Z$=w
x.X$=0
x=this.e
x.Z$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dV(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aF(d).ok.r,w,w),C.a_,G.zx(x.d,x.w,"T\xedtulo"),C.V,G.zx(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d6j("Prazo (opcional)",new A.ccE(x),x.f),C.aD,new N.a1R(x.r,new A.ccF(x),w),C.a_,new B.fZ("Adicionar",new A.ccG(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.a0(20,20,20,v.f.d+20),w,C.av)}}
A.agh.prototype={
LK(d,e,f,g){return this.bbf(0,e,f,g)},
bbf(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LK=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cWl(g.a)
x=3
return B.d(f.a_(0,$.wE().$1(g.a).gdB(),y.B),$async$LK)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UR(e,u,!1),$async$LK)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LK,w)},
bb(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cO($.cz(),new A.clf(),y.v,s),s)
s=e.F($.cXe().$1(new B.Zk(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dB(x))return C.a7
s=B.a([],y.G)
for(w=J.c8(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.wE().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.CP,B.w(B.a([D.bKJ,D.bKK,new F.LI(s,new A.clg(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pj(M)","~(dG)","B(nF)"])
A.cJW.prototype={
$1(d){return d.a===this.a},
$S:123}
A.cJX.prototype={
$1(d){return d.b},
$S:1539}
A.cBO.prototype={
$0(){return this.a.gP().a_(0,$.uF().gb0(),y.I).m2()},
$S:1}
A.cBC.prototype={
$1(d){return d.x===C.Ix},
$S:95}
A.cBD.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:338}
A.cBE.prototype={
$1(d){return d.x===C.li},
$S:95}
A.cBN.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:103}
A.cBF.prototype={
$0(){var x=this.a
return x.Lz(this.b,x.gP())},
$S:0}
A.cBG.prototype={
$0(){var x=this.a
return x.p(new A.cBB(x))},
$S:0}
A.cBB.prototype={
$0(){return this.a.w=D.Av},
$S:0}
A.cBH.prototype={
$0(){var x=this.a
return x.p(new A.cBA(x))},
$S:0}
A.cBA.prototype={
$0(){return this.a.w=D.adq},
$S:0}
A.cBI.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qz(w,x.gP(),this.b)},
$S:0}
A.cBJ.prototype={
$1(d){return d.x===C.li},
$S:95}
A.cBK.prototype={
$1(d){return d.x===C.li},
$S:95}
A.cBL.prototype={
$0(){return this.a.gP().a_(0,$.uF().gb0(),y.I).Fg(this.b.a)},
$S:0}
A.cBM.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cBz.prototype={
$1(d){return D.cpo},
$S:z+0}
A.ccE.prototype={
$1(d){var x=this.a
return x.p(new A.ccD(x,d))},
$S:485}
A.ccD.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccF.prototype={
$1(d){var x=this.a
return x.p(new A.ccC(x,d))},
$S:113}
A.ccC.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccG.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccB(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ao(new A.aKy(w,v,u.f,u.r))},
$S:0}
A.ccB.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.clf.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:43}
A.clg.prototype={
$1(d){var x=this
return x.a.LK(0,x.b,x.c,J.cXI(x.d,new A.cle(d)))},
$S:z+1}
A.cle.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cW3.prototype={
$1(d){return this.aI3(d)},
aI3(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cE(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.al(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a_(J.i(o.a(q),"id")),B.dBV(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bH2
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1540}
A.cO2.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaZ,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c6G,x,x)],v))}u.push(C.bI)
u.push(new B.an(B.A2(D.aEe,D.chV,new A.cO_(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hb(L.abp,new A.cO0(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.n0,x,x,new A.cO1(d),x,x),x))
return B.bG(!0,new B.N(C.NV,B.w(u,C.E,C.h,C.I),x),x,C.a0,!0)},
$S:29}
A.cO_.prototype={
$0(){return B.ao(this.a,!1).ao("done")},
$S:0}
A.cO0.prototype={
$0(){return B.ao(this.a,!1).ao("open")},
$S:0}
A.cO1.prototype={
$0(){return B.ao(this.a,!1).bv()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bD,[A.cJW,A.cJX,A.cBC,A.cBE,A.cBN,A.cBJ,A.cBK,A.cBz,A.ccE,A.ccF,A.clf,A.clg,A.cle,A.cW3,A.cO2])
w(A.aRf,B.fs)
w(A.aap,B.dK)
w(A.aRe,B.dE)
x(B.bZ,[A.cBO,A.cBF,A.cBG,A.cBB,A.cBH,A.cBA,A.cBI,A.cBL,A.cBM,A.ccD,A.ccC,A.ccG,A.ccB,A.cO_,A.cO0,A.cO1])
w(A.cBD,B.cM)
w(A.aKy,B.O)
w(A.Pj,B.J)
w(A.aKz,B.a2)
w(A.agh,B.eT)})()
B.bI(b.typeUniverse,JSON.parse('{"aap":{"J":[],"e":[],"f":[]},"Pj":{"J":[],"e":[],"f":[]},"aRe":{"a2":["aap"]},"aKz":{"a2":["Pj"]},"agh":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nF>?>"),D:x("ax<dG?>"),R:x("eB"),v:x("eE"),Z:x("pm"),e:x("E<a4<c,BJ>>"),B:x("E<dG?>"),E:x("r<fd>"),G:x("r<dG>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BJ>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dM"),N:x("c"),I:x("pW"),z:x("BI"),c:x("BJ"),A:x("a7<+(c,c)>"),g:x("aKy"),q:x("dl"),h:x("a4<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEe=new B.b0(C.cE,null,null,null,null,null)
D.aHv=new H.KL(!1,!1,null,null)
D.aHC=new B.iX(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.be2=x([D.aHC],y.p)
D.aHx=new B.TY(D.be2,0,null)
D.aHy=new B.iX(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHD=new B.iX(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHF=new E.EC("Feito",null)
D.aHG=new E.EC("As vossas tarefas",null)
D.aHH=new E.EC("Pr\xf3ximas tarefas",null)
D.aHU=new B.ei("Nova",C.da,null)
D.aI3=new B.lN("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bH2=new B.ca(C.cG,[],B.C("ca<c,BJ>"))
D.bKJ=new B.N(C.bx,C.ab6,null)
D.atM=new B.a0(20,2,20,10)
D.c9s=new B.D("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKK=new B.N(D.atM,D.c9s,null)
D.cdp=new B.D("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bL7=new B.N(C.kJ,D.cdp,null)
D.cll=B.c9("agh")
D.bWO=new B.fb([D.cll],B.C("fb<lo>"))
D.c6G=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chV=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cpo=new A.Pj(null)
D.cpD=new A.agh(null)
D.Av=new A.aRf(0,"todo")
D.adq=new A.aRf(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e35","dpS",()=>B.eh(new A.cW3(),null,!1,null,null,y.r))})()};
(a=>{a["b9H7eGLjMz3q/+bJk8YwHVD8oQ4="]=a.current})($__dart_deferred_initializers__);