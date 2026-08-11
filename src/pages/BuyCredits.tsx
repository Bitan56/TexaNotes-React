import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BACKEND_URL } from '../config';
import { Coins, Check, QrCode, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';

const MY_UPI_ID = "bitanchakraborty00@okhdfcbank"; 
const PAYEE_NAME = "TexaNotes";

interface CreditPackage {
  price: number;
  credits: number;
  popular?: boolean;
}

const packages: CreditPackage[] = [
  { price: 10, credits: 10 },
  { price: 25, credits: 30, popular: true },
  { price: 50, credits: 70 },
  { price: 100, credits: 150 }
];

export const BuyCredits: React.FC = () => {
  const { userName } = useAuth();
  const navigate = useNavigate();

  const [selectedPkg, setSelectedPkg] = useState<CreditPackage | null>(packages[1]);
  const [requesting, setRequesting] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const price = selectedPkg ? selectedPkg.price : 0;
  const credits = selectedPkg ? selectedPkg.credits : 0;

  const upiUri = `upi://pay?pa=${MY_UPI_ID}&pn=${PAYEE_NAME}&am=${price}&cu=INR`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiUri)}`;

  const handleVerifyPayment = async () => {
    if (!userName) {
      alert('You must be logged in to claim credits.');
      navigate('/login');
      return;
    }

    if (!selectedPkg) {
      alert('Please select a credit package.');
      return;
    }

    setRequesting(true);
    setStatusMsg(null);

    try {
      const response = await fetch(`${BACKEND_URL}/api/credits/request-credits`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: userName,
          amountPaid: price,
          creditsToAdd: credits
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert('Payment request sent! The developer will verify your payment and add credits shortly.');
        navigate('/');
      } else {
        setStatusMsg(data.message || 'Failed to submit request.');
      }
    } catch (err) {
      console.error(err);
      setStatusMsg('Network error occurred while submitting request.');
    } finally {
      setRequesting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8">
      
      {/* Title */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-xs font-bold uppercase tracking-wider">
          <Coins className="w-4 h-4 text-amber-500" /> Refill Wallet
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">
          Get TexaNotes Credits
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Unlock premium study materials & lecture notes using credits. Choose a package below.
        </p>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {packages.map((pkg) => {
          const isSelected = selectedPkg?.price === pkg.price;
          return (
            <div
              key={pkg.price}
              onClick={() => setSelectedPkg(pkg)}
              className={`relative cursor-pointer p-6 rounded-3xl border-2 transition-all text-center flex flex-col justify-between space-y-4 ${
                isSelected
                  ? 'bg-amber-500/10 border-amber-500 shadow-lg shadow-amber-500/10'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-amber-300'
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-amber-500 text-white font-bold text-[10px] uppercase tracking-wider shadow-sm">
                  Most Popular
                </span>
              )}

              <div className="space-y-2 pt-2">
                <p className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 flex items-center justify-center gap-1">
                  <Coins className="w-6 h-6" /> +{pkg.credits}
                </p>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Credits
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-700">
                <p className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  ₹{pkg.price}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Payment Section */}
      {selectedPkg && (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-md max-w-2xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Pay ₹{price} for {credits} Credits
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Scan QR code using GPay/PhonePe/Paytm or tap button on mobile.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
            {/* QR Code */}
            <div className="p-2 bg-white rounded-2xl shadow-sm border border-slate-200">
              <img src={qrUrl} alt="UPI Payment QR Code" className="w-44 h-44 rounded-xl" />
            </div>

            <div className="space-y-3 text-center md:text-left max-w-xs">
              <div>
                <p className="text-[11px] text-slate-400 uppercase font-semibold">UPI ID</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{MY_UPI_ID}</p>
              </div>

              {/* Mobile Deep Link Button */}
              <a
                href={upiUri}
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all"
              >
                Pay via UPI App (Mobile) <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {statusMsg && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{statusMsg}</span>
            </div>
          )}

          {/* Action Button */}
          <button
            onClick={handleVerifyPayment}
            disabled={requesting}
            className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            {requesting ? 'Submitting Request...' : 'I Have Paid (Request Verification)'}
          </button>
        </div>
      )}

    </div>
  );
};
