import React, { useState } from 'react';
import { Calculator, CheckCircle2, Info, Coins, RotateCcw } from 'lucide-react';

export const ZakatCalculator = () => {
  const [currency, setCurrency] = useState('ETB');
  const [nisabStandard, setNisabStandard] = useState('gold'); // 'gold' (85g) | 'silver' (595g)
  const [goldPricePerGram, setGoldPricePerGram] = useState('11500'); // Editable local rate
  const [silverPricePerGram, setSilverPricePerGram] = useState('140');

  const [cash, setCash] = useState('');
  const [goldValue, setGoldValue] = useState('');
  const [businessGoods, setBusinessGoods] = useState('');
  const [investments, setInvestments] = useState('');
  const [debtsDue, setDebtsDue] = useState('');

  const handleCurrencyChange = (curr) => {
    setCurrency(curr);
    if (curr === 'USD') {
      setGoldPricePerGram('85');
      setSilverPricePerGram('1.05');
    } else if (curr === 'SAR') {
      setGoldPricePerGram('320');
      setSilverPricePerGram('3.9');
    } else if (curr === 'EUR') {
      setGoldPricePerGram('78');
      setSilverPricePerGram('0.96');
    } else {
      setGoldPricePerGram('11500');
      setSilverPricePerGram('140');
    }
  };

  const num = (v) => Math.max(0, parseFloat(v) || 0);

  const totalAssets =
    num(cash) + num(goldValue) + num(businessGoods) + num(investments);
  const netZakatable = Math.max(0, totalAssets - num(debtsDue));

  const nisabThreshold =
    nisabStandard === 'gold'
      ? 85 * num(goldPricePerGram)
      : 595 * num(silverPricePerGram);

  const isEligible = nisabThreshold > 0 && netZakatable >= nisabThreshold;
  const zakatPayable = isEligible ? netZakatable * 0.025 : 0;

  const formatMoney = (val) =>
    `${currency} ${val.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;

  const resetAll = () => {
    setCash('');
    setGoldValue('');
    setBusinessGoods('');
    setInvestments('');
    setDebtsDue('');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#064E3B] via-[#0F766E] to-[#022C22] p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-1">
          <Calculator className="w-4 h-4" />
          <span>Obligatory Charity Pillar</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          Offline Zakat Calculator (2.5%)
        </h2>
        <p className="text-xs text-emerald-100/85 mt-1 max-w-lg">
          Calculate your annual Zakat al-Mal accurately on savings, gold, silver, and trade inventory held for one lunar year (Hawl).
        </p>
      </div>

      {/* Settings & Nisab Card */}
      <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
            <Coins className="w-4 h-4 text-[#D4AF37]" /> Currency & Nisab Standard
          </h3>
          <button
            onClick={resetAll}
            className="text-xs font-semibold text-gray-500 hover:text-emerald-700 dark:hover:text-amber-300 flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Values
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
              Currency
            </label>
            <select
              value={currency}
              onChange={(e) => handleCurrencyChange(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm outline-none"
            >
              <option value="ETB">ETB (Ethiopian Birr)</option>
              <option value="USD">USD ($ US Dollar)</option>
              <option value="SAR">SAR (Saudi Riyal)</option>
              <option value="EUR">EUR (€ Euro)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
              Nisab Standard
            </label>
            <select
              value={nisabStandard}
              onChange={(e) => setNisabStandard(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm outline-none"
            >
              <option value="gold">Gold Standard (85 grams)</option>
              <option value="silver">Silver Standard (595 grams)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
              Current Price / Gram ({nisabStandard})
            </label>
            <input
              type="number"
              min="0"
              value={nisabStandard === 'gold' ? goldPricePerGram : silverPricePerGram}
              onChange={(e) =>
                nisabStandard === 'gold'
                  ? setGoldPricePerGram(e.target.value)
                  : setSilverPricePerGram(e.target.value)
              }
              className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm outline-none"
            />
          </div>
        </div>

        <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs flex items-center gap-2 text-emerald-900 dark:text-emerald-200">
          <Info className="w-4 h-4 shrink-0 text-[#064E3B] dark:text-[#D4AF37]" />
          <span>
            Minimum Nisab Threshold ({nisabStandard === 'gold' ? '85g Gold' : '595g Silver'}):{' '}
            <strong>{formatMoney(nisabThreshold)}</strong>
          </span>
        </div>
      </div>

      {/* Assets Input Grid */}
      <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 shadow-sm space-y-4">
        <h3 className="font-bold text-sm text-gray-900 dark:text-white">
          Enter Zakatable Wealth & Liabilities
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Cash on Hand & Bank Balances', value: cash, set: setCash, placeholder: '0.00' },
            { label: 'Value of Gold & Silver Owned', value: goldValue, set: setGoldValue, placeholder: '0.00' },
            { label: 'Business Inventory & Trade Goods', value: businessGoods, set: setBusinessGoods, placeholder: '0.00' },
            { label: 'Shares, Investments & Receivables', value: investments, set: setInvestments, placeholder: '0.00' },
            { label: 'Short-Term Debts & Bills Due (Deducted)', value: debtsDue, set: setDebtsDue, placeholder: '0.00' }
          ].map((field, idx) => (
            <div key={idx}>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                {field.label}
              </label>
              <input
                type="number"
                min="0"
                value={field.value}
                onChange={(e) => field.set(e.target.value)}
                placeholder={field.placeholder}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-600/40"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Calculation Result Card */}
      <div
        className={`rounded-3xl p-6 text-white shadow-xl transition ${
          isEligible
            ? 'bg-gradient-to-br from-[#064E3B] to-[#022C22]'
            : 'bg-gradient-to-br from-slate-700 to-slate-900'
        }`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-emerald-200 block">
              Net Zakatable Wealth
            </span>
            <span className="text-xl font-bold">{formatMoney(netZakatable)}</span>
          </div>

          <div>
            <span className="text-[11px] uppercase tracking-wider text-emerald-200 block">
              Nisab Status
            </span>
            <span className="text-sm font-bold flex items-center gap-1.5 mt-0.5">
              {isEligible ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" /> Eligible for Zakat
                </>
              ) : (
                'Below Nisab Threshold (No Zakat Due)'
              )}
            </span>
          </div>

          <div className="bg-black/25 rounded-2xl p-4 text-center border border-white/10">
            <span className="text-[11px] uppercase tracking-wider text-amber-300 block">
              Total Zakat Due (2.5%)
            </span>
            <span className="text-2xl font-extrabold text-[#D4AF37]">
              {formatMoney(zakatPayable)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
