'use client';

import React, { useState, useEffect } from 'react';
import { getPartyColorByAbbreviation } from '@/data/allIndiaParties';
import { getPartyLogoUrl } from '@/data/partyLogos';

interface PartySymbolProps {
  partyAbbreviation: string;
  partySlug?: string;
  partyName?: string;
  className?: string;
  size?: number;
  withFrame?: boolean;
}

export const PartySymbol: React.FC<PartySymbolProps> = ({
  partyAbbreviation,
  partySlug,
  partyName,
  className = '',
  size = 14,
  withFrame = false
}) => {
  const [imgError, setImgError] = useState(false);
  const color = getPartyColorByAbbreviation(partyAbbreviation);
  const logoUrl = getPartyLogoUrl(partyAbbreviation, partySlug);

  useEffect(() => {
    setImgError(false);
  }, [partyAbbreviation, partySlug]);

  if (logoUrl && !imgError) {
    // When size is tiny (e.g. inside colored pills, size <= 16), wrap in a crisp white circular/rounded backing for contrast
    const isSmallBadge = size <= 16;
    const renderSize = isSmallBadge ? Math.max(size + 4, 14) : size;

    return (
      <span
        className={`inline-flex items-center justify-center shrink-0 overflow-hidden bg-white ${
          withFrame ? 'rounded-lg border border-[var(--border)] p-1 shadow-2xs' : 'rounded-sm p-[1px]'
        } ${className}`}
        style={{
          width: withFrame ? renderSize + 8 : renderSize,
          height: withFrame ? renderSize + 8 : renderSize
        }}
        title={partyName || partyAbbreviation}
      >
        <img
          src={logoUrl}
          alt={`${partyName || partyAbbreviation} official election symbol`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      </span>
    );
  }

  // Graceful fallback for Independent / unrecognized local parties
  if (size >= 24) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg shrink-0 font-bold text-white tracking-tight ${className}`}
        style={{
          width: size,
          height: size,
          backgroundColor: color,
          fontSize: Math.max(10, Math.round(size * 0.34))
        }}
        title={partyName || partyAbbreviation}
        aria-label={`${partyAbbreviation} symbol`}
      >
        {partyAbbreviation.slice(0, 3)}
      </span>
    );
  }

  return (
    <span
      className={`inline-block rounded-full shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        boxShadow: `0 0 0 1px ${color}33`
      }}
      title={partyName || partyAbbreviation}
      aria-label={`${partyAbbreviation} indicator`}
    />
  );
};
