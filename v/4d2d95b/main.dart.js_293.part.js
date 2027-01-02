((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dGT(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d_m(d){var x
A:{if(C.a6K===d){x="fotografia"
break A}if(C.GW===d){x="coment\xe1rio"
break A}if(C.GX===d||C.rs===d){x="mensagem"
break A}x=null}return x},
wv(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wv=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cTB(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wv)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aV5(d,i,j),$async$wv)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aUN(d,e,g,u),$async$wv)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wv,w)},
aV5(d,e,f){return B.dIR(d,e,f)},
dIR(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aV5=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cGA(e),!1,d,!0,!1,null,o),$async$aV5)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.S(["p_kind",B.dGT(e),"p_target",f,"p_reason",n],o,q),q),$async$aV5)
case 8:s="Obrigado. A equipa vai rever esta "+B.d_m(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c6(null,null,null,null,null,D.x,null,A.i(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aV5,w)},
Vn:function Vn(d,e){this.a=d
this.b=e},
cTB:function cTB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTy:function cTy(d){this.a=d},
cTz:function cTz(d){this.a=d},
cTA:function cTA(d){this.a=d},
cGA:function cGA(d){this.a=d},
cGz:function cGz(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[155],B)
C=c[229]
E=c[265]
F=c[162]
G=c[406]
B.Vn.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cTB.prototype={
$1(d){var x=this,w=null,v=A.a([A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.P8,w,w,w,w,new B.cTy(d),!1,w,w,w,w,w,w,w,A.i("Denunciar "+B.d_m(x.a),w,w,w,w,C.c5O,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aDm,w,w,w,w,new B.cTz(d),!1,w,w,w,w,w,C.c8B,w,A.i("Bloquear "+x.d,w,w,w,w,D.fU,w,w),w,w,w))
v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aCZ,w,w,w,w,new B.cTA(d),!1,w,w,w,w,w,w,w,D.cY,w,w,w))
return A.bE(!0,new A.Q(D.cr,A.w(v,D.u,D.h,D.I),w),w,D.Y,!0)},
$S:29}
B.cTy.prototype={
$0(){return A.ao(this.a,!1).ap("report")},
$S:0}
B.cTz.prototype={
$0(){return A.ao(this.a,!1).ap("block")},
$S:0}
B.cTA.prototype={
$0(){return A.ao(this.a,!1).bu()},
$S:0}
B.cGA.prototype={
$1(d){var x,w,v=null,u=A.a([new A.Q(C.atg,A.i("Porque queres denunciar esta "+B.d_m(this.a)+"?",v,v,v,v,E.aak,v,v),v),C.bLe],y.u)
for(x=0;x<6;++x){w=C.bur[x]
u.push(A.jo(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cGz(d,w),!1,v,v,v,v,v,v,v,A.i(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bE(!0,new A.Q(D.cr,A.w(u,D.E,D.h,D.I),v),v,D.Y,!0)},
$S:29}
B.cGz.prototype={
$0(){return A.ao(this.a,!1).ap(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vn,A.fi)
w(A.bx,[B.cTB,B.cGA])
w(A.bS,[B.cTy,B.cTz,B.cTA,B.cGz])})()
var y={e:A.C("cG"),u:A.C("r<e>"),w:A.C("c"),q:A.C("df"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.N_=new A.Z(0,0,0,2)
C.atg=new A.Z(20,8,20,4)
C.P8=new A.b2(G.vo,null,D.h_,null,null,null)
C.aCZ=new A.b2(D.hd,null,null,null,null,null)
C.aDm=new A.b2(D.nX,null,D.y,null,null,null)
C.bSf=new A.V("offensive","Ofensivo ou \xf3dio")
C.bRp=new A.V("harassment","Ass\xe9dio ou amea\xe7as")
C.bQR=new A.V("sexual","Conte\xfado sexual")
C.bS8=new A.V("violence","Viol\xeancia")
C.bRM=new A.V("spam","Spam ou burla")
C.bRm=new A.V("other","Outro motivo")
C.bur=x([C.bSf,C.bRp,C.bQR,C.bS8,C.bRM,C.bRm],A.C("r<+(c,c)>"))
C.asF=new A.Z(20,0,20,6)
C.cel=new A.F("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.l7,null,null,null,null,null,null,null)
C.bLe=new A.Q(C.asF,C.cel,null)
C.a6K=new B.Vn(0,"galleryPhoto")
C.GW=new B.Vn(1,"galleryComment")
C.GX=new B.Vn(2,"groupMessage")
C.rs=new B.Vn(3,"message")
C.c5O=new A.O(!0,D.h_,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8B=new A.F("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["wfxgvE167izn2hojMdLl6lfdJhk="]=a.current})($__dart_deferred_initializers__);