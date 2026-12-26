((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,K,E,L,G,M,N,O,P,Q,H,R,A={
dOo(d){var x=B.eI(new B.ey(new B.a6(P.Xj,new A.cLp(d),y.A),new A.cLq(),y.U))
return x},
cLp:function cLp(d){this.a=d},
cLq:function cLq(){},
dDO(){return new A.aaH(null)},
aRL:function aRL(d,e){this.a=d
this.b=e},
aaH:function aaH(d){this.a=d},
aRK:function aRK(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cDc:function cDc(d){this.a=d},
cD0:function cD0(){},
cD1:function cD1(){},
cD2:function cD2(){},
cDb:function cDb(){},
cD3:function cD3(d,e){this.a=d
this.b=e},
cD4:function cD4(d){this.a=d},
cD_:function cD_(d){this.a=d},
cD5:function cD5(d){this.a=d},
cCZ:function cCZ(d){this.a=d},
cD6:function cD6(d,e){this.a=d
this.b=e},
cD7:function cD7(){},
cD8:function cD8(){},
cD9:function cD9(d,e){this.a=d
this.b=e},
cDa:function cDa(d,e){this.a=d
this.b=e},
cCY:function cCY(){},
aL2:function aL2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pk:function Pk(d){this.a=d},
aL3:function aL3(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cdD:function cdD(d){this.a=d},
cdC:function cdC(d,e){this.a=d
this.b=e},
cdE:function cdE(d){this.a=d},
cdB:function cdB(d,e){this.a=d
this.b=e},
cdF:function cdF(d,e){this.a=d
this.b=e},
cdA:function cdA(d){this.a=d},
agB:function agB(d){this.a=d},
cml:function cml(){},
cmm:function cmm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cmk:function cmk(d){this.a=d},
dJL(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dOo(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dhC(d,e,f){var x,w=B.dr(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gef().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ad("/partners",new Q.AZ(x,!1),y.X)
return}B.ac(d).ad(e,null,y.X)},
QC(d,e,f){return A.dRn(d,e,f)},
dRn(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$QC=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uI().gb1(),y.I)
if(!f.ax)j.O5(f.a)
q=f.r
x=q==="parceiros"&&C.f.b0(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cB(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aWY(s,p),$async$QC)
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
return B.d(B.uA(d,e,p,null,null,null),$async$QC)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.drK().gdB(),y.e),$async$QC)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dJL(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9Z||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cPA(f,l),!1,d,!0,!1,null,y.N),$async$QC)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fk(f.a),$async$QC)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dhC(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9Y)j.WY(f.a)
A.dhC(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$QC,w)},
cXJ:function cXJ(){},
cPA:function cPA(d,e){this.a=d
this.b=e},
cPx:function cPx(d){this.a=d},
cPy:function cPy(d){this.a=d},
cPz:function cPz(d){this.a=d},
aWY(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWY=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ap(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).eh(0),$async$aWY)
case 3:u=g
p=J.a7(u)
t=B.Y(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p8(d,t),$async$aWY)
case 4:r=g
p=s==null
q=B.x(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eD(r,q,t,B.x(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iv)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWY,w)}},D
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[239]
K=c[162]
E=c[149]
L=c[176]
G=c[154]
M=c[326]
N=c[118]
O=c[110]
P=c[256]
Q=c[133]
H=c[81]
R=c[227]
A=a.updateHolder(c[52],A)
D=c[398]
A.aRL.prototype={
J(){return"_TasksTab."+this.b}}
A.aaH.prototype={
P(){return new A.aRK(D.AI)}}
A.aRK.prototype={
af(){this.ar()
B.k0(new A.cDc(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uI(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cD0(),a1))
C.e.ct(e,new A.cD1())
x=f.b
w=x.length+new B.a6(d,new A.cD2(),a1).gA(0)
v=w+e.length
u=new A.cDb()
t=y.p
s=B.a([new B.tu(new A.cD3(h,a2),"Nova tarefa",g)],t)
r=h.w
r=L.tv(B.a([new B.f8("Por fazer",r===D.AI,w,new A.cD4(h),g),new B.f8("Feito",r===D.adz,e.length,new A.cD5(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pC(s,g),D.aIv,r,B.KP(g,g,"O vosso plano",C.l6,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AI){e=B.a([D.cqt,D.aI8],t)
if(x.length===0)e.push(D.aHZ)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.aa_?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.eA(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a0(k,", ")
i=n.ax?g:D.aIl
s.push(new B.iY(D.aHX,n.e,k,i,!0,new A.cD6(h,n),!1,g))}e.push(B.fh(s,0))}e.push(D.aI7)
e.push(D.bLH)
x=B.a([],t)
if(!new B.a6(d,new A.cD7(),a1).gV(0).q())x.push(D.aI_)
else for(d=C.e.gV(d),a0=new B.fb(d,new A.cD8(),a0.i("fb<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iY(new H.KO(!1,!1,new A.cD9(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fh(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aI4)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iY(R.Qf,n.e,new A.cDa(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aI6,B.fh(d,0)],t))}return B.cS(g,C.d7,B.nP(D.bXt,40,q,g,!0,!1),!0,g)},
LE(d,e){return this.bkr(d,e)},
bkr(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LE=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.cCY(),!1,d,!0,!0,null,y.g),$async$LE)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uI().gb1(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.MZ(q.d,s,r,t),$async$LE)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LE,w)}}
A.aL2.prototype={}
A.Pk.prototype={
P(){var x=$.ab()
return new A.aL3(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aL3.prototype={
m(){var x=this.d,w=$.ab()
x.Z$=w
x.X$=0
x=this.e
x.Z$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dV(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.Z,G.zE(x.d,x.w,"T\xedtulo"),C.V,G.zE(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.d83("Prazo (opcional)",new A.cdD(x),x.f),C.aB,new O.a21(x.r,new A.cdE(x),w),C.Z,new B.fK("Adicionar",new A.cdF(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.X(20,20,20,v.f.d+20),w,C.av)}}
A.agB.prototype={
LP(d,e,f,g){return this.bbr(0,e,f,g)},
bbr(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LP=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cY0(g.a)
x=3
return B.d(f.a_(0,$.uG().$1(g.a).gdB(),y.B),$async$LP)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(K.UU(e,u,!1),$async$LP)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LP,w)},
ba(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cL($.cB(),new A.cml(),y.v,r),r)
r=e.F($.cYV().$1(new B.Zr(s,4,q)),y.F)
x=r.gv(r)
if(x==null||J.dC(x))return C.a7
r=B.a([],y.G)
for(w=J.c7(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uG().$1(t.a),u)
t=t.gv(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.CZ,B.w(B.a([D.bLi,D.bLj,F.d0x(I.y_,s,v,s,new A.cmm(this,d,e,x),r,C.v)],y.p),C.E,C.h,C.k),s)}}
var z=a.updateTypes(["Pk(L)","B(nF)"])
A.cLp.prototype={
$1(d){return d.a===this.a},
$S:111}
A.cLq.prototype={
$1(d){return d.b},
$S:1555}
A.cDc.prototype={
$0(){return this.a.gR().a_(0,$.uI().gb1(),y.I).m2()},
$S:1}
A.cD0.prototype={
$1(d){return d.x===C.IG},
$S:97}
A.cD1.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:313}
A.cD2.prototype={
$1(d){return d.x===C.lp},
$S:97}
A.cDb.prototype={
$1(d){return C.f.aP(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:156}
A.cD3.prototype={
$0(){var x=this.a
return x.LE(this.b,x.gR())},
$S:0}
A.cD4.prototype={
$0(){var x=this.a
return x.p(new A.cD_(x))},
$S:0}
A.cD_.prototype={
$0(){return this.a.w=D.AI},
$S:0}
A.cD5.prototype={
$0(){var x=this.a
return x.p(new A.cCZ(x))},
$S:0}
A.cCZ.prototype={
$0(){return this.a.w=D.adz},
$S:0}
A.cD6.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.QC(w,x.gR(),this.b)},
$S:0}
A.cD7.prototype={
$1(d){return d.x===C.lp},
$S:97}
A.cD8.prototype={
$1(d){return d.x===C.lp},
$S:97}
A.cD9.prototype={
$0(){return this.a.gR().a_(0,$.uI().gb1(),y.I).Fk(this.b.a)},
$S:0}
A.cDa.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cCY.prototype={
$1(d){return D.cqe},
$S:z+0}
A.cdD.prototype={
$1(d){var x=this.a
return x.p(new A.cdC(x,d))},
$S:501}
A.cdC.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cdE.prototype={
$1(d){var x=this.a
return x.p(new A.cdB(x,d))},
$S:91}
A.cdB.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cdF.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cdA(u))
if(u.w!=null)return
x=B.an(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aL2(w,v,u.f,u.r))},
$S:0}
A.cdA.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cml.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:43}
A.cmm.prototype={
$1(d){var x=this
return x.a.LP(0,x.b,x.c,J.cZp(x.d,new A.cmk(d)))},
$S:269}
A.cmk.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.cXJ.prototype={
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
J.b4(r,B.Y(J.i(o.a(q),"id")),B.dDN(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHA
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1556}
A.cPA.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.ab7,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c7p,x,x)],v))}u.push(C.bz)
u.push(new B.ao(B.Aa(D.aEF,D.ciK,new A.cPx(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ao(B.hc(M.aby,new A.cPy(d),x),x)],v))
u.push(C.aw)
u.push(new B.ao(B.cU(C.n4,x,x,new A.cPz(d),x,x),x))
return B.bG(!0,new B.N(C.O2,B.w(u,C.E,C.h,C.I),x),x,C.a0,!0)},
$S:30}
A.cPx.prototype={
$0(){return B.an(this.a,!1).an("done")},
$S:0}
A.cPy.prototype={
$0(){return B.an(this.a,!1).an("open")},
$S:0}
A.cPz.prototype={
$0(){return B.an(this.a,!1).bv()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bE,[A.cLp,A.cLq,A.cD0,A.cD2,A.cDb,A.cD7,A.cD8,A.cCY,A.cdD,A.cdE,A.cml,A.cmm,A.cmk,A.cXJ,A.cPA])
w(A.aRL,B.fu)
w(A.aaH,B.dK)
w(A.aRK,B.dF)
x(B.bU,[A.cDc,A.cD3,A.cD4,A.cD_,A.cD5,A.cCZ,A.cD6,A.cD9,A.cDa,A.cdC,A.cdB,A.cdF,A.cdA,A.cPx,A.cPy,A.cPz])
w(A.cD1,B.cN)
w(A.aL2,B.P)
w(A.Pk,B.J)
w(A.aL3,B.a1)
w(A.agB,B.eT)})()
B.bI(b.typeUniverse,JSON.parse('{"aaH":{"J":[],"e":[],"f":[]},"Pk":{"J":[],"e":[],"f":[]},"aRK":{"a1":["aaH"]},"aL3":{"a1":["Pk"]},"agB":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("av<t<nF>?>"),D:x("av<dU?>"),R:x("eD"),v:x("eG"),Z:x("pq"),e:x("E<a4<c,BR>>"),B:x("E<dU?>"),E:x("r<f8>"),G:x("r<dU>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BR>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dM"),N:x("c"),I:x("q_"),z:x("BQ"),c:x("BR"),A:x("a6<+(c,c)>"),g:x("aL2"),q:x("dl"),h:x("a4<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEF=new B.aZ(C.cB,null,null,null,null,null)
D.aHX=new H.KO(!1,!1,null,null)
D.aI3=new B.iY(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bey=x([D.aI3],y.p)
D.aHZ=new B.U0(D.bey,0,null)
D.aI_=new B.iY(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aI4=new B.iY(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aI6=new E.EI("Feito",null)
D.aI7=new E.EI("As vossas tarefas",null)
D.aI8=new E.EI("Pr\xf3ximas tarefas",null)
D.aIl=new B.ei("Nova",C.dd,null)
D.aIv=new B.lP("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHA=new B.c1(C.cv,[],B.C("c1<c,BR>"))
D.bLi=new B.N(C.bF,C.abf,null)
D.aub=new B.X(20,2,20,10)
D.cab=new B.D("Com base no que tens procurado.",null,C.K,null,null,null,null,null,null,null)
D.bLj=new B.N(D.aub,D.cab,null)
D.ceb=new B.D("Criadas por voc\xeas, sem limite.",null,C.K,null,null,null,null,null,null,null)
D.bLH=new B.N(C.kN,D.ceb,null)
D.cmb=B.cb("agB")
D.bXt=new B.fg([D.cmb],B.C("fg<ls>"))
D.c7p=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciK=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cqe=new A.Pk(null)
D.cqt=new A.agB(null)
D.AI=new A.aRL(0,"todo")
D.adz=new A.aRL(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e5c","drK",()=>B.eh(new A.cXJ(),null,!1,null,null,y.r))})()};
(a=>{a["NEJS6R7R9dPPE/srRgySREZkTRw="]=a.current})($__dart_deferred_initializers__);