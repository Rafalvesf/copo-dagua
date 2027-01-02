((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dZl(d){var x=B.dy(new B.fc(new B.a2(P.YP,new A.cVp(d),y.A),new A.cVq(),y.U))
return x},
cVp:function cVp(d){this.a=d},
cVq:function cVq(){},
dOH(){return new A.abU(null)},
aTM:function aTM(d,e){this.a=d
this.b=e},
abU:function abU(d){this.a=d},
aTL:function aTL(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cMW:function cMW(d){this.a=d},
cMK:function cMK(){},
cML:function cML(){},
cMM:function cMM(){},
cMV:function cMV(){},
cMN:function cMN(d,e){this.a=d
this.b=e},
cMO:function cMO(d){this.a=d},
cMJ:function cMJ(d){this.a=d},
cMP:function cMP(d){this.a=d},
cMI:function cMI(d){this.a=d},
cMQ:function cMQ(d,e){this.a=d
this.b=e},
cMR:function cMR(){},
cMS:function cMS(){},
cMT:function cMT(d,e){this.a=d
this.b=e},
cMU:function cMU(d,e){this.a=d
this.b=e},
cMH:function cMH(){},
aMO:function aMO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Qd:function Qd(d){this.a=d},
aMP:function aMP(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cig:function cig(d){this.a=d},
cif:function cif(d,e){this.a=d
this.b=e},
cih:function cih(d){this.a=d},
cie:function cie(d,e){this.a=d
this.b=e},
cii:function cii(d,e){this.a=d
this.b=e},
cid:function cid(d){this.a=d},
aif:function aif(d){this.a=d},
cs5:function cs5(){},
cs6:function cs6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cs4:function cs4(d){this.a=d},
dUz(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dZl(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dt_(d,e,f){var x,w=B.dS(e,0,null)
if(w.gdI(w)==="/partners"){x=w.gdJ().h(0,"category")
if(x==null)x=f==null?null:f.w
B.aa(d).ae("/partners",new Q.BL(x,!1),y.X)
return}B.aa(d).ae(e,null,y.X)},
RF(d,e,f){return A.e1p(d,e,f)},
e1p(d,e,f){var x=0,w=B.m(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$RF=B.i(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.Y(0,$.vr().gaW(),y.I)
if(!f.ax)j.OT(f.a)
q=f.r
x=q==="parceiros"&&C.f.aS(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.Y(0,$.cI(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aZc(s,p),$async$RF)
case 11:r=h
if(d.e!=null){p=r.a
B.aa(d).ae("/chat/"+p,r,y.X)}x=1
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
return B.d(B.qR(d,e,p,null,null,null),$async$RF)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.Y(0,$.dD_().gbO(),y.e),$async$RF)
case 17:n=h
p=f.c
m=p==null?null:J.h(n,p)
l=m==null?null:m.x
if(l==null)l=A.dUz(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.abn||l==null?18:19
break
case 18:x=20
return B.d(B.bx(null,new A.cZW(f,l),!1,d,!0,!1,null,y.N),$async$RF)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.FO(f.a),$async$RF)
case 24:if(d.e!=null)d.T(y.q).f.a2(B.c2(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dt_(d,l,m)
case 22:x=1
break
case 19:if(q===C.abm)j.Y8(f.a)
A.dt_(d,l,m)
case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$RF,w)},
d86:function d86(){},
cZW:function cZW(d,e){this.a=d
this.b=e},
cZT:function cZT(d){this.a=d},
cZU:function cZU(d){this.a=d},
cZV:function cZV(d){this.a=d},
aZc(d,e){var x=0,w=B.m(y.R),v,u,t,s,r,q,p
var $async$aZc=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:p=$.M().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ai(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e3(0),$async$aZc)
case 3:u=g
p=J.a6(u)
t=B.a0(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.og(d,t),$async$aZc)
case 4:r=g
p=s==null
q=B.x(p?null:J.h(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eH(r,q,t,B.x(p?null:J.h(s,"cover_photo_url")),d,t,null,null,0,null,null,C.ik)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$aZc,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[181]
K=c[282]
L=c[196]
E=c[174]
F=c[200]
H=c[180]
M=c[383]
N=c[136]
O=c[126]
P=c[297]
Q=c[155]
I=c[93]
R=c[270]
A=a.updateHolder(c[54],A)
D=c[466]
A.aTM.prototype={
J(){return"_TasksTab."+this.b}}
A.abU.prototype={
R(){return new A.aTL(D.Bv)}}
A.aTL.prototype={
aa(){this.am()
B.ju(new A.cMW(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gO().E($.vr(),y.z),e=B.Z(f.c,y.Z),d=f.d,a0=B.a7(d),a1=a0.i("a2<1>")
C.e.n(e,new B.a2(d,new A.cMK(),a1))
C.e.c3(e,new A.cML())
x=f.b
w=x.length+new B.a2(d,new A.cMM(),a1).gA(0)
v=w+e.length
u=new A.cMV()
t=y.p
s=B.a([new B.u5(new A.cMN(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.Fy(B.a([new F.ib("Por fazer",r===D.Bv,w,new A.cMO(h),g),new F.ib("Feito",r===D.af2,e.length,new A.cMP(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.q0(s,g),D.aKh,r,B.UX(g,g,"O vosso plano",C.mU,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Bv){e=B.a([D.cwg,D.aJU],t)
if(x.length===0)e.push(D.aJK)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.G)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.abo?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gI(C.f.eM(k,B.b5("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a_(k,", ")
i=n.ax?g:D.aK5
s.push(new B.ke(D.aJI,n.e,k,i,!0,new A.cMQ(h,n),!1,g))}e.push(B.hh(s,0))}e.push(D.aJT)
e.push(D.bOk)
x=B.a([],t)
if(!new B.a2(d,new A.cMR(),a1).gW(0).q())x.push(D.aJL)
else for(d=C.e.gW(d),a0=new B.eK(d,new A.cMS(),a0.i("eK<1>"));a0.q();){a1=d.gB(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.n(u.$1(s))
x.push(new B.ke(new I.LD(!1,!1,new A.cMT(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hh(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aJQ)
else for(o=0;o<e.length;e.length===a0||(0,B.G)(e),++o){n=e[o]
d.push(new B.ke(R.RE,n.e,new A.cMU(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aJS,B.hh(d,0)],t))}return B.cu(g,C.cG,B.jw(D.c_F,40,q,g,!0,!1),!0,g)},
Mg(d,e){return this.boZ(d,e)},
boZ(d,e){var x=0,w=B.m(y.H),v,u,t,s,r,q
var $async$Mg=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bx(null,new A.cMH(),!1,d,!0,!0,null,y.g),$async$Mg)
case 3:q=g
if(q==null){x=1
break}u=e.Y(0,$.vr().gaW(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.NF(q.d,s,r,t),$async$Mg)
case 4:case 1:return B.k(v,w)}})
return B.l($async$Mg,w)}}
A.aMO.prototype={}
A.Qd.prototype={
R(){var x=$.ac()
return new A.aMP(new B.aK(C.ax,x),new B.aK(C.ax,x))}}
A.aMP.prototype={
p(){var x=this.d,w=$.ac()
x.U$=w
x.X$=0
x=this.e
x.U$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aE(d,w,y.w).w
return B.dW(B.u(B.a([B.f("Nova tarefa",w,w,w,w,w,B.aG(d).ok.r,w,w),C.Y,H.Ak(x.d,x.w,"T\xedtulo"),C.R,H.Ak(x.e,w,"Descri\xe7\xe3o (opcional)"),C.R,N.djK("Prazo (opcional)",new A.cig(x),x.f),C.aB,new O.a31(x.r,new A.cih(x),w),C.Y,new B.fI("Adicionar",new A.cii(x,d),!1,w)],y.p),C.B,w,C.h,C.I),C.x,w,w,new B.Y(20,20,20,v.f.d+20),w,C.aw)}}
A.aif.prototype={
Mu(d,e,f,g){return this.bfI(0,e,f,g)},
bfI(d,e,f,g){var x=0,w=B.m(y.H),v,u
var $async$Mu=B.i(function(h,i){if(h===1)return B.j(i,w)
for(;;)switch(x){case 0:if(g.f)G.d8o(g.a)
x=3
return B.d(f.Y(0,$.qZ().$1(g.a).gbO(),y.B),$async$Mu)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.VN(e,u,!1),$async$Mu)
case 4:case 1:return B.k(v,w)}})
return B.l($async$Mu,w)},
b3(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.E(B.cA($.cI(),new A.cs5(),y.v,r),r)
r=e.E($.d9k().$1(new B.a_m(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.df(x))return C.ac
r=B.a([],y.G)
for(w=J.bP(x),v=w.gW(x),u=y.D;v.q();){t=v.gB(v)
t=e.E($.qZ().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aM(y.N)
for(w=w.gW(x);w.q();){u=w.gB(w)
if(u.f)v.D(0,u.a)}return new B.H(C.DP,B.u(B.a([D.bNQ,D.bNR,G.dbU(K.yT,s,v,s,new A.cs6(this,d,e,x),r,C.v)],y.p),C.B,s,C.h,C.i),s)}}
var z=a.updateTypes(["Qd(L)","B(nN)"])
A.cVp.prototype={
$1(d){return d.a===this.a},
$S:93}
A.cVq.prototype={
$1(d){return d.b},
$S:1559}
A.cMW.prototype={
$0(){return this.a.gO().Y(0,$.vr().gaW(),y.I).m_()},
$S:1}
A.cMK.prototype={
$1(d){return d.x===C.JP},
$S:110}
A.cML.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bj(0,x==null?d.ch:x)},
$S:408}
A.cMM.prototype={
$1(d){return d.x===C.lR},
$S:110}
A.cMV.prototype={
$1(d){return C.f.aF(C.l.j(B.as(d)),2,"0")+"/"+C.f.aF(C.l.j(B.ah(d)),2,"0")},
$S:130}
A.cMN.prototype={
$0(){var x=this.a
return x.Mg(this.b,x.gO())},
$S:0}
A.cMO.prototype={
$0(){var x=this.a
return x.m(new A.cMJ(x))},
$S:0}
A.cMJ.prototype={
$0(){return this.a.w=D.Bv},
$S:0}
A.cMP.prototype={
$0(){var x=this.a
return x.m(new A.cMI(x))},
$S:0}
A.cMI.prototype={
$0(){return this.a.w=D.af2},
$S:0}
A.cMQ.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.RF(w,x.gO(),this.b)},
$S:0}
A.cMR.prototype={
$1(d){return d.x===C.lR},
$S:110}
A.cMS.prototype={
$1(d){return d.x===C.lR},
$S:110}
A.cMT.prototype={
$0(){return this.a.gO().Y(0,$.vr().gaW(),y.I).FO(this.b.a)},
$S:0}
A.cMU.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.n(this.b.$1(v))},
$S:42}
A.cMH.prototype={
$1(d){return D.cw1},
$S:z+0}
A.cig.prototype={
$1(d){var x=this.a
return x.m(new A.cif(x,d))},
$S:489}
A.cif.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cih.prototype={
$1(d){var x=this.a
return x.m(new A.cie(x,d))},
$S:99}
A.cie.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cii.prototype={
$0(){var x,w,v,u=this.a
u.m(new A.cid(u))
if(u.w!=null)return
x=B.ag(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.ad(new A.aMO(w,v,u.f,u.r))},
$S:0}
A.cid.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cs5.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:47}
A.cs6.prototype={
$1(d){var x=this
return x.a.Mu(0,x.b,x.c,J.d9N(x.d,new A.cs4(d)))},
$S:247}
A.cs4.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d86.prototype={
$1(d){return this.aKV(d)},
aKV(d){var x=0,w=B.m(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.M().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cd(0),$async$$1)
case 7:s=f
r=B.P(y.N,y.c)
for(p=J.a9(s),o=y.P;p.q();){q=p.gB(p)
J.bh(r,B.a0(J.h(o.a(q),"id")),B.dOG(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bK3
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$$1,w)},
$S:1560}
A.cZW.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,x,C.acs,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.O,B.f(C.f.C(w),x,x,x,x,x,D.cbn,x,x)],v))}u.push(C.bp)
u.push(new B.ao(B.ET(D.aGd,D.co8,new A.cZT(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.O,new B.ao(B.fp(M.acU,new A.cZU(d),x),x)],v))
u.push(C.ak)
u.push(new B.ao(B.cY(C.ny,x,x,new A.cZV(d),x,x),x))
return B.bL(!0,new B.H(C.Pl,B.u(u,C.B,x,C.h,C.I),x),x,C.a5,!0)},
$S:27}
A.cZT.prototype={
$0(){return B.ag(this.a,!1).ad("done")},
$S:0}
A.cZU.prototype={
$0(){return B.ag(this.a,!1).ad("open")},
$S:0}
A.cZV.prototype={
$0(){return B.ag(this.a,!1).b9()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bo,[A.cVp,A.cVq,A.cMK,A.cMM,A.cMV,A.cMR,A.cMS,A.cMH,A.cig,A.cih,A.cs5,A.cs6,A.cs4,A.d86,A.cZW])
w(A.aTM,B.f9)
w(A.abU,B.dC)
w(A.aTL,B.dx)
x(B.bN,[A.cMW,A.cMN,A.cMO,A.cMJ,A.cMP,A.cMI,A.cMQ,A.cMT,A.cMU,A.cif,A.cie,A.cii,A.cid,A.cZT,A.cZU,A.cZV])
w(A.cML,B.cf)
w(A.aMO,B.R)
w(A.Qd,B.I)
w(A.aMP,B.a_)
w(A.aif,B.eq)})()
B.bp(b.typeUniverse,JSON.parse('{"abU":{"I":[],"e":[]},"Qd":{"I":[],"e":[]},"aTL":{"a_":["abU"]},"aMP":{"a_":["Qd"]},"aif":{"I":[],"e":[]}}'))
var y=(function rtii(){var x=B.A
return{F:x("aq<r<nN>?>"),D:x("aq<dv?>"),R:x("eH"),v:x("eQ"),Z:x("pO"),e:x("F<a4<c,CG>>"),B:x("F<dv?>"),E:x("o<ib>"),G:x("o<dv>"),s:x("o<c>"),p:x("o<e>"),r:x("a4<c,CG>"),P:x("a4<c,@>"),U:x("fc<+(c,c),c>"),w:x("dr"),N:x("c"),I:x("qp"),z:x("CF"),c:x("CG"),A:x("a2<+(c,c)>"),g:x("aMO"),q:x("de"),h:x("a4<c,@>?"),X:x("R?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aGd=new B.aU(C.cw,null,null,null,null,null)
D.aJI=new I.LD(!1,!1,null,null)
D.aJP=new B.ke(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bgu=x([D.aJP],y.p)
D.aJK=new B.UW(D.bgu,0,null)
D.aJL=new B.ke(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aJQ=new B.ke(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aJS=new E.Fz("Feito",null)
D.aJT=new E.Fz("As vossas tarefas",null)
D.aJU=new E.Fz("Pr\xf3ximas tarefas",null)
D.aK5=new B.eT("Nova",C.ep,null)
D.aKh=new B.jU("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bK3=new B.cg(C.cQ,[],B.A("cg<c,CG>"))
D.bNQ=new B.H(C.bs,C.acE,null)
D.avB=new B.Y(20,2,20,10)
D.cec=new B.z("Com base no que tens procurado.",null,C.G,null,null,null,null,null,null,null)
D.bNR=new B.H(D.avB,D.cec,null)
D.ciS=new B.z("Criadas por voc\xeas, sem limite.",null,C.G,null,null,null,null,null,null,null)
D.bOk=new B.H(C.ka,D.ciS,null)
D.crG=B.cx("aif")
D.c_F=new B.fR([D.crG],B.A("fR<kP>"))
D.cbn=new B.N(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.co8=new B.z("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cw1=new A.Qd(null)
D.cwg=new A.aif(null)
D.Bv=new A.aTM(0,"todo")
D.af2=new A.aTM(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"egg","dD_",()=>B.dM(new A.d86(),null,!1,null,null,y.r))})()};
(a=>{a["UODexqWl5lqWtd0EslIOg5GpN2c="]=a.current})($__dart_deferred_initializers__);