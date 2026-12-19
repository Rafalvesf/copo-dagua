((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dKk(d){var x=B.f9(new B.eA(new B.a7(Q.WM,new A.cIl(d),y.A),new A.cIm(),y.U))
return x},
cIl:function cIl(d){this.a=d},
cIm:function cIm(){},
dzT(){return new A.aai(null)},
aR2:function aR2(d,e){this.a=d
this.b=e},
aai:function aai(d){this.a=d},
aR1:function aR1(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cAh:function cAh(d){this.a=d},
cA5:function cA5(){},
cA6:function cA6(){},
cA7:function cA7(){},
cAg:function cAg(){},
cA8:function cA8(d,e){this.a=d
this.b=e},
cA9:function cA9(d){this.a=d},
cA4:function cA4(d){this.a=d},
cAa:function cAa(d){this.a=d},
cA3:function cA3(d){this.a=d},
cAb:function cAb(d,e){this.a=d
this.b=e},
cAc:function cAc(){},
cAd:function cAd(){},
cAe:function cAe(d,e){this.a=d
this.b=e},
cAf:function cAf(d,e){this.a=d
this.b=e},
cA2:function cA2(){},
aKl:function aKl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pe:function Pe(d){this.a=d},
aKm:function aKm(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cck:function cck(d){this.a=d},
ccj:function ccj(d,e){this.a=d
this.b=e},
ccl:function ccl(d){this.a=d},
cci:function cci(d,e){this.a=d
this.b=e},
ccm:function ccm(d,e){this.a=d
this.b=e},
cch:function cch(d){this.a=d},
agd:function agd(d){this.a=d},
cke:function cke(){},
ckf:function ckf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ckd:function ckd(d){this.a=d},
dFN(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dKk(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
de2(d,e,f){var x,w=B.dy(e,0,null)
if(w.gdd(w)==="/partners"){x=w.gem().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ag("/partners",new N.LD(x,!1),y.X)
return}B.ae(d).ag(e,null,y.X)},
Qy(d,e,f){return A.dNc(d,e,f)},
dNc(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qy=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.zh().gb2(),y.I)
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
return B.d(A.aW8(s,p),$async$Qy)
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
return B.d(B.rD(d,e,p,null,null,null),$async$Qy)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.dnR().gdO(),y.e),$async$Qy)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFN(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9k||l==null?18:19
break
case 18:x=20
return B.d(B.bP(null,new A.cMi(f,l),!1,d,!0,!1,null,y.N),$async$Qy)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.ES(f.a),$async$Qy)
case 24:if(d.e!=null)d.O(y.q).f.a4(B.c7(null,null,null,null,null,C.y,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.de2(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9j)j.Wk(f.a)
A.de2(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qy,w)},
cUa:function cUa(){},
cMi:function cMi(d,e){this.a=d
this.b=e},
cMf:function cMf(d){this.a=d},
cMg:function cMg(d){this.a=d},
cMh:function cMh(d){this.a=d},
aW8(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aW8=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").al(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e7(0),$async$aW8)
case 3:u=g
p=J.a6(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.qb(d,t),$async$aW8)
case 4:r=g
p=s==null
q=B.w(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eC(r,q,t,B.w(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.j4)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aW8,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[140]
I=c[165]
E=c[149]
K=c[183]
G=c[158]
L=c[342]
M=c[124]
N=c[136]
H=c[86]
O=c[247]
A=a.updateHolder(c[52],A)
D=c[411]
P=c[78]
Q=c[412]
A.aR2.prototype={
I(){return"_TasksTab."+this.b}}
A.aai.prototype={
P(){return new A.aR1(D.Am)}}
A.aR1.prototype={
ae(){this.ar()
B.jI(new A.cAh(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().G($.zh(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cA5(),a1))
C.e.cA(e,new A.cA6())
x=f.b
w=x.length+new B.a7(d,new A.cA7(),a1).gA(0)
v=w+e.length
u=new A.cAg()
t=y.p
s=B.a([new B.qM(new A.cA8(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.es("Por fazer",r===D.Am,w,new A.cA9(h),g),new B.es("Feito",r===D.acV,e.length,new A.cAa(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pu(s,g),D.aHB,new K.md(r,16,!1,g),B.vi(g,g,"O vosso plano",C.hN,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Am){e=B.a([D.cnX,D.aHb],t)
if(x.length===0)e.push(D.aH1)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9l?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.eL(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aHp
s.push(new B.ip(D.aH_,n.e,k,i,!0,new A.cAb(h,n),!1,g))}e.push(B.eR(s,0))}e.push(D.aHa)
e.push(D.bKG)
x=B.a([],t)
if(!new B.a7(d,new A.cAc(),a1).gW(0).q())x.push(D.aH2)
else for(d=C.e.gW(d),a0=new B.fF(d,new A.cAd(),a0.i("fF<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.ip(new H.KC(!1,!1,new A.cAe(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eR(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aH7)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.ip(O.PO,n.e,new A.cAf(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aH9,B.eR(d,0)],t))}return B.cN(g,C.cS,B.nO(D.bVI,40,q,g,!0,!1),!0,g)},
L2(d,e){return this.biX(d,e)},
biX(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L2=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bP(null,new A.cA2(),!1,d,!0,!0,null,y.g),$async$L2)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.zh().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mn(q.d,s,r,t),$async$L2)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L2,w)}}
A.aKl.prototype={}
A.Pe.prototype={
P(){var x=$.ab()
return new A.aKm(new B.aI(C.ao,x),new B.aI(C.ao,x))}}
A.aKm.prototype={
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aS(d,w,y.w).w
return B.dW(B.x(B.a([B.h("Nova tarefa",w,w,w,w,B.aA(d).ok.r,w,w),C.a0,G.zr(x.d,x.w,"T\xedtulo"),C.S,G.zr(x.e,w,"Descri\xe7\xe3o (opcional)"),C.S,M.d4q("Prazo (opcional)",new A.cck(x),x.f),C.aD,new P.a1M(x.r,new A.ccl(x),w),C.a0,new B.h_("Adicionar",new A.ccm(x,d),!1,w)],y.p),C.E,C.h,C.J),C.y,w,new B.a1(20,20,20,v.f.d+20),w,C.au)}}
A.agd.prototype={
Ld(d,e,f,g){return this.ba_(0,e,f,g)},
ba_(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Ld=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cUr(g.a)
x=3
return B.d(f.a0(0,$.wE().$1(g.a).gdO(),y.B),$async$Ld)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UF(e,u,!1),$async$Ld)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Ld,w)},
b9(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cB($.cq(),new A.cke(),y.v,s),s)
s=e.G($.cVl().$1(new B.Zl(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dL(x))return C.a9
s=B.a([],y.G)
for(w=J.c9(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wE().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.Q(C.CL,B.x(B.a([D.bKg,D.bKh,new F.Lz(s,new A.ckf(this,d,e,x),v,null)],y.p),C.E,C.h,C.l),null)}}
var z=a.updateTypes(["Pe(N)","~(dG)","C(nF)"])
A.cIl.prototype={
$1(d){return d.a===this.a},
$S:455}
A.cIm.prototype={
$1(d){return d.b},
$S:1529}
A.cAh.prototype={
$0(){return this.a.gS().a0(0,$.zh().gb2(),y.I).nA()},
$S:1}
A.cA5.prototype={
$1(d){return d.x===C.Ig},
$S:96}
A.cA6.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:419}
A.cA7.prototype={
$1(d){return d.x===C.l2},
$S:96}
A.cAg.prototype={
$1(d){return C.f.aO(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(B.ap(d)),2,"0")},
$S:151}
A.cA8.prototype={
$0(){var x=this.a
return x.L2(this.b,x.gS())},
$S:0}
A.cA9.prototype={
$0(){var x=this.a
return x.p(new A.cA4(x))},
$S:0}
A.cA4.prototype={
$0(){return this.a.w=D.Am},
$S:0}
A.cAa.prototype={
$0(){var x=this.a
return x.p(new A.cA3(x))},
$S:0}
A.cA3.prototype={
$0(){return this.a.w=D.acV},
$S:0}
A.cAb.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qy(w,x.gS(),this.b)},
$S:0}
A.cAc.prototype={
$1(d){return d.x===C.l2},
$S:96}
A.cAd.prototype={
$1(d){return d.x===C.l2},
$S:96}
A.cAe.prototype={
$0(){return this.a.gS().a0(0,$.zh().gb2(),y.I).ES(this.b.a)},
$S:0}
A.cAf.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cA2.prototype={
$1(d){return D.cnH},
$S:z+0}
A.cck.prototype={
$1(d){var x=this.a
return x.p(new A.ccj(x,d))},
$S:508}
A.ccj.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccl.prototype={
$1(d){var x=this.a
return x.p(new A.cci(x,d))},
$S:100}
A.cci.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccm.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cch(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ao(new A.aKl(w,v,u.f,u.r))},
$S:0}
A.cch.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cke.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:38}
A.ckf.prototype={
$1(d){var x=this
return x.a.Ld(0,x.b,x.c,J.cVN(x.d,new A.ckd(d)))},
$S:z+1}
A.ckd.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cUa.prototype={
$1(d){return this.aH9(d)},
aH9(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").ct(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.an(s),o=y.P;p.q();){q=p.gD(p)
J.b6(r,B.a_(J.i(o.a(q),"id")),B.dzS(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGC
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1530}
A.cMi.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aav,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c5j,x,x)],v))}u.push(C.bS)
u.push(new B.am(B.zY(D.aDT,D.cgh,new A.cMf(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.am(B.hu(L.aaU,new A.cMg(d),x),x)],v))
u.push(C.ar)
u.push(new B.am(B.cR(C.mC,x,x,new A.cMh(d),x,x),x))
return B.bF(!0,new B.Q(C.Nv,B.x(u,C.E,C.h,C.J),x),x,C.Z,!0)},
$S:31}
A.cMf.prototype={
$0(){return B.ao(this.a,!1).ao("done")},
$S:0}
A.cMg.prototype={
$0(){return B.ao(this.a,!1).ao("open")},
$S:0}
A.cMh.prototype={
$0(){return B.ao(this.a,!1).bz()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bv,[A.cIl,A.cIm,A.cA5,A.cA7,A.cAg,A.cAc,A.cAd,A.cA2,A.cck,A.ccl,A.cke,A.ckf,A.ckd,A.cUa,A.cMi])
w(A.aR2,B.fm)
w(A.aai,B.dN)
w(A.aR1,B.dD)
x(B.bU,[A.cAh,A.cA8,A.cA9,A.cA4,A.cAa,A.cA3,A.cAb,A.cAe,A.cAf,A.ccj,A.cci,A.ccm,A.cch,A.cMf,A.cMg,A.cMh])
w(A.cA6,B.cL)
w(A.aKl,B.M)
w(A.Pe,B.H)
w(A.aKm,B.Z)
w(A.agd,B.eQ)})()
B.bD(b.typeUniverse,JSON.parse('{"aai":{"H":[],"e":[],"f":[]},"Pe":{"H":[],"e":[],"f":[]},"aR1":{"Z":["aai"]},"aKm":{"Z":["Pe"]},"agd":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("ax<t<nF>?>"),D:x("ax<dG?>"),R:x("eC"),v:x("ey"),Z:x("pk"),e:x("D<a4<c,Bz>>"),B:x("D<dG?>"),E:x("r<es>"),G:x("r<dG>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,Bz>"),P:x("a4<c,@>"),U:x("eA<+(c,c),c>"),w:x("dS"),N:x("c"),I:x("u0"),z:x("By"),c:x("Bz"),A:x("a7<+(c,c)>"),g:x("aKl"),q:x("dr"),h:x("a4<c,@>?"),X:x("M?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDT=new B.b3(C.cO,null,null,null,null,null)
D.aH_=new H.KC(!1,!1,null,null)
D.aH6=new B.ip(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdz=x([D.aH6],y.p)
D.aH1=new B.TN(D.bdz,0,null)
D.aH2=new B.ip(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aH7=new B.ip(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aH9=new E.EA("Feito",null)
D.aHa=new E.EA("As vossas tarefas",null)
D.aHb=new E.EA("Pr\xf3ximas tarefas",null)
D.aHp=new B.dV("Nova",C.cQ,null)
D.aHB=new B.li("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGC=new B.ca(C.cI,[],B.B("ca<c,Bz>"))
D.caX=new B.F("Sugest\xf5es para ti",null,C.b5,null,null,null,null,null,null,null)
D.bKg=new B.Q(C.bs,D.caX,null)
D.ato=new B.a1(20,2,20,10)
D.c80=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKh=new B.Q(D.ato,D.c80,null)
D.cbW=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKG=new B.Q(C.kB,D.cbW,null)
D.cjE=B.cb("agd")
D.bVI=new B.fg([D.cjE],B.B("fg<kZ>"))
D.c5j=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgh=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cnH=new A.Pe(null)
D.cnX=new A.agd(null)
D.Am=new A.aR2(0,"todo")
D.acV=new A.aR2(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0M","dnR",()=>B.ez(new A.cUa(),null,!1,null,null,y.r))})()};
(a=>{a["KRPfmnZsl54i2Aq/lvMB2vPg2MA="]=a.current})($__dart_deferred_initializers__);