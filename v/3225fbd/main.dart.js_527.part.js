((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dMY(d){var x=B.eQ(new B.ez(new B.a7(Q.Xc,new A.cKE(d),y.A),new A.cKF(),y.U))
return x},
cKE:function cKE(d){this.a=d},
cKF:function cKF(){},
dCs(){return new A.aav(null)},
aRq:function aRq(d,e){this.a=d
this.b=e},
aav:function aav(d){this.a=d},
aRp:function aRp(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cCo:function cCo(d){this.a=d},
cCc:function cCc(){},
cCd:function cCd(){},
cCe:function cCe(){},
cCn:function cCn(){},
cCf:function cCf(d,e){this.a=d
this.b=e},
cCg:function cCg(d){this.a=d},
cCb:function cCb(d){this.a=d},
cCh:function cCh(d){this.a=d},
cCa:function cCa(d){this.a=d},
cCi:function cCi(d,e){this.a=d
this.b=e},
cCj:function cCj(){},
cCk:function cCk(){},
cCl:function cCl(d,e){this.a=d
this.b=e},
cCm:function cCm(d,e){this.a=d
this.b=e},
cC9:function cC9(){},
aKH:function aKH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pl:function Pl(d){this.a=d},
aKI:function aKI(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cdk:function cdk(d){this.a=d},
cdj:function cdj(d,e){this.a=d
this.b=e},
cdl:function cdl(d){this.a=d},
cdi:function cdi(d,e){this.a=d
this.b=e},
cdm:function cdm(d,e){this.a=d
this.b=e},
cdh:function cdh(d){this.a=d},
agk:function agk(d){this.a=d},
clN:function clN(){},
clO:function clO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
clM:function clM(d){this.a=d},
dIp(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dMY(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dgu(d,e,f){var x,w=B.dr(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gel().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ae("/partners",new N.AQ(x,!1),y.X)
return}B.ad(d).ae(e,null,y.X)},
QC(d,e,f){return A.dPT(d,e,f)},
dPT(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$QC=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.Z(0,$.wI().gb_(),y.I)
if(!f.ax)j.O0(f.a)
q=f.r
x=q==="parceiros"&&C.f.b1(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.Z(0,$.co(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aWy(s,p),$async$QC)
case 11:r=h
if(d.e!=null){p=r.a
B.ad(d).ae("/chat/"+p,r,y.X)}x=1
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
return B.d(B.rL(d,e,p,null,null,null),$async$QC)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.Z(0,$.dqo().gdM(),y.e),$async$QC)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dIp(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9Q||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cOG(f,l),!1,d,!0,!1,null,y.N),$async$QC)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fc(f.a),$async$QC)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dgu(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9P)j.WW(f.a)
A.dgu(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$QC,w)},
cWF:function cWF(){},
cOG:function cOG(d,e){this.a=d
this.b=e},
cOD:function cOD(d){this.a=d},
cOE:function cOE(d){this.a=d},
cOF:function cOF(d){this.a=d},
aWy(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWy=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).e8(0),$async$aWy)
case 3:u=g
p=J.a6(u)
t=B.Z(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p9(d,t),$async$aWy)
case 4:r=g
p=s==null
q=B.x(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eC(r,q,t,B.x(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.it)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWy,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[164]
E=c[148]
K=c[183]
G=c[157]
L=c[335]
M=c[121]
N=c[135]
H=c[84]
O=c[240]
A=a.updateHolder(c[52],A)
D=c[405]
P=c[77]
Q=c[406]
A.aRq.prototype={
I(){return"_TasksTab."+this.b}}
A.aav.prototype={
R(){return new A.aRp(D.Ay)}}
A.aRp.prototype={
ag(){this.av()
B.jL(new A.cCo(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.wI(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cCc(),a1))
C.e.cn(e,new A.cCd())
x=f.b
w=x.length+new B.a7(d,new A.cCe(),a1).gA(0)
v=w+e.length
u=new A.cCn()
t=y.p
s=B.a([new B.qS(new A.cCf(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eG("Por fazer",r===D.Ay,w,new A.cCg(h),g),new B.eG("Feito",r===D.adq,e.length,new A.cCh(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.os(s,g),D.aI0,new K.n6(r,16,!1,g),B.xQ(g,g,"O vosso plano",C.iu,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Ay){e=B.a([D.cpy,D.aHC],t)
if(x.length===0)e.push(D.aHs)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.G)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9R?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ez(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aHP
s.push(new B.iX(D.aHq,n.e,k,i,!0,new A.cCi(h,n),!1,g))}e.push(B.fa(s,0))}e.push(D.aHB)
e.push(D.bLb)
x=B.a([],t)
if(!new B.a7(d,new A.cCj(),a1).gV(0).q())x.push(D.aHt)
else for(d=C.e.gV(d),a0=new B.f5(d,new A.cCk(),a0.i("f5<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iX(new H.KO(!1,!1,new A.cCl(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fa(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHy)
else for(o=0;o<e.length;e.length===a0||(0,B.G)(e),++o){n=e[o]
d.push(new B.iX(O.Q9,n.e,new A.cCm(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHA,B.fa(d,0)],t))}return B.cQ(g,C.cP,B.n5(D.bWR,40,q,g,!0,!1),!0,g)},
Lx(d,e){return this.bkj(d,e)},
bkj(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Lx=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.cC9(),!1,d,!0,!0,null,y.g),$async$Lx)
case 3:q=g
if(q==null){x=1
break}u=e.Z(0,$.wI().gb_(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.MT(q.d,s,r,t),$async$Lx)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Lx,w)}}
A.aKH.prototype={}
A.Pl.prototype={
R(){var x=$.ab()
return new A.aKI(new B.aK(C.as,x),new B.aK(C.as,x))}}
A.aKI.prototype={
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dW(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aE(d).ok.r,w,w),C.a_,G.zz(x.d,x.w,"T\xedtulo"),C.V,G.zz(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d6U("Prazo (opcional)",new A.cdk(x),x.f),C.aD,new P.a1T(x.r,new A.cdl(x),w),C.a_,new B.fZ("Adicionar",new A.cdm(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.a0(20,20,20,v.f.d+20),w,C.aw)}}
A.agk.prototype={
LI(d,e,f,g){return this.bbk(0,e,f,g)},
bbk(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LI=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cWW(g.a)
x=3
return B.d(f.Z(0,$.wG().$1(g.a).gdM(),y.B),$async$LI)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UP(e,u,!1),$async$LI)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LI,w)},
ba(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cw($.co(),new A.clN(),y.v,s),s)
s=e.F($.cXO().$1(new B.Zm(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dC(x))return C.a7
s=B.a([],y.G)
for(w=J.c7(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.wG().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.O(C.CU,B.w(B.a([D.bKM,D.bKN,new F.LI(s,new A.clO(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pl(M)","~(dM)","B(nJ)"])
A.cKE.prototype={
$1(d){return d.a===this.a},
$S:194}
A.cKF.prototype={
$1(d){return d.b},
$S:1544}
A.cCo.prototype={
$0(){return this.a.gP().Z(0,$.wI().gb_(),y.I).mJ()},
$S:1}
A.cCc.prototype={
$1(d){return d.x===C.Ir},
$S:96}
A.cCd.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bz(0,x==null?d.ch:x)},
$S:309}
A.cCe.prototype={
$1(d){return d.x===C.le},
$S:96}
A.cCn.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:154}
A.cCf.prototype={
$0(){var x=this.a
return x.Lx(this.b,x.gP())},
$S:0}
A.cCg.prototype={
$0(){var x=this.a
return x.p(new A.cCb(x))},
$S:0}
A.cCb.prototype={
$0(){return this.a.w=D.Ay},
$S:0}
A.cCh.prototype={
$0(){var x=this.a
return x.p(new A.cCa(x))},
$S:0}
A.cCa.prototype={
$0(){return this.a.w=D.adq},
$S:0}
A.cCi.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.QC(w,x.gP(),this.b)},
$S:0}
A.cCj.prototype={
$1(d){return d.x===C.le},
$S:96}
A.cCk.prototype={
$1(d){return d.x===C.le},
$S:96}
A.cCl.prototype={
$0(){return this.a.gP().Z(0,$.wI().gb_(),y.I).Fc(this.b.a)},
$S:0}
A.cCm.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cC9.prototype={
$1(d){return D.cpj},
$S:z+0}
A.cdk.prototype={
$1(d){var x=this.a
return x.p(new A.cdj(x,d))},
$S:522}
A.cdj.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cdl.prototype={
$1(d){var x=this.a
return x.p(new A.cdi(x,d))},
$S:114}
A.cdi.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cdm.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cdh(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aKH(w,v,u.f,u.r))},
$S:0}
A.cdh.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.clN.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:38}
A.clO.prototype={
$1(d){var x=this
return x.a.LI(0,x.b,x.c,J.cYg(x.d,new A.clM(d)))},
$S:z+1}
A.clM.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cWF.prototype={
$1(d){return this.aI6(d)},
aI6(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cB(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.al(s),o=y.P;p.q();){q=p.gD(p)
J.b6(r,B.Z(J.i(o.a(q),"id")),B.dCr(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bH5
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1545}
A.cOG.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaY,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c6K,x,x)],v))}u.push(C.bQ)
u.push(new B.an(B.A3(D.aE7,D.chT,new A.cOD(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hm(L.abo,new A.cOE(d),x),x)],v))
u.push(C.av)
u.push(new B.an(B.cT(C.mV,x,x,new A.cOF(d),x,x),x))
return B.bG(!0,new B.O(C.NT,B.w(u,C.E,C.h,C.I),x),x,C.Z,!0)},
$S:29}
A.cOD.prototype={
$0(){return B.ao(this.a,!1).ap("done")},
$S:0}
A.cOE.prototype={
$0(){return B.ao(this.a,!1).ap("open")},
$S:0}
A.cOF.prototype={
$0(){return B.ao(this.a,!1).br()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.by,[A.cKE,A.cKF,A.cCc,A.cCe,A.cCn,A.cCj,A.cCk,A.cC9,A.cdk,A.cdl,A.clN,A.clO,A.clM,A.cWF,A.cOG])
w(A.aRq,B.fm)
w(A.aav,B.dF)
w(A.aRp,B.dx)
x(B.bS,[A.cCo,A.cCf,A.cCg,A.cCb,A.cCh,A.cCa,A.cCi,A.cCl,A.cCm,A.cdj,A.cdi,A.cdm,A.cdh,A.cOD,A.cOE,A.cOF])
w(A.cCd,B.cD)
w(A.aKH,B.N)
w(A.Pl,B.J)
w(A.aKI,B.a2)
w(A.agk,B.eV)})()
B.bF(b.typeUniverse,JSON.parse('{"aav":{"J":[],"e":[],"f":[]},"Pl":{"J":[],"e":[],"f":[]},"aRp":{"a2":["aav"]},"aKI":{"a2":["Pl"]},"agk":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nJ>?>"),D:x("ax<dM?>"),R:x("eC"),v:x("ey"),Z:x("pp"),e:x("D<a4<c,BJ>>"),B:x("D<dM?>"),E:x("r<eG>"),G:x("r<dM>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BJ>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dL"),N:x("c"),I:x("rq"),z:x("BI"),c:x("BJ"),A:x("a7<+(c,c)>"),g:x("aKH"),q:x("dg"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aE7=new B.b1(C.cE,null,null,null,null,null)
D.aHq=new H.KO(!1,!1,null,null)
D.aHx=new B.iX(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdZ=x([D.aHx],y.p)
D.aHs=new B.TX(D.bdZ,0,null)
D.aHt=new B.iX(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHy=new B.iX(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHA=new E.EI("Feito",null)
D.aHB=new E.EI("As vossas tarefas",null)
D.aHC=new E.EI("Pr\xf3ximas tarefas",null)
D.aHP=new B.e7("Nova",C.d0,null)
D.aI0=new B.kS("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bH5=new B.cb(C.cG,[],B.C("cb<c,BJ>"))
D.bKM=new B.O(C.bx,C.ab5,null)
D.atE=new B.a0(20,2,20,10)
D.c9v=new B.E("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKN=new B.O(D.atE,D.c9v,null)
D.cdr=new B.E("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bLb=new B.O(C.kH,D.cdr,null)
D.clh=B.ca("agk")
D.bWR=new B.ff([D.clh],B.C("ff<lp>"))
D.c6K=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chT=new B.E("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cpj=new A.Pl(null)
D.cpy=new A.agk(null)
D.Ay=new A.aRq(0,"todo")
D.adq=new A.aRq(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e3w","dqo",()=>B.ep(new A.cWF(),null,!1,null,null,y.r))})()};
(a=>{a["wXj+Z/xDwdW49BXs8e2oc58h11g="]=a.current})($__dart_deferred_initializers__);