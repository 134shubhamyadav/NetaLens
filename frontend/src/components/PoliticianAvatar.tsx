'use client';

import React, { useEffect, useState } from 'react';
import verifiedLeaderPhotosRaw from '@/data/verifiedLeaderPhotos.json';

const VERIFIED_LEADER_PHOTOS = verifiedLeaderPhotosRaw as Record<string, string>;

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
  partyColorHex = '#4B5563',
  imageUrl,
  slug,
  size = 'md',
  className = ''
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [imageUrl, slug, fullName]);

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-16 h-16 text-lg',
    xl: 'w-24 h-24 text-2xl'
  };

  const getSlugFromName = (name: string): string => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const resolvedSlug = (slug || getSlugFromName(fullName)).toLowerCase();
  const mappedPhoto = VERIFIED_LEADER_PHOTOS[resolvedSlug];

  // Priority: 1. Verified local or Wikimedia photo in manifest, 2. Explicit non-broken imageUrl
  const candidateUrl =
    mappedPhoto ||
    (imageUrl && !imageUrl.startsWith('/images/politicians/') ? imageUrl : '');

  if (candidateUrl && !imageError) {
    return (
      <div
        className={`relative rounded-lg overflow-hidden border border-[var(--border)] shrink-0 bg-[var(--subtle)] ${sizeClasses[size]} ${className}`}
      >
        <img
          src={candidateUrl}
          alt={`Official portrait of ${fullName}`}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
      </div>
    );
  }

  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  const initials =
    parts.length >= 2
      ? `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase()
      : fullName.trim().slice(0, 2).toUpperCase();

  return (
    <div
      className={`relative rounded-lg overflow-hidden border shrink-0 flex items-center justify-center select-none font-bold tracking-tight ${sizeClasses[size]} ${className}`}
      style={{
        backgroundColor: `${partyColorHex}18`,
        borderColor: `${partyColorHex}44`,
        color: partyColorHex
      }}
      title={fullName}
    >
      <span>{initials}</span>
    </div>
  );
};
