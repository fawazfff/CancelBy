import './globals.css';
export const metadata={title:'CancelBy — Know the last day you can cancel',description:'CancelBy shows every trial and Pi subscription by the last day you can cancel, alerts you before money leaves, and proves downtime for refunds.',openGraph:{title:'CancelBy',description:'Know the last day you can cancel. On Pi.',images:['/og.svg']},icons:{icon:'/icon.svg'}};
export default function RootLayout({children}){return <html lang="en"><body>{children}<script src="https://sdk.minepi.com/pi-sdk.js"></script></body></html>}
