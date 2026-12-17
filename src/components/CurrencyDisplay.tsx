"use client";

import React from 'react';
import { useCurrency } from '@/contexts/CurrencyContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Currency } from '@/types';

const CURRENCIES: Currency[] = ['INR', 'USD', 'EUR'];

export const CurrencyDisplay: React.FC = () => {
  const { selectedCurrency, setCurrency, getCurrencyInfo } = useCurrency();

  return (
    <Select value={selectedCurrency} onValueChange={setCurrency}>
      <SelectTrigger aria-label="Change currency" className="h-9 w-[110px] border border-white/30 bg-transparent px-2">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {CURRENCIES.map((currency) => {
          const info = getCurrencyInfo(currency);
          return (
            <SelectItem key={currency} value={currency}>
              <div className="flex items-center gap-2">
                <span className="font-medium">{info.symbol}</span>
                <span>{info.code}</span>
              </div>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
};