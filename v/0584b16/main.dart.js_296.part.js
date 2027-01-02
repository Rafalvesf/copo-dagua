((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dHU(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d0l(d){var x
A:{if(C.a6Y===d){x="fotografia"
break A}if(C.Hc===d){x="coment\xe1rio"
break A}if(C.Hd===d||C.rA===d){x="mensagem"
break A}x=null}return x},
wA(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wA=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cUx(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wA)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVx(d,i,j),$async$wA)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVf(d,e,g,u),$async$wA)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wA,w)},
aVx(d,e,f){return B.dJT(d,e,f)},
dJT(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVx=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cHw(e),!1,d,!0,!1,null,o),$async$aVx)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.O().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.S(["p_kind",B.dHU(e),"p_target",f,"p_reason",n],o,q),q),$async$aVx)
case 8:s="Obrigado. A equipa vai rever esta "+B.d0l(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c8(null,null,null,null,null,D.x,null,A.h(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVx,w)},
VC:function VC(d,e){this.a=d
this.b=e},
cUx:function cUx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cUu:function cUu(d){this.a=d},
cUv:function cUv(d){this.a=d},
cUw:function cUw(d){this.a=d},
cHw:function cHw(d){this.a=d},
cHv:function cHv(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[155],B)
C=c[238]
E=c[275]
F=c[163]
G=c[414]
B.VC.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cUx.prototype={
$1(d){var x=this,w=null,v=A.a([A.jr(!1,w,w,w,!0,w,w,w,!0,w,C.Pk,w,w,w,w,new B.cUu(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d0l(x.a),w,w,w,w,C.c6C,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jr(!1,w,w,w,!0,w,w,w,!0,w,C.aE4,w,w,w,w,new B.cUv(d),!1,w,w,w,w,w,C.c9n,w,A.h("Bloquear "+x.d,w,w,w,w,D.fX,w,w),w,w,w))
v.push(A.jr(!1,w,w,w,!0,w,w,w,!0,w,C.aDH,w,w,w,w,new B.cUw(d),!1,w,w,w,w,w,w,w,D.d0,w,w,w))
return A.bF(!0,new A.Q(D.cr,A.x(v,D.u,D.h,D.I),w),w,D.Z,!0)},
$S:30}
B.cUu.prototype={
$0(){return A.ao(this.a,!1).ap("report")},
$S:0}
B.cUv.prototype={
$0(){return A.ao(this.a,!1).ap("block")},
$S:0}
B.cUw.prototype={
$0(){return A.ao(this.a,!1).bz()},
$S:0}
B.cHw.prototype={
$1(d){var x,w,v=null,u=A.a([new A.Q(C.atT,A.h("Porque queres denunciar esta "+B.d0l(this.a)+"?",v,v,v,v,E.aaA,v,v),v),C.bM9],y.u)
for(x=0;x<6;++x){w=C.bvl[x]
u.push(A.jr(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cHv(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.Q(D.cr,A.x(u,D.E,D.h,D.I),v),v,D.Z,!0)},
$S:30}
B.cHv.prototype={
$0(){return A.ao(this.a,!1).ap(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VC,A.fd)
w(A.bw,[B.cUx,B.cHw])
w(A.bR,[B.cUu,B.cUv,B.cUw,B.cHv])})()
var y={e:A.C("cI"),u:A.C("r<e>"),w:A.C("c"),q:A.C("di"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.Ng=new A.a0(0,0,0,2)
C.atT=new A.a0(20,8,20,4)
C.Pk=new A.b0(G.vw,null,D.h2,null,null,null)
C.aDH=new A.b0(D.hg,null,null,null,null,null)
C.aE4=new A.b0(D.o3,null,D.y,null,null,null)
C.bT6=new A.W("offensive","Ofensivo ou \xf3dio")
C.bSg=new A.W("harassment","Ass\xe9dio ou amea\xe7as")
C.bRL=new A.W("sexual","Conte\xfado sexual")
C.bT_=new A.W("violence","Viol\xeancia")
C.bSD=new A.W("spam","Spam ou burla")
C.bSd=new A.W("other","Outro motivo")
C.bvl=x([C.bT6,C.bSg,C.bRL,C.bT_,C.bSD,C.bSd],A.C("r<+(c,c)>"))
C.ath=new A.a0(20,0,20,6)
C.cfa=new A.E("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.l8,null,null,null,null,null,null,null)
C.bM9=new A.Q(C.ath,C.cfa,null)
C.a6Y=new B.VC(0,"galleryPhoto")
C.Hc=new B.VC(1,"galleryComment")
C.Hd=new B.VC(2,"groupMessage")
C.rA=new B.VC(3,"message")
C.c6C=new A.P(!0,D.h2,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c9n=new A.E("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["mYw3Ya9O0VeyPzDYUGzXdTi3ngU="]=a.current})($__dart_deferred_initializers__);