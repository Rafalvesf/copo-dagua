((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,K,E,L,G,M,N,O,P,Q,H,R,A={
dNE(d){var x=B.eM(new B.ey(new B.a6(P.Xi,new A.cKT(d),y.A),new A.cKU(),y.U))
return x},
cKT:function cKT(d){this.a=d},
cKU:function cKU(){},
dD4(){return new A.aaw(null)},
aRw:function aRw(d,e){this.a=d
this.b=e},
aaw:function aaw(d){this.a=d},
aRv:function aRv(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cCG:function cCG(d){this.a=d},
cCu:function cCu(){},
cCv:function cCv(){},
cCw:function cCw(){},
cCF:function cCF(){},
cCx:function cCx(d,e){this.a=d
this.b=e},
cCy:function cCy(d){this.a=d},
cCt:function cCt(d){this.a=d},
cCz:function cCz(d){this.a=d},
cCs:function cCs(d){this.a=d},
cCA:function cCA(d,e){this.a=d
this.b=e},
cCB:function cCB(){},
cCC:function cCC(){},
cCD:function cCD(d,e){this.a=d
this.b=e},
cCE:function cCE(d,e){this.a=d
this.b=e},
cCr:function cCr(){},
aKP:function aKP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pi:function Pi(d){this.a=d},
aKQ:function aKQ(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cdd:function cdd(d){this.a=d},
cdc:function cdc(d,e){this.a=d
this.b=e},
cde:function cde(d){this.a=d},
cdb:function cdb(d,e){this.a=d
this.b=e},
cdf:function cdf(d,e){this.a=d
this.b=e},
cda:function cda(d){this.a=d},
agq:function agq(d){this.a=d},
clW:function clW(){},
clX:function clX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
clV:function clV(d){this.a=d},
dJ1(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dNE(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dgX(d,e,f){var x,w=B.dr(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gef().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ad("/partners",new Q.AV(x,!1),y.X)
return}B.ac(d).ad(e,null,y.X)},
Qy(d,e,f){return A.dQB(d,e,f)},
dQB(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qy=B.j(function(g,h){if(g===1){t.push(h)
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
return B.d(A.aWK(s,p),$async$Qy)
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
return B.d(B.uz(d,e,p,null,null,null),$async$Qy)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.dr0().gdB(),y.e),$async$Qy)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dJ1(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9Y||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cP0(f,l),!1,d,!0,!1,null,y.N),$async$Qy)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fi(f.a),$async$Qy)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dgX(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9X)j.WY(f.a)
A.dgX(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qy,w)},
cX7:function cX7(){},
cP0:function cP0(d,e){this.a=d
this.b=e},
cOY:function cOY(d){this.a=d},
cOZ:function cOZ(d){this.a=d},
cP_:function cP_(d){this.a=d},
aWK(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWK=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ap(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).eh(0),$async$aWK)
case 3:u=g
p=J.a7(u)
t=B.X(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p7(d,t),$async$aWK)
case 4:r=g
p=s==null
q=B.x(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eD(r,q,t,B.x(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iv)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWK,w)}},D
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
A.aRw.prototype={
J(){return"_TasksTab."+this.b}}
A.aaw.prototype={
P(){return new A.aRv(D.AE)}}
A.aRv.prototype={
ah(){this.av()
B.k0(new A.cCG(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uH(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cCu(),a1))
C.e.ct(e,new A.cCv())
x=f.b
w=x.length+new B.a6(d,new A.cCw(),a1).gA(0)
v=w+e.length
u=new A.cCF()
t=y.p
s=B.a([new B.tt(new A.cCx(h,a2),"Nova tarefa",g)],t)
r=h.w
r=L.tu(B.a([new B.f8("Por fazer",r===D.AE,w,new A.cCy(h),g),new B.f8("Feito",r===D.adx,e.length,new A.cCz(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pB(s,g),D.aIq,r,B.KM(g,g,"O vosso plano",C.l3,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AE){e=B.a([D.cql,D.aI3],t)
if(x.length===0)e.push(D.aHU)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9Z?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ez(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a_(k,", ")
i=n.ax?g:D.aIg
s.push(new B.iY(D.aHS,n.e,k,i,!0,new A.cCA(h,n),!1,g))}e.push(B.fg(s,0))}e.push(D.aI2)
e.push(D.bLB)
x=B.a([],t)
if(!new B.a6(d,new A.cCB(),a1).gV(0).q())x.push(D.aHV)
else for(d=C.e.gV(d),a0=new B.fb(d,new A.cCC(),a0.i("fb<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iY(new H.KL(!1,!1,new A.cCD(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fg(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aI_)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iY(R.Qe,n.e,new A.cCE(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aI1,B.fg(d,0)],t))}return B.cT(g,C.d7,B.op(D.bXl,40,q,g,!0,!1),!0,g)},
LD(d,e){return this.bkq(d,e)},
bkq(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LD=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.cCr(),!1,d,!0,!0,null,y.g),$async$LD)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.uH().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.MY(q.d,s,r,t),$async$LD)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LD,w)}}
A.aKP.prototype={}
A.Pi.prototype={
P(){var x=$.ab()
return new A.aKQ(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aKQ.prototype={
m(){var x=this.d,w=$.ab()
x.Z$=w
x.X$=0
x=this.e
x.Z$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dV(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a0,G.zC(x.d,x.w,"T\xedtulo"),C.V,G.zC(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.d7n("Prazo (opcional)",new A.cdd(x),x.f),C.aB,new O.a1V(x.r,new A.cde(x),w),C.a0,new B.fK("Adicionar",new A.cdf(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.a_(20,20,20,v.f.d+20),w,C.av)}}
A.agq.prototype={
LO(d,e,f,g){return this.bbq(0,e,f,g)},
bbq(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LO=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cXp(g.a)
x=3
return B.d(f.a0(0,$.uF().$1(g.a).gdB(),y.B),$async$LO)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(K.UO(e,u,!1),$async$LO)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LO,w)},
ba(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cK($.cB(),new A.clW(),y.v,s),s)
s=e.F($.cYj().$1(new B.Zl(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dB(x))return C.a7
s=B.a([],y.G)
for(w=J.c7(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uF().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.P(C.CW,B.w(B.a([D.bLc,D.bLd,new F.LH(s,new A.clX(this,d,e,x),v,C.v,I.xW,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pi(M)","B(nE)"])
A.cKT.prototype={
$1(d){return d.a===this.a},
$S:98}
A.cKU.prototype={
$1(d){return d.b},
$S:1551}
A.cCG.prototype={
$0(){return this.a.gR().a0(0,$.uH().gb2(),y.I).m2()},
$S:1}
A.cCu.prototype={
$1(d){return d.x===C.ID},
$S:107}
A.cCv.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:396}
A.cCw.prototype={
$1(d){return d.x===C.lm},
$S:107}
A.cCF.prototype={
$1(d){return C.f.aP(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:159}
A.cCx.prototype={
$0(){var x=this.a
return x.LD(this.b,x.gR())},
$S:0}
A.cCy.prototype={
$0(){var x=this.a
return x.p(new A.cCt(x))},
$S:0}
A.cCt.prototype={
$0(){return this.a.w=D.AE},
$S:0}
A.cCz.prototype={
$0(){var x=this.a
return x.p(new A.cCs(x))},
$S:0}
A.cCs.prototype={
$0(){return this.a.w=D.adx},
$S:0}
A.cCA.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qy(w,x.gR(),this.b)},
$S:0}
A.cCB.prototype={
$1(d){return d.x===C.lm},
$S:107}
A.cCC.prototype={
$1(d){return d.x===C.lm},
$S:107}
A.cCD.prototype={
$0(){return this.a.gR().a0(0,$.uH().gb2(),y.I).Fi(this.b.a)},
$S:0}
A.cCE.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cCr.prototype={
$1(d){return D.cq6},
$S:z+0}
A.cdd.prototype={
$1(d){var x=this.a
return x.p(new A.cdc(x,d))},
$S:430}
A.cdc.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cde.prototype={
$1(d){var x=this.a
return x.p(new A.cdb(x,d))},
$S:89}
A.cdb.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cdf.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cda(u))
if(u.w!=null)return
x=B.an(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aKP(w,v,u.f,u.r))},
$S:0}
A.cda.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.clW.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:41}
A.clX.prototype={
$1(d){var x=this
return x.a.LO(0,x.b,x.c,J.cYN(x.d,new A.clV(d)))},
$S:244}
A.clV.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.cX7.prototype={
$1(d){return this.aIf(d)},
aIf(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cC(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.ai(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.X(J.i(o.a(q),"id")),B.dD3(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHu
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
A.cP0.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.ab5,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c7i,x,x)],v))}u.push(C.by)
u.push(new B.ao(B.A7(D.aEA,D.ciC,new A.cOY(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ao(B.hb(M.abw,new A.cOZ(d),x),x)],v))
u.push(C.aw)
u.push(new B.ao(B.cU(C.n2,x,x,new A.cP_(d),x,x),x))
return B.bG(!0,new B.P(C.O_,B.w(u,C.E,C.h,C.I),x),x,C.a_,!0)},
$S:29}
A.cOY.prototype={
$0(){return B.an(this.a,!1).an("done")},
$S:0}
A.cOZ.prototype={
$0(){return B.an(this.a,!1).an("open")},
$S:0}
A.cP_.prototype={
$0(){return B.an(this.a,!1).bv()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bE,[A.cKT,A.cKU,A.cCu,A.cCw,A.cCF,A.cCB,A.cCC,A.cCr,A.cdd,A.cde,A.clW,A.clX,A.clV,A.cX7,A.cP0])
w(A.aRw,B.ft)
w(A.aaw,B.dJ)
w(A.aRv,B.dE)
x(B.bU,[A.cCG,A.cCx,A.cCy,A.cCt,A.cCz,A.cCs,A.cCA,A.cCD,A.cCE,A.cdc,A.cdb,A.cdf,A.cda,A.cOY,A.cOZ,A.cP_])
w(A.cCv,B.cN)
w(A.aKP,B.O)
w(A.Pi,B.J)
w(A.aKQ,B.a1)
w(A.agq,B.eT)})()
B.bI(b.typeUniverse,JSON.parse('{"aaw":{"J":[],"e":[],"f":[]},"Pi":{"J":[],"e":[],"f":[]},"aRv":{"a1":["aaw"]},"aKQ":{"a1":["Pi"]},"agq":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("av<t<nE>?>"),D:x("av<dU?>"),R:x("eD"),v:x("eF"),Z:x("pp"),e:x("E<a4<c,BO>>"),B:x("E<dU?>"),E:x("r<f8>"),G:x("r<dU>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BO>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dL"),N:x("c"),I:x("pZ"),z:x("BN"),c:x("BO"),A:x("a6<+(c,c)>"),g:x("aKP"),q:x("dl"),h:x("a4<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEA=new B.aZ(C.cB,null,null,null,null,null)
D.aHS=new H.KL(!1,!1,null,null)
D.aHZ=new B.iY(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bet=x([D.aHZ],y.p)
D.aHU=new B.TW(D.bet,0,null)
D.aHV=new B.iY(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aI_=new B.iY(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aI1=new E.ED("Feito",null)
D.aI2=new E.ED("As vossas tarefas",null)
D.aI3=new E.ED("Pr\xf3ximas tarefas",null)
D.aIg=new B.ei("Nova",C.dc,null)
D.aIq=new B.lN("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHu=new B.c1(C.cv,[],B.C("c1<c,BO>"))
D.bLc=new B.P(C.bD,C.abd,null)
D.au6=new B.a_(20,2,20,10)
D.ca4=new B.D("Com base no que tens procurado.",null,C.K,null,null,null,null,null,null,null)
D.bLd=new B.P(D.au6,D.ca4,null)
D.ce4=new B.D("Criadas por voc\xeas, sem limite.",null,C.K,null,null,null,null,null,null,null)
D.bLB=new B.P(C.kL,D.ce4,null)
D.cm3=B.cb("agq")
D.bXl=new B.ff([D.cm3],B.C("ff<lq>"))
D.c7i=new B.N(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciC=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cq6=new A.Pi(null)
D.cql=new A.agq(null)
D.AE=new A.aRw(0,"todo")
D.adx=new A.aRw(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e4o","dr0",()=>B.eh(new A.cX7(),null,!1,null,null,y.r))})()};
(a=>{a["q7Kdh18wBUjYO/BX5IoUtTwzfyQ="]=a.current})($__dart_deferred_initializers__);