((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,O,P,H,Q,A={
dMv(d){var x=B.eM(new B.ey(new B.a7(O.Xb,new A.cK_(d),y.A),new A.cK0(),y.U))
return x},
cK_:function cK_(d){this.a=d},
cK0:function cK0(){},
dC0(){return new A.aap(null)},
aRf:function aRf(d,e){this.a=d
this.b=e},
aap:function aap(d){this.a=d},
aRe:function aRe(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cBS:function cBS(d){this.a=d},
cBG:function cBG(){},
cBH:function cBH(){},
cBI:function cBI(){},
cBR:function cBR(){},
cBJ:function cBJ(d,e){this.a=d
this.b=e},
cBK:function cBK(d){this.a=d},
cBF:function cBF(d){this.a=d},
cBL:function cBL(d){this.a=d},
cBE:function cBE(d){this.a=d},
cBM:function cBM(d,e){this.a=d
this.b=e},
cBN:function cBN(){},
cBO:function cBO(){},
cBP:function cBP(d,e){this.a=d
this.b=e},
cBQ:function cBQ(d,e){this.a=d
this.b=e},
cBD:function cBD(){},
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
dHY(d){var x,w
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
dfZ(d,e,f){var x,w=B.dr(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gel().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ad("/partners",new P.AR(x,!1),y.X)
return}B.ac(d).ad(e,null,y.X)},
Qz(d,e,f){return A.dPr(d,e,f)},
dPr(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qz=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uF().gb0(),y.I)
if(!f.ax)j.O2(f.a)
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
return B.d(e.a_(0,$.dpX().gdB(),y.e),$async$Qz)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dHY(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9P||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cO6(f,l),!1,d,!0,!1,null,y.N),$async$Qz)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fg(f.a),$async$Qz)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dfZ(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9O)j.WT(f.a)
A.dfZ(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qz,w)},
cW7:function cW7(){},
cO6:function cO6(d,e){this.a=d
this.b=e},
cO3:function cO3(d){this.a=d},
cO4:function cO4(d){this.a=d},
cO5:function cO5(d){this.a=d},
aWr(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWr=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ap(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).ef(0),$async$aWr)
case 3:u=g
p=J.a6(u)
t=B.Z(p.h(u,"partner_id"))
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
I=c[160]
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
R(){return new A.aRe(D.Aw)}}
A.aRe.prototype={
ag(){this.av()
B.k0(new A.cBS(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.uF(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cBG(),a1))
C.e.co(e,new A.cBH())
x=f.b
w=x.length+new B.a7(d,new A.cBI(),a1).gA(0)
v=w+e.length
u=new A.cBR()
t=y.p
s=B.a([new B.ts(new A.cBJ(h,a2),"Nova tarefa",g)],t)
r=h.w
r=K.vk(B.a([new B.fd("Por fazer",r===D.Aw,w,new A.cBK(h),g),new B.fd("Feito",r===D.adp,e.length,new A.cBL(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.px(s,g),D.aI4,r,B.KM(g,g,"O vosso plano",C.l_,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Aw){e=B.a([D.cpC,D.aHI],t)
if(x.length===0)e.push(D.aHy)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9Q?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ez(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a1(k,", ")
i=n.ax?g:D.aHV
s.push(new B.iY(D.aHw,n.e,k,i,!0,new A.cBM(h,n),!1,g))}e.push(B.fc(s,0))}e.push(D.aHH)
e.push(D.bL7)
x=B.a([],t)
if(!new B.a7(d,new A.cBN(),a1).gV(0).q())x.push(D.aHz)
else for(d=C.e.gV(d),a0=new B.fq(d,new A.cBO(),a0.i("fq<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iY(new H.KL(!1,!1,new A.cBP(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fc(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHE)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iY(Q.Q9,n.e,new A.cBQ(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHG,B.fc(d,0)],t))}return B.cT(g,C.d4,B.op(D.bWN,40,q,g,!0,!1),!0,g)},
LA(d,e){return this.bkd(d,e)},
bkd(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LA=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cBD(),!1,d,!0,!0,null,y.g),$async$LA)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uF().gb0(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.MV(q.d,s,r,t),$async$LA)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LA,w)}}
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
return B.dV(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aF(d).ok.r,w,w),C.a_,G.zy(x.d,x.w,"T\xedtulo"),C.V,G.zy(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d6n("Prazo (opcional)",new A.ccE(x),x.f),C.aD,new N.a1R(x.r,new A.ccF(x),w),C.a_,new B.fZ("Adicionar",new A.ccG(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.a_(20,20,20,v.f.d+20),w,C.av)}}
A.agh.prototype={
LL(d,e,f,g){return this.bbf(0,e,f,g)},
bbf(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LL=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cWp(g.a)
x=3
return B.d(f.a_(0,$.wE().$1(g.a).gdB(),y.B),$async$LL)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UR(e,u,!1),$async$LL)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LL,w)},
bb(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cO($.cy(),new A.clf(),y.v,s),s)
s=e.F($.cXi().$1(new B.Zk(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dC(x))return C.a7
s=B.a([],y.G)
for(w=J.c7(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.wE().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.O(C.CQ,B.w(B.a([D.bKJ,D.bKK,new F.LI(s,new A.clg(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pj(M)","~(dx)","B(nF)"])
A.cK_.prototype={
$1(d){return d.a===this.a},
$S:124}
A.cK0.prototype={
$1(d){return d.b},
$S:1539}
A.cBS.prototype={
$0(){return this.a.gP().a_(0,$.uF().gb0(),y.I).m2()},
$S:1}
A.cBG.prototype={
$1(d){return d.x===C.Iy},
$S:106}
A.cBH.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:338}
A.cBI.prototype={
$1(d){return d.x===C.li},
$S:106}
A.cBR.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:108}
A.cBJ.prototype={
$0(){var x=this.a
return x.LA(this.b,x.gP())},
$S:0}
A.cBK.prototype={
$0(){var x=this.a
return x.p(new A.cBF(x))},
$S:0}
A.cBF.prototype={
$0(){return this.a.w=D.Aw},
$S:0}
A.cBL.prototype={
$0(){var x=this.a
return x.p(new A.cBE(x))},
$S:0}
A.cBE.prototype={
$0(){return this.a.w=D.adp},
$S:0}
A.cBM.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qz(w,x.gP(),this.b)},
$S:0}
A.cBN.prototype={
$1(d){return d.x===C.li},
$S:106}
A.cBO.prototype={
$1(d){return d.x===C.li},
$S:106}
A.cBP.prototype={
$0(){return this.a.gP().a_(0,$.uF().gb0(),y.I).Fg(this.b.a)},
$S:0}
A.cBQ.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cBD.prototype={
$1(d){return D.cpn},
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
$S:121}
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
$S:40}
A.clg.prototype={
$1(d){var x=this
return x.a.LL(0,x.b,x.c,J.cXM(x.d,new A.cle(d)))},
$S:z+1}
A.cle.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cW7.prototype={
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
J.b4(r,B.Z(J.i(o.a(q),"id")),B.dC_(q))}v=r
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
A.cO6.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaY,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c6G,x,x)],v))}u.push(C.bI)
u.push(new B.an(B.A3(D.aEg,D.chU,new A.cO3(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hb(L.abo,new A.cO4(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cU(C.n0,x,x,new A.cO5(d),x,x),x))
return B.bG(!0,new B.O(C.NV,B.w(u,C.E,C.h,C.I),x),x,C.a0,!0)},
$S:29}
A.cO3.prototype={
$0(){return B.ao(this.a,!1).ao("done")},
$S:0}
A.cO4.prototype={
$0(){return B.ao(this.a,!1).ao("open")},
$S:0}
A.cO5.prototype={
$0(){return B.ao(this.a,!1).bv()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bD,[A.cK_,A.cK0,A.cBG,A.cBI,A.cBR,A.cBN,A.cBO,A.cBD,A.ccE,A.ccF,A.clf,A.clg,A.cle,A.cW7,A.cO6])
w(A.aRf,B.fr)
w(A.aap,B.dK)
w(A.aRe,B.dF)
x(B.bY,[A.cBS,A.cBJ,A.cBK,A.cBF,A.cBL,A.cBE,A.cBM,A.cBP,A.cBQ,A.ccD,A.ccC,A.ccG,A.ccB,A.cO3,A.cO4,A.cO5])
w(A.cBH,B.cM)
w(A.aKy,B.N)
w(A.Pj,B.J)
w(A.aKz,B.a2)
w(A.agh,B.eT)})()
B.bI(b.typeUniverse,JSON.parse('{"aap":{"J":[],"e":[],"f":[]},"Pj":{"J":[],"e":[],"f":[]},"aRe":{"a2":["aap"]},"aKz":{"a2":["Pj"]},"agh":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nF>?>"),D:x("ax<dx?>"),R:x("eB"),v:x("eE"),Z:x("pm"),e:x("E<a4<c,BJ>>"),B:x("E<dx?>"),E:x("r<fd>"),G:x("r<dx>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BJ>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dM"),N:x("c"),I:x("pW"),z:x("BI"),c:x("BJ"),A:x("a7<+(c,c)>"),g:x("aKy"),q:x("dl"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEg=new B.b0(C.cE,null,null,null,null,null)
D.aHw=new H.KL(!1,!1,null,null)
D.aHD=new B.iY(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.be3=x([D.aHD],y.p)
D.aHy=new B.TY(D.be3,0,null)
D.aHz=new B.iY(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHE=new B.iY(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHG=new E.EC("Feito",null)
D.aHH=new E.EC("As vossas tarefas",null)
D.aHI=new E.EC("Pr\xf3ximas tarefas",null)
D.aHV=new B.ei("Nova",C.da,null)
D.aI4=new B.lM("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bH2=new B.ca(C.cG,[],B.C("ca<c,BJ>"))
D.bKJ=new B.O(C.bx,C.ab5,null)
D.atN=new B.a_(20,2,20,10)
D.c9s=new B.D("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKK=new B.O(D.atN,D.c9s,null)
D.cdo=new B.D("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bL7=new B.O(C.kK,D.cdo,null)
D.clk=B.c8("agh")
D.bWN=new B.fb([D.clk],B.C("fb<lo>"))
D.c6G=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chU=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cpn=new A.Pj(null)
D.cpC=new A.agh(null)
D.Aw=new A.aRf(0,"todo")
D.adp=new A.aRf(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e39","dpX",()=>B.eh(new A.cW7(),null,!1,null,null,y.r))})()};
(a=>{a["jZ6Kx9pbKEkL9z8o4f8tyhNkZnw="]=a.current})($__dart_deferred_initializers__);