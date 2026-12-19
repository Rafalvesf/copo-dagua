((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dH4(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d_A(d){var x
A:{if(C.a6T===d){x="fotografia"
break A}if(C.H8===d){x="coment\xe1rio"
break A}if(C.H9===d||C.rv===d){x="mensagem"
break A}x=null}return x},
wy(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wy=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bP(null,new B.cTM(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wy)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVm(d,i,j),$async$wy)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aV4(d,e,g,u),$async$wy)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wy,w)},
aVm(d,e,f){return B.dJ2(d,e,f)},
dJ2(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVm=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bP(null,new B.cGQ(e),!1,d,!0,!1,null,o),$async$aVm)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.S(["p_kind",B.dH4(e),"p_target",f,"p_reason",n],o,q),q),$async$aVm)
case 8:s="Obrigado. A equipa vai rever esta "+B.d_A(e)+" em menos de 24 horas."
u=2
x=7
break
case 5:u=4
m=t.pop()
s="N\xe3o foi poss\xedvel enviar a den\xfancia. Tenta outra vez."
x=7
break
case 4:x=2
break
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c7(null,null,null,null,null,D.x,null,A.h(s,null,null,null,null,null,null,null),null,D.S,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVm,w)},
VA:function VA(d,e){this.a=d
this.b=e},
cTM:function cTM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTJ:function cTJ(d){this.a=d},
cTK:function cTK(d){this.a=d},
cTL:function cTL(d){this.a=d},
cGQ:function cGQ(d){this.a=d},
cGP:function cGP(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[155],B)
C=c[234]
E=c[273]
F=c[163]
G=c[412]
B.VA.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cTM.prototype={
$1(d){var x=this,w=null,v=A.a([A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.Pe,w,w,w,w,new B.cTJ(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d_A(x.a),w,w,w,w,C.c6a,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aDQ,w,w,w,w,new B.cTK(d),!1,w,w,w,w,w,C.c8X,w,A.h("Bloquear "+x.d,w,w,w,w,D.fV,w,w),w,w,w))
v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aDs,w,w,w,w,new B.cTL(d),!1,w,w,w,w,w,w,w,D.d0,w,w,w))
return A.bF(!0,new A.Q(D.cm,A.x(v,D.u,D.h,D.J),w),w,D.Z,!0)},
$S:31}
B.cTJ.prototype={
$0(){return A.ap(this.a,!1).ao("report")},
$S:0}
B.cTK.prototype={
$0(){return A.ap(this.a,!1).ao("block")},
$S:0}
B.cTL.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
B.cGQ.prototype={
$1(d){var x,w,v=null,u=A.a([new A.Q(C.atI,A.h("Porque queres denunciar esta "+B.d_A(this.a)+"?",v,v,v,v,E.aav,v,v),v),C.bLL],y.u)
for(x=0;x<6;++x){w=C.bv0[x]
u.push(A.jp(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cGP(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.Q(D.cm,A.x(u,D.E,D.h,D.J),v),v,D.Z,!0)},
$S:31}
B.cGP.prototype={
$0(){return A.ap(this.a,!1).ao(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VA,A.fn)
w(A.bx,[B.cTM,B.cGQ])
w(A.bQ,[B.cTJ,B.cTK,B.cTL,B.cGP])})()
var y={e:A.B("cH"),u:A.B("r<e>"),w:A.B("c"),q:A.B("dk"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.N9=new A.a1(0,0,0,2)
C.atI=new A.a1(20,8,20,4)
C.Pe=new A.b3(G.vr,null,D.h0,null,null,null)
C.aDs=new A.b3(D.hg,null,null,null,null,null)
C.aDQ=new A.b3(D.nZ,null,D.y,null,null,null)
C.bSH=new A.W("offensive","Ofensivo ou \xf3dio")
C.bRR=new A.W("harassment","Ass\xe9dio ou amea\xe7as")
C.bRl=new A.W("sexual","Conte\xfado sexual")
C.bSA=new A.W("violence","Viol\xeancia")
C.bSd=new A.W("spam","Spam ou burla")
C.bRO=new A.W("other","Outro motivo")
C.bv0=x([C.bSH,C.bRR,C.bRl,C.bSA,C.bSd,C.bRO],A.B("r<+(c,c)>"))
C.at4=new A.a1(20,0,20,6)
C.ceK=new A.E("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.kg,null,null,null,null,null,null,null)
C.bLL=new A.Q(C.at4,C.ceK,null)
C.a6T=new B.VA(0,"galleryPhoto")
C.H8=new B.VA(1,"galleryComment")
C.H9=new B.VA(2,"groupMessage")
C.rv=new B.VA(3,"message")
C.c6a=new A.O(!0,D.h0,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8X=new A.E("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["E6chZVWxrVtVjSrJVbs1Y4BFjKA="]=a.current})($__dart_deferred_initializers__);