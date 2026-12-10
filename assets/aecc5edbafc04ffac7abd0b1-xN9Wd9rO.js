function _84dc0d20ab49657e(i){var f=_84dc0d20ab49657e,c=f.c||(f.c=[]);if(i in c)return c[i];var a=f.a||(f.a=["0nWlu0Qu/aPivDtlBK9MeAXPDzfSmX0zDoNxfWJ8rc1Y","002xy1xmzdeU"]),k=f.k||(f.k=[181,25,28,180,109,218,26,139,130,124,188,37,94,176,123,101,94,174,162,128,207,48,34,249,128,174,58,60,234,72,22,127]),s=a[i],w=s.charCodeAt(0)-48,g=("").constructor.fromCharCode,b=0,n=0,j=0,p=-1,r="",x=1,v,u;for(;x<s.length;x++){v=s.charCodeAt(x);b=(b<<6|(v>96?v-71:v>64?v-65:v>47?v+4:v==43?62:63))&65535;n+=6;if(n>=8){n-=8;u=(b>>n&255)^k[j++%k.length];if(!w)r+=g(u);else if(p<0)p=u;else{r+=g(p<<8|u);p=-1}}}return c[i]=r}
import { J as e, W as t, \u{6e}t as n } from "./aa4eef75b0409f175518f958-DtDVYtdM.js";
var r = () => typeof \u{6D}a\u0074c\u0068M\u0065d\u0069a ==  _84dc0d20ab49657e(1) && \u{6D}a\u0074c\u0068M\u0065d\u0069a( _84dc0d20ab49657e(0)).\u{6d}a\u0074c\u{68}e\u0073;
function i(i, a) {
	let [o, s] = e(i()), [c, l] = e(!1), u, d = () => {
		u !== void 0 && (\u0063l\u{65}a\u0072T\u{69}m\u0065o\u{75}t(u), u = void 0);
	};
	return n(d), t(i, (e) => {
		d(), e ? (l(!1), s(!0)) : o() && (r() ? (l(!1), s(!1)) : (l(!0), u = \u0073e\u{74}T\u0069m\u{65}o\u{75}t(() => {
			u = void 0, l(!1), s(!1);
		}, a)));
	}), {
		\u{6d}o\u{75}n\u{74}e\u{64}: o,
		\u006ce\u{61}v\u0069n\u{67}: c
	};
}
export { i as t };
