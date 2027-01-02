((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dYO(d){var x=B.et(new B.eH(new B.a5(P.Yv,new A.cTW(d),y.A),new A.cTX(),y.U))
return x},
cTW:function cTW(d){this.a=d},
cTX:function cTX(){},
dNX(){return new A.acs(null)},
aV_:function aV_(d,e){this.a=d
this.b=e},
acs:function acs(d){this.a=d},
aUZ:function aUZ(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cLt:function cLt(d){this.a=d},
cLh:function cLh(){},
cLi:function cLi(){},
cLj:function cLj(){},
cLs:function cLs(){},
cLk:function cLk(d,e){this.a=d
this.b=e},
cLl:function cLl(d){this.a=d},
cLg:function cLg(d){this.a=d},
cLm:function cLm(d){this.a=d},
cLf:function cLf(d){this.a=d},
cLn:function cLn(d,e){this.a=d
this.b=e},
cLo:function cLo(){},
cLp:function cLp(){},
cLq:function cLq(d,e){this.a=d
this.b=e},
cLr:function cLr(d,e){this.a=d
this.b=e},
cLe:function cLe(){},
aO3:function aO3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Qx:function Qx(d){this.a=d},
aO4:function aO4(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cjH:function cjH(d){this.a=d},
cjG:function cjG(d,e){this.a=d
this.b=e},
cjI:function cjI(d){this.a=d},
cjF:function cjF(d,e){this.a=d
this.b=e},
cjJ:function cjJ(d,e){this.a=d
this.b=e},
cjE:function cjE(d){this.a=d},
aiT:function aiT(d){this.a=d},
cth:function cth(){},
cti:function cti(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctg:function ctg(d){this.a=d},
dU1(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dYO(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
drj(d,e,f){var x,w=B.dp(e,0,null)
if(w.gdq(w)==="/partners"){x=w.gea().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ah("/partners",new Q.BS(x,!1),y.X)
return}B.ad(d).ah(e,null,y.X)},
RW(d,e,f){return A.e0X(d,e,f)},
e0X(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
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
return B.d(A.b_l(s,p),$async$RW)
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
return B.d(e.a1(0,$.dBE().gd5(),y.e),$async$RW)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dU1(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.ab5||l==null?18:19
break
case 18:x=20
return B.d(B.bN(null,new A.cYf(f,l),!1,d,!0,!1,null,y.N),$async$RW)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.FY(f.a),$async$RW)
case 24:if(d.e!=null)d.R(y.q).f.a3(B.c5(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.drj(d,l,m)
case 22:x=1
break
case 19:if(q===C.ab4)j.XX(f.a)
A.drj(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$RW,w)},
d5K:function d5K(){},
cYf:function cYf(d,e){this.a=d
this.b=e},
cYc:function cYc(d){this.a=d},
cYd:function cYd(d){this.a=d},
cYe:function cYe(d){this.a=d},
b_l(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$b_l=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.R().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").al(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).ew(0),$async$b_l)
case 3:u=g
p=J.a7(u)
t=B.a1(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pz(d,t),$async$b_l)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eO(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iG)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$b_l,w)}},D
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
A.aV_.prototype={
J(){return"_TasksTab."+this.b}}
A.acs.prototype={
O(){return new A.aUZ(D.Bk)}}
A.aUZ.prototype={
ad(){this.aq()
B.ke(new A.cLt(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.vo(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a5<1>")
C.e.n(e,new B.a5(d,new A.cLh(),a1))
C.e.c5(e,new A.cLi())
x=f.b
w=x.length+new B.a5(d,new A.cLj(),a1).gA(0)
v=w+e.length
u=new A.cLs()
t=y.p
s=B.a([new B.u0(new A.cLk(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.FL(B.a([new F.ik("Por fazer",r===D.Bk,w,new A.cLl(h),g),new F.ik("Feito",r===D.aeF,e.length,new A.cLm(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.q3(s,g),D.aJC,r,B.LY(g,g,"O vosso plano",C.lp,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Bk){e=B.a([D.cts,D.aJd],t)
if(x.length===0)e.push(D.aJ3)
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
k=k.length===0?g:C.e.a_(k,", ")
i=n.ax?g:D.aJq
s.push(new B.ki(D.aJ1,n.e,k,i,!0,new A.cLn(h,n),!1,g))}e.push(B.hg(s,0))}e.push(D.aJc)
e.push(D.bNd)
x=B.a([],t)
if(!new B.a5(d,new A.cLo(),a1).gW(0).q())x.push(D.aJ4)
else for(d=C.e.gW(d),a0=new B.eC(d,new A.cLp(),a0.i("eC<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.ki(new I.LX(!1,!1,new A.cLq(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hg(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aJ9)
else for(o=0;o<e.length;e.length===a0||(0,B.K)(e),++o){n=e[o]
d.push(new B.ki(R.Rp,n.e,new A.cLr(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aJb,B.hg(d,0)],t))}return B.cv(g,C.cF,B.jX(D.bZf,40,q,g,!0,!1),!0,g)},
Ms(d,e){return this.boC(d,e)},
boC(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Ms=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bN(null,new A.cLe(),!1,d,!0,!0,null,y.g),$async$Ms)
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
A.aO3.prototype={}
A.Qx.prototype={
O(){var x=$.ab()
return new A.aO4(new B.aL(C.at,x),new B.aL(C.at,x))}}
A.aO4.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aN(d,w,y.w).w
return B.e3(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a0,H.At(x.d,x.w,"T\xedtulo"),C.V,H.At(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.dhA("Prazo (opcional)",new A.cjH(x),x.f),C.aE,new O.a3z(x.r,new A.cjI(x),w),C.a0,new B.hi("Adicionar",new A.cjJ(x,d),!1,w)],y.p),C.B,C.h,C.I),C.x,w,new B.a0(20,20,20,v.f.d+20),w,C.ax)}}
A.aiT.prototype={
MF(d,e,f,g){return this.bfo(0,e,f,g)},
bfo(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$MF=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d61(g.a)
x=3
return B.d(f.a1(0,$.vl().$1(g.a).gd5(),y.B),$async$MF)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Wi(e,u,!1),$async$MF)
case 4:case 1:return B.l(v,w)}})
return B.m($async$MF,w)},
bb(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cF($.cG(),new A.cth(),y.v,r),r)
r=e.F($.d73().$1(new B.a_X(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dN(x))return C.aa
r=B.a([],y.G)
for(w=J.c4(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.vl().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.M(C.DG,B.w(B.a([D.bMO,D.bMP,G.d9L(K.yE,s,v,s,new A.cti(this,d,e,x),r,C.v)],y.p),C.B,C.h,C.i),s)}}
var z=a.updateTypes(["Qx(L)","A(o0)"])
A.cTW.prototype={
$1(d){return d.a===this.a},
$S:97}
A.cTX.prototype={
$1(d){return d.b},
$S:1596}
A.cLt.prototype={
$0(){return this.a.gP().a1(0,$.vo().gb0(),y.I).mb()},
$S:1}
A.cLh.prototype={
$1(d){return d.x===C.JF},
$S:101}
A.cLi.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bk(0,x==null?d.ch:x)},
$S:321}
A.cLj.prototype={
$1(d){return d.x===C.lI},
$S:101}
A.cLs.prototype={
$1(d){return C.f.aQ(C.l.k(B.aw(d)),2,"0")+"/"+C.f.aQ(C.l.k(B.aj(d)),2,"0")},
$S:205}
A.cLk.prototype={
$0(){var x=this.a
return x.Ms(this.b,x.gP())},
$S:0}
A.cLl.prototype={
$0(){var x=this.a
return x.p(new A.cLg(x))},
$S:0}
A.cLg.prototype={
$0(){return this.a.w=D.Bk},
$S:0}
A.cLm.prototype={
$0(){var x=this.a
return x.p(new A.cLf(x))},
$S:0}
A.cLf.prototype={
$0(){return this.a.w=D.aeF},
$S:0}
A.cLn.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.RW(w,x.gP(),this.b)},
$S:0}
A.cLo.prototype={
$1(d){return d.x===C.lI},
$S:101}
A.cLp.prototype={
$1(d){return d.x===C.lI},
$S:101}
A.cLq.prototype={
$0(){return this.a.gP().a1(0,$.vo().gb0(),y.I).FY(this.b.a)},
$S:0}
A.cLr.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cLe.prototype={
$1(d){return D.ctd},
$S:z+0}
A.cjH.prototype={
$1(d){var x=this.a
return x.p(new A.cjG(x,d))},
$S:511}
A.cjG.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cjI.prototype={
$1(d){var x=this.a
return x.p(new A.cjF(x,d))},
$S:82}
A.cjF.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cjJ.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cjE(u))
if(u.w!=null)return
x=B.ak(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.am(new A.aO3(w,v,u.f,u.r))},
$S:0}
A.cjE.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cth.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:45}
A.cti.prototype={
$1(d){var x=this
return x.a.MF(0,x.b,x.c,J.d7v(x.d,new A.ctg(d)))},
$S:279}
A.ctg.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d5K.prototype={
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
J.b3(r,B.a1(J.i(o.a(q),"id")),B.dNW(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bJ9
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
A.cYf.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.ac9,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.N,B.f(C.f.B(w),x,x,x,x,D.c9D,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.F6(D.aFL,D.clg,new A.cYc(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.N,new B.ap(B.hu(M.acz,new A.cYd(d),x),x)],v))
u.push(C.ao)
u.push(new B.ap(B.d_(C.nr,x,x,new A.cYe(d),x,x),x))
return B.bK(!0,new B.M(C.P9,B.w(u,C.B,C.h,C.I),x),x,C.a4,!0)},
$S:31}
A.cYc.prototype={
$0(){return B.ak(this.a,!1).am("done")},
$S:0}
A.cYd.prototype={
$0(){return B.ak(this.a,!1).am("open")},
$S:0}
A.cYe.prototype={
$0(){return B.ak(this.a,!1).bn()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cTW,A.cTX,A.cLh,A.cLj,A.cLs,A.cLo,A.cLp,A.cLe,A.cjH,A.cjI,A.cth,A.cti,A.ctg,A.d5K,A.cYf])
w(A.aV_,B.fi)
w(A.acs,B.dD)
w(A.aUZ,B.dx)
x(B.bQ,[A.cLt,A.cLk,A.cLl,A.cLg,A.cLm,A.cLf,A.cLn,A.cLq,A.cLr,A.cjG,A.cjF,A.cjJ,A.cjE,A.cYc,A.cYd,A.cYe])
w(A.cLi,B.cs)
w(A.aO3,B.O)
w(A.Qx,B.I)
w(A.aO4,B.Y)
w(A.aiT,B.eF)})()
B.bB(b.typeUniverse,JSON.parse('{"acs":{"I":[],"e":[],"h":[]},"Qx":{"I":[],"e":[],"h":[]},"aUZ":{"Y":["acs"]},"aO4":{"Y":["Qx"]},"aiT":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("av<t<o0>?>"),D:x("av<dz?>"),R:x("eO"),v:x("eQ"),Z:x("pQ"),e:x("F<a3<c,CJ>>"),B:x("F<dz?>"),E:x("r<ik>"),G:x("r<dz>"),s:x("r<c>"),p:x("r<e>"),r:x("a3<c,CJ>"),P:x("a3<c,@>"),U:x("eH<+(c,c),c>"),w:x("dJ"),N:x("c"),I:x("qs"),z:x("CI"),c:x("CJ"),A:x("a5<+(c,c)>"),g:x("aO3"),q:x("dm"),h:x("a3<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aFL=new B.b_(C.cx,null,null,null,null,null)
D.aJ1=new I.LX(!1,!1,null,null)
D.aJ8=new B.ki(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bfQ=x([D.aJ8],y.p)
D.aJ3=new B.Vi(D.bfQ,0,null)
D.aJ4=new B.ki(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aJ9=new B.ki(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aJb=new E.FM("Feito",null)
D.aJc=new E.FM("As vossas tarefas",null)
D.aJd=new E.FM("Pr\xf3ximas tarefas",null)
D.aJq=new B.eL("Nova",C.e2,null)
D.aJC=new B.jy("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bJ9=new B.c8(C.cA,[],B.B("c8<c,CJ>"))
D.bMO=new B.M(C.bL,C.acj,null)
D.ave=new B.a0(20,2,20,10)
D.ccp=new B.D("Com base no que tens procurado.",null,C.K,null,null,null,null,null,null,null)
D.bMP=new B.M(D.ave,D.ccp,null)
D.cgD=new B.D("Criadas por voc\xeas, sem limite.",null,C.K,null,null,null,null,null,null,null)
D.bNd=new B.M(C.kZ,D.cgD,null)
D.coL=B.cf("aiT")
D.bZf=new B.fm([D.coL],B.B("fm<lj>"))
D.c9D=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.clg=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.ctd=new A.Qx(null)
D.cts=new A.aiT(null)
D.Bk=new A.aV_(0,"todo")
D.aeF=new A.aV_(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"egc","dBE",()=>B.es(new A.d5K(),null,!1,null,null,y.r))})()};
(a=>{a["kQWGPjrgqR+vHiDXh8S7HlfPZZU="]=a.current})($__dart_deferred_initializers__);