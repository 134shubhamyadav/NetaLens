'use client';

import React from 'react';

interface PartySymbolProps {
  partyAbbreviation: string;
  className?: string;
  size?: number;
}

export const PartySymbol: React.FC<PartySymbolProps> = ({ 
  partyAbbreviation, 
  className = "w-2.5 h-2.5", 
  size = 10 
}) => {
  const norm = partyAbbreviation.toUpperCase().replace(/[^A-Z]/g, '');

  const getPartyColor = (p: string) => {
    switch (p) {
      case 'BJP':
        return '#EA580C';
      case 'INC':
        return '#0284C7';
      case 'SSUBT':
      case 'SS':
        return '#F97316';
      case 'SHS':
        return '#D97706';
      case 'NCP':
        return '#0EA5E9';
      case 'AAP':
        return '#2563EB';
      default:
        return '#64748B';
    }
  };

  const color = getPartyColor(norm);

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
