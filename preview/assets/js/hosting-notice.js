// Resolve by the actual hostname; a future host must get its own reviewed notice.
export function hostingNotice(hostname=location.hostname){
 const vercel=hostname.endsWith('.vercel.app');
 const local=['localhost','127.0.0.1','::1'].includes(hostname);
 if(vercel||local)return `${local?'The protected online preview uses':'This website is hosted by'} Vercel. See <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">Vercel’s privacy notice</a>. A login-protected preview uses Vercel authentication separately from this library; that sign-in may involve an account and cookies even though the library does not create student accounts.`;
 return 'The hosting service receives the website requests described above. Its privacy practices apply to those requests.';
}
