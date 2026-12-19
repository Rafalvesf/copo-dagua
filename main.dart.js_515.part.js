((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,K,E,L,G,M,N,O,P,Q,H,R,A={
dO0(d){var x=B.eM(new B.ey(new B.a6(P.Xj,new A.cLc(d),y.A),new A.cLd(),y.U))
return x},
cLc:function cLc(d){this.a=d},
cLd:function cLd(){},
dDr(){return new A.aaA(null)},
aRB:function aRB(d,e){this.a=d
this.b=e},
aaA:function aaA(d){this.a=d},
aRA:function aRA(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cD_:function cD_(d){this.a=d},
cCO:function cCO(){},
cCP:function cCP(){},
cCQ:function cCQ(){},
cCZ:function cCZ(){},
cCR:function cCR(d,e){this.a=d
this.b=e},
cCS:function cCS(d){this.a=d},
cCN:function cCN(d){this.a=d},
cCT:function cCT(d){this.a=d},
cCM:function cCM(d){this.a=d},
cCU:function cCU(d,e){this.a=d
this.b=e},
cCV:function cCV(){},
cCW:function cCW(){},
cCX:function cCX(d,e){this.a=d
this.b=e},
cCY:function cCY(d,e){this.a=d
this.b=e},
cCL:function cCL(){},
aKT:function aKT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ph:function Ph(d){this.a=d},
aKU:function aKU(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cdq:function cdq(d){this.a=d},
cdp:function cdp(d,e){this.a=d
this.b=e},
cdr:function cdr(d){this.a=d},
cdo:function cdo(d,e){this.a=d
this.b=e},
cds:function cds(d,e){this.a=d
this.b=e},
cdn:function cdn(d){this.a=d},
agu:function agu(d){this.a=d},
cm8:function cm8(){},
cm9:function cm9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cm7:function cm7(d){this.a=d},
dJo(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dO0(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dhi(d,e,f){var x,w=B.dr(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gef().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ad("/partners",new Q.AX(x,!1),y.X)
return}B.ac(d).ad(e,null,y.X)},
Qz(d,e,f){return A.dQY(d,e,f)},
dQY(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qz=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.uH().gb2(),y.I)
if(!f.ax)j.O5(f.a)
q=f.r
x=q==="parceiros"&&C.f.b3(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a0(0,$.cB(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aWO(s,p),$async$Qz)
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
return B.d(B.uz(d,e,p,null,null,null),$async$Qz)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.drn().gdB(),y.e),$async$Qz)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dJo(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9Z||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cPm(f,l),!1,d,!0,!1,null,y.N),$async$Qz)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fk(f.a),$async$Qz)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dhi(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9Y)j.WY(f.a)
A.dhi(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qz,w)},
cXt:function cXt(){},
cPm:function cPm(d,e){this.a=d
this.b=e},
cPj:function cPj(d){this.a=d},
cPk:function cPk(d){this.a=d},
cPl:function cPl(d){this.a=d},
aWO(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWO=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ap(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).eh(0),$async$aWO)
case 3:u=g
p=J.a7(u)
t=B.X(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p7(d,t),$async$aWO)
case 4:r=g
p=s==null
q=B.x(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eD(r,q,t,B.x(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iv)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWO,w)}},D
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[238]
K=c[162]
E=c[149]
L=c[176]
G=c[154]
M=c[326]
N=c[118]
O=c[110]
P=c[255]
Q=c[133]
H=c[81]
R=c[227]
A=a.updateHolder(c[52],A)
D=c[398]
A.aRB.prototype={
J(){return"_TasksTab."+this.b}}
A.aaA.prototype={
P(){return new A.aRA(D.AE)}}
A.aRA.prototype={
ah(){this.av()
B.k0(new A.cD_(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uH(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cCO(),a1))
C.e.ct(e,new A.cCP())
x=f.b
w=x.length+new B.a6(d,new A.cCQ(),a1).gA(0)
v=w+e.length
u=new A.cCZ()
t=y.p
s=B.a([new B.tt(new A.cCR(h,a2),"Nova tarefa",g)],t)
r=h.w
r=L.tu(B.a([new B.f8("Por fazer",r===D.AE,w,new A.cCS(h),g),new B.f8("Feito",r===D.ady,e.length,new A.cCT(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pB(s,g),D.aIr,r,B.KM(g,g,"O vosso plano",C.l3,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AE){e=B.a([D.cqn,D.aI4],t)
if(x.length===0)e.push(D.aHV)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.aa_?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ez(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a_(k,", ")
i=n.ax?g:D.aIh
s.push(new B.iY(D.aHT,n.e,k,i,!0,new A.cCU(h,n),!1,g))}e.push(B.fh(s,0))}e.push(D.aI3)
e.push(D.bLC)
x=B.a([],t)
if(!new B.a6(d,new A.cCV(),a1).gV(0).q())x.push(D.aHW)
else for(d=C.e.gV(d),a0=new B.fb(d,new A.cCW(),a0.i("fb<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iY(new H.KL(!1,!1,new A.cCX(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fh(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aI0)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iY(R.Qf,n.e,new A.cCY(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aI2,B.fh(d,0)],t))}return B.cS(g,C.d7,B.nO(D.bXm,40,q,g,!0,!1),!0,g)},
LE(d,e){return this.bkr(d,e)},
bkr(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LE=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.cCL(),!1,d,!0,!0,null,y.g),$async$LE)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.uH().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.MZ(q.d,s,r,t),$async$LE)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LE,w)}}
A.aKT.prototype={}
A.Ph.prototype={
P(){var x=$.ab()
return new A.aKU(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aKU.prototype={
m(){var x=this.d,w=$.ab()
x.Z$=w
x.X$=0
x=this.e
x.Z$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dV(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.Z,G.zD(x.d,x.w,"T\xedtulo"),C.V,G.zD(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.d7K("Prazo (opcional)",new A.cdq(x),x.f),C.aB,new O.a1X(x.r,new A.cdr(x),w),C.Z,new B.fK("Adicionar",new A.cds(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.Y(20,20,20,v.f.d+20),w,C.av)}}
A.agu.prototype={
LP(d,e,f,g){return this.bbr(0,e,f,g)},
bbr(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LP=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cXL(g.a)
x=3
return B.d(f.a0(0,$.uF().$1(g.a).gdB(),y.B),$async$LP)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(K.UQ(e,u,!1),$async$LP)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LP,w)},
ba(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cK($.cB(),new A.cm8(),y.v,s),s)
s=e.F($.cYF().$1(new B.Zn(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dC(x))return C.a8
s=B.a([],y.G)
for(w=J.c7(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uF().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.CW,B.w(B.a([D.bLd,D.bLe,F.d0g(I.xW,v,null,new A.cm9(this,d,e,x),s,C.v)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Ph(L)","B(nE)"])
A.cLc.prototype={
$1(d){return d.a===this.a},
$S:99}
A.cLd.prototype={
$1(d){return d.b},
$S:1551}
A.cD_.prototype={
$0(){return this.a.gR().a0(0,$.uH().gb2(),y.I).m2()},
$S:1}
A.cCO.prototype={
$1(d){return d.x===C.ID},
$S:98}
A.cCP.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:396}
A.cCQ.prototype={
$1(d){return d.x===C.lm},
$S:98}
A.cCZ.prototype={
$1(d){return C.f.aP(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:159}
A.cCR.prototype={
$0(){var x=this.a
return x.LE(this.b,x.gR())},
$S:0}
A.cCS.prototype={
$0(){var x=this.a
return x.p(new A.cCN(x))},
$S:0}
A.cCN.prototype={
$0(){return this.a.w=D.AE},
$S:0}
A.cCT.prototype={
$0(){var x=this.a
return x.p(new A.cCM(x))},
$S:0}
A.cCM.prototype={
$0(){return this.a.w=D.ady},
$S:0}
A.cCU.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qz(w,x.gR(),this.b)},
$S:0}
A.cCV.prototype={
$1(d){return d.x===C.lm},
$S:98}
A.cCW.prototype={
$1(d){return d.x===C.lm},
$S:98}
A.cCX.prototype={
$0(){return this.a.gR().a0(0,$.uH().gb2(),y.I).Fk(this.b.a)},
$S:0}
A.cCY.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cCL.prototype={
$1(d){return D.cq8},
$S:z+0}
A.cdq.prototype={
$1(d){var x=this.a
return x.p(new A.cdp(x,d))},
$S:412}
A.cdp.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cdr.prototype={
$1(d){var x=this.a
return x.p(new A.cdo(x,d))},
$S:88}
A.cdo.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cds.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cdn(u))
if(u.w!=null)return
x=B.an(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aKT(w,v,u.f,u.r))},
$S:0}
A.cdn.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cm8.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:41}
A.cm9.prototype={
$1(d){var x=this
return x.a.LP(0,x.b,x.c,J.cZ8(x.d,new A.cm7(d)))},
$S:245}
A.cm7.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.cXt.prototype={
$1(d){return this.aIg(d)},
aIg(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cC(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.ai(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.X(J.i(o.a(q),"id")),B.dDq(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHv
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
A.cPm.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.ab6,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c7j,x,x)],v))}u.push(C.by)
u.push(new B.ao(B.A8(D.aEB,D.ciE,new A.cPj(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ao(B.hb(M.abx,new A.cPk(d),x),x)],v))
u.push(C.aw)
u.push(new B.ao(B.cU(C.n3,x,x,new A.cPl(d),x,x),x))
return B.bG(!0,new B.N(C.O_,B.w(u,C.E,C.h,C.I),x),x,C.a0,!0)},
$S:29}
A.cPj.prototype={
$0(){return B.an(this.a,!1).an("done")},
$S:0}
A.cPk.prototype={
$0(){return B.an(this.a,!1).an("open")},
$S:0}
A.cPl.prototype={
$0(){return B.an(this.a,!1).bv()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bE,[A.cLc,A.cLd,A.cCO,A.cCQ,A.cCZ,A.cCV,A.cCW,A.cCL,A.cdq,A.cdr,A.cm8,A.cm9,A.cm7,A.cXt,A.cPm])
w(A.aRB,B.ft)
w(A.aaA,B.dK)
w(A.aRA,B.dF)
x(B.bU,[A.cD_,A.cCR,A.cCS,A.cCN,A.cCT,A.cCM,A.cCU,A.cCX,A.cCY,A.cdp,A.cdo,A.cds,A.cdn,A.cPj,A.cPk,A.cPl])
w(A.cCP,B.cN)
w(A.aKT,B.P)
w(A.Ph,B.J)
w(A.aKU,B.a1)
w(A.agu,B.eT)})()
B.bI(b.typeUniverse,JSON.parse('{"aaA":{"J":[],"e":[],"f":[]},"Ph":{"J":[],"e":[],"f":[]},"aRA":{"a1":["aaA"]},"aKU":{"a1":["Ph"]},"agu":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("av<t<nE>?>"),D:x("av<dU?>"),R:x("eD"),v:x("eF"),Z:x("pp"),e:x("E<a4<c,BP>>"),B:x("E<dU?>"),E:x("r<f8>"),G:x("r<dU>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BP>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dM"),N:x("c"),I:x("pZ"),z:x("BO"),c:x("BP"),A:x("a6<+(c,c)>"),g:x("aKT"),q:x("dl"),h:x("a4<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEB=new B.aZ(C.cB,null,null,null,null,null)
D.aHT=new H.KL(!1,!1,null,null)
D.aI_=new B.iY(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.beu=x([D.aI_],y.p)
D.aHV=new B.TX(D.beu,0,null)
D.aHW=new B.iY(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aI0=new B.iY(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aI2=new E.EE("Feito",null)
D.aI3=new E.EE("As vossas tarefas",null)
D.aI4=new E.EE("Pr\xf3ximas tarefas",null)
D.aIh=new B.ei("Nova",C.dc,null)
D.aIr=new B.lN("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHv=new B.c1(C.cv,[],B.C("c1<c,BP>"))
D.bLd=new B.N(C.bE,C.abe,null)
D.au7=new B.Y(20,2,20,10)
D.ca5=new B.D("Com base no que tens procurado.",null,C.K,null,null,null,null,null,null,null)
D.bLe=new B.N(D.au7,D.ca5,null)
D.ce5=new B.D("Criadas por voc\xeas, sem limite.",null,C.K,null,null,null,null,null,null,null)
D.bLC=new B.N(C.kL,D.ce5,null)
D.cm5=B.cb("agu")
D.bXm=new B.fg([D.cm5],B.C("fg<lq>"))
D.c7j=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciE=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cq8=new A.Ph(null)
D.cqn=new A.agu(null)
D.AE=new A.aRB(0,"todo")
D.ady=new A.aRB(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e4L","drn",()=>B.eh(new A.cXt(),null,!1,null,null,y.r))})()};
(a=>{a["unVt4+VlDTuasWJO3Q9JI8bGwHE="]=a.current})($__dart_deferred_initializers__);