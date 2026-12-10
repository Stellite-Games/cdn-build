function _8bf16707bd6e3609(i){var f=_8bf16707bd6e3609,c=f.c||(f.c=[]);if(i in c)return c[i];var a=f.a||(f.a=["0x3h12kCtdfnuGA","0xm152AGzbu6vEdVLOsUIESzX","0mmpo0QG2c//nU9BEN95U","0mmpo0QG2c//nU9hKMd1UDDDKx/jhWFaU7A","0xm152AGzbu6vG8hEc8Y","0wWt92h6qdfn2UdVLP8QUFy2DzebiVE2W78FX","0mmpo0QG2c//nU8pTKMYNE3E","0xm152AGzbu6vD9NLN9NWCD/Ay+E","0xm152AGzbu4","0xm152AGzbu6vHtBEPdtWCi7dj/qgXUCQ5d0","0mmpo0QG2c//nU9tRP50NSg","0xm152AGzbu6vHtBKMd4ISCrKj7Y","03W1oxB7gNaTxCNlJMtkPAHDJw+2qQw","0mmpo0QG2c//nU89KMNkYSDPPzOmuHw","0xm152AGzbu6vCspTKMYN","0xm152AGzbu6vEN1MMA","0mmpo0QG2c//nU95JP9MQSDHe0a21X0+b6ctJEw","0mmpo0QG2c//nU95JMd8VFnPaxq35Hw","0mmpo0QG2c//nU9FMMNQOFirc268","0mmpo0QG2c//nU85EN95WEjHczuTg"]),k=f.k||(f.k=[181,25,28,180,109,218,26,139,130,124,188,37,94,176,123,101,94,174,162,128,207,48,34,249,128,174,58,60,234,72,22,127]),s=a[i],w=s.charCodeAt(0)-48,g=("").constructor.fromCharCode,b=0,n=0,j=0,p=-1,r="",x=1,v,u;for(;x<s.length;x++){v=s.charCodeAt(x);b=(b<<6|(v>96?v-71:v>64?v-65:v>47?v+4:v==43?62:63))&65535;n+=6;if(n>=8){n-=8;u=(b>>n&255)^k[j++%k.length];if(!w)r+=g(u);else if(p<0)p=u;else{r+=g(p<<8|u);p=-1}}}return c[i]=r}
var e =  _8bf16707bd6e3609(8), t = {
	[_8bf16707bd6e3609(0)]:  _8bf16707bd6e3609(19),
	[_8bf16707bd6e3609(5)]:  _8bf16707bd6e3609(3),
	[_8bf16707bd6e3609(4)]:  _8bf16707bd6e3609(10),
	[_8bf16707bd6e3609(14)]:  _8bf16707bd6e3609(6),
	[_8bf16707bd6e3609(7)]:  _8bf16707bd6e3609(13),
	[_8bf16707bd6e3609(1)]:  _8bf16707bd6e3609(18),
	[_8bf16707bd6e3609(15)]:  _8bf16707bd6e3609(2),
	[_8bf16707bd6e3609(9)]:  _8bf16707bd6e3609(16),
	[_8bf16707bd6e3609(11)]:  _8bf16707bd6e3609(17)
}, n = [
	 _8bf16707bd6e3609(4),
	 _8bf16707bd6e3609(1),
	 _8bf16707bd6e3609(15),
	 _8bf16707bd6e3609(9),
	 _8bf16707bd6e3609(11)
], r = \u{4F}b\u{6a}e\u0063t.\u0076a\u{6C}u\u{65}s(t);
function i(e, n) {
	let r = \u{4F}b\u{6a}e\u0063t.\u0068a\u{73}O\u{77}n(t, e) ? t[e] : void 0;
	if (!r) return !1;
	try {
		let e = new \u0055R\u{4C}(n, \u{6c}o\u{63}a\u0074i\u{6f}n.\u0068r\u0065f);
		return e.\u006fr\u{69}g\u{69}n ===  _8bf16707bd6e3609(12) && e.\u0070a\u{74}h\u{6e}a\u{6D}e === r && !e.\u0073e\u0061r\u{63}h && !e.\u0068a\u{73}h;
	} catch {
		return !1;
	}
}
function a(e, t) {
	return n.\u0069n\u0063l\u0075d\u0065s(e) && i(e, t);
}
function o(e) {
	return n.\u{73}o\u006de((t) => i(t, e));
}
export { a, o as i, r as n, i as r, e as t };
