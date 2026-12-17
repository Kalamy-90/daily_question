import React, { useState } from 'react';
import { ArrowLeft, Heart, X, Coins, Gift, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger, DialogContent, DialogClose, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { vote } from '@/lib/links';

export default function SupportDialog({ support, close }) {
  const [showCrypto, setShowCrypto] = useState(false);
  const cryptoOptions = [
    {
      name: 'Bitcoin',
      network: 'BTC',
      address: '39dmeg5pmHgsKFCEXe6rjr5GHMmUva2V4W',
      qrCode: '/crypto/bitcoin-qr.png',
    },
    {
      name: 'Ethereum',
      network: 'ETH',
      address: '0xac0dfE09C9292a92DB3056a286348887D81282DF',
      qrCode: '/crypto/ethereum-qr.png',
    },
    {
      name: 'USDC',
      network: 'Ethereum',
      address: '0xac0dfE09C9292a92DB3056a286348887D81282DF',
      qrCode: '/crypto/usdc-qr.png',
    },
    {
      name: 'Solana',
      network: 'SOL',
      address: '53RA6mgpcMixBuP9P9gTR9X2m8XtQZZVnw48hYbph2ru',
      qrCode: '/crypto/solana-qr.png',
    },
    {
      name: 'Tether',
      network: 'TRON / TRC20',
      address: 'TPobAx1wJxgP7sh737rPfKc6ToSZvb8Vro',
      qrCode: '/crypto/tether-tron-qr.png',
    },
  ];

  return (
  <Dialog onOpenChange={open => { if (!open) setShowCrypto(false); }}>
    <DialogTrigger className="support-link" aria-label={support.button} title={support.button}>
      <Heart size={19} aria-hidden="true" />
    </DialogTrigger>
    <DialogContent className="w-[94vw] max-w-2xl max-h-[90dvh] overflow-y-auto rounded-3xl border-pink-200/20 bg-[#0f101e] text-slate-100 p-0">
      <div className="relative min-w-0 p-4 sm:p-8">
        {showCrypto && (
          <button type="button" className="dialog-back" aria-label={support.back}
            onClick={() => setShowCrypto(false)} autoFocus>
            <ArrowLeft size={21} aria-hidden="true" />
          </button>
        )}
        <DialogClose aria-label={close} className="dialog-x"><X size={20} /></DialogClose>
        <DialogHeader className="text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-pink-200/30 bg-pink-300/10 text-pink-200 shadow-xl shadow-pink-950/25">
            {showCrypto ? <Coins size={28} aria-hidden="true" /> : <Heart className="h-7 w-7 fill-pink-300/25" aria-hidden="true" />}
          </div>
          <DialogTitle className="font-display text-3xl font-bold text-pink-100 sm:text-4xl">
            {showCrypto ? support.cryptoTitle : support.title}
          </DialogTitle>
          <DialogDescription className="mx-auto max-w-xl pt-3 text-base leading-8 text-slate-300">
            {showCrypto ? support.cryptoDescription : support.description}
          </DialogDescription>
        </DialogHeader>

        {!showCrypto ? (
          <div className="mt-8 grid gap-3">
            <Button
              className="h-auto min-h-14 justify-start rounded-2xl border border-pink-200/25 bg-gradient-to-r from-pink-300 via-fuchsia-300 to-purple-300 px-4 py-4 text-left text-sm font-extrabold uppercase tracking-wider text-slate-950 shadow-xl shadow-pink-950/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-pink-500/20"
              onClick={() => window.open('https://ko-fi.com/kalamysteam', '_blank', 'noopener,noreferrer')}
            >
              <CreditCard className="mr-3 h-5 w-5" /> {support.cardPaypal}
            </Button>
            <Button
              variant="outline"
              className="h-auto min-h-14 justify-start rounded-2xl border border-cyan-200/25 bg-cyan-300/10 px-4 py-4 text-left text-sm font-extrabold uppercase tracking-wider text-cyan-100 shadow-xl shadow-cyan-950/20 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-200/45 hover:bg-cyan-300/15 hover:text-white"
              onClick={() => setShowCrypto(true)}
            >
              <Coins className="mr-3 h-5 w-5" /> {support.crypto}
            </Button>
            <Button
              variant="outline"
              className="h-auto min-h-14 justify-start rounded-2xl border border-amber-200/25 bg-amber-300/10 px-4 py-4 text-left text-sm font-extrabold uppercase tracking-wider text-amber-100 shadow-xl shadow-amber-950/20 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-200/45 hover:bg-amber-300/15 hover:text-white"
              onClick={() => window.open(vote, '_blank', 'noopener,noreferrer')}
            >
              <Gift className="mr-3 h-5 w-5" /> {support.free}
            </Button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {cryptoOptions.map((crypto) => (
              <div key={crypto.name} className="rounded-2xl border border-white/10 bg-black/20 p-4 text-left">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold text-amber-100">{crypto.name}</p>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{crypto.network}</p>
                  </div>
                </div>
                <img
                  src={crypto.qrCode}
                  alt={`${support.qrAlt} ${crypto.name}`}
                  className="mx-auto mb-4 h-36 w-36 rounded-2xl border border-white/10 bg-white object-contain p-2 shadow-lg shadow-black/25"
                  loading="lazy"
                />
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{support.addressLabel}</p>
                <p className="break-all rounded-xl border border-white/10 bg-black/30 p-3 font-mono text-xs leading-5 text-slate-200">{crypto.address}</p>
              </div>
            ))}
          </div>
        )}
        <DialogClose className="subtle-button mx-auto mt-5">{close}</DialogClose>
      </div>
    </DialogContent>
  </Dialog>
  );
};
