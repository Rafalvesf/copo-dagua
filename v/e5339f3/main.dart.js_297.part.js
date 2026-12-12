((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dGI(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d_h(d){var x
A:{if(C.a6N===d){x="fotografia"
break A}if(C.H7===d){x="coment\xe1rio"
break A}if(C.H8===d||C.ry===d){x="mensagem"
break A}x=null}return x},
ww(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$ww=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bP(null,new B.cTu(i,f,g,u),!1,d,!0,!1,null,y.w),$async$ww)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVf(d,i,j),$async$ww)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aUY(d,e,g,u),$async$ww)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$ww,w)},
aVf(d,e,f){return B.dIG(d,e,f)},
dIG(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVf=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bP(null,new B.cGA(e),!1,d,!0,!1,null,o),$async$aVf)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.S(["p_kind",B.dGI(e),"p_target",f,"p_reason",n],o,q),q),$async$aVf)
case 8:s="Obrigado. A equipa vai rever esta "+B.d_h(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a4(A.c7(null,null,null,null,null,D.y,null,A.h(s,null,null,null,null,null,null,null),null,D.U,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVf,w)},
Vw:function Vw(d,e){this.a=d
this.b=e},
cTu:function cTu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTr:function cTr(d){this.a=d},
cTs:function cTs(d){this.a=d},
cTt:function cTt(d){this.a=d},
cGA:function cGA(d){this.a=d},
cGz:function cGz(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[156],B)
C=c[237]
E=c[276]
F=c[164]
G=c[415]
B.Vw.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cTu.prototype={
$1(d){var x=this,w=null,v=A.a([A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.Pa,w,w,w,w,new B.cTr(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d_h(x.a),w,w,w,w,C.c5K,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aDH,w,w,w,w,new B.cTs(d),!1,w,w,w,w,w,C.c8x,w,A.h("Bloquear "+x.d,w,w,w,w,D.hr,w,w),w,w,w))
v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aDj,w,w,w,w,new B.cTt(d),!1,w,w,w,w,w,w,w,D.d0,w,w,w))
return A.bF(!0,new A.Q(D.ck,A.x(v,D.u,D.h,D.J),w),w,D.Z,!0)},
$S:31}
B.cTr.prototype={
$0(){return A.ao(this.a,!1).ao("report")},
$S:0}
B.cTs.prototype={
$0(){return A.ao(this.a,!1).ao("block")},
$S:0}
B.cTt.prototype={
$0(){return A.ao(this.a,!1).bz()},
$S:0}
B.cGA.prototype={
$1(d){var x,w,v=null,u=A.a([new A.Q(C.atB,A.h("Porque queres denunciar esta "+B.d_h(this.a)+"?",v,v,v,v,E.aap,v,v),v),C.bLr],y.u)
for(x=0;x<6;++x){w=C.buP[x]
u.push(A.jp(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cGz(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.Q(D.ck,A.x(u,D.E,D.h,D.J),v),v,D.Z,!0)},
$S:31}
B.cGz.prototype={
$0(){return A.ao(this.a,!1).ao(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vw,A.fm)
w(A.bv,[B.cTu,B.cGA])
w(A.bU,[B.cTr,B.cTs,B.cTt,B.cGz])})()
var y={e:A.B("cH"),u:A.B("r<e>"),w:A.B("c"),q:A.B("dr"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.N8=new A.a1(0,0,0,2)
C.atB=new A.a1(20,8,20,4)
C.Pa=new A.b3(G.vs,null,D.fY,null,null,null)
C.aDj=new A.b3(D.hf,null,null,null,null,null)
C.aDH=new A.b3(D.nY,null,D.x,null,null,null)
C.bSj=new A.Y("offensive","Ofensivo ou \xf3dio")
C.bRu=new A.Y("harassment","Ass\xe9dio ou amea\xe7as")
C.bR1=new A.Y("sexual","Conte\xfado sexual")
C.bSc=new A.Y("violence","Viol\xeancia")
C.bRR=new A.Y("spam","Spam ou burla")
C.bRt=new A.Y("other","Outro motivo")
C.buP=x([C.bSj,C.bRu,C.bR1,C.bSc,C.bRR,C.bRt],A.B("r<+(c,c)>"))
C.asZ=new A.a1(20,0,20,6)
C.ceg=new A.F("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.kf,null,null,null,null,null,null,null)
C.bLr=new A.Q(C.asZ,C.ceg,null)
C.a6N=new B.Vw(0,"galleryPhoto")
C.H7=new B.Vw(1,"galleryComment")
C.H8=new B.Vw(2,"groupMessage")
C.ry=new B.Vw(3,"message")
C.c5K=new A.O(!0,D.fY,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8x=new A.F("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["ryZ2EhHOwRS0e5q8EiCfEYL1rBw="]=a.current})($__dart_deferred_initializers__);