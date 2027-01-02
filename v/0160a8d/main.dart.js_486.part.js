((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
alG(d,e){return A.bO(null,new C.cT6(e),!1,d,!0,!0,null,y.v)},
ddS(d){var x=d.cx,w=x==null,v=w?null:A.kD("/invite/"+x),u=d.gcF(),t=v==null?"":" Confirma a tua presen\xe7a aqui: "+v
x=w?"":"\nC\xf3digo do evento: "+x
return"Est\xe1s convidado/a para o evento de "+u+"!"+t+x},
cT6:function cT6(d){this.a=d},
Jy:function Jy(d,e){this.c=d
this.a=e},
ads:function ads(){this.d=!1
this.c=this.a=null},
bWK:function bWK(d,e){this.a=d
this.b=e},
bWL:function bWL(d,e){this.a=d
this.b=e},
bWM:function bWM(d){this.a=d},
bWN:function bWN(){},
Cf:function Cf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D
J=c[1]
A=c[0]
B=c[2]
E=c[233]
F=c[126]
C=a.updateHolder(c[99],C)
D=c[425]
C.Jy.prototype={
P(){return new C.ads()}}
C.ads.prototype={
gau3(){var x,w,v,u,t=this.a.c,s=t.r
if(s==null){x=t.x
t=x==null?t.w:x
return t==null?"":t}t=B.f.aa(B.im[A.ap(s)-1],0,3)
w=A.hm(s)===0&&A.h8(s)===0?"":" "+F.dLx(s)
x=this.a.c
v=x.x
v=(v==null?null:v.length!==0)===!0?v:x.w
x=B.ci[A.e6(s)-1]
u=(v==null?null:v.length!==0)===!0?", "+A.p(v):""
return x+" "+A.aw(s)+" "+t.toLowerCase()+w+u},
Vb(){var x=0,w=A.n(y.v),v=this
var $async$Vb=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=2
return A.d(A.us(A.du("https://wa.me/?text="+A.l4(2,C.ddS(v.a.c),B.b9,!1),0,null),B.m3,null),$async$Vb)
case 2:return A.l(null,w)}})
return A.m($async$Vb,w)},
Ta(){var x=0,w=A.n(y.v),v=1,u=[],t=this,s,r,q,p
var $async$Ta=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
s=$.rF()
r=C.ddS(t.a.c)
x=6
return A.d(s.hF(0,A.tU(!0,null,null,"Convite, "+t.a.c.gcF(),r,null)),$async$Ta)
case 6:v=1
x=5
break
case 3:v=2
p=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Ta,w)},
Rk(){var x=0,w=A.n(y.v),v,u=this,t,s
var $async$Rk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.a.c.cx
s=s==null?null:A.kD("/invite/"+s)
if(s==null)s=u.a.c.cx
x=3
return A.d(A.kB(s==null?"":s),$async$Rk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new C.bWK(u,t))
case 1:return A.l(v,w)}})
return A.m($async$Rk,w)},
biN(){var x=this,w=x.a.c.cx,v=w==null?null:A.kD("/invite/"+w)
if(v==null)v=x.a.c.cx
if(v==null)return
w=x.c
w.toString
A.bO(null,new C.bWL(x,v),!1,w,!0,!1,null,y.b)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=A.aR(d,p,y.x).w,n=q.a.c,m=n.wp(n.ay)
n=q.gbah()
x=q.d
w=x?B.cR:B.kH
x=x?"Link copiado":"Copiar link"
v=y.u
u=A.a([new C.Cf(B.eU,"Enviar por WhatsApp","O convite com o link",q.gbmg(),p),new C.Cf(B.ii,"Partilhar no Instagram","Escolhe o Instagram na partilha do telem\xf3vel",n,p),new C.Cf(B.vv,"Convidar pessoas da app","Quem segues e j\xe1 tem conta",new C.bWM(d),p),new C.Cf(B.qi,"Mostrar o QR","Para lerem com a c\xe2mara",q.gbiM(),p),new C.Cf(w,x,"Cola onde quiseres",q.gaZ3(),p),new C.Cf(B.hI,"Mais op\xe7\xf5es","Mensagens, email e outras apps",n,p)],v)
n=A.aB(m==null?A.y(p,p,B.r,B.cp,p,p,p,p,p,p,p,p,p):A.m6(m,p,new C.bWN(),!1,B.bm,p,!1,p,p,p),64,64)
x=A.a([A.i(q.a.c.gcF(),1,B.S,p,p,B.a5,p,p)],v)
if(q.gau3().length!==0)x.push(A.i(q.gau3(),2,B.S,p,p,B.hs,p,p))
n=A.a([D.chc,B.aL,D.ccv,B.a_,A.K(A.a([n,B.ag,A.a1(A.x(x,B.G,B.h,B.k),1)],v),B.u,B.h,B.k,0,p),B.M],v)
for(x=A.dk(u,0,y.l),w=J.al(x.a),t=x.b,x=new A.bn(w,t,A.u(x).i("bn<1>"));x.q();){s=x.c
s=s>=0?new A.V(t+s,w.gD(w)):A.ah(A.bJ())
r=A.a([],v)
if(s.a>0)r.push(B.h1)
r.push(new A.bG(1,B.ao,s.b,p))
B.e.n(n,r)}return A.aB(new A.Q(new A.Z(20,12,20,16+o.r.d),A.x(n,B.E,B.h,B.k),p),o.a.b*0.76,p)}}
C.Cf.prototype={
t(d){var x=this,w=null,v=x.d,u=y.u
return A.aI(A.y(w,A.K(A.a([A.y(w,A.b_(x.c,B.y,w,w,22),B.r,w,w,B.lr,w,44,w,w,w,w,44),B.ag,A.a1(A.x(A.a([A.i(v,w,w,w,w,B.a5,w,w),A.i(x.e,1,B.S,w,w,B.L,w,w)],u),B.G,B.bR,B.k),1),D.aDG],u),B.u,B.h,B.k,0,w),B.r,B.as,E.tK,w,w,w,w,w,w,w,w),x.f,v)}}
var z=a.updateTypes(["D<~>()","Jy(N)","~()"])
C.cT6.prototype={
$1(d){return new C.Jy(this.a,null)},
$S:z+1}
C.bWK.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bWL.prototype={
$1(d){var x,w=null,v=A.a5(6),u=y.u
v=A.a([D.c89,B.aw,D.c8Q,B.a_,A.y(w,A.ax_(B.t,this.b,B.yk,B.yl,B.Y,"QR do convite",220),B.r,w,w,new A.R(B.al,w,w,v,w,w,B.z),w,w,w,B.ch,w,w,w)],u)
x=this.a.a.c.cx
if(x!=null)B.e.n(v,A.a([B.V,A.i("C\xf3digo "+x,w,w,w,w,B.L,w,w)],u))
return new A.Q(D.asO,A.x(v,B.u,B.h,B.I),w)},
$S:65}
C.bWM.prototype={
$0(){var x=this.a,w=A.ad(x)
A.ao(x,!1).by()
w.fE("/guests/convidar",y.q)},
$S:0}
C.bWN.prototype={
$3(d,e,f){var x=null
return A.y(x,x,B.r,B.cp,x,x,x,x,x,x,x,x,x)},
$S:51};(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.ads.prototype,"gbmg","Vb",0)
x(w,"gbah","Ta",0)
x(w,"gaZ3","Rk",0)
x(w,"gbiM","biN",2)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bx,[C.cT6,C.bWL,C.bWN])
w(C.Jy,A.I)
w(C.ads,A.a2)
x(A.bS,[C.bWK,C.bWM])
w(C.Cf,A.G)})()
A.bF(b.typeUniverse,JSON.parse('{"Jy":{"I":[],"e":[],"f":[]},"ads":{"a2":["Jy"]},"Cf":{"G":[],"e":[],"f":[]}}'))
var y={u:A.B("r<e>"),x:A.B("dP"),l:A.B("e"),b:A.B("@"),q:A.B("M?"),v:A.B("~")};(function constants(){D.asO=new A.Z(20,16,20,32)
D.aDG=new A.b2(B.eV,20,B.y,null,null,null)
D.c89=new A.F("O QR do convite",null,B.b6,null,null,null,null,null,null,null)
D.c8Q=new A.F("Para lerem com a c\xe2mara.",null,B.L,null,null,null,null,null,null,null)
D.ccv=new A.F("Convida para o evento.",null,B.L,null,null,null,null,null,null,null)
D.chc=new A.F("Partilhar",null,B.b6,null,null,null,null,null,null,null)})()};
(a=>{a["sspDGKmMX3a+fizt8PE3moL6QN4="]=a.current})($__dart_deferred_initializers__);