((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,H,I,K,C={NH:function NH(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.ay=o
_.ch=p
_.CW=q},d6S:function d6S(){},
dzL(d){return B.f.aI(B.k.k(A.f4(d)),2,"0")+":"+B.f.aI(B.k.k(A.f0(d)),2,"0")},
dDc(d,e){var x=B.c_[A.d6(d)-1],w=B.aJ[A.ag(d)-1],v=e?" "+A.aA(d):""
return x+" "+A.as(d)+" "+w+v},
dUt(d){return new C.On(d,null)},
On:function On(d,e){this.e=d
this.a=e},
bA1:function bA1(d,e,f){this.a=d
this.b=e
this.c=f},
bA0:function bA0(d){this.a=d},
aU4:function aU4(d,e){this.c=d
this.a=e},
cKg:function cKg(){},
aiq:function aiq(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D
J=c[1]
A=c[0]
B=c[2]
E=c[405]
F=c[330]
G=c[235]
H=c[146]
I=c[446]
K=c[76]
C=a.updateHolder(c[63],C)
D=c[445]
C.NH.prototype={
gkB(d){var x=this.d
if(x==null)x=0
return this.c+x},
gaFF(){switch(this.b){case"deposit":var x="Sinal"
break
case"final_payment":x="O resto"
break
case"guest_share":x="A tua parte"
break
default:x="Pagamento"
break}return x}}
C.On.prototype={
b8(d,e){var x=null,w=e.E($.dK4().$1(this.e),y.l),v=w.gu(w),u=y.u,t=A.a([B.dA],u),s=v==null,r=!s
if(r)t.push(new C.aU4(v,x))
t.push(A.qo("Comprovativo","O que pagaste na \xc0 Nossa!."))
if(w.gia()!=null&&s)t.push(D.bPQ)
else if(s)t.push(D.bPe)
else B.e.n(t,this.aZc(0,d,v))
u=A.a([A.jE(B.ds,120,t,x,!0,!1)],u)
if(r)u.push(new A.v5(A.wP("Descarregar PDF",new C.bA1(this,d,v),!1),x,x))
return A.cw(x,B.cG,A.bp(B.ak,u,B.y,B.at,x),!0,x)},
aZc(d,e,f){var x,w,v,u,t=this,s=null,r=f.e,q=f.c,p=y.u
p=A.a([D.aK2,t.a7f(f.gaFF(),A.au(q,!0)),new A.I(B.f9,A.z(A.a([D.cji,B.c6,A.f(A.au(q,!0),s,s,s,s,B.Q,s,s)],p),B.r,B.h,B.i,0,s),s),A.v(s,A.z(A.a([D.cff,B.c6,A.f(A.au(f.gkB(0),!0),s,s,s,s,B.c0,s,s)],p),B.fR,B.h,B.i,0,B.aZ),B.m,s,s,D.aj6,s,s,B.ie,B.f9,s,s,s)],p)
x=f.d
w=x==null
if((w?0:x)>0){x.toString
p.push(new A.I(B.hI,new A.d0(B.dS,s,s,A.f("Inclui "+A.au(x,!0)+" de taxa de servi\xe7o",s,s,s,s,B.cN,s,s),s),s))}v=f.r
if(v>0)p.push(new A.I(B.hI,new A.d0(B.dS,s,s,A.f("Devolvido: "+A.au(v,!0),s,s,s,s,B.cN,s,s),s),s))
p.push(D.aKh)
if(r!=null)p.push(t.a7f("Quando",C.dDc(r,!0)+", "+C.dzL(r)))
p.push(t.a7f("Refer\xeancia",f.w))
v=f.x
u=v==null
p.push(t.asf("NIF na fatura",u?"Sem NIF":H.dlx(v),!0))
p.push(D.aKt)
v=f.z
if(v.length===0)v="O restaurante"
u=u?"":" com o teu NIF"
p.push(new C.aiq("Fatura da refei\xe7\xe3o",v+" passa-a"+u+".",A.au(q,!0),s,s))
if((w?0:x)>0){q=f.ay==="issued"
if(q){w=f.ch
w="Da \xc0 Nossa!"+(w==null?"":", "+w)}else w="Da \xc0 Nossa!, chega por email quando sair."
x.toString
x=A.au(x,!0)
p.push(new C.aiq("Fatura da taxa de servi\xe7o",w,x,q&&f.CW!=null?new C.bA0(f):s,s))}p.push(A.v(s,D.as_,B.m,s,s,new A.L(B.NK,s,s,A.X(6),s,s,B.x),s,s,B.ie,B.dx,s,s,s))
return p},
asf(d,e,f){var x=null,w=f?x:B.dp
return A.v(x,A.z(A.a([A.f(d,x,x,x,x,E.j4,x,x),B.a3,A.T(A.f(e,x,x,x,x,D.c9E,B.cM,x),1)],y.u),B.r,B.h,B.i,0,x),B.m,x,B.o1,new A.L(x,x,w,x,x,x,B.x),x,x,x,x,x,x,x)},
a7f(d,e){return this.asf(d,e,!1)},
Eo(d,e){return this.b3D(d,e)},
b3D(d,e){var x=0,w=A.n(y.q),v=1,u=[],t,s,r,q
var $async$Eo=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:r=d.S(y.v).f
v=3
x=6
return A.d(A.d4("xfiles",""),$async$Eo)
case 6:A.bZ("xfiles")
x=7
return A.d(K.d6N(e),$async$Eo)
case 7:t=g
A.bZ("xfiles")
A.bZ("xfiles")
x=8
return A.d(A.Eb(t,"comprovativo-"+e.w+".pdf","application/pdf"),$async$Eo)
case 8:v=1
x=5
break
case 3:v=2
q=u.pop()
r.a2(D.c4T)
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Eo,w)}}
C.aU4.prototype={
t(d){var x=null,w=this.c,v=w.e,u=A.X(6),t=w.Q
u=A.fe(u,A.v(x,t==null?x:A.kr(t,x,new C.cKg(),!1,B.ba,x,!1,x,x,x),B.m,B.ab,x,x,x,52,x,x,x,x,52))
t=y.u
w=A.a([A.f(w.z,1,B.O,x,x,B.Q,x,x)],t)
if(v!=null)w.push(A.f(C.dDc(v,!1)+" "+C.dzL(v),x,x,x,x,B.cN,x,x))
return new A.I(B.hI,A.z(A.a([u,B.a3,A.T(A.x(w,B.A,B.h,B.i),1)],t),B.r,B.h,B.i,0,x),x)}}
C.aiq.prototype={
t(d){var x,w=this,v=null,u=w.c,t=y.u,s=A.a([A.T(A.x(A.a([A.f(u,v,v,v,v,B.Q,v,v),B.an,A.f(w.d,v,v,v,v,B.cN,v,v)],t),B.A,B.h,B.i),1),B.a7,A.f(w.e,v,v,v,v,B.bp,v,v)],t),r=w.f,q=r==null
if(!q)B.e.n(s,A.a([B.af,D.aHf],t))
x=A.v(v,A.z(s,B.r,B.h,B.i,0,v),B.m,v,B.o0,B.d3,v,v,v,B.eA,v,v,v)
return q?x:A.at(x,r,"Descarregar "+u)}}
var z=a.updateTypes(["E<NH?>(al,c)"])
C.d6S.prototype={
$2(d,e){return this.aMN(d,e)},
aMN(d,a0){var x=0,w=A.n(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$2=A.j(function(a1,a2){if(a1===1)return A.k(a2,w)
for(;;)switch(x){case 0:e=$.P().b
e===$&&A.b()
u=y.w
t=y.b
x=3
return A.d(e.aF("my_payment_receipt",A.U(["p_payment_id",a0],u,t),t),$async$$2)
case 3:s=a2
if(!y.B.b(s)){v=null
x=1
break}e=A.ea(s,u,t)
r=y.m.a(e.h(0,"fee_invoice"))
q=A.y(e.h(0,"invoice_nif_choice"))
if(q==="none")p=null
else{u=A.y(e.h(0,"invoice_nif"))
if(u==null){u=q==null?A.y(e.h(0,"account_nif")):null
p=u}else p=u}A.a1(e.h(0,"id"))
u=e.h(0,"type")
u=A.o(u==null?"":u)
t=A.az(e.h(0,"amount"))
if(t==null)t=null
if(t==null)t=0
o=A.az(e.h(0,"service_fee"))
if(o==null)o=null
n=e.h(0,"paid_at")
n=A.cq(A.o(n==null?"":n))
n=n==null?null:n.c6()
m=e.h(0,"status")
A.o(m==null?"":m)
m=A.az(e.h(0,"refunded_amount"))
if(m==null)m=null
if(m==null)m=0
l=e.h(0,"reference")
l=A.o(l==null?"":l)
k=e.h(0,"payer_name")
k=A.o(k==null?"":k)
j=e.h(0,"partner_name")
j=A.o(j==null?"":j)
i=A.y(e.h(0,"partner_logo"))
i=(i==null?null:B.f.C(i).length===0)===!0?null:A.y(e.h(0,"partner_logo"))
h=e.h(0,"partner_address")
h=A.o(h==null?"":h)
g=e.h(0,"event_date")
A.cq(A.o(g==null?"":g))
e=A.az(e.h(0,"people"))
if(e!=null)B.j.H(e)
e=r==null
g=A.y(e?null:J.i(r,"status"))
f=A.y(e?null:J.i(r,"number"))
v=new C.NH(u,t,o,n,m,l,p,k,j,i,h,g,f,A.y(e?null:J.i(r,"url")))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
C.bA1.prototype={
$0(){return this.a.Eo(this.b,this.c)},
$S:0}
C.bA0.prototype={
$0(){var x=this.a.CW
x.toString
return A.o3(A.dj(x,0,null),B.ip,null)},
$S:0}
C.cKg.prototype={
$3(d,e,f){return B.lZ},
$S:114};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.NH,A.O)
x(C.d6S,A.cj)
x(C.On,A.ev)
w(A.bN,[C.bA1,C.bA0])
w(A.F,[C.aU4,C.aiq])
x(C.cKg,A.bu)})()
A.bw(b.typeUniverse,JSON.parse('{"On":{"K":[],"e":[],"h":[]},"aU4":{"F":[],"e":[],"h":[]},"aiq":{"F":[],"e":[],"h":[]}}'))
var y={l:A.B("ar<NH?>"),u:A.B("p<e>"),B:A.B("a2<@,@>"),w:A.B("c"),v:A.B("dk"),b:A.B("@"),m:A.B("a2<@,@>?"),a:A.B("NH?"),q:A.B("~")};(function constants(){var x=a.makeConstList
D.aio=new A.dA(B.Mq,B.a8,B.a8,B.a8)
D.aj6=new A.L(null,null,D.aio,null,null,null,B.x)
D.c8V=new A.Q(!0,B.Dw,null,null,null,null,14,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cmB=new A.A("N\xe3o \xe9 uma fatura",null,D.c8V,null,null,null,null,null,null,null)
D.c8E=new A.Q(!0,B.Dw,null,null,null,null,13,B.bm,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ckg=new A.A("Serve para saberes o que pagaste. As faturas est\xe3o aqui em cima.",null,D.c8E,null,null,null,null,null,null,null)
D.bBe=x([D.cmB,B.an,D.ckg],y.u)
D.as_=new A.ff(B.aw,B.h,B.i,B.A,null,B.bS,null,0,D.bBe,null)
D.aHf=new A.b0(B.rN,22,B.z,null,null,null)
D.aK2=new A.fb("O que pagaste",24,null,!0,null)
D.aKh=new A.fb("Pagamento",24,null,!0,null)
D.aKt=new A.fb("Faturas",24,null,!0,null)
D.coB=new A.A("N\xe3o deu para abrir este comprovativo. Tenta outra vez.",null,B.cN,null,null,null,null,null,null,null)
D.bPe=new A.I(F.rx,D.coB,null)
D.bPQ=new A.I(G.kg,I.Nn,null)
D.clK=new A.A("N\xe3o foi poss\xedvel criar o PDF. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c4T=new A.bL(D.clK,null,null,null,null,null,null,null,null,null,null,null,null,B.X,!1,null,null,null,B.y,null)
D.c9E=new A.Q(!0,B.z,null,null,null,null,14,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.cp,null,null)
D.cff=new A.A("PAGASTE",null,B.aA,null,null,null,null,null,null,null)
D.cji=new A.A("Total da refei\xe7\xe3o",null,B.cN,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eoU","dK4",()=>B.bl.eH(0,new C.d6S(),y.a,y.w))})()};
(a=>{a["oobkNKkPrWQnXBocal4zzVn0Www="]=a.current})($__dart_deferred_initializers__);