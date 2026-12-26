((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dHx(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d00(d){var x
A:{if(C.a6X===d){x="fotografia"
break A}if(C.H9===d){x="coment\xe1rio"
break A}if(C.Ha===d||C.ry===d){x="mensagem"
break A}x=null}return x},
wA(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wA=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bQ(null,new B.cUb(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wA)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVt(d,i,j),$async$wA)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVb(d,e,g,u),$async$wA)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wA,w)},
aVt(d,e,f){return B.dJw(d,e,f)},
dJw(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVt=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bQ(null,new B.cHc(e),!1,d,!0,!1,null,o),$async$aVt)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.S(["p_kind",B.dHx(e),"p_target",f,"p_reason",n],o,q),q),$async$aVt)
case 8:s="Obrigado. A equipa vai rever esta "+B.d00(e)+" em menos de 24 horas."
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
return A.m($async$aVt,w)},
VC:function VC(d,e){this.a=d
this.b=e},
cUb:function cUb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cU8:function cU8(d){this.a=d},
cU9:function cU9(d){this.a=d},
cUa:function cUa(d){this.a=d},
cHc:function cHc(d){this.a=d},
cHb:function cHb(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[155],B)
C=c[235]
E=c[273]
F=c[163]
G=c[413]
B.VC.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cUb.prototype={
$1(d){var x=this,w=null,v=A.a([A.jq(!1,w,w,w,!0,w,w,w,!0,w,C.Pi,w,w,w,w,new B.cU8(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d00(x.a),w,w,w,w,C.c6w,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jq(!1,w,w,w,!0,w,w,w,!0,w,C.aE1,w,w,w,w,new B.cU9(d),!1,w,w,w,w,w,C.c9h,w,A.h("Bloquear "+x.d,w,w,w,w,D.fX,w,w),w,w,w))
v.push(A.jq(!1,w,w,w,!0,w,w,w,!0,w,C.aDE,w,w,w,w,new B.cUa(d),!1,w,w,w,w,w,w,w,D.d0,w,w,w))
return A.bG(!0,new A.Q(D.cr,A.x(v,D.u,D.h,D.J),w),w,D.Z,!0)},
$S:31}
B.cU8.prototype={
$0(){return A.ap(this.a,!1).ap("report")},
$S:0}
B.cU9.prototype={
$0(){return A.ap(this.a,!1).ap("block")},
$S:0}
B.cUa.prototype={
$0(){return A.ap(this.a,!1).bA()},
$S:0}
B.cHc.prototype={
$1(d){var x,w,v=null,u=A.a([new A.Q(C.atR,A.h("Porque queres denunciar esta "+B.d00(this.a)+"?",v,v,v,v,E.aaz,v,v),v),C.bM4],y.u)
for(x=0;x<6;++x){w=C.bvf[x]
u.push(A.jq(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cHb(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.Q(D.cr,A.x(u,D.E,D.h,D.J),v),v,D.Z,!0)},
$S:31}
B.cHb.prototype={
$0(){return A.ap(this.a,!1).ap(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VC,A.fm)
w(A.by,[B.cUb,B.cHc])
w(A.bR,[B.cU8,B.cU9,B.cUa,B.cHb])})()
var y={e:A.C("cH"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dk"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.Nd=new A.a0(0,0,0,2)
C.atR=new A.a0(20,8,20,4)
C.Pi=new A.b2(G.vr,null,D.h3,null,null,null)
C.aDE=new A.b2(D.hh,null,null,null,null,null)
C.aE1=new A.b2(D.o2,null,D.y,null,null,null)
C.bT0=new A.W("offensive","Ofensivo ou \xf3dio")
C.bSa=new A.W("harassment","Ass\xe9dio ou amea\xe7as")
C.bRF=new A.W("sexual","Conte\xfado sexual")
C.bSU=new A.W("violence","Viol\xeancia")
C.bSx=new A.W("spam","Spam ou burla")
C.bS7=new A.W("other","Outro motivo")
C.bvf=x([C.bT0,C.bSa,C.bRF,C.bSU,C.bSx,C.bS7],A.C("r<+(c,c)>"))
C.ate=new A.a0(20,0,20,6)
C.cf3=new A.E("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.l5,null,null,null,null,null,null,null)
C.bM4=new A.Q(C.ate,C.cf3,null)
C.a6X=new B.VC(0,"galleryPhoto")
C.H9=new B.VC(1,"galleryComment")
C.Ha=new B.VC(2,"groupMessage")
C.ry=new B.VC(3,"message")
C.c6w=new A.O(!0,D.h3,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c9h=new A.E("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["sMYmm300OklaGr4RmBldObWeKUo="]=a.current})($__dart_deferred_initializers__);