((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,G,H,I,K,L,C={
dl3(d){return B.c_[A.d7(d)-1]+" "+A.au(d)+" "+B.aJ[A.aj(d)-1]},
dlj(d){return B.f.aJ(B.k.k(A.f7(d)),2,"0")+":"+B.f.aJ(B.k.k(A.f2(d)),2,"0")},
dQU(d,e){return new C.M7(e,d,null)},
Ki:function Ki(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d4s:function d4s(){},
M7:function M7(d,e,f){this.e=d
this.f=e
this.a=f},
bhu:function bhu(d){this.a=d},
bhv:function bhv(d){this.a=d},
bhx:function bhx(){},
bhw:function bhw(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o},
bho:function bho(){},
bhp:function bhp(d,e){this.a=d
this.b=e},
bhq:function bhq(d,e){this.a=d
this.b=e},
bhr:function bhr(d,e){this.a=d
this.b=e},
bhs:function bhs(d,e){this.a=d
this.b=e},
bht:function bht(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhn:function bhn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_9:function a_9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bW3:function bW3(d){this.a=d},
bW4:function bW4(d){this.a=d},
DZ:function DZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a09:function a09(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D,E
J=c[1]
A=c[0]
B=c[2]
F=c[247]
G=c[197]
H=c[348]
I=c[130]
K=c[347]
L=c[257]
C=a.updateHolder(c[60],C)
D=c[346]
E=c[227]
C.Ki.prototype={
gafa(){var x=this.f
return x!=null&&new A.a9(Date.now(),0,!1).fg(x)}}
C.M7.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=e.E($.tO().$1(k.e),y.x)
i=i.gu(i)
if(i==null)i=B.kw
x=A.dB(J.dn(i,new C.bhu(k)))
i=k.f
w=e.E($.doL().$1(i),y.w)
v=w.gu(w)
w=x==null
if(w)u=j
else{t=e.E($.rk().$1(x.b),y.D)
u=t.gu(t)}t=e.E($.kK(),y.m)
t=t.gu(t)
if(t==null)t=B.kv
s=A.dB(J.dn(t,new C.bhv(k)))
i=e.E($.doK().$1(i),y.t)
r=i.gu(i)
if(r==null)r=E.yI
q=s==null?j:A.fK(B.e.gI(s.b.split(" ")))
if(w)p=j
else{i=x.r
p=i==null?j:i.c6()}i=p==null
if(!i)o=A.f7(p)!==0||A.f2(p)!==0
else o=!1
if(i)n=""
else{i=C.dl3(p)
n=i+(o?" "+C.dlj(p):"")}i=v==null?j:v.b
m=(i==null?0:i)>0
l=A.a([E.a94,D.bVL,new A.S("Pago",m),new A.S("Confirmado",m)],y.L)
i=u==null?j:B.e.gI(u.e.split(", "))
return A.cx(j,B.bu,A.abU(new C.bhw(k,u,x,n,s,q,m,v,l,r,new A.a3(A.a([i==null?"":i],y.s),new C.bhx(),y.U).Z(0,", "),e),j),!0,j)},
EN(d,e,f){return this.b_w(d,e,f)},
b_w(d,e,a0){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$EN=A.j(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:if(!a0.gafa()){p=a0.e
o=p!=null&&new A.a9(Date.now(),0,!1).eq(p)}else o=!1
if(o)n=0
else{p=a0.gafa()?1:0.2
n=(a0.b-a0.c)*p}m=a0.b
x=3
return A.d(A.bB(null,new C.bhn(a0,n,o?m:B.j.a7(m-a0.c-n,0,1/0),o),!1,d,!0,!1,null,y.y),$async$EN)
case 3:if(a2!==!0||d.e==null){x=1
break}r=d.S(y.q).f
q=A.ac(d)
u=5
p=$.O()
l=p.b
l===$&&A.b()
k=s.f
j=y.N
i=y.z
x=8
return A.d(l.aD("cancel_my_share",A.U(["p_booking_id",k],j,i),i),$async$EN)
case 8:u=10
p=p.b.ax
p===$&&A.b()
x=13
return A.d(p.f5("refund-cancelled-booking",A.U(["booking_id",k,"share",!0],j,y.K)),$async$EN)
case 13:u=5
x=12
break
case 10:u=9
g=t.pop()
x=12
break
case 9:x=5
break
case 12:e.aa($.tO().$1(s.e))
e.aa($.doL().$1(k))
r.a2(D.c4J)
q.bf()
u=2
x=7
break
case 5:u=4
f=t.pop()
r.a2(D.c4x)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$EN,w)}}
C.a_9.prototype={
t(d){var x,w=this,v=null,u=w.e,t=A.f("Recebes "+A.at(u,!0)+" de volta. Os outros v\xe3o na mesma.",v,v,v,v,B.G,v,v),s=A.X(6),r=y.p,q=A.a([new C.DZ("Pago",A.at(w.c,!0),!1,v)],r),p=!w.f
if(p){x=u<=0?"Para o restaurante (a menos de 24 h)":"Para o restaurante (20 %)"
q.push(new C.DZ(x,A.at(w.d,!0),!1,v))}if(p)q.push(D.cxq)
q.push(new C.DZ("Recebes de volta",A.at(u,!0),!0,v))
return new A.I(F.li,A.x(A.a([D.cie,B.an,t,B.Z,A.v(v,A.x(q,B.r,v,B.h,B.i),B.m,v,v,new A.L(B.ab,v,v,s,v,v,B.x),v,v,v,L.wg,v,v,v),B.bd,A.z(A.a([A.T(new A.aq(A.fG(K.KH,new C.bW3(d),A.fu(v,v,v,v,v,v,v,v,v,v,v,B.cG,v,v,v,v,v,v,v,v)),v),1),B.af,A.T(new A.aq(A.bH(B.dl,new C.bW4(d),A.ca(B.ft,v,v,v,B.cG,v,v,v,v,v)),v),1)],r),B.r,v,B.h,B.i,0,v)],r),B.C,v,B.h,B.I),v)}}
C.DZ.prototype={
t(d){var x=null,w=this.e?x:B.dn
return A.v(x,A.z(A.a([A.T(A.f(this.c,x,x,x,x,B.G,x,x),1),A.f(this.d,x,x,x,x,B.bq,x,x)],y.p),B.r,x,B.h,B.i,0,x),B.m,x,B.o1,new A.L(x,x,w,x,x,x,B.x),x,x,x,x,x,x,x)}}
C.a09.prototype={
t(d){var x=null,w=y.p
return A.as(A.v(x,A.z(A.a([A.T(A.x(A.a([A.f(this.c,x,x,x,x,B.Q,x,x),A.f(this.d,x,x,x,x,B.G,x,x)],w),B.A,x,B.h,B.I),1),B.pa],w),B.r,x,B.h,B.i,0,x),B.m,x,B.cq,B.d3,x,x,x,x,x,x,x),this.e,x)}}
var z=a.updateTypes(["E<Ki?>(al,c)","a_9(N)"])
C.d4s.prototype={
$2(d,e){return this.aLJ(d,e)},
aLJ(d,e){var x=0,w=A.n(y.J),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$$2=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aD("my_booking_share",A.U(["p_booking_id",e],y.N,o),o),$async$$2)
case 7:s=g
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.C)
o=y.g.a(J.i(s,"lines"))
p=J.bc(o==null?B.ak:o,p)
o=A.w(p)
p=new A.ad(p,p.gA(p),o.i("ad<Y.E>"))
o=o.i("Y.E")
while(p.p()){n=p.d
q=n==null?o.a(n):n
n=A.y(J.i(q,"label"))
if(n==null)n="Menu"
m=A.az(J.i(q,"amount"))
if(m==null)m=null
if(m==null)m=0
J.b4(r,new A.S(n,m))}p=A.az(J.i(s,"paid"))
if(p==null)p=null
if(p==null)p=0
o=A.az(J.i(s,"service_fee"))
if(o==null)o=null
if(o==null)o=0
n=A.y(J.i(s,"paid_at"))
n=A.cp(n==null?"":n)
n=n==null?null:n.c6()
m=A.y(J.i(s,"full_refund_until"))
m=A.cp(m==null?"":m)
m=m==null?null:m.c6()
l=A.y(J.i(s,"no_refund_from"))
l=A.cp(l==null?"":l)
l=l==null?null:l.c6()
k=J.r(J.i(s,"can_cancel"),!0)
v=new C.Ki(r,p,o,n,m,l,k)
x=1
break
u=2
x=6
break
case 4:u=3
i=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$2,w)},
$S:z+0}
C.bhu.prototype={
$1(d){return d.a===this.a.f},
$S:83}
C.bhv.prototype={
$1(d){return d.a===this.a.e},
$S:127}
C.bhx.prototype={
$1(d){return d.length!==0},
$S:6}
C.bhw.prototype={
$2(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=A.aJ(a6,B.aH,y.l).w,a3=A.X(6),a4=A.X(6),a5=a0.b
a3=A.v(a1,A.f_(a4,a5==null?B.vS:new G.uK(a5,16,a1)),B.m,a1,a1,new A.L(a1,a1,a1,a3,B.dY,a1,B.x),a1,52,a1,a1,a1,a1,52)
a4=a0.c
a5=a4==null
x=a5?a1:a4.c
x=A.f(A.fK(x==null?"":x),1,B.N,a1,a1,B.Q,a1,a1)
w=y.s
v=A.a([a0.d],w)
u=a5?a1:a4.ax
if((u==null?1:u)>1){u=a4.ax
u.toString
v.push("vais com mais "+(u-1))}u=y.p
v=A.z(A.a([a3,B.a3,A.T(A.x(A.a([x,A.f(new A.a3(v,new C.bho(),y.U).Z(0,", "),a1,a1,a1,a1,B.G,a1,a1)],u),B.A,a1,B.h,B.i),1)],u),B.r,a1,B.h,B.i,0,a1)
x=A.a([],w)
a3=a0.e
t=a3!=null
if(t)x.push(A.fK(a3.gcu()))
a3=a0.f
s=a3==null
r=!s
if(r)x.push("da "+a3)
x=A.qo("A tua reserva",B.e.Z(x,", "))
q=a0.r
p=q?B.cx:B.l8
o=A.X(4)
n=q?"Paga":"Por pagar"
p=A.a([A.v(a1,A.f(n,a1,a1,a1,a1,A.aG(a1,a1,q?B.dR:B.ib,a1,a1,a1,a1,a1,a1,a1,a1,12,a1,a1,B.B,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1),B.m,a1,a1,new A.L(p,a1,a1,o,a1,a1,B.x),a1,a1,a1,B.ll,a1,a1,a1)],u)
q=a0.w
o=q==null
if((o?a1:q.d)!=null){n=q.d
n.toString
B.e.n(p,A.a([B.a7,A.f("Pagaste a "+A.au(n)+" "+B.aJ[A.aj(n)-1],a1,a1,a1,a1,B.G,a1,a1)],u))}p=A.z(p,B.r,a1,B.h,B.i,0,a1)
n=A.a([],u)
for(m=A.cq(a0.x,0,y.I),l=J.ab(m.a),k=m.b,m=new A.aS(l,k,A.w(m).i("aS<1>"));m.p();){j=m.c
j=j>=0?new A.S(k+j,l.gB(l)):A.af(A.bp())
i=j.b
h=i.b
g=A.a([],u)
if(j.a>0)g.push(B.b2)
j=h?B.P:B.bO
f=new A.b2(2,2)
f=A.v(a1,a1,B.m,a1,a1,new A.L(j,a1,a1,new A.cb(f,f,f,f),a1,a1,B.x),a1,4,a1,a1,a1,a1,a1)
j=h?B.dR:B.a1
g.push(new A.b7(1,B.ad,A.x(A.a([f,B.av,A.f(i.a,a1,a1,a1,a1,new A.R(!0,j,a1,a1,a1,a1,11,B.B,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1)],u),B.A,a1,B.h,B.i),a1))
B.e.n(n,g)}x=A.a([B.dx,v,x,B.aB,p,B.R,A.z(n,B.r,a1,B.h,B.i,0,a1),new A.I(E.mD,A.f("A tua parte".toUpperCase(),a1,a1,a1,a1,B.aA,a1,a1),a1)],u)
v=o?a1:q.a
if(v==null)v=D.bDn
p=v.length
e=0
for(;e<v.length;v.length===p||(0,A.G)(v),++e){n=v[e]
x.push(new C.DZ(n.a,A.at(n.b,!0),!1,a1))}v=o?a1:q.b
x.push(new C.DZ("Pagaste",A.at(v==null?0:v,!0),!0,a1))
v=o?a1:q.c
if((v==null?0:v)>0)x.push(new A.iX("Inclui "+A.at(q.c,!0)+" de taxa de servi\xe7o.",8,a1))
for(v=a0.y,p=J.bP(v),n=p.gU(v);n.p();){d=n.gB(n)
B.e.n(x,A.a([B.R,new A.h_("Ver o comprovativo"+(p.gA(v)>1?", "+I.dmy(d.a[3]).toLowerCase():""),new C.bhp(a6,d),!0,a1)],u))}x.push(new A.I(E.mD,A.f("Mais".toUpperCase(),a1,a1,a1,a1,B.aA,a1,a1),a1))
if(!a5){a5=a4.w
a5=a5==null?"Ver o menu":"Trocas at\xe9 "+C.dl3(a5.c6())+" "+C.dlj(a5.c6())
x.push(new C.a09("O teu menu",a5,new C.bhq(a0.a,a6),a1))}if(t)x.push(new C.a09("Mensagem","Falar com "+(s?"os anfitri\xf5es":a3),new C.bhr(a0.a,a6),a1))
a5=a0.z
if(a5.length!==0)x.push(new C.a09("Como chegar",a5,new C.bhs(a4,a5),a1))
a4=o?a1:q.r
if(a4===!0){a4=A.fG(D.ciE,new C.bht(a0.a,a6,a0.Q,q),A.fu(a1,a1,a1,a1,a1,a1,a1,a1,a1,B.ft,a1,B.qc,a1,a1,B.al,H.Ct,a1,a1,B.jU,a1))
a5=A.a([],w)
if(q.gafa())a5.push("A menos de 24 h do jantar j\xe1 n\xe3o h\xe1 reembolso.")
else{w=A.a([],w)
v=q.e
if(v!=null&&new A.a9(Date.now(),0,!1).eq(v))w.push("Tudo de volta at\xe9 "+C.dl3(v)+" "+C.dlj(v)+" (48 h depois de pagar).")
w.push("Depois, 20 % ficam para o restaurante; a menos de 24 h do jantar j\xe1 n\xe3o h\xe1 reembolso.")
B.e.n(a5,w)}if(r)a5.push("A "+a3+" e os outros v\xe3o na mesma.")
else a5.push("Os outros v\xe3o na mesma.")
B.e.n(x,A.a([B.cj,new A.aq(a4,a1),B.O,A.f(B.e.Z(a5," "),a1,a1,a1,a1,B.G,B.a5,a1)],u))}return A.d6(x,a7,new A.Z(20,a2.r.b+12,20,60),a1,!1,!1)},
$S:143}
C.bho.prototype={
$1(d){return d.length!==0},
$S:6}
C.bhp.prototype={
$0(){var x=this.b.a[1]
return A.ac(this.a).ag("/comprovativo/"+x,null,y.X)},
$S:0}
C.bhq.prototype={
$0(){return A.ac(this.b).ag("/guest-home/"+this.a.e,null,y.X)},
$S:0}
C.bhr.prototype={
$0(){return A.ac(this.b).ag("/guest-home/"+this.a.e,null,y.X)},
$S:0}
C.bhs.prototype={
$0(){var x=this.a
x=x==null?null:x.c
return A.mG(A.de("https://www.google.com/maps/search/?api=1&query="+A.jv(2,(x==null?"":x)+" "+this.b,B.bb,!1),0,null),B.hh,null)},
$S:0}
C.bht.prototype={
$0(){var x=this,w=x.d
w.toString
return x.a.EN(x.b,x.c,w)},
$S:0}
C.bhn.prototype={
$1(d){var x=this
return new C.a_9(x.a.b,x.b,x.c,x.d,null)},
$S:z+1}
C.bW3.prototype={
$0(){return A.ah(this.a,!1).ah(!1)},
$S:0}
C.bW4.prototype={
$0(){return A.ah(this.a,!1).ah(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Ki,A.P)
w(A.cj,[C.d4s,C.bhw])
x(C.M7,A.ex)
w(A.bs,[C.bhu,C.bhv,C.bhx,C.bho,C.bhn])
w(A.bM,[C.bhp,C.bhq,C.bhr,C.bhs,C.bht,C.bW3,C.bW4])
w(A.F,[C.a_9,C.DZ,C.a09])})()
A.bt(b.typeUniverse,JSON.parse('{"a_9":{"F":[],"e":[],"h":[]},"M7":{"K":[],"e":[],"h":[]},"DZ":{"F":[],"e":[],"h":[]},"a09":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{x:x("ar<q<oZ>>"),m:x("ar<q<he>>"),t:x("ar<q<+amount,id,paidAt,type(V,c,a9?,c)>>"),w:x("ar<Ki?>"),D:x("ar<dy?>"),L:x("p<+(c,C)>"),C:x("p<+(c,V)>"),s:x("p<c>"),p:x("p<e>"),f:x("a2<@,@>"),l:x("dw"),K:x("P"),I:x("+(c,C)"),N:x("c"),U:x("a3<c>"),q:x("dh"),y:x("C"),z:x("@"),J:x("Ki?"),g:x("q<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bDn=x([],y.C)
D.bVL=new A.S("Aceite",!0)
D.cpz=new A.A("N\xe3o foi poss\xedvel cancelar. Tenta outra vez ou fala com a equipa.",null,null,null,null,null,null,null,null,null)
D.c4x=new A.bL(D.cpz,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.y,null)
D.cln=new A.A("Cancelaste a tua parte.",null,null,null,null,null,null,null,null,null)
D.c4J=new A.bL(D.cln,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.y,null)
D.cie=new A.A("Cancelar a tua parte?",null,B.aP,null,null,null,null,null,null,null)
D.ciE=new A.A("Cancelar a minha parte",null,null,null,null,null,null,null,null,null)
D.cxq=new C.DZ("Taxa de servi\xe7o","N\xe3o volta",!1,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eoz","doL",()=>B.bi.en(0,new C.d4s(),y.J,y.N))})()};
(a=>{a["UcTpuJUOJB5OvYFWRGmSALW1mgM="]=a.current})($__dart_deferred_initializers__);