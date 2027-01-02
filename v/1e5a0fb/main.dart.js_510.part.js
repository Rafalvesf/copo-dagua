((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,O,P,H,Q,A={
dNd(d){var x=B.eM(new B.ey(new B.a7(O.Xc,new A.cKE(d),y.A),new A.cKF(),y.U))
return x},
cKE:function cKE(d){this.a=d},
cKF:function cKF(){},
dCG(){return new A.aat(null)},
aRp:function aRp(d,e){this.a=d
this.b=e},
aat:function aat(d){this.a=d},
aRo:function aRo(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cCs:function cCs(d){this.a=d},
cCg:function cCg(){},
cCh:function cCh(){},
cCi:function cCi(){},
cCr:function cCr(){},
cCj:function cCj(d,e){this.a=d
this.b=e},
cCk:function cCk(d){this.a=d},
cCf:function cCf(d){this.a=d},
cCl:function cCl(d){this.a=d},
cCe:function cCe(d){this.a=d},
cCm:function cCm(d,e){this.a=d
this.b=e},
cCn:function cCn(){},
cCo:function cCo(){},
cCp:function cCp(d,e){this.a=d
this.b=e},
cCq:function cCq(d,e){this.a=d
this.b=e},
cCd:function cCd(){},
aKH:function aKH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pi:function Pi(d){this.a=d},
aKI:function aKI(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cd2:function cd2(d){this.a=d},
cd1:function cd1(d,e){this.a=d
this.b=e},
cd3:function cd3(d){this.a=d},
cd0:function cd0(d,e){this.a=d
this.b=e},
cd4:function cd4(d,e){this.a=d
this.b=e},
cd_:function cd_(d){this.a=d},
agn:function agn(d){this.a=d},
clL:function clL(){},
clM:function clM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
clK:function clK(d){this.a=d},
dID(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dNd(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dgD(d,e,f){var x,w=B.dr(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gel().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ae("/partners",new P.AU(x,!1),y.X)
return}B.ac(d).ae(e,null,y.X)},
Qy(d,e,f){return A.dQa(d,e,f)},
dQa(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qy=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.uG().gb2(),y.I)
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
return B.d(A.aWD(s,p),$async$Qy)
case 11:r=h
if(d.e!=null){p=r.a
B.ac(d).ae("/chat/"+p,r,y.X)}x=1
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
return B.d(B.uy(d,e,p,null,null,null),$async$Qy)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.dqC().gdB(),y.e),$async$Qy)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dID(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9S||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cOM(f,l),!1,d,!0,!1,null,y.N),$async$Qy)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fi(f.a),$async$Qy)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dgD(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9R)j.WY(f.a)
A.dgD(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qy,w)},
cWR:function cWR(){},
cOM:function cOM(d,e){this.a=d
this.b=e},
cOJ:function cOJ(d){this.a=d},
cOK:function cOK(d){this.a=d},
cOL:function cOL(d){this.a=d},
aWD(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWD=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ap(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).ef(0),$async$aWD)
case 3:u=g
p=J.a6(u)
t=B.Z(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p6(d,t),$async$aWD)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eB(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iu)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWD,w)}},D
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[161]
E=c[148]
K=c[175]
G=c[153]
L=c[323]
M=c[118]
N=c[110]
O=c[252]
P=c[133]
H=c[81]
Q=c[225]
A=a.updateHolder(c[52],A)
D=c[394]
A.aRp.prototype={
J(){return"_TasksTab."+this.b}}
A.aat.prototype={
P(){return new A.aRo(D.Ay)}}
A.aRo.prototype={
ah(){this.av()
B.k0(new A.cCs(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uG(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cCg(),a1))
C.e.ct(e,new A.cCh())
x=f.b
w=x.length+new B.a7(d,new A.cCi(),a1).gA(0)
v=w+e.length
u=new A.cCr()
t=y.p
s=B.a([new B.tr(new A.cCj(h,a2),"Nova tarefa",g)],t)
r=h.w
r=K.ts(B.a([new B.f7("Por fazer",r===D.Ay,w,new A.cCk(h),g),new B.f7("Feito",r===D.ads,e.length,new A.cCl(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pz(s,g),D.aIb,r,B.KM(g,g,"O vosso plano",C.l3,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Ay){e=B.a([D.cq_,D.aHP],t)
if(x.length===0)e.push(D.aHF)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9T?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ez(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a_(k,", ")
i=n.ax?g:D.aI1
s.push(new B.iY(D.aHD,n.e,k,i,!0,new A.cCm(h,n),!1,g))}e.push(B.fg(s,0))}e.push(D.aHO)
e.push(D.bLj)
x=B.a([],t)
if(!new B.a7(d,new A.cCn(),a1).gV(0).q())x.push(D.aHG)
else for(d=C.e.gV(d),a0=new B.fb(d,new A.cCo(),a0.i("fb<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iY(new H.KL(!1,!1,new A.cCp(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fg(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHL)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iY(Q.Q9,n.e,new A.cCq(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHN,B.fg(d,0)],t))}return B.cT(g,C.d6,B.op(D.bX1,40,q,g,!0,!1),!0,g)},
LD(d,e){return this.bko(d,e)},
bko(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LD=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.cCd(),!1,d,!0,!0,null,y.g),$async$LD)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.uG().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.MY(q.d,s,r,t),$async$LD)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LD,w)}}
A.aKH.prototype={}
A.Pi.prototype={
P(){var x=$.ab()
return new A.aKI(new B.aJ(C.as,x),new B.aJ(C.as,x))}}
A.aKI.prototype={
m(){var x=this.d,w=$.ab()
x.Z$=w
x.X$=0
x=this.e
x.Z$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dV(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aF(d).ok.r,w,w),C.a0,G.zB(x.d,x.w,"T\xedtulo"),C.V,G.zB(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d75("Prazo (opcional)",new A.cd2(x),x.f),C.aB,new N.a1U(x.r,new A.cd3(x),w),C.a0,new B.fK("Adicionar",new A.cd4(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.Y(20,20,20,v.f.d+20),w,C.av)}}
A.agn.prototype={
LO(d,e,f,g){return this.bbo(0,e,f,g)},
bbo(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LO=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cX8(g.a)
x=3
return B.d(f.a0(0,$.uE().$1(g.a).gdB(),y.B),$async$LO)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UP(e,u,!1),$async$LO)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LO,w)},
ba(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cO($.cB(),new A.clL(),y.v,s),s)
s=e.F($.cY2().$1(new B.Zm(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dB(x))return C.a7
s=B.a([],y.G)
for(w=J.c6(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uE().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.O(C.CQ,B.w(B.a([D.bKV,D.bKW,new F.LH(s,new A.clM(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pi(M)","B(nF)"])
A.cKE.prototype={
$1(d){return d.a===this.a},
$S:100}
A.cKF.prototype={
$1(d){return d.b},
$S:1551}
A.cCs.prototype={
$0(){return this.a.gR().a0(0,$.uG().gb2(),y.I).m2()},
$S:1}
A.cCg.prototype={
$1(d){return d.x===C.Iy},
$S:107}
A.cCh.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:311}
A.cCi.prototype={
$1(d){return d.x===C.lm},
$S:107}
A.cCr.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:147}
A.cCj.prototype={
$0(){var x=this.a
return x.LD(this.b,x.gR())},
$S:0}
A.cCk.prototype={
$0(){var x=this.a
return x.p(new A.cCf(x))},
$S:0}
A.cCf.prototype={
$0(){return this.a.w=D.Ay},
$S:0}
A.cCl.prototype={
$0(){var x=this.a
return x.p(new A.cCe(x))},
$S:0}
A.cCe.prototype={
$0(){return this.a.w=D.ads},
$S:0}
A.cCm.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qy(w,x.gR(),this.b)},
$S:0}
A.cCn.prototype={
$1(d){return d.x===C.lm},
$S:107}
A.cCo.prototype={
$1(d){return d.x===C.lm},
$S:107}
A.cCp.prototype={
$0(){return this.a.gR().a0(0,$.uG().gb2(),y.I).Fi(this.b.a)},
$S:0}
A.cCq.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cCd.prototype={
$1(d){return D.cpL},
$S:z+0}
A.cd2.prototype={
$1(d){var x=this.a
return x.p(new A.cd1(x,d))},
$S:355}
A.cd1.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cd3.prototype={
$1(d){var x=this.a
return x.p(new A.cd0(x,d))},
$S:84}
A.cd0.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cd4.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cd_(u))
if(u.w!=null)return
x=B.an(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aKH(w,v,u.f,u.r))},
$S:0}
A.cd_.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.clL.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:41}
A.clM.prototype={
$1(d){var x=this
return x.a.LO(0,x.b,x.c,J.cYw(x.d,new A.clK(d)))},
$S:269}
A.clK.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.cWR.prototype={
$1(d){return this.aId(d)},
aId(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cE(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.aj(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.Z(J.i(o.a(q),"id")),B.dCF(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHc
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
A.cOM.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.ab0,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c6Y,x,x)],v))}u.push(C.by)
u.push(new B.ao(B.A6(D.aEl,D.cig,new A.cOJ(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ao(B.hb(L.abr,new A.cOK(d),x),x)],v))
u.push(C.aw)
u.push(new B.ao(B.cU(C.n2,x,x,new A.cOL(d),x,x),x))
return B.bG(!0,new B.O(C.NV,B.w(u,C.E,C.h,C.I),x),x,C.a_,!0)},
$S:30}
A.cOJ.prototype={
$0(){return B.an(this.a,!1).an("done")},
$S:0}
A.cOK.prototype={
$0(){return B.an(this.a,!1).an("open")},
$S:0}
A.cOL.prototype={
$0(){return B.an(this.a,!1).bv()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bF,[A.cKE,A.cKF,A.cCg,A.cCi,A.cCr,A.cCn,A.cCo,A.cCd,A.cd2,A.cd3,A.clL,A.clM,A.clK,A.cWR,A.cOM])
w(A.aRp,B.ft)
w(A.aat,B.dJ)
w(A.aRo,B.dE)
x(B.bY,[A.cCs,A.cCj,A.cCk,A.cCf,A.cCl,A.cCe,A.cCm,A.cCp,A.cCq,A.cd1,A.cd0,A.cd4,A.cd_,A.cOJ,A.cOK,A.cOL])
w(A.cCh,B.cS)
w(A.aKH,B.P)
w(A.Pi,B.J)
w(A.aKI,B.a2)
w(A.agn,B.eT)})()
B.bI(b.typeUniverse,JSON.parse('{"aat":{"J":[],"e":[],"f":[]},"Pi":{"J":[],"e":[],"f":[]},"aRo":{"a2":["aat"]},"aKI":{"a2":["Pi"]},"agn":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.D
return{F:x("aw<t<nF>?>"),D:x("aw<dU?>"),R:x("eB"),v:x("eE"),Z:x("pn"),e:x("E<a4<c,BN>>"),B:x("E<dU?>"),E:x("r<f7>"),G:x("r<dU>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BN>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dL"),N:x("c"),I:x("pY"),z:x("BM"),c:x("BN"),A:x("a7<+(c,c)>"),g:x("aKH"),q:x("dl"),h:x("a4<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEl=new B.b0(C.cz,null,null,null,null,null)
D.aHD=new H.KL(!1,!1,null,null)
D.aHK=new B.iY(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bed=x([D.aHK],y.p)
D.aHF=new B.TW(D.bed,0,null)
D.aHG=new B.iY(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHL=new B.iY(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHN=new E.EC("Feito",null)
D.aHO=new E.EC("As vossas tarefas",null)
D.aHP=new E.EC("Pr\xf3ximas tarefas",null)
D.aI1=new B.ei("Nova",C.dc,null)
D.aIb=new B.lM("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHc=new B.c7(C.cA,[],B.D("c7<c,BN>"))
D.bKV=new B.O(C.bD,C.ab8,null)
D.atT=new B.Y(20,2,20,10)
D.c9K=new B.C("Com base no que tens procurado.",null,C.K,null,null,null,null,null,null,null)
D.bKW=new B.O(D.atT,D.c9K,null)
D.cdJ=new B.C("Criadas por voc\xeas, sem limite.",null,C.K,null,null,null,null,null,null,null)
D.bLj=new B.O(C.kL,D.cdJ,null)
D.clI=B.ca("agn")
D.bX1=new B.ff([D.clI],B.D("ff<lp>"))
D.c6Y=new B.N(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cig=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cpL=new A.Pi(null)
D.cq_=new A.agn(null)
D.Ay=new A.aRp(0,"todo")
D.ads=new A.aRp(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e3V","dqC",()=>B.eh(new A.cWR(),null,!1,null,null,y.r))})()};
(a=>{a["Y2snxj+oMtMObM7LeWQ1X7ica1M="]=a.current})($__dart_deferred_initializers__);