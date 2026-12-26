((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,K,E,L,G,M,N,O,P,Q,H,R,A={
dQj(d){var x=B.eJ(new B.es(new B.a6(P.Xn,new A.cN2(d),y.A),new A.cN3(),y.U))
return x},
cN2:function cN2(d){this.a=d},
cN3:function cN3(){},
dFE(){return new A.aaS(null)},
aSf:function aSf(d,e){this.a=d
this.b=e},
aaS:function aaS(d){this.a=d},
aSe:function aSe(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cEA:function cEA(d){this.a=d},
cEo:function cEo(){},
cEp:function cEp(){},
cEq:function cEq(){},
cEz:function cEz(){},
cEr:function cEr(d,e){this.a=d
this.b=e},
cEs:function cEs(d){this.a=d},
cEn:function cEn(d){this.a=d},
cEt:function cEt(d){this.a=d},
cEm:function cEm(d){this.a=d},
cEu:function cEu(d,e){this.a=d
this.b=e},
cEv:function cEv(){},
cEw:function cEw(){},
cEx:function cEx(d,e){this.a=d
this.b=e},
cEy:function cEy(d,e){this.a=d
this.b=e},
cEl:function cEl(){},
aLn:function aLn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pw:function Pw(d){this.a=d},
aLo:function aLo(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cej:function cej(d){this.a=d},
cei:function cei(d,e){this.a=d
this.b=e},
cek:function cek(d){this.a=d},
ceh:function ceh(d,e){this.a=d
this.b=e},
cel:function cel(d,e){this.a=d
this.b=e},
ceg:function ceg(d){this.a=d},
agS:function agS(d){this.a=d},
cn4:function cn4(){},
cn5:function cn5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cn3:function cn3(d){this.a=d},
dLC(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dQj(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
djn(d,e,f){var x,w=B.ds(e,0,null)
if(w.gdg(w)==="/partners"){x=w.ge7().h(0,"category")
if(x==null)x=f==null?null:f.w
B.af(d).ah("/partners",new Q.B3(x,!1),y.X)
return}B.af(d).ah(e,null,y.X)},
QR(d,e,f){return A.dTi(d,e,f)},
dTi(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$QR=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.uL().gb1(),y.I)
if(!f.ax)j.O8(f.a)
q=f.r
x=q==="parceiros"&&C.f.b_(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cC(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aXx(s,p),$async$QR)
case 11:r=h
if(d.e!=null){p=r.a
B.af(d).ah("/chat/"+p,r,y.X)}x=1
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
return B.d(B.uD(d,e,p,null,null,null),$async$QR)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dtz().gdE(),y.e),$async$QR)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dLC(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.aa1||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cRf(f,l),!1,d,!0,!1,null,y.N),$async$QR)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fn(f.a),$async$QR)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c3(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.djn(d,l,m)
case 22:x=1
break
case 19:if(q===C.aa0)j.X3(f.a)
A.djn(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$QR,w)},
cZu:function cZu(){},
cRf:function cRf(d,e){this.a=d
this.b=e},
cRc:function cRc(d){this.a=d},
cRd:function cRd(d){this.a=d},
cRe:function cRe(d){this.a=d},
aXx(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aXx=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).eh(0),$async$aXx)
case 3:u=g
p=J.a7(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pc(d,t),$async$aXx)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eF(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iz)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aXx,w)}},D
J=c[1]
B=c[0]
C=c[2]
F=c[144]
I=c[249]
K=c[169]
E=c[154]
L=c[184]
G=c[160]
M=c[337]
N=c[122]
O=c[114]
P=c[265]
Q=c[137]
H=c[83]
R=c[237]
A=a.updateHolder(c[53],A)
D=c[413]
A.aSf.prototype={
J(){return"_TasksTab."+this.b}}
A.aaS.prototype={
P(){return new A.aSe(D.AQ)}}
A.aSe.prototype={
af(){this.ar()
B.k3(new A.cEA(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uL(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cEo(),a1))
C.e.c5(e,new A.cEp())
x=f.b
w=x.length+new B.a6(d,new A.cEq(),a1).gA(0)
v=w+e.length
u=new A.cEz()
t=y.p
s=B.a([new B.tv(new A.cEr(h,a2),"Nova tarefa",g)],t)
r=h.w
r=L.tw(B.a([new B.fa("Por fazer",r===D.AQ,w,new A.cEs(h),g),new B.fa("Feito",r===D.adB,e.length,new A.cEt(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pE(s,g),D.aIg,r,B.KY(g,g,"O vosso plano",C.l7,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AQ){e=B.a([D.cqA,D.aHU],t)
if(x.length===0)e.push(D.aHK)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.J)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.aa2?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.ev(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aI6
s.push(new B.j8(D.aHI,n.e,k,i,!0,new A.cEu(h,n),!1,g))}e.push(B.fF(s,0))}e.push(D.aHT)
e.push(D.bLt)
x=B.a([],t)
if(!new B.a6(d,new A.cEv(),a1).gW(0).q())x.push(D.aHL)
else for(d=C.e.gW(d),a0=new B.eX(d,new A.cEw(),a0.i("eX<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.j8(new H.KX(!1,!1,new A.cEx(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fF(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHQ)
else for(o=0;o<e.length;e.length===a0||(0,B.J)(e),++o){n=e[o]
d.push(new B.j8(R.Qj,n.e,new A.cEy(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHS,B.fF(d,0)],t))}return B.cP(g,C.dd,B.nT(D.bXl,40,q,g,!0,!1),!0,g)},
LH(d,e){return this.bkz(d,e)},
bkz(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LH=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cEl(),!1,d,!0,!0,null,y.g),$async$LH)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.uL().gb1(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.N0(q.d,s,r,t),$async$LH)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LH,w)}}
A.aLn.prototype={}
A.Pw.prototype={
P(){var x=$.ac()
return new A.aLo(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aLo.prototype={
m(){var x=this.d,w=$.ac()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aO(d,w,y.w).w
return B.dX(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aF(d).ok.r,w,w),C.Z,G.zI(x.d,x.w,"T\xedtulo"),C.V,G.zI(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.d9N("Prazo (opcional)",new A.cej(x),x.f),C.aD,new O.a2e(x.r,new A.cek(x),w),C.Z,new B.fJ("Adicionar",new A.cel(x,d),!1,w)],y.p),C.C,C.h,C.I),C.x,w,new B.Y(20,20,20,v.f.d+20),w,C.aw)}}
A.agS.prototype={
LR(d,e,f,g){return this.bbB(0,e,f,g)},
bbB(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LR=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cZM(g.a)
x=3
return B.d(f.a_(0,$.uJ().$1(g.a).gdE(),y.B),$async$LR)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(K.Va(e,u,!1),$async$LR)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LR,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cG($.cC(),new A.cn4(),y.v,r),r)
r=e.F($.d_H().$1(new B.ZG(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dL(x))return C.a6
r=B.a([],y.G)
for(w=J.c0(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uJ().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.D5,B.w(B.a([D.bL4,D.bL5,F.d2k(I.y7,s,v,s,new A.cn5(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.j),s)}}
var z=a.updateTypes(["Pw(K)","C(nK)"])
A.cN2.prototype={
$1(d){return d.a===this.a},
$S:112}
A.cN3.prototype={
$1(d){return d.b},
$S:1566}
A.cEA.prototype={
$0(){return this.a.gR().a_(0,$.uL().gb1(),y.I).m2()},
$S:1}
A.cEo.prototype={
$1(d){return d.x===C.IS},
$S:113}
A.cEp.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bo(0,x==null?d.ch:x)},
$S:312}
A.cEq.prototype={
$1(d){return d.x===C.ls},
$S:113}
A.cEz.prototype={
$1(d){return C.f.aP(C.k.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.k.k(B.an(d)),2,"0")},
$S:149}
A.cEr.prototype={
$0(){var x=this.a
return x.LH(this.b,x.gR())},
$S:0}
A.cEs.prototype={
$0(){var x=this.a
return x.p(new A.cEn(x))},
$S:0}
A.cEn.prototype={
$0(){return this.a.w=D.AQ},
$S:0}
A.cEt.prototype={
$0(){var x=this.a
return x.p(new A.cEm(x))},
$S:0}
A.cEm.prototype={
$0(){return this.a.w=D.adB},
$S:0}
A.cEu.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.QR(w,x.gR(),this.b)},
$S:0}
A.cEv.prototype={
$1(d){return d.x===C.ls},
$S:113}
A.cEw.prototype={
$1(d){return d.x===C.ls},
$S:113}
A.cEx.prototype={
$0(){return this.a.gR().a_(0,$.uL().gb1(),y.I).Fn(this.b.a)},
$S:0}
A.cEy.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cEl.prototype={
$1(d){return D.cqk},
$S:z+0}
A.cej.prototype={
$1(d){var x=this.a
return x.p(new A.cei(x,d))},
$S:499}
A.cei.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cek.prototype={
$1(d){var x=this.a
return x.p(new A.ceh(x,d))},
$S:88}
A.ceh.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cel.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ceg(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aLn(w,v,u.f,u.r))},
$S:0}
A.ceg.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cn4.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:41}
A.cn5.prototype={
$1(d){var x=this
return x.a.LR(0,x.b,x.c,J.d0a(x.d,new A.cn3(d)))},
$S:269}
A.cn3.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.cZu.prototype={
$1(d){return this.aIp(d)},
aIp(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cD(0),$async$$1)
case 7:s=f
r=B.G(y.N,y.c)
for(p=J.ag(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a_(J.i(o.a(q),"id")),B.dFD(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHp
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1567}
A.cRf.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.abc,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c7n,x,x)],v))}u.push(C.bx)
u.push(new B.ap(B.K4(D.aEq,D.ciN,new A.cRc(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ap(B.hn(M.abC,new A.cRd(d),x),x)],v))
u.push(C.an)
u.push(new B.ap(B.cY(C.n7,x,x,new A.cRe(d),x,x),x))
return B.bI(!0,new B.N(C.Oa,B.w(u,C.C,C.h,C.I),x),x,C.a0,!0)},
$S:30}
A.cRc.prototype={
$0(){return B.ao(this.a,!1).ap("done")},
$S:0}
A.cRd.prototype={
$0(){return B.ao(this.a,!1).ap("open")},
$S:0}
A.cRe.prototype={
$0(){return B.ao(this.a,!1).bt()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.by,[A.cN2,A.cN3,A.cEo,A.cEq,A.cEz,A.cEv,A.cEw,A.cEl,A.cej,A.cek,A.cn4,A.cn5,A.cn3,A.cZu,A.cRf])
w(A.aSf,B.fn)
w(A.aaS,B.dG)
w(A.aSe,B.dz)
x(B.bR,[A.cEA,A.cEr,A.cEs,A.cEn,A.cEt,A.cEm,A.cEu,A.cEx,A.cEy,A.cei,A.ceh,A.cel,A.ceg,A.cRc,A.cRd,A.cRe])
w(A.cEp,B.cz)
w(A.aLn,B.O)
w(A.Pw,B.I)
w(A.aLo,B.Z)
w(A.agS,B.eR)})()
B.bB(b.typeUniverse,JSON.parse('{"aaS":{"I":[],"e":[],"f":[]},"Pw":{"I":[],"e":[],"f":[]},"aSe":{"Z":["aaS"]},"aLo":{"Z":["Pw"]},"agS":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("av<t<nK>?>"),D:x("av<dU?>"),R:x("eF"),v:x("eH"),Z:x("ps"),e:x("E<a4<c,BY>>"),B:x("E<dU?>"),E:x("r<fa>"),G:x("r<dU>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BY>"),P:x("a4<c,@>"),U:x("es<+(c,c),c>"),w:x("dI"),N:x("c"),I:x("q_"),z:x("BX"),c:x("BY"),A:x("a6<+(c,c)>"),g:x("aLn"),q:x("dh"),h:x("a4<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEq=new B.b0(C.cB,null,null,null,null,null)
D.aHI=new H.KX(!1,!1,null,null)
D.aHP=new B.j8(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bem=x([D.aHP],y.p)
D.aHK=new B.Uh(D.bem,0,null)
D.aHL=new B.j8(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHQ=new B.j8(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHS=new E.EP("Feito",null)
D.aHT=new E.EP("As vossas tarefas",null)
D.aHU=new E.EP("Pr\xf3ximas tarefas",null)
D.aI6=new B.er("Nova",C.dh,null)
D.aIg=new B.lU("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHp=new B.c1(C.cu,[],B.B("c1<c,BY>"))
D.bL4=new B.N(C.bL,C.abk,null)
D.au2=new B.Y(20,2,20,10)
D.ca9=new B.D("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bL5=new B.N(D.au2,D.ca9,null)
D.ceb=new B.D("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bLt=new B.N(C.kN,D.ceb,null)
D.cmh=B.ca("agS")
D.bXl=new B.ff([D.cmh],B.B("ff<ly>"))
D.c7n=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciN=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cqk=new A.Pw(null)
D.cqA=new A.agS(null)
D.AQ=new A.aSf(0,"todo")
D.adB=new A.aSf(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7b","dtz",()=>B.ep(new A.cZu(),null,!1,null,null,y.r))})()};
(a=>{a["UPDHPwJeUssa/H/4j8Q/r9WTOUU="]=a.current})($__dart_deferred_initializers__);