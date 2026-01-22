import React from 'react';

export const GlobalBackground = () => (
    <div className="fixed inset-0 pointer-events-none z-0">
        {/* Abstract Blobs */}
        <div className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-secondary/5 rounded-full blur-[120px] mix-blend-multiply opacity-40 animate-pulse-glow" />
        <div className="absolute top-[20%] right-[-10%] w-[60vw] h-[60vw] bg-primary/5 rounded-full blur-[100px] mix-blend-multiply opacity-40" />
        <div className="absolute bottom-[-10%] left-[20%] w-[40vw] h-[40vw] bg-secondary/10 rounded-full blur-[80px] mix-blend-overlay opacity-50" />

        {/* Texture & Grid */}
        <div className="absolute inset-0 opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat brightness-100 contrast-150" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
    </div>
);
