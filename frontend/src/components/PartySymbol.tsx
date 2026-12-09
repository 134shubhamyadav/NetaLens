'use client';

import React from 'react';
import { getPartyColorByAbbreviation } from '@/data/allIndiaParties';

interface PartySymbolProps {
  partyAbbreviation: string;
  className?: string;
  size?: number;
}

export const PartySymbol: React.FC<PartySymbolProps> = ({
  partyAbbreviation,
  className = 'w-2.5 h-2.5',
  size = 10
}) => {
  const color = getPartyColorByAbbreviation(partyAbbreviation);

  return (
    <span
      className={`inline-block rounded-full shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        boxShadow: `0 0 0 1px ${color}33`
      }}
      title={partyAbbreviation}
      aria-label={`${partyAbbreviation} indicator`}
    />
  );
};
