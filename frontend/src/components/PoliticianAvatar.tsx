'use client';

import React, { useState } from 'react';

interface PoliticianAvatarProps {
  fullName: string;
  partyColorHex?: string;
  imageUrl?: string;
  slug?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const PoliticianAvatar: React.FC<PoliticianAvatarProps> = ({
  fullName,
  partyColorHex = "#4B5563",
  imageUrl,
  slug,
  size = 'md',
  className = ""
}) => {
  const [imageError, setImageError] = useState(false);

  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-11 h-11 text-sm",
    lg: "w-16 h-16 text-lg",
    xl: "w-24 h-24 text-2xl"
  };

  const getSlugFromName = (name: string): string => {
    const n = name.toLowerCase();
    if (n.includes('modi')) return 'narendra-modi';
    if (n.includes('amit') || n.includes('shah')) return 'amit-shah';
    if (n.includes('gadkari')) return 'nitin-gadkari';
    if (n.includes('goyal')) return 'piyush-goyal';
    if (n.includes('gandhi')) return 'rahul-gandhi';
    if (n.includes('shinde')) return 'eknath-shinde';
    if (n.includes('fadnavis')) return 'devendra-fadnavis';
    if (n.includes('ajit')) return 'ajit-pawar';
    if (n.includes('sule')) return 'supriya-sule';
    if (n.includes('sawant')) return 'arvind-sawant';
    if (n.includes('gaikwad')) return 'varsha-gaikwad';
    if (n.includes('aaditya')) return 'aaditya-thackeray';
    if (n.includes('zeeshan')) return 'zeeshan-siddique';
    if (n.includes('nikam')) return 'ujjwal-nikam';
    if (n.includes('yamini')) return 'yamini-jadhav';
    if (n.includes('waikar')) return 'ravindra-waikar';
    if (n.includes('shewale')) return 'rahul-shewale';
    return name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
  };

  const resolvedSlug = slug || getSlugFromName(fullName);
  const candidateUrl = imageUrl || `/images/politicians/${resolvedSlug}.jpg`;

  if (candidateUrl && !imageError) {
    return (
      <div 
        className={`relative rounded-lg overflow-hidden border border-[var(--border)] shrink-0 bg-[var(--subtle)] ${sizeClasses[size]} ${className}`}
      >
        <img
          src={candidateUrl}
          alt={`Portrait of ${fullName}`}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
      </div>
    );
  }

  // Fallback initial badge with party background
  return (
    <div
      className={`relative rounded-lg overflow-hidden border border-[var(--border)] shrink-0 flex items-center justify-center select-none font-bold font-serif-civic ${sizeClasses[size]} ${className}`}
      style={{
        backgroundColor: `${partyColorHex}25`,
        borderColor: `${partyColorHex}50`,
        color: partyColorHex
      }}
      title={fullName}
    >
      <span>{fullName.trim().charAt(0).toUpperCase()}</span>
    </div>
  );
};
