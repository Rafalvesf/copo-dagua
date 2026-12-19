((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,I,G,E,K,L,C={cNu:function cNu(){},
d_M(d){var x=d.e,w=d.f
if(w==null||w.l(0,x))return B.cn[A.eb(x)-1]+" "+A.aw(x)+" "+B.b8[A.ao(x)-1]
return""+A.aw(x)+" "+B.b8[A.ao(x)-1]+" \u2013 "+A.aw(w)+" "+B.b8[A.ao(w)-1]},
drN(d){return new C.JF(d,null)},
JF:function JF(d,e){this.e=d
this.a=e},
b61:function b61(d){this.a=d},
b66:function b66(d){this.a=d},
b65:function b65(d,e,f){this.a=d
this.b=e
this.c=f},
b62:function b62(d,e){this.a=d
this.b=e},
b63:function b63(d,e){this.a=d
this.b=e},
b64:function b64(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b5Y:function b5Y(d){this.a=d},
b5Z:function b5Z(d,e){this.a=d
this.b=e},
b6_:function b6_(d,e,f){this.a=d
this.b=e
this.c=f},
b60:function b60(d,e){this.a=d
this.b=e},
ahR:function ahR(d,e){this.c=d
this.a=e},
aOJ:function aOJ(d){this.d=d
this.c=this.a=null},
ahE:function ahE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
PE:function PE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aLo:function aLo(d,e){this.c=d
this.a=e},
cna:function cna(d,e){this.a=d
this.b=e},
aJY:function aJY(d,e,f){this.e=d
this.f=e
this.a=f},
caY:function caY(d,e){this.a=d
this.b=e},
caX:function caX(d){this.a=d}},D,H,M,N
J=c[1]
A=c[0]
B=c[2]
F=c[275]
I=c[189]
G=c[169]
E=c[90]
K=c[280]
L=c[283]
C=a.updateHolder(c[20],C)
D=c[288]
H=c[137]
M=c[162]
N=c[204]
C.JF.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p=null,o={},n=e.G($.cV_(),y.T),m=n.gv(n),l=m==null?p:A.eU(J.dN(m,new C.b61(this)))
m=y.w
x=A.aR(d,B.b3,m).w
m=A.aR(d,B.b3,m).w
w=l==null
if(w&&n.giC()!=null)return D.bXF
if(w)return A.cO(p,B.bv,A.bY(n.giC()!=null?B.kw:D.bKV,p,p),!0,p)
o.a=o.b=null
v=E.dfF(l)
o.b=v.a
o.a=v.b
w=A.a([],y.s)
u=l.w
if(u!=null)w.push(u)
w.push(l.y)
t=B.e.a2(w,", ")
w=new C.b66(d)
u=new C.b65(d,l,t)
o.c=o.d=null
s=!l.at
if(s&&l.ch!=null)r=new A.W("Comprar bilhetes",new C.b62(w,l))
else r=s&&l.CW!=null?new A.W("Ver no site",new C.b63(w,l)):new A.W("Como chegar",u)
s=!1
o.d=r.a
q=r.b
s=y.M.b(q)
if(s)o.c=q
if(!s)throw A.q(A.aI("Pattern matching error"))
return A.cO(p,B.bv,new C.ahR(new C.b64(o,m.r.d,x.r.b,l,t,u,w),p),!0,p)}}
C.ahR.prototype={
R(){return new C.aOJ(new A.fY(0,!0,null,null,null,A.a([],y.F),$.ab()))},
oZ(d,e){return this.c.$2(d,e)}}
C.aOJ.prototype={
m(){this.d.m()
this.a9()},
t(d){return this.a.oZ(d,this.d)}}
C.ahE.prototype={
t(d){var x=null
return A.aK(A.y(B.H,A.b_(this.c,B.y,x,x,24),B.r,x,x,x,x,44,x,x,x,x,44),this.e,this.d)}}
C.PE.prototype={
t(d){var x=null,w=this.e?x:B.iG
return A.y(x,A.K(A.a([A.i(this.c,x,x,x,x,B.L,x,x),B.ah,A.a1(A.i(this.d,x,x,x,x,B.by,B.dz,x),1)],y.p),B.u,B.h,B.l,0,x),B.r,x,I.lq,new A.R(x,x,w,x,x,x,B.z),x,x,x,x,x,x,x)}}
C.aLo.prototype={
t(d){var x,w,v,u,t,s,r,q=null,p=this.c
switch(p.c){case"concerto":x="concert"
break
case"festival":x="festival"
break
case"festa":x="party"
break
default:x="other"
break}w=p.e
v=B.f.aP(B.j.k(A.ao(w)),2,"0")
u=B.f.aP(B.j.k(A.aw(w)),2,"0")
t=A.a([],y.s)
s=p.w
if(s!=null)t.push(s)
t.push(p.y)
r=A.fZ(q,q,"/novo-evento",q,q,q,A.S(["tipo",x,"nome",p.b,"data",""+A.az(w)+"-"+v+"-"+u,"local",B.e.a2(t,", ")],y.N,y.z),q,q)
x=A.a5(22)
return A.y(q,A.x(A.a([D.cd6,B.aw,D.chb,B.V,new A.jM("Criar o plano",!1,new C.cna(d,r),36,q)],y.p),B.E,B.h,B.l),B.r,q,q,new A.R(B.t,q,q,x,B.cM,q,B.z),q,q,q,B.ck,q,q,q)}}
C.aJY.prototype={
b8(d,e){var x,w,v,u,t,s=e.G($.dnh().$1(new A.aMZ(this.e,this.f)),y.c),r=s.gv(s)
if(r==null)r=D.W7
s=J.a6(r)
if(s.gY(r))return B.a9
x=A.a([],y.G)
for(w=s.gW(r),v=y.D;w.q();){u=w.gD(w)
t=e.G($.wA().$1(u.c),v)
t=t.gv(t)
if(t!=null)x.push(t)}if(x.length===0)return B.a9
w=A.aO(y.N)
for(s=s.gW(r);s.q();){u=s.gD(s)
if(u.b)w.C(0,u.c)}return A.x(A.a([D.bKp,new H.Lv(x,new C.caY(r,d),w,null)],y.p),B.E,B.h,B.l)}}
var z=a.updateTypes(["B(mP)","D<~>(dH)"])
C.cNu.prototype={
$2(d,e){return this.aGE(d,e)},
aGE(d,e){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$$2=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aE("partners_near_point",A.S(["p_lat",e.a,"p_lng",e.b,"p_km",10,"p_limit",8],y.N,o),o),$async$$2)
case 7:s=g
r=A.a([],y.g)
for(p=J.bd(y.j.a(s),y.P),o=A.u(p),p=new A.af(p,p.gA(p),o.i("af<U.E>")),o=o.i("U.E");p.q();){n=p.d
q=n==null?o.a(n):n
n=A.X(J.h(q,"partner_id"))
J.bf(r,new A.aNh(A.dm(J.h(q,"distance_km")),J.o(J.h(q,"paid"),!0),n))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.W7
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$2,w)},
$S:1387}
C.b61.prototype={
$1(d){return d.a===this.a.e},
$S:z+0}
C.b66.prototype={
aDX(d){var x=0,w=A.n(y.H),v=this
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=2
return A.d(A.wq(A.dx(d,0,null),B.o6,null),$async$$1)
case 2:if(!f&&v.a.e!=null)v.a.O(y.q).f.a4(D.bYw)
return A.l(null,w)}})
return A.m($async$$1,w)},
$1(d){return this.aDX(d)},
$S:192}
C.b65.prototype={
$0(){var x=this.b,w=x.x
if(w==null)w=this.c
return A.Qu(this.a,w,x.b,x.Q,x.as)},
$S:0}
C.b62.prototype={
$0(){var x=this.b.ch
x.toString
return this.a.$1(x)},
$S:0}
C.b63.prototype={
$0(){var x=this.b.CW
x.toString
return this.a.$1(x)},
$S:0}
C.b64.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.b,m=p.d,l=p.e,k=y.p,j=A.a([new A.Q(new A.Z(10,p.c+6,10,8),A.K(A.a([new C.ahE(B.fh,"Voltar",new C.b5Y(d),o),B.c0,new C.ahE(B.ie,"Partilhar",new C.b5Z(m,l),o)],k),B.u,B.h,B.l,0,o),o),new A.Q(B.bx,A.aF(new E.JE(m,64,!1,o),230,o),o)],k)
if(m.cy!=null&&m.db!=null)j.push(new A.Q(F.Nm,A.i("Foto: "+A.p(m.db),o,o,o,o,B.hr,o,o),o))
x=G.asY(m.gavP(),!1)
w=m.at
x=A.es(B.bl,A.a([x,G.asY(w?"Gr\xe1tis":"Pago",w)],k),B.r,B.br,6,6)
v=m.b
u=A.i(v,o,o,o,o,B.mD,o,o)
t=A.i(l,o,o,o,o,B.L,o,o)
s=A.a([C.d_M(m)],y.s)
r=m.r
q=r!=null
if(q)s.push(r)
x=A.a([x,B.V,u,B.aw,t,A.i(B.e.a2(s,", "),o,o,o,o,B.L,o,o),A.y(o,new E.Tv(new A.agQ(!0,m.a),o),B.r,o,o,F.Kn,o,o,B.iR,K.CF,o,o,o)],k)
u=m.d
if((u==null?o:u.length!==0)===!0){u.toString
B.e.n(x,A.a([B.V,A.i(u,o,o,o,o,B.za,B.hS,o)],k))}j.push(new A.Q(L.uW,A.x(x,B.G,B.h,B.l),o))
j.push(new A.Q(B.e_,new C.aLo(m,o),o))
x=m.Q
if(x!=null&&m.as!=null){u=m.as
u.toString
j.push(new C.aJY(x,u,o))}j.push(D.bKH)
u=A.a([new C.PE("Data",C.d_M(m),!1,o)],k)
if(q)u.push(new C.PE("Hora",r,!1,o))
if(w)t="Gr\xe1tis"
else{t=m.ay
if(t==null)t="Paga"}u.push(new C.PE("Entrada",t,!1,o))
t=m.cx
if(t!=null)u.push(new C.PE("Organiza\xe7\xe3o",t,!0,o))
j.push(new A.Q(B.bx,A.x(u,B.u,B.h,B.l),o))
j.push(D.bKU)
u=m.w
t=u==null
s=A.a([A.i(t?m.y:u,o,o,o,o,B.a5,o,o)],k)
r=m.x
q=r==null
if(!q)s.push(A.i(r,o,o,o,o,B.L,o,o))
s.push(B.V)
v=t?v:u
u=q?l:r
s.push(new A.u4(v,u,x,m.as,170,o))
s.push(B.V)
s.push(A.K(A.a([A.a1(new A.jM("Copiar morada",!1,new C.b6_(m,l,d),44,o),1),B.ae,A.a1(new A.jM("Abrir mapa",!0,p.f,44,o),1)],k),B.u,B.h,B.l,0,o))
j.push(new A.Q(B.bx,A.x(s,B.E,B.h,B.l),o))
j.push(new A.Q(N.kD,A.i(w?"Informa\xe7\xe3o de agenda p\xfablica. Confirma a data e a hora perto do dia.":"A \xc0 Nossa! n\xe3o vende bilhetes para este evento: compram-se no site do organizador. Confirma os pre\xe7os l\xe1.",o,o,o,o,B.bQ,o,o),o))
if(m.CW!=null)j.push(new A.Q(B.eU,new A.di(B.bj,o,o,A.aF(new A.jM("Ver a fonte",!1,new C.b60(p.r,m),36,o),o,140),o),o))
m=A.d5(j,e,new A.Z(0,0,0,120+n),o,!1,!1)
n=n>0?n:0
l=p.a
j=l.d
if(j==="Comprar bilhetes"&&l.b!=="ENTRADA")j="Comprar bilhetes, desde "+l.a
return A.bH(B.at,A.a([m,A.cc(n+16,new A.jM(j,!0,l.c,52,o),o,o,20,20,o,o)],k),B.x,B.ay,o)},
$S:1388}
C.b5Y.prototype={
$0(){return A.ap(this.a,!1).jg()},
$S:0}
C.b5Z.prototype={
$0(){var x=$.rE(),w=this.a,v=w.b,u=C.d_M(w)
w=w.CW
w=w!=null?"\n"+w:""
return x.hF(0,A.tU(!0,null,null,v,v+", "+u+", "+this.b+w,null))},
$S:0}
C.b6_.prototype={
$0(){var x=this.a.x
A.uP(new A.ql(x==null?this.b:x))
this.c.O(y.q).f.a4(B.a8I)},
$S:0}
C.b60.prototype={
$0(){var x=this.b.CW
x.toString
return this.a.$1(x)},
$S:0}
C.cna.prototype={
$0(){var x=this.b.gqo()
return A.ae(this.a).ac(x,null,y.X)},
$S:0}
C.caY.prototype={
$1(d){return this.aEk(d)},
aEk(d){var x=0,w=A.n(y.H),v=this
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(J.mB(v.a,new C.caX(d)))H.cU6(d.a)
x=2
return A.d(M.Uw(v.b,d,!1),$async$$1)
case 2:return A.l(null,w)}})
return A.m($async$$1,w)},
$S:z+1}
C.caX.prototype={
$1(d){return d.c===this.a.a&&d.b},
$S:1389};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cJ,[C.cNu,C.b64])
x(A.eS,[C.JF,C.aJY])
x(A.bx,[C.b61,C.b66,C.caY,C.caX])
x(A.bS,[C.b65,C.b62,C.b63,C.b5Y,C.b5Z,C.b6_,C.b60,C.cna])
w(C.ahR,A.I)
w(C.aOJ,A.a2)
x(A.G,[C.ahE,C.PE,C.aLo])})()
A.bF(b.typeUniverse,JSON.parse('{"ahR":{"I":[],"e":[],"f":[]},"JF":{"I":[],"e":[],"f":[]},"aOJ":{"a2":["ahR"]},"ahE":{"G":[],"e":[],"f":[]},"PE":{"G":[],"e":[],"f":[]},"aLo":{"G":[],"e":[],"f":[]},"aJY":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{T:x("ax<t<mP>>"),c:x("ax<t<+km,paid,partnerId(T,B,c)>>"),D:x("ax<dH?>"),G:x("r<dH>"),g:x("r<+km,paid,partnerId(T,B,c)>"),F:x("r<kS>"),s:x("r<c>"),p:x("r<e>"),o:x("t<+km,paid,partnerId(T,B,c)>"),j:x("t<@>"),P:x("a4<c,@>"),w:x("dS"),N:x("c"),q:x("df"),z:x("@"),X:x("M?"),H:x("~"),M:x("~()")}})();(function constants(){var x=a.makeConstList
D.W7=x([],y.g)
D.aGd=new A.fq("Perto deste evento, em destaque",24,null,!0,null)
D.bKp=new A.Q(B.bx,D.aGd,null)
D.aGi=new A.fq("Quando e quanto",24,null,!0,null)
D.bKH=new A.Q(B.bx,D.aGi,null)
D.aGj=new A.fq("Onde fica",24,null,!0,null)
D.bKU=new A.Q(B.bx,D.aGj,null)
D.cdO=new A.F("Este evento j\xe1 n\xe3o est\xe1 dispon\xedvel.",null,B.bW,B.a4,null,null,null,null,null,null)
D.bKV=new A.Q(B.ao,D.cdO,null)
D.bXF=new A.Ne(200,null)
D.cg8=new A.F("N\xe3o foi poss\xedvel abrir o site.",null,null,null,null,null,null,null,null,null)
D.bYw=new A.bJ(D.cg8,null,null,null,null,null,null,null,null,null,null,null,null,B.S,!1,null,null,null,B.x,null)
D.cd6=new A.F("Vais com amigos?",null,B.a5,null,null,null,null,null,null,null)
D.chb=new A.F("Faz disto um plano: o dia e o local j\xe1 ficam postos, convidas quem vai e v\xeas onde jantar antes.",null,B.bQ,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e05","dnh",()=>B.bz.$2$1(new C.cNu(),y.o,A.C("+lat,lng(T,T)")))})()};
(a=>{a["uuopgTMCAuDRjZuil9uBDepJJ4o="]=a.current})($__dart_deferred_initializers__);