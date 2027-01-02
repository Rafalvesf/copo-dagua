((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,H,I,K,C={NM:function NM(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.CW=q},d7X:function d7X(){},
dB9(d){return B.f.aI(B.k.k(A.f5(d)),2,"0")+":"+B.f.aI(B.k.k(A.f0(d)),2,"0")},
dEC(d,e){var x=B.bY[A.d5(d)-1],w=B.aJ[A.ag(d)-1],v=e?" "+A.aA(d):""
return x+" "+A.at(d)+" "+w+v},
dVU(d){return new C.Os(d,null)},
Os:function Os(d,e){this.e=d
this.a=e},
bAn:function bAn(d,e,f){this.a=d
this.b=e
this.c=f},
bAm:function bAm(d){this.a=d},
aUo:function aUo(d,e){this.c=d
this.a=e},
cL9:function cL9(){},
aiD:function aiD(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D
J=c[1]
A=c[0]
B=c[2]
E=c[410]
F=c[333]
G=c[238]
H=c[149]
I=c[450]
K=c[77]
C=a.updateHolder(c[64],C)
D=c[449]
C.NM.prototype={
gkB(d){var x=this.d
if(x==null)x=0
return this.c+x},
gaFV(){switch(this.b){case"deposit":var x="Sinal"
break
case"final_payment":x="O resto"
break
case"guest_share":x="A tua parte"
break
default:x="Pagamento"
break}return x}}
C.Os.prototype={
b7(d,e){var x=null,w=e.E($.dLv().$1(this.e),y.l),v=w.gu(w),u=y.u,t=A.a([B.dA],u),s=v==null,r=!s
if(r)t.push(new C.aUo(v,x))
t.push(A.qq("Comprovativo","O que pagaste na \xc0 Nossa!."))
if(w.gia()!=null&&s)t.push(D.bPZ)
else if(s)t.push(D.bPn)
else B.e.n(t,this.aZv(0,d,v))
u=A.a([A.jI(B.ds,120,t,x,!0,!1)],u)
if(r)u.push(new A.v7(A.wP("Descarregar PDF",new C.bAn(this,d,v),!1),x,x))
return A.cx(x,B.cJ,A.bn(B.ak,u,B.y,B.as,x),!0,x)},
aZv(d,e,f){var x,w,v,u,t=this,s=null,r=f.e,q=f.c,p=y.u
p=A.a([D.aK8,t.a7r(f.gaFV(),A.au(q,!0)),new A.I(B.fa,A.z(A.a([D.cjt,B.c6,A.f(A.au(q,!0),s,s,s,s,B.Q,s,s)],p),B.r,B.h,B.i,0,s),s),A.u(s,A.z(A.a([D.cfo,B.c6,A.f(A.au(f.gkB(0),!0),s,s,s,s,B.c0,s,s)],p),B.fT,B.h,B.i,0,B.aZ),B.m,s,s,D.aje,s,s,B.ih,B.fa,s,s,s)],p)
x=f.d
w=x==null
if((w?0:x)>0){x.toString
p.push(new A.I(B.hM,new A.cY(B.dT,s,s,A.f("Inclui "+A.au(x,!0)+" de taxa de servi\xe7o",s,s,s,s,B.cP,s,s),s),s))}v=f.r
if(v>0)p.push(new A.I(B.hM,new A.cY(B.dT,s,s,A.f("Devolvido: "+A.au(v,!0),s,s,s,s,B.cP,s,s),s),s))
p.push(D.aKn)
if(r!=null)p.push(t.a7r("Quando",C.dEC(r,!0)+", "+C.dB9(r)))
p.push(t.a7r("Refer\xeancia",f.w))
v=f.x
u=v==null
p.push(t.ast("NIF na fatura",u?"Sem NIF":H.dmR(v),!0))
p.push(D.aKz)
v=f.z
if(v.length===0)v="O restaurante"
u=u?"":" com o teu NIF"
p.push(new C.aiD("Fatura da refei\xe7\xe3o",v+" passa-a"+u+".",A.au(q,!0),s,s))
if((w?0:x)>0){q=f.ay==="issued"
if(q){w=f.ch
w="Da \xc0 Nossa!"+(w==null?"":", "+w)}else w="Da \xc0 Nossa!, chega por email quando sair."
x.toString
x=A.au(x,!0)
p.push(new C.aiD("Fatura da taxa de servi\xe7o",w,x,q&&f.CW!=null?new C.bAm(f):s,s))}p.push(A.u(s,D.as6,B.m,s,s,new A.L(B.NP,s,s,A.W(6),s,s,B.x),s,s,B.ih,B.dx,s,s,s))
return p},
ast(d,e,f){var x=null,w=f?x:B.dp
return A.u(x,A.z(A.a([A.f(d,x,x,x,x,E.j6,x,x),B.a3,A.T(A.f(e,x,x,x,x,D.c9O,B.cO,x),1)],y.u),B.r,B.h,B.i,0,x),B.m,x,B.o5,new A.L(x,x,w,x,x,x,B.x),x,x,x,x,x,x,x)},
a7r(d,e){return this.ast(d,e,!1)},
Es(d,e){return this.b3W(d,e)},
b3W(d,e){var x=0,w=A.n(y.q),v=1,u=[],t,s,r,q
var $async$Es=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:r=d.S(y.v).f
v=3
x=6
return A.d(A.d3("xfiles",""),$async$Es)
case 6:A.bX("xfiles")
x=7
return A.d(K.d7S(e),$async$Es)
case 7:t=g
A.bX("xfiles")
A.bX("xfiles")
x=8
return A.d(A.Ef(t,"comprovativo-"+e.w+".pdf","application/pdf"),$async$Es)
case 8:v=1
x=5
break
case 3:v=2
q=u.pop()
r.a2(D.c50)
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Es,w)}}
C.aUo.prototype={
t(d){var x=null,w=this.c,v=w.e,u=A.W(6),t=w.Q
u=A.f2(u,A.u(x,t==null?x:A.ks(t,x,new C.cL9(),!1,B.b8,x,!1,x,x,x),B.m,B.ab,x,x,x,52,x,x,x,x,52))
t=y.u
w=A.a([A.f(w.z,1,B.O,x,x,B.Q,x,x)],t)
if(v!=null)w.push(A.f(C.dEC(v,!1)+" "+C.dB9(v),x,x,x,x,B.cP,x,x))
return new A.I(B.hM,A.z(A.a([u,B.a3,A.T(A.x(w,B.A,B.h,B.i),1)],t),B.r,B.h,B.i,0,x),x)}}
C.aiD.prototype={
t(d){var x,w=this,v=null,u=w.c,t=y.u,s=A.a([A.T(A.x(A.a([A.f(u,v,v,v,v,B.Q,v,v),B.an,A.f(w.d,v,v,v,v,B.cP,v,v)],t),B.A,B.h,B.i),1),B.a7,A.f(w.e,v,v,v,v,B.bp,v,v)],t),r=w.f,q=r==null
if(!q)B.e.n(s,A.a([B.af,D.aHk],t))
x=A.u(v,A.z(s,B.r,B.h,B.i,0,v),B.m,v,B.o4,B.d4,v,v,v,B.eC,v,v,v)
return q?x:A.ar(x,r,"Descarregar "+u)}}
var z=a.updateTypes(["E<NM?>(al,c)"])
C.d7X.prototype={
$2(d,e){return this.aN4(d,e)},
aN4(d,a0){var x=0,w=A.n(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$2=A.j(function(a1,a2){if(a1===1)return A.k(a2,w)
for(;;)switch(x){case 0:e=$.O().b
e===$&&A.b()
u=y.w
t=y.b
x=3
return A.d(e.aD("my_payment_receipt",A.U(["p_payment_id",a0],u,t),t),$async$$2)
case 3:s=a2
if(!y.B.b(s)){v=null
x=1
break}e=A.e8(s,u,t)
r=y.m.a(e.h(0,"fee_invoice"))
q=A.y(e.h(0,"invoice_nif_choice"))
if(q==="none")p=null
else{u=A.y(e.h(0,"invoice_nif"))
if(u==null){u=q==null?A.y(e.h(0,"account_nif")):null
p=u}else p=u}A.a0(e.h(0,"id"))
u=e.h(0,"type")
u=A.o(u==null?"":u)
t=A.az(e.h(0,"amount"))
if(t==null)t=null
if(t==null)t=0
o=A.az(e.h(0,"service_fee"))
if(o==null)o=null
n=e.h(0,"paid_at")
n=A.co(A.o(n==null?"":n))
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
A.co(A.o(g==null?"":g))
e=A.az(e.h(0,"people"))
if(e!=null)B.j.H(e)
e=r==null
g=A.y(e?null:J.i(r,"status"))
f=A.y(e?null:J.i(r,"number"))
v=new C.NM(u,t,o,n,m,l,p,k,j,i,h,g,f,A.y(e?null:J.i(r,"url")))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
C.bAn.prototype={
$0(){return this.a.Es(this.b,this.c)},
$S:0}
C.bAm.prototype={
$0(){var x=this.a.CW
x.toString
return A.mG(A.de(x,0,null),B.hj,null)},
$S:0}
C.cL9.prototype={
$3(d,e,f){return B.kK},
$S:108};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.NM,A.P)
x(C.d7X,A.ci)
x(C.Os,A.ev)
w(A.bN,[C.bAn,C.bAm])
w(A.F,[C.aUo,C.aiD])
x(C.cL9,A.bs)})()
A.bt(b.typeUniverse,JSON.parse('{"Os":{"K":[],"e":[],"h":[]},"aUo":{"F":[],"e":[],"h":[]},"aiD":{"F":[],"e":[],"h":[]}}'))
var y={l:A.B("as<NM?>"),u:A.B("p<e>"),B:A.B("a2<@,@>"),w:A.B("c"),v:A.B("dh"),b:A.B("@"),m:A.B("a2<@,@>?"),a:A.B("NM?"),q:A.B("~")};(function constants(){var x=a.makeConstList
D.aiw=new A.dA(B.Mu,B.a8,B.a8,B.a8)
D.aje=new A.L(null,null,D.aiw,null,null,null,B.x)
D.c94=new A.Q(!0,B.DA,null,null,null,null,14,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cmS=new A.A("N\xe3o \xe9 uma fatura",null,D.c94,null,null,null,null,null,null,null)
D.c8O=new A.Q(!0,B.DA,null,null,null,null,13,B.bm,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cku=new A.A("Serve para saberes o que pagaste. As faturas est\xe3o aqui em cima.",null,D.c8O,null,null,null,null,null,null,null)
D.bBk=x([D.cmS,B.an,D.cku],y.u)
D.as6=new A.ff(B.aw,B.h,B.i,B.A,null,B.bT,null,0,D.bBk,null)
D.aHk=new A.b0(B.rO,22,B.z,null,null,null)
D.aK8=new A.fc("O que pagaste",24,null,!0,null)
D.aKn=new A.fc("Pagamento",24,null,!0,null)
D.aKz=new A.fc("Faturas",24,null,!0,null)
D.coW=new A.A("N\xe3o deu para abrir este comprovativo. Tenta outra vez.",null,B.cP,null,null,null,null,null,null,null)
D.bPn=new A.I(F.ry,D.coW,null)
D.bPZ=new A.I(G.kk,I.Ns,null)
D.cm_=new A.A("N\xe3o foi poss\xedvel criar o PDF. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c50=new A.bL(D.cm_,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.y,null)
D.c9O=new A.Q(!0,B.z,null,null,null,null,14,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.cq,null,null)
D.cfo=new A.A("PAGASTE",null,B.aA,null,null,null,null,null,null,null)
D.cjt=new A.A("Total da refei\xe7\xe3o",null,B.cP,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eqq","dLv",()=>B.bi.en(0,new C.d7X(),y.a,y.w))})()};
(a=>{a["NUfIW2ASEjlXc0nLByhjrw7W0mY="]=a.current})($__dart_deferred_initializers__);