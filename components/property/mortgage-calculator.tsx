"use client";

import { useMemo, useState } from "react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/utils";

export function MortgageCalculator({ price }: { price: number }) {
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);

  const { monthly, loanAmount, downPayment, totalInterest } = useMemo(() => {
    const downPayment = (price * downPct) / 100;
    const loanAmount = price - downPayment;
    const monthlyRate = rate / 100 / 12;
    const n = years * 12;
    const monthly =
      monthlyRate === 0
        ? loanAmount / n
        : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
    const totalInterest = monthly * n - loanAmount;
    return { monthly, loanAmount, downPayment, totalInterest };
  }, [price, downPct, rate, years]);

  return (
    <div className="grid grid-cols-1 gap-10 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-2">
      <div className="flex flex-col gap-7">
        <div>
          <div className="mb-2.5 flex items-center justify-between">
            <Label>Down Payment</Label>
            <span className="text-sm text-muted-foreground">
              {downPct}% · {formatPrice(downPayment)}
            </span>
          </div>
          <Slider min={5} max={80} step={1} value={[downPct]} onValueChange={([v]) => setDownPct(v)} />
        </div>

        <div>
          <div className="mb-2.5 flex items-center justify-between">
            <Label>Interest Rate</Label>
            <span className="text-sm text-muted-foreground">{rate.toFixed(2)}%</span>
          </div>
          <Slider min={2} max={12} step={0.1} value={[rate]} onValueChange={([v]) => setRate(v)} />
        </div>

        <div>
          <Label className="mb-2.5">Loan Term</Label>
          <div className="flex gap-2">
            {[15, 20, 30].map((y) => (
              <button
                key={y}
                onClick={() => setYears(y)}
                className={`flex-1 rounded-xl border py-2.5 text-sm font-medium transition-colors ${
                  years === y ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/40"
                }`}
              >
                {y} years
              </button>
            ))}
          </div>
        </div>

        <div>
          <Label className="mb-2.5">Home Price</Label>
          <Input value={formatPrice(price)} readOnly className="bg-muted" />
        </div>
      </div>

      <div className="flex flex-col justify-center rounded-2xl bg-brand-gray p-8 text-center dark:bg-muted">
        <p className="text-sm font-medium text-muted-foreground">Estimated Monthly Payment</p>
        <p className="mt-2 text-4xl font-semibold text-primary sm:text-5xl">{formatPrice(Math.round(monthly))}</p>
        <div className="mx-auto mt-8 grid w-full max-w-xs grid-cols-2 gap-4 text-left text-sm">
          <div>
            <p className="text-muted-foreground">Loan Amount</p>
            <p className="font-semibold">{formatPrice(Math.round(loanAmount))}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Down Payment</p>
            <p className="font-semibold">{formatPrice(Math.round(downPayment))}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Total Interest</p>
            <p className="font-semibold">{formatPrice(Math.round(totalInterest))}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Loan Term</p>
            <p className="font-semibold">{years} years</p>
          </div>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Estimate excludes taxes, insurance, and HOA dues. Contact an advisor for a precise quote.
        </p>
      </div>
    </div>
  );
}
