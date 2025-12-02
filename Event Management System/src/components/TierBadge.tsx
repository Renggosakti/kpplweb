import { Crown, Award, Star, Sparkles, Infinity } from 'lucide-react';

interface TierBadgeProps {
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Infinity';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export default function TierBadge({ tier, size = 'md', showLabel = true }: TierBadgeProps) {
  const tierConfig = {
    Bronze: {
      color: '#CD7F32',
      gradient: 'from-[#CD7F32] to-[#8B5A2B]',
      icon: Award,
    },
    Silver: {
      color: '#C0C0C0',
      gradient: 'from-[#C0C0C0] to-[#A8A8A8]',
      icon: Star,
    },
    Gold: {
      color: '#FFD700',
      gradient: 'from-[#FFD700] to-[#FFA500]',
      icon: Crown,
    },
    Platinum: {
      color: '#E5E4E2',
      gradient: 'from-[#E5E4E2] to-[#C0C0C0]',
      icon: Sparkles,
    },
    Infinity: {
      color: 'transparent',
      gradient: 'from-purple-500 via-pink-500 to-purple-500',
      icon: Infinity,
    },
  };

  const sizeConfig = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-12 h-12 text-base',
  };

  const config = tierConfig[tier];
  const Icon = config.icon;

  return (
    <div className="flex items-center gap-2">
      <div
        className={`bg-gradient-to-br ${config.gradient} ${sizeConfig[size]} rounded-full flex items-center justify-center shadow-lg`}
      >
        <Icon className={`${size === 'sm' ? 'w-3 h-3' : size === 'md' ? 'w-4 h-4' : 'w-6 h-6'} text-white`} />
      </div>
      {showLabel && (
        <span className={`${size === 'sm' ? 'text-sm' : size === 'md' ? 'text-base' : 'text-lg'} text-gray-700`}>
          {tier}
        </span>
      )}
    </div>
  );
}
