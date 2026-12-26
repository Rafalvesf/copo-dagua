((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dKH(d){var x=B.f9(new B.eA(new B.a7(Q.WS,new A.cIB(d),y.A),new A.cIC(),y.U))
return x},
cIB:function cIB(d){this.a=d},
cIC:function cIC(){},
dAe(){return new A.aan(null)},
aR9:function aR9(d,e){this.a=d
this.b=e},
aan:function aan(d){this.a=d},
aR8:function aR8(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cAx:function cAx(d){this.a=d},
cAl:function cAl(){},
cAm:function cAm(){},
cAn:function cAn(){},
cAw:function cAw(){},
cAo:function cAo(d,e){this.a=d
this.b=e},
cAp:function cAp(d){this.a=d},
cAk:function cAk(d){this.a=d},
cAq:function cAq(d){this.a=d},
cAj:function cAj(d){this.a=d},
cAr:function cAr(d,e){this.a=d
this.b=e},
cAs:function cAs(){},
cAt:function cAt(){},
cAu:function cAu(d,e){this.a=d
this.b=e},
cAv:function cAv(d,e){this.a=d
this.b=e},
cAi:function cAi(){},
aKr:function aKr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ph:function Ph(d){this.a=d},
aKs:function aKs(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ccz:function ccz(d){this.a=d},
ccy:function ccy(d,e){this.a=d
this.b=e},
ccA:function ccA(d){this.a=d},
ccx:function ccx(d,e){this.a=d
this.b=e},
ccB:function ccB(d,e){this.a=d
this.b=e},
ccw:function ccw(d){this.a=d},
agh:function agh(d){this.a=d},
cku:function cku(){},
ckv:function ckv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ckt:function ckt(d){this.a=d},
dG9(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dKH(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
den(d,e,f){var x,w=B.dz(e,0,null)
if(w.gdd(w)==="/partners"){x=w.gem().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ag("/partners",new N.LG(x,!1),y.X)
return}B.ae(d).ag(e,null,y.X)},
Qz(d,e,f){return A.dNz(d,e,f)},
dNz(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qz=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.zj().gb2(),y.I)
if(!f.ax)j.NB(f.a)
q=f.r
x=q==="parceiros"&&C.f.b1(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a0(0,$.cq(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aWg(s,p),$async$Qz)
case 11:r=h
if(d.e!=null){p=r.a
B.ae(d).ag("/chat/"+p,r,y.X)}x=1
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
return B.d(B.rE(d,e,p,null,null,null),$async$Qz)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.doc().gdO(),y.e),$async$Qz)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dG9(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9r||l==null?18:19
break
case 18:x=20
return B.d(B.bP(null,new A.cMz(f,l),!1,d,!0,!1,null,y.N),$async$Qz)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.ES(f.a),$async$Qz)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c7(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.S,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.den(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9q)j.Wm(f.a)
A.den(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qz,w)},
cUs:function cUs(){},
cMz:function cMz(d,e){this.a=d
this.b=e},
cMw:function cMw(d){this.a=d},
cMx:function cMx(d){this.a=d},
cMy:function cMy(d){this.a=d},
aWg(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWg=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").al(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e7(0),$async$aWg)
case 3:u=g
p=J.a6(u)
t=B.Y(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.qc(d,t),$async$aWg)
case 4:r=g
p=s==null
q=B.w(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eC(r,q,t,B.w(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.j6)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWg,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[164]
E=c[148]
K=c[181]
G=c[157]
L=c[338]
M=c[123]
N=c[135]
H=c[85]
O=c[244]
A=a.updateHolder(c[52],A)
D=c[408]
P=c[78]
Q=c[409]
A.aR9.prototype={
I(){return"_TasksTab."+this.b}}
A.aan.prototype={
P(){return new A.aR8(D.An)}}
A.aR8.prototype={
ae(){this.ar()
B.jJ(new A.cAx(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().G($.zj(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cAl(),a1))
C.e.cA(e,new A.cAm())
x=f.b
w=x.length+new B.a7(d,new A.cAn(),a1).gA(0)
v=w+e.length
u=new A.cAw()
t=y.p
s=B.a([new B.qN(new A.cAo(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.es("Por fazer",r===D.An,w,new A.cAp(h),g),new B.es("Feito",r===D.ad1,e.length,new A.cAq(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pu(s,g),D.aHM,new K.md(r,16,!1,g),B.vj(g,g,"O vosso plano",C.hN,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.An){e=B.a([D.coo,D.aHm],t)
if(x.length===0)e.push(D.aHc)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9s?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.eC(k,B.aT("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aHA
s.push(new B.ip(D.aHa,n.e,k,i,!0,new A.cAr(h,n),!1,g))}e.push(B.eR(s,0))}e.push(D.aHl)
e.push(D.bKY)
x=B.a([],t)
if(!new B.a7(d,new A.cAs(),a1).gW(0).q())x.push(D.aHd)
else for(d=C.e.gW(d),a0=new B.fm(d,new A.cAt(),a0.i("fm<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.ip(new H.KG(!1,!1,new A.cAu(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eR(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHi)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.ip(O.PS,n.e,new A.cAv(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHk,B.eR(d,0)],t))}return B.cN(g,C.cR,B.nP(D.bW6,40,q,g,!0,!1),!0,g)},
L2(d,e){return this.bj0(d,e)},
bj0(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L2=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bP(null,new A.cAi(),!1,d,!0,!0,null,y.g),$async$L2)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.zj().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mn(q.d,s,r,t),$async$L2)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L2,w)}}
A.aKr.prototype={}
A.Ph.prototype={
P(){var x=$.ab()
return new A.aKs(new B.aH(C.ap,x),new B.aH(C.ap,x))}}
A.aKs.prototype={
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aS(d,w,y.w).w
return B.dW(B.x(B.a([B.h("Nova tarefa",w,w,w,w,B.aA(d).ok.r,w,w),C.a0,G.zt(x.d,x.w,"T\xedtulo"),C.U,G.zt(x.e,w,"Descri\xe7\xe3o (opcional)"),C.U,M.d4L("Prazo (opcional)",new A.ccz(x),x.f),C.aE,new P.a1Q(x.r,new A.ccA(x),w),C.a0,new B.h_("Adicionar",new A.ccB(x,d),!1,w)],y.p),C.E,C.h,C.J),C.x,w,new B.a1(20,20,20,v.f.d+20),w,C.au)}}
A.agh.prototype={
Ld(d,e,f,g){return this.ba3(0,e,f,g)},
ba3(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Ld=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cUJ(g.a)
x=3
return B.d(f.a0(0,$.wG().$1(g.a).gdO(),y.B),$async$Ld)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UJ(e,u,!1),$async$Ld)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Ld,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cB($.cq(),new A.cku(),y.v,s),s)
s=e.G($.cVD().$1(new B.Zp(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dF(x))return C.a7
s=B.a([],y.G)
for(w=J.c9(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wG().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.Q(C.CO,B.x(B.a([D.bKy,D.bKz,new F.LC(s,new A.ckv(this,d,e,x),v,null)],y.p),C.E,C.h,C.l),null)}}
var z=a.updateTypes(["Ph(M)","~(dJ)","C(nG)"])
A.cIB.prototype={
$1(d){return d.a===this.a},
$S:479}
A.cIC.prototype={
$1(d){return d.b},
$S:1533}
A.cAx.prototype={
$0(){return this.a.gS().a0(0,$.zj().gb2(),y.I).nA()},
$S:1}
A.cAl.prototype={
$1(d){return d.x===C.Ih},
$S:97}
A.cAm.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:307}
A.cAn.prototype={
$1(d){return d.x===C.l1},
$S:97}
A.cAw.prototype={
$1(d){return C.f.aO(C.j.k(B.av(d)),2,"0")+"/"+C.f.aO(C.j.k(B.ao(d)),2,"0")},
$S:154}
A.cAo.prototype={
$0(){var x=this.a
return x.L2(this.b,x.gS())},
$S:0}
A.cAp.prototype={
$0(){var x=this.a
return x.p(new A.cAk(x))},
$S:0}
A.cAk.prototype={
$0(){return this.a.w=D.An},
$S:0}
A.cAq.prototype={
$0(){var x=this.a
return x.p(new A.cAj(x))},
$S:0}
A.cAj.prototype={
$0(){return this.a.w=D.ad1},
$S:0}
A.cAr.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qz(w,x.gS(),this.b)},
$S:0}
A.cAs.prototype={
$1(d){return d.x===C.l1},
$S:97}
A.cAt.prototype={
$1(d){return d.x===C.l1},
$S:97}
A.cAu.prototype={
$0(){return this.a.gS().a0(0,$.zj().gb2(),y.I).ES(this.b.a)},
$S:0}
A.cAv.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cAi.prototype={
$1(d){return D.co8},
$S:z+0}
A.ccz.prototype={
$1(d){var x=this.a
return x.p(new A.ccy(x,d))},
$S:514}
A.ccy.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccA.prototype={
$1(d){var x=this.a
return x.p(new A.ccx(x,d))},
$S:105}
A.ccx.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccB.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccw(u))
if(u.w!=null)return
x=B.ap(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ao(new A.aKr(w,v,u.f,u.r))},
$S:0}
A.ccw.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cku.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:38}
A.ckv.prototype={
$1(d){var x=this
return x.a.Ld(0,x.b,x.c,J.cW4(x.d,new A.ckt(d)))},
$S:z+1}
A.ckt.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cUs.prototype={
$1(d){return this.aHd(d)},
aHd(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").ct(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.an(s),o=y.P;p.q();){q=p.gD(p)
J.b6(r,B.Y(J.i(o.a(q),"id")),B.dAd(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGU
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1534}
A.cMz.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaB,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c5J,x,x)],v))}u.push(C.bU)
u.push(new B.am(B.A_(D.aE2,D.cgL,new A.cMw(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.am(B.hu(L.ab0,new A.cMx(d),x),x)],v))
u.push(C.av)
u.push(new B.am(B.cR(C.mB,x,x,new A.cMy(d),x,x),x))
return B.bF(!0,new B.Q(C.Nv,B.x(u,C.E,C.h,C.J),x),x,C.Z,!0)},
$S:31}
A.cMw.prototype={
$0(){return B.ap(this.a,!1).ao("done")},
$S:0}
A.cMx.prototype={
$0(){return B.ap(this.a,!1).ao("open")},
$S:0}
A.cMy.prototype={
$0(){return B.ap(this.a,!1).bz()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.cIB,A.cIC,A.cAl,A.cAn,A.cAw,A.cAs,A.cAt,A.cAi,A.ccz,A.ccA,A.cku,A.ckv,A.ckt,A.cUs,A.cMz])
w(A.aR9,B.fn)
w(A.aan,B.dG)
w(A.aR8,B.dB)
x(B.bQ,[A.cAx,A.cAo,A.cAp,A.cAk,A.cAq,A.cAj,A.cAr,A.cAu,A.cAv,A.ccy,A.ccx,A.ccB,A.ccw,A.cMw,A.cMx,A.cMy])
w(A.cAm,B.cJ)
w(A.aKr,B.N)
w(A.Ph,B.H)
w(A.aKs,B.a_)
w(A.agh,B.eQ)})()
B.bD(b.typeUniverse,JSON.parse('{"aan":{"H":[],"e":[],"f":[]},"Ph":{"H":[],"e":[],"f":[]},"aR8":{"a_":["aan"]},"aKs":{"a_":["Ph"]},"agh":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("ax<t<nG>?>"),D:x("ax<dJ?>"),R:x("eC"),v:x("ez"),Z:x("pk"),e:x("D<a4<c,BD>>"),B:x("D<dJ?>"),E:x("r<es>"),G:x("r<dJ>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BD>"),P:x("a4<c,@>"),U:x("eA<+(c,c),c>"),w:x("dT"),N:x("c"),I:x("u1"),z:x("BC"),c:x("BD"),A:x("a7<+(c,c)>"),g:x("aKr"),q:x("dk"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aE2=new B.b3(C.cN,null,null,null,null,null)
D.aHa=new H.KG(!1,!1,null,null)
D.aHh=new B.ip(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdL=x([D.aHh],y.p)
D.aHc=new B.TR(D.bdL,0,null)
D.aHd=new B.ip(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHi=new B.ip(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHk=new E.EE("Feito",null)
D.aHl=new E.EE("As vossas tarefas",null)
D.aHm=new E.EE("Pr\xf3ximas tarefas",null)
D.aHA=new B.dV("Nova",C.cP,null)
D.aHM=new B.li("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGU=new B.ca(C.cI,[],B.B("ca<c,BD>"))
D.cbn=new B.E("Sugest\xf5es para ti",null,C.b6,null,null,null,null,null,null,null)
D.bKy=new B.Q(C.bs,D.cbn,null)
D.atw=new B.a1(20,2,20,10)
D.c8q=new B.E("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKz=new B.Q(D.atw,D.c8q,null)
D.ccm=new B.E("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKY=new B.Q(C.kB,D.ccm,null)
D.ck7=B.cb("agh")
D.bW6=new B.fg([D.ck7],B.B("fg<kZ>"))
D.c5J=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgL=new B.E("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.co8=new A.Ph(null)
D.coo=new A.agh(null)
D.An=new A.aR9(0,"todo")
D.ad1=new A.aR9(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1b","doc",()=>B.ew(new A.cUs(),null,!1,null,null,y.r))})()};
(a=>{a["FCgRiaa37fTGAdmcn1Qb3l2XyHs="]=a.current})($__dart_deferred_initializers__);