((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,K,E,L,G,M,N,O,P,Q,H,R,A={
dO4(d){var x=B.eH(new B.ey(new B.a6(P.Xj,new A.cLf(d),y.A),new A.cLg(),y.U))
return x},
cLf:function cLf(d){this.a=d},
cLg:function cLg(){},
dDv(){return new A.aaB(null)},
aRC:function aRC(d,e){this.a=d
this.b=e},
aaB:function aaB(d){this.a=d},
aRB:function aRB(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cD2:function cD2(d){this.a=d},
cCR:function cCR(){},
cCS:function cCS(){},
cCT:function cCT(){},
cD1:function cD1(){},
cCU:function cCU(d,e){this.a=d
this.b=e},
cCV:function cCV(d){this.a=d},
cCQ:function cCQ(d){this.a=d},
cCW:function cCW(d){this.a=d},
cCP:function cCP(d){this.a=d},
cCX:function cCX(d,e){this.a=d
this.b=e},
cCY:function cCY(){},
cCZ:function cCZ(){},
cD_:function cD_(d,e){this.a=d
this.b=e},
cD0:function cD0(d,e){this.a=d
this.b=e},
cCO:function cCO(){},
aKU:function aKU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ph:function Ph(d){this.a=d},
aKV:function aKV(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cdt:function cdt(d){this.a=d},
cds:function cds(d,e){this.a=d
this.b=e},
cdu:function cdu(d){this.a=d},
cdr:function cdr(d,e){this.a=d
this.b=e},
cdv:function cdv(d,e){this.a=d
this.b=e},
cdq:function cdq(d){this.a=d},
agv:function agv(d){this.a=d},
cmb:function cmb(){},
cmc:function cmc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cma:function cma(d){this.a=d},
dJs(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dO4(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dhm(d,e,f){var x,w=B.dr(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gef().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ad("/partners",new Q.AX(x,!1),y.X)
return}B.ac(d).ad(e,null,y.X)},
Qz(d,e,f){return A.dR1(d,e,f)},
dR1(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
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
return B.d(A.aWP(s,p),$async$Qz)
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
return B.d(e.a0(0,$.drr().gdB(),y.e),$async$Qz)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dJs(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9Z||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cPp(f,l),!1,d,!0,!1,null,y.N),$async$Qz)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fk(f.a),$async$Qz)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dhm(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9Y)j.WY(f.a)
A.dhm(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qz,w)},
cXw:function cXw(){},
cPp:function cPp(d,e){this.a=d
this.b=e},
cPm:function cPm(d){this.a=d},
cPn:function cPn(d){this.a=d},
cPo:function cPo(d){this.a=d},
aWP(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWP=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ap(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).eh(0),$async$aWP)
case 3:u=g
p=J.a7(u)
t=B.X(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p7(d,t),$async$aWP)
case 4:r=g
p=s==null
q=B.x(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eD(r,q,t,B.x(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iv)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWP,w)}},D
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
A.aRC.prototype={
J(){return"_TasksTab."+this.b}}
A.aaB.prototype={
P(){return new A.aRB(D.AH)}}
A.aRB.prototype={
ah(){this.av()
B.k0(new A.cD2(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uH(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cCR(),a1))
C.e.ct(e,new A.cCS())
x=f.b
w=x.length+new B.a6(d,new A.cCT(),a1).gA(0)
v=w+e.length
u=new A.cD1()
t=y.p
s=B.a([new B.tt(new A.cCU(h,a2),"Nova tarefa",g)],t)
r=h.w
r=L.tu(B.a([new B.f8("Por fazer",r===D.AH,w,new A.cCV(h),g),new B.f8("Feito",r===D.ady,e.length,new A.cCW(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pB(s,g),D.aIr,r,B.KM(g,g,"O vosso plano",C.l4,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AH){e=B.a([D.cqo,D.aI4],t)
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
s.push(new B.iY(D.aHT,n.e,k,i,!0,new A.cCX(h,n),!1,g))}e.push(B.fh(s,0))}e.push(D.aI3)
e.push(D.bLD)
x=B.a([],t)
if(!new B.a6(d,new A.cCY(),a1).gV(0).q())x.push(D.aHW)
else for(d=C.e.gV(d),a0=new B.fb(d,new A.cCZ(),a0.i("fb<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iY(new H.KL(!1,!1,new A.cD_(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fh(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aI0)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iY(R.Qf,n.e,new A.cD0(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aI2,B.fh(d,0)],t))}return B.cS(g,C.d7,B.nO(D.bXn,40,q,g,!0,!1),!0,g)},
LE(d,e){return this.bkr(d,e)},
bkr(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LE=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.cCO(),!1,d,!0,!0,null,y.g),$async$LE)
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
A.aKU.prototype={}
A.Ph.prototype={
P(){var x=$.ab()
return new A.aKV(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aKV.prototype={
m(){var x=this.d,w=$.ab()
x.Z$=w
x.X$=0
x=this.e
x.Z$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dV(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.Z,G.zD(x.d,x.w,"T\xedtulo"),C.V,G.zD(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.d7O("Prazo (opcional)",new A.cdt(x),x.f),C.aB,new O.a1Y(x.r,new A.cdu(x),w),C.Z,new B.fK("Adicionar",new A.cdv(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.Y(20,20,20,v.f.d+20),w,C.av)}}
A.agv.prototype={
LP(d,e,f,g){return this.bbr(0,e,f,g)},
bbr(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LP=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cXO(g.a)
x=3
return B.d(f.a0(0,$.uF().$1(g.a).gdB(),y.B),$async$LP)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(K.UR(e,u,!1),$async$LP)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LP,w)},
ba(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cK($.cB(),new A.cmb(),y.v,s),s)
s=e.F($.cYI().$1(new B.Zo(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dC(x))return C.a8
s=B.a([],y.G)
for(w=J.c7(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uF().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.CZ,B.w(B.a([D.bLe,D.bLf,F.d0k(I.xZ,v,null,new A.cmc(this,d,e,x),s,C.v)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Ph(L)","B(nE)"])
A.cLf.prototype={
$1(d){return d.a===this.a},
$S:101}
A.cLg.prototype={
$1(d){return d.b},
$S:1552}
A.cD2.prototype={
$0(){return this.a.gR().a0(0,$.uH().gb2(),y.I).m2()},
$S:1}
A.cCR.prototype={
$1(d){return d.x===C.IG},
$S:102}
A.cCS.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:396}
A.cCT.prototype={
$1(d){return d.x===C.ln},
$S:102}
A.cD1.prototype={
$1(d){return C.f.aP(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:152}
A.cCU.prototype={
$0(){var x=this.a
return x.LE(this.b,x.gR())},
$S:0}
A.cCV.prototype={
$0(){var x=this.a
return x.p(new A.cCQ(x))},
$S:0}
A.cCQ.prototype={
$0(){return this.a.w=D.AH},
$S:0}
A.cCW.prototype={
$0(){var x=this.a
return x.p(new A.cCP(x))},
$S:0}
A.cCP.prototype={
$0(){return this.a.w=D.ady},
$S:0}
A.cCX.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qz(w,x.gR(),this.b)},
$S:0}
A.cCY.prototype={
$1(d){return d.x===C.ln},
$S:102}
A.cCZ.prototype={
$1(d){return d.x===C.ln},
$S:102}
A.cD_.prototype={
$0(){return this.a.gR().a0(0,$.uH().gb2(),y.I).Fk(this.b.a)},
$S:0}
A.cD0.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cCO.prototype={
$1(d){return D.cq9},
$S:z+0}
A.cdt.prototype={
$1(d){var x=this.a
return x.p(new A.cds(x,d))},
$S:380}
A.cds.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cdu.prototype={
$1(d){var x=this.a
return x.p(new A.cdr(x,d))},
$S:94}
A.cdr.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cdv.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cdq(u))
if(u.w!=null)return
x=B.an(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aKU(w,v,u.f,u.r))},
$S:0}
A.cdq.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cmb.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:43}
A.cmc.prototype={
$1(d){var x=this
return x.a.LP(0,x.b,x.c,J.cZc(x.d,new A.cma(d)))},
$S:205}
A.cma.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.cXw.prototype={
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
J.b4(r,B.X(J.i(o.a(q),"id")),B.dDu(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHw
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1553}
A.cPp.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.ab6,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c7k,x,x)],v))}u.push(C.by)
u.push(new B.ao(B.A8(D.aEB,D.ciF,new A.cPm(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ao(B.hb(M.abx,new A.cPn(d),x),x)],v))
u.push(C.aw)
u.push(new B.ao(B.cU(C.n4,x,x,new A.cPo(d),x,x),x))
return B.bG(!0,new B.N(C.O2,B.w(u,C.E,C.h,C.I),x),x,C.a0,!0)},
$S:29}
A.cPm.prototype={
$0(){return B.an(this.a,!1).an("done")},
$S:0}
A.cPn.prototype={
$0(){return B.an(this.a,!1).an("open")},
$S:0}
A.cPo.prototype={
$0(){return B.an(this.a,!1).bv()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bE,[A.cLf,A.cLg,A.cCR,A.cCT,A.cD1,A.cCY,A.cCZ,A.cCO,A.cdt,A.cdu,A.cmb,A.cmc,A.cma,A.cXw,A.cPp])
w(A.aRC,B.ft)
w(A.aaB,B.dK)
w(A.aRB,B.dF)
x(B.bU,[A.cD2,A.cCU,A.cCV,A.cCQ,A.cCW,A.cCP,A.cCX,A.cD_,A.cD0,A.cds,A.cdr,A.cdv,A.cdq,A.cPm,A.cPn,A.cPo])
w(A.cCS,B.cN)
w(A.aKU,B.P)
w(A.Ph,B.J)
w(A.aKV,B.a1)
w(A.agv,B.eT)})()
B.bI(b.typeUniverse,JSON.parse('{"aaB":{"J":[],"e":[],"f":[]},"Ph":{"J":[],"e":[],"f":[]},"aRB":{"a1":["aaB"]},"aKV":{"a1":["Ph"]},"agv":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("av<t<nE>?>"),D:x("av<dU?>"),R:x("eD"),v:x("eF"),Z:x("pp"),e:x("E<a4<c,BP>>"),B:x("E<dU?>"),E:x("r<f8>"),G:x("r<dU>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BP>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dM"),N:x("c"),I:x("pZ"),z:x("BO"),c:x("BP"),A:x("a6<+(c,c)>"),g:x("aKU"),q:x("dl"),h:x("a4<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEB=new B.aZ(C.cB,null,null,null,null,null)
D.aHT=new H.KL(!1,!1,null,null)
D.aI_=new B.iY(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.beu=x([D.aI_],y.p)
D.aHV=new B.TY(D.beu,0,null)
D.aHW=new B.iY(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aI0=new B.iY(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aI2=new E.EF("Feito",null)
D.aI3=new E.EF("As vossas tarefas",null)
D.aI4=new E.EF("Pr\xf3ximas tarefas",null)
D.aIh=new B.ei("Nova",C.dc,null)
D.aIr=new B.lO("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHw=new B.c1(C.cv,[],B.C("c1<c,BP>"))
D.bLe=new B.N(C.bE,C.abe,null)
D.au7=new B.Y(20,2,20,10)
D.ca6=new B.D("Com base no que tens procurado.",null,C.K,null,null,null,null,null,null,null)
D.bLf=new B.N(D.au7,D.ca6,null)
D.ce6=new B.D("Criadas por voc\xeas, sem limite.",null,C.K,null,null,null,null,null,null,null)
D.bLD=new B.N(C.kM,D.ce6,null)
D.cm6=B.cb("agv")
D.bXn=new B.fg([D.cm6],B.C("fg<lr>"))
D.c7k=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciF=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cq9=new A.Ph(null)
D.cqo=new A.agv(null)
D.AH=new A.aRC(0,"todo")
D.ady=new A.aRC(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e4P","drr",()=>B.eh(new A.cXw(),null,!1,null,null,y.r))})()};
(a=>{a["YgKfAI00JisrBSBNsb3pANnu/I4="]=a.current})($__dart_deferred_initializers__);