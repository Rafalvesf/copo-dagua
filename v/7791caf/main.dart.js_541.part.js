((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dYL(d){var x=B.et(new B.eH(new B.a5(P.Yv,new A.cTU(d),y.A),new A.cTV(),y.U))
return x},
cTU:function cTU(d){this.a=d},
cTV:function cTV(){},
dNV(){return new A.acs(null)},
aUZ:function aUZ(d,e){this.a=d
this.b=e},
acs:function acs(d){this.a=d},
aUY:function aUY(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cLs:function cLs(d){this.a=d},
cLg:function cLg(){},
cLh:function cLh(){},
cLi:function cLi(){},
cLr:function cLr(){},
cLj:function cLj(d,e){this.a=d
this.b=e},
cLk:function cLk(d){this.a=d},
cLf:function cLf(d){this.a=d},
cLl:function cLl(d){this.a=d},
cLe:function cLe(d){this.a=d},
cLm:function cLm(d,e){this.a=d
this.b=e},
cLn:function cLn(){},
cLo:function cLo(){},
cLp:function cLp(d,e){this.a=d
this.b=e},
cLq:function cLq(d,e){this.a=d
this.b=e},
cLd:function cLd(){},
aO2:function aO2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Qx:function Qx(d){this.a=d},
aO3:function aO3(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cjG:function cjG(d){this.a=d},
cjF:function cjF(d,e){this.a=d
this.b=e},
cjH:function cjH(d){this.a=d},
cjE:function cjE(d,e){this.a=d
this.b=e},
cjI:function cjI(d,e){this.a=d
this.b=e},
cjD:function cjD(d){this.a=d},
aiT:function aiT(d){this.a=d},
ctg:function ctg(){},
cth:function cth(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctf:function ctf(d){this.a=d},
dU_(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dYL(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
drg(d,e,f){var x,w=B.dp(e,0,null)
if(w.gdq(w)==="/partners"){x=w.gea().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ah("/partners",new Q.BS(x,!1),y.X)
return}B.ad(d).ah(e,null,y.X)},
RW(d,e,f){return A.e0U(d,e,f)},
e0U(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$RW=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a1(0,$.vo().gb0(),y.I)
if(!f.ax)j.P2(f.a)
q=f.r
x=q==="parceiros"&&C.f.aZ(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a1(0,$.cG(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.b_k(s,p),$async$RW)
case 11:r=h
if(d.e!=null){p=r.a
B.ad(d).ah("/chat/"+p,r,y.X)}x=1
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
return B.d(B.vf(d,e,p,null,null,null),$async$RW)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a1(0,$.dBC().gd5(),y.e),$async$RW)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dU_(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.ab5||l==null?18:19
break
case 18:x=20
return B.d(B.bN(null,new A.cYd(f,l),!1,d,!0,!1,null,y.N),$async$RW)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.FY(f.a),$async$RW)
case 24:if(d.e!=null)d.R(y.q).f.a3(B.c5(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.drg(d,l,m)
case 22:x=1
break
case 19:if(q===C.ab4)j.XX(f.a)
A.drg(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$RW,w)},
d5I:function d5I(){},
cYd:function cYd(d,e){this.a=d
this.b=e},
cYa:function cYa(d){this.a=d},
cYb:function cYb(d){this.a=d},
cYc:function cYc(d){this.a=d},
b_k(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$b_k=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.R().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").an(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).ew(0),$async$b_k)
case 3:u=g
p=J.a7(u)
t=B.a1(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pz(d,t),$async$b_k)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eO(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iG)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$b_k,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[165]
K=c[256]
L=c[180]
E=c[158]
F=c[183]
H=c[164]
M=c[348]
N=c[122]
O=c[114]
P=c[272]
Q=c[140]
I=c[85]
R=c[244]
A=a.updateHolder(c[53],A)
D=c[422]
A.aUZ.prototype={
J(){return"_TasksTab."+this.b}}
A.acs.prototype={
O(){return new A.aUY(D.Bj)}}
A.aUY.prototype={
ad(){this.aq()
B.ke(new A.cLs(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.vo(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a5<1>")
C.e.n(e,new B.a5(d,new A.cLg(),a1))
C.e.c5(e,new A.cLh())
x=f.b
w=x.length+new B.a5(d,new A.cLi(),a1).gA(0)
v=w+e.length
u=new A.cLr()
t=y.p
s=B.a([new B.u0(new A.cLj(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.FL(B.a([new F.ik("Por fazer",r===D.Bj,w,new A.cLk(h),g),new F.ik("Feito",r===D.aeF,e.length,new A.cLl(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.q3(s,g),D.aJB,r,B.LY(g,g,"O vosso plano",C.lp,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Bj){e=B.a([D.ctr,D.aJc],t)
if(x.length===0)e.push(D.aJ2)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.K)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.ab6?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.eH(k,B.aX("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aJp
s.push(new B.ki(D.aJ0,n.e,k,i,!0,new A.cLm(h,n),!1,g))}e.push(B.hg(s,0))}e.push(D.aJb)
e.push(D.bNc)
x=B.a([],t)
if(!new B.a5(d,new A.cLn(),a1).gW(0).q())x.push(D.aJ3)
else for(d=C.e.gW(d),a0=new B.eC(d,new A.cLo(),a0.i("eC<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.ki(new I.LX(!1,!1,new A.cLp(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hg(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aJ8)
else for(o=0;o<e.length;e.length===a0||(0,B.K)(e),++o){n=e[o]
d.push(new B.ki(R.Rp,n.e,new A.cLq(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aJa,B.hg(d,0)],t))}return B.cv(g,C.cE,B.jX(D.bZe,40,q,g,!0,!1),!0,g)},
Ms(d,e){return this.boC(d,e)},
boC(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Ms=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bN(null,new A.cLd(),!1,d,!0,!0,null,y.g),$async$Ms)
case 3:q=g
if(q==null){x=1
break}u=e.a1(0,$.vo().gb0(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.NS(q.d,s,r,t),$async$Ms)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Ms,w)}}
A.aO2.prototype={}
A.Qx.prototype={
O(){var x=$.ab()
return new A.aO3(new B.aL(C.at,x),new B.aL(C.at,x))}}
A.aO3.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aN(d,w,y.w).w
return B.e2(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a0,H.At(x.d,x.w,"T\xedtulo"),C.V,H.At(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.dhx("Prazo (opcional)",new A.cjG(x),x.f),C.aE,new O.a3z(x.r,new A.cjH(x),w),C.a0,new B.hi("Adicionar",new A.cjI(x,d),!1,w)],y.p),C.B,C.h,C.I),C.x,w,new B.a0(20,20,20,v.f.d+20),w,C.ax)}}
A.aiT.prototype={
MF(d,e,f,g){return this.bfo(0,e,f,g)},
bfo(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$MF=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d6_(g.a)
x=3
return B.d(f.a1(0,$.vl().$1(g.a).gd5(),y.B),$async$MF)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Wi(e,u,!1),$async$MF)
case 4:case 1:return B.l(v,w)}})
return B.m($async$MF,w)},
bb(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cF($.cG(),new A.ctg(),y.v,r),r)
r=e.F($.d71().$1(new B.a_X(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dN(x))return C.aa
r=B.a([],y.G)
for(w=J.c4(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.vl().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.M(C.DF,B.w(B.a([D.bMN,D.bMO,G.d9J(K.yD,s,v,s,new A.cth(this,d,e,x),r,C.v)],y.p),C.B,C.h,C.i),s)}}
var z=a.updateTypes(["Qx(L)","A(o0)"])
A.cTU.prototype={
$1(d){return d.a===this.a},
$S:97}
A.cTV.prototype={
$1(d){return d.b},
$S:1596}
A.cLs.prototype={
$0(){return this.a.gP().a1(0,$.vo().gb0(),y.I).mb()},
$S:1}
A.cLg.prototype={
$1(d){return d.x===C.JF},
$S:101}
A.cLh.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bq(0,x==null?d.ch:x)},
$S:321}
A.cLi.prototype={
$1(d){return d.x===C.lI},
$S:101}
A.cLr.prototype={
$1(d){return C.f.aQ(C.l.k(B.aw(d)),2,"0")+"/"+C.f.aQ(C.l.k(B.aj(d)),2,"0")},
$S:205}
A.cLj.prototype={
$0(){var x=this.a
return x.Ms(this.b,x.gP())},
$S:0}
A.cLk.prototype={
$0(){var x=this.a
return x.p(new A.cLf(x))},
$S:0}
A.cLf.prototype={
$0(){return this.a.w=D.Bj},
$S:0}
A.cLl.prototype={
$0(){var x=this.a
return x.p(new A.cLe(x))},
$S:0}
A.cLe.prototype={
$0(){return this.a.w=D.aeF},
$S:0}
A.cLm.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.RW(w,x.gP(),this.b)},
$S:0}
A.cLn.prototype={
$1(d){return d.x===C.lI},
$S:101}
A.cLo.prototype={
$1(d){return d.x===C.lI},
$S:101}
A.cLp.prototype={
$0(){return this.a.gP().a1(0,$.vo().gb0(),y.I).FY(this.b.a)},
$S:0}
A.cLq.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cLd.prototype={
$1(d){return D.ctc},
$S:z+0}
A.cjG.prototype={
$1(d){var x=this.a
return x.p(new A.cjF(x,d))},
$S:511}
A.cjF.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cjH.prototype={
$1(d){var x=this.a
return x.p(new A.cjE(x,d))},
$S:82}
A.cjE.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cjI.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cjD(u))
if(u.w!=null)return
x=B.ak(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.al(new A.aO2(w,v,u.f,u.r))},
$S:0}
A.cjD.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ctg.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:45}
A.cth.prototype={
$1(d){var x=this
return x.a.MF(0,x.b,x.c,J.d7t(x.d,new A.ctf(d)))},
$S:279}
A.ctf.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d5I.prototype={
$1(d){return this.aKO(d)},
aKO(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cH(0),$async$$1)
case 7:s=f
r=B.H(y.N,y.c)
for(p=J.ah(s),o=y.P;p.q();){q=p.gD(p)
J.b5(r,B.a1(J.i(o.a(q),"id")),B.dNU(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bJ8
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1597}
A.cYd.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.ac9,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.N,B.f(C.f.B(w),x,x,x,x,D.c9C,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.F6(D.aFK,D.clf,new A.cYa(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.N,new B.ap(B.hu(M.acz,new A.cYb(d),x),x)],v))
u.push(C.ao)
u.push(new B.ap(B.d_(C.nq,x,x,new A.cYc(d),x,x),x))
return B.bK(!0,new B.M(C.P9,B.w(u,C.B,C.h,C.I),x),x,C.a4,!0)},
$S:31}
A.cYa.prototype={
$0(){return B.ak(this.a,!1).al("done")},
$S:0}
A.cYb.prototype={
$0(){return B.ak(this.a,!1).al("open")},
$S:0}
A.cYc.prototype={
$0(){return B.ak(this.a,!1).bm()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cTU,A.cTV,A.cLg,A.cLi,A.cLr,A.cLn,A.cLo,A.cLd,A.cjG,A.cjH,A.ctg,A.cth,A.ctf,A.d5I,A.cYd])
w(A.aUZ,B.fi)
w(A.acs,B.dD)
w(A.aUY,B.dx)
x(B.bQ,[A.cLs,A.cLj,A.cLk,A.cLf,A.cLl,A.cLe,A.cLm,A.cLp,A.cLq,A.cjF,A.cjE,A.cjI,A.cjD,A.cYa,A.cYb,A.cYc])
w(A.cLh,B.cs)
w(A.aO2,B.O)
w(A.Qx,B.I)
w(A.aO3,B.Y)
w(A.aiT,B.eF)})()
B.bB(b.typeUniverse,JSON.parse('{"acs":{"I":[],"e":[],"h":[]},"Qx":{"I":[],"e":[],"h":[]},"aUY":{"Y":["acs"]},"aO3":{"Y":["Qx"]},"aiT":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("av<t<o0>?>"),D:x("av<dz?>"),R:x("eO"),v:x("eQ"),Z:x("pQ"),e:x("F<a3<c,CJ>>"),B:x("F<dz?>"),E:x("r<ik>"),G:x("r<dz>"),s:x("r<c>"),p:x("r<e>"),r:x("a3<c,CJ>"),P:x("a3<c,@>"),U:x("eH<+(c,c),c>"),w:x("dJ"),N:x("c"),I:x("qr"),z:x("CI"),c:x("CJ"),A:x("a5<+(c,c)>"),g:x("aO2"),q:x("dm"),h:x("a3<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aFK=new B.b0(C.cx,null,null,null,null,null)
D.aJ0=new I.LX(!1,!1,null,null)
D.aJ7=new B.ki(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bfP=x([D.aJ7],y.p)
D.aJ2=new B.Vi(D.bfP,0,null)
D.aJ3=new B.ki(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aJ8=new B.ki(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aJa=new E.FM("Feito",null)
D.aJb=new E.FM("As vossas tarefas",null)
D.aJc=new E.FM("Pr\xf3ximas tarefas",null)
D.aJp=new B.eL("Nova",C.e2,null)
D.aJB=new B.jy("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bJ8=new B.c8(C.cA,[],B.B("c8<c,CJ>"))
D.bMN=new B.M(C.bL,C.acj,null)
D.ave=new B.a0(20,2,20,10)
D.cco=new B.D("Com base no que tens procurado.",null,C.K,null,null,null,null,null,null,null)
D.bMO=new B.M(D.ave,D.cco,null)
D.cgC=new B.D("Criadas por voc\xeas, sem limite.",null,C.K,null,null,null,null,null,null,null)
D.bNc=new B.M(C.kZ,D.cgC,null)
D.coK=B.cf("aiT")
D.bZe=new B.fm([D.coK],B.B("fm<lj>"))
D.c9C=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.clf=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.ctc=new A.Qx(null)
D.ctr=new A.aiT(null)
D.Bj=new A.aUZ(0,"todo")
D.aeF=new A.aUZ(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eg9","dBC",()=>B.es(new A.d5I(),null,!1,null,null,y.r))})()};
(a=>{a["6bjAqIzJ4nA1GgGwQsKksU4i1d0="]=a.current})($__dart_deferred_initializers__);