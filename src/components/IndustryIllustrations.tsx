import type { IndustryItem } from '../data/agencyData';

export function IndustryMiniPicture({
  iconName,
}: {
  iconName: IndustryItem['iconName'];
}) {
  switch (iconName) {
    // 1. Makeup Artists — Rose, Plum & Gold Lipstick + Brush + Sparkles
    case 'Sparkles':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-makeup" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF7AA2" />
              <stop offset="100%" stopColor="#8B2252" />
            </linearGradient>
            <linearGradient id="gold-m" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE082" />
              <stop offset="100%" stopColor="#D4A017" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="12" fill="url(#bg-makeup)" />
          <circle cx="50" cy="14" r="14" fill="#FFD1DC" opacity="0.22" />
          {/* Lipstick */}
          <rect x="15" y="34" width="13" height="20" rx="2" fill="#23192D" />
          <rect x="16.5" y="28" width="10" height="7" rx="1" fill="url(#gold-m)" />
          <path d="M17.5 28V18l8-4v14z" fill="#FF3B6F" />
          <path d="M17.5 18l8-4v3.5l-8 3z" fill="#FF85A2" />
          {/* Makeup Brush */}
          <g transform="rotate(14 42 36)">
            <rect x="39.5" y="30" width="4.5" height="24" rx="2" fill="#3B1D36" />
            <rect x="39" y="24" width="5.5" height="7" rx="1" fill="url(#gold-m)" />
            <path d="M36 24c0-7 2-11 5.75-11s5.75 4 5.75 11z" fill="#FFE0EC" />
            <path d="M37 22c0-5 1.8-8.5 4.75-8.5s4.75 3.5 4.75 8.5z" fill="#F48FB1" />
          </g>
          {/* Sparkles */}
          <path d="M14 14l1.2 3.2L18.4 18.4l-3.2 1.2L14 22.8l-1.2-3.2-3.2-1.2 3.2-1.2z" fill="#FFF3B0" />
          <circle cx="52" cy="48" r="2.2" fill="#FFF3B0" />
        </svg>
      );

    // 2. Beauty Salons — Soft Coral/Lavender Lotus Flower & Golden Drops
    case 'Heart':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-salon" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F9A8D4" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="12" fill="url(#bg-salon)" />
          <circle cx="32" cy="34" r="19" fill="#FFFFFF" opacity="0.16" />
          {/* Lotus petals */}
          <path d="M32 45c-11-1-19-8-19-16 8 0 15 4 19 16z" fill="#FCE7F3" />
          <path d="M32 45c11-1 19-8 19-16-8 0-15 4-19 16z" fill="#FBCFE8" />
          <path d="M32 45c-8-6-11-15-9-23 7 3 11 11 9 23z" fill="#F9A8D4" />
          <path d="M32 45c8-6 11-15 9-23-7 3-11 11-9 23z" fill="#F472B6" />
          <path d="M32 45c-6-8-6-18 0-27 6 9 6 19 0 27z" fill="#FFF5F7" />
          <ellipse cx="32" cy="47" rx="14" ry="3.2" fill="#FDE68A" />
          <circle cx="32" cy="12" r="2.2" fill="#FEF08A" />
          <circle cx="16" cy="20" r="1.6" fill="#FFFFFF" opacity="0.85" />
          <circle cx="48" cy="19" r="1.8" fill="#FEF08A" />
        </svg>
      );

    // 3. Interior Designers — Warm Terracotta, Amber & Cream Cozy Living Scene
    case 'Home':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-interior" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#9A3412" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="12" fill="url(#bg-interior)" />
          {/* Arch window */}
          <path d="M18 42V23a14 14 0 0 1 28 0v19z" fill="#FEF3C7" />
          <path d="M32 9v33M18 27h28" stroke="#D97706" strokeWidth="1.5" opacity="0.45" />
          {/* Pendant lamp */}
          <line x1="32" y1="9" x2="32" y2="20" stroke="#451A03" strokeWidth="1.6" />
          <path d="M25 26a7 7 0 0 1 14 0z" fill="#B45309" />
          <ellipse cx="32" cy="26" rx="3.5" ry="1.8" fill="#FDE68A" />
          {/* Modern sofa */}
          <rect x="12" y="39" width="40" height="10" rx="4" fill="#1E293B" />
          <rect x="16" y="34" width="32" height="8" rx="3" fill="#0F766E" />
          <rect x="11" y="40" width="6" height="10" rx="2.5" fill="#14B8A6" />
          <rect x="47" y="40" width="6" height="10" rx="2.5" fill="#14B8A6" />
          <rect x="16" y="49" width="3" height="5" rx="1" fill="#FCD34D" />
          <rect x="45" y="49" width="3" height="5" rx="1" fill="#FCD34D" />
          {/* Plant leaf */}
          <path d="M51 39c0-5 3-9 6-9-1 5-3 9-6 9z" fill="#86EFAC" />
        </svg>
      );

    // 4. Restaurants and Cafes — Emerald Green, Saffron Gold Cloche & Leaf
    case 'Utensils':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-food" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#065F46" />
            </linearGradient>
            <linearGradient id="cloche" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="12" fill="url(#bg-food)" />
          {/* Steam wisps */}
          <path d="M24 22c-2-3 2-5 0-8M32 20c-2-3 2-5 0-8M40 22c-2-3 2-5 0-8" stroke="#FEF9C3" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.9" />
          {/* Golden cloche dome */}
          <circle cx="32" cy="24" r="3" fill="#FFFBEB" />
          <path d="M13 44a19 19 0 0 1 38 0z" fill="url(#cloche)" />
          <path d="M19 41a14 14 0 0 1 11-11" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" fill="none" />
          {/* Serving tray */}
          <rect x="9" y="44" width="46" height="5" rx="2.5" fill="#F8FAFC" />
          <rect x="13" y="49" width="38" height="3" rx="1.5" fill="#F59E0B" />
          {/* Fresh herbs */}
          <path d="M49 20c3-4 8-4 8 0-3 4-7 4-8 0z" fill="#A7F3D0" />
          <circle cx="15" cy="28" r="2.2" fill="#FDE047" />
        </svg>
      );

    // 5. Coaching Academies — Royal Blue, Sky Cyan & Gold Graduation Cap
    case 'GraduationCap':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-coach" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="12" fill="url(#bg-coach)" />
          <circle cx="32" cy="30" r="20" fill="#60A5FA" opacity="0.22" />
          {/* Cap base */}
          <path d="M20 34v10c0 3 5.4 6 12 6s12-3 12-6V34z" fill="#0F172A" />
          {/* Cap top */}
          <polygon points="32,16 54,27 32,38 10,27" fill="#1E293B" />
          <polygon points="32,18 50,27 32,36 14,27" fill="#334155" />
          {/* Gold tassel */}
          <circle cx="32" cy="27" r="2.4" fill="#FBBF24" />
          <path d="M32 27l16 7v11" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <circle cx="48" cy="46" r="3" fill="#FDE047" />
          {/* Rising spark star */}
          <path d="M16 14l1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1z" fill="#FDE047" />
        </svg>
      );

    // 6. Educational Institutes — Teal, Coral & Cream Colourful Book Stack
    case 'BookOpen':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-edu" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#0F4C5C" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="12" fill="url(#bg-edu)" />
          {/* Bottom Book */}
          <rect x="11" y="42" width="42" height="9" rx="2.5" fill="#F97316" />
          <rect x="14" y="44" width="36" height="5" rx="1" fill="#FFF7ED" />
          {/* Middle Book */}
          <rect x="14" y="32" width="36" height="9" rx="2.5" fill="#6366F1" />
          <rect x="17" y="34" width="30" height="5" rx="1" fill="#EEF2FF" />
          {/* Top Open Book */}
          <path d="M14 29c0-7 9-11 18-8v13c-9-3-18 1-18-5z" fill="#FEF3C7" />
          <path d="M50 29c0-7-9-11-18-8v13c9-3 18 1 18-5z" fill="#FFFBEB" />
          <path d="M32 21v13" stroke="#D97706" strokeWidth="1.5" />
          {/* Red Bookmark & Golden Apple */}
          <path d="M39 20v8l2.5-2 2.5 2v-8z" fill="#EF4444" />
          <circle cx="32" cy="14" r="3" fill="#FDE047" />
        </svg>
      );

    // 7. Real Estate Businesses — Sapphire, Golden Skyline & House
    case 'Building2':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-estate" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="12" fill="url(#bg-estate)" />
          <circle cx="48" cy="16" r="6" fill="#FDE047" opacity="0.9" />
          {/* High-rise Tower */}
          <rect x="13" y="16" width="18" height="36" rx="2" fill="#E0F2FE" />
          <rect x="17" y="21" width="4" height="4" rx="0.8" fill="#0284C7" />
          <rect x="23" y="21" width="4" height="4" rx="0.8" fill="#F59E0B" />
          <rect x="17" y="29" width="4" height="4" rx="0.8" fill="#F59E0B" />
          <rect x="23" y="29" width="4" height="4" rx="0.8" fill="#0284C7" />
          <rect x="17" y="37" width="4" height="4" rx="0.8" fill="#0284C7" />
          <rect x="23" y="37" width="4" height="4" rx="0.8" fill="#0284C7" />
          {/* Modern House */}
          <path d="M28 38l13-11 13 11v14H28z" fill="#FEF3C7" />
          <path d="M25 39l16-14 16 14" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="37" y="42" width="8" height="10" rx="1" fill="#B45309" />
          <rect x="10" y="51" width="44" height="3" rx="1.5" fill="#FBBF24" />
        </svg>
      );

    // 8. Consultants — Deep Violet, Mint & Golden Strategy Chart
    case 'Compass':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-consult" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="12" fill="url(#bg-consult)" />
          {/* Strategy Board */}
          <rect x="11" y="15" width="42" height="30" rx="4" fill="#F5F3FF" />
          {/* Chart bars */}
          <rect x="17" y="31" width="6" height="9" rx="1.5" fill="#38BDF8" />
          <rect x="26" y="25" width="6" height="15" rx="1.5" fill="#34D399" />
          <rect x="35" y="20" width="6" height="20" rx="1.5" fill="#FBBF24" />
          <path d="M18 28l9-6 9-4 9-5" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="45" cy="13" r="4" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Stand legs */}
          <path d="M24 45l-4 7M40 45l4 7" stroke="#C4B5FD" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    // 9. Startups — Vivid Coral, Sunset Orange & Gold Rocket
    case 'Rocket':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-startup" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="12" fill="url(#bg-startup)" />
          <circle cx="16" cy="16" r="1.8" fill="#FEF08A" />
          <circle cx="48" cy="18" r="2.2" fill="#FFFFFF" />
          <circle cx="50" cy="40" r="1.6" fill="#FEF08A" />
          {/* Flame */}
          <path d="M27 42l5 12 5-12z" fill="#FEF08A" />
          <path d="M29.5 42l2.5 7 2.5-7z" fill="#F97316" />
          {/* Side fins */}
          <path d="M22 33l-6 9 9-2z" fill="#4F46E5" />
          <path d="M42 33l6 9-9-2z" fill="#4F46E5" />
          {/* Rocket body */}
          <path d="M32 10c7 7 10 18 10 31H22c0-13 3-24 10-31z" fill="#FFFFFF" />
          <path d="M32 10c4 4 6.5 9 8 15H24c1.5-6 4-11 8-15z" fill="#F59E0B" />
          <circle cx="32" cy="30" r="4.5" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="1.5" />
        </svg>
      );

    // 10. Small Businesses — Warm Honey-Gold & Berry Boutique Storefront
    case 'Store':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-shop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#BE185D" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="12" fill="url(#bg-shop)" />
          {/* Building wall */}
          <rect x="13" y="25" width="38" height="26" rx="2" fill="#FFFBEB" />
          {/* Window & Door */}
          <rect x="18" y="34" width="14" height="11" rx="1.5" fill="#38BDF8" />
          <rect x="36" y="34" width="10" height="17" rx="1.5" fill="#9D174D" />
          <circle cx="43" cy="43" r="1.2" fill="#FDE047" />
          {/* Awning stripes */}
          <path d="M10 26l4-10h36l4 10z" fill="#E11D48" />
          <path d="M18 16h8l-1 10h-8zM34 16h8l2 10h-8z" fill="#FFFFFF" />
          <circle cx="15" cy="26" r="4.5" fill="#E11D48" />
          <circle cx="24" cy="26" r="4.5" fill="#FFFFFF" />
          <circle cx="32" cy="26" r="4.5" fill="#E11D48" />
          <circle cx="40" cy="26" r="4.5" fill="#FFFFFF" />
          <circle cx="49" cy="26" r="4.5" fill="#E11D48" />
        </svg>
      );

    // 11. Freelancers — Turquoise, Indigo & Coral Creative Laptop Studio
    case 'UserCheck':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-freelance" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#4338CA" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="12" fill="url(#bg-freelance)" />
          {/* Laptop screen */}
          <rect x="12" y="18" width="40" height="26" rx="3" fill="#0F172A" />
          <rect x="15" y="21" width="34" height="20" rx="1.5" fill="#E0F2FE" />
          <rect x="18" y="24" width="14" height="6" rx="1" fill="#F43F5E" />
          <rect x="34" y="24" width="12" height="14" rx="1" fill="#FBBF24" />
          <rect x="18" y="32" width="14" height="6" rx="1" fill="#10B981" />
          {/* Keyboard base */}
          <path d="M8 44h48l-3 5H11z" fill="#E2E8F0" />
          {/* Floating badge */}
          <circle cx="49" cy="15" r="6" fill="#22C55E" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M46.5 15l1.8 1.8 3.2-3.4" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    // 12. Professional Service Providers — Plum/Burgundy & Champagne-Gold Award Ribbon
    case 'Award':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-pro" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#4C1D95" />
            </linearGradient>
            <linearGradient id="gold-badge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#CA8A04" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="12" fill="url(#bg-pro)" />
          {/* Ribbons */}
          <path d="M25 36l-6 17 8-4 5 5 2-15z" fill="#F43F5E" />
          <path d="M39 36l6 17-8-4-5 5-2-15z" fill="#FB923C" />
          {/* Gold rosette */}
          <circle cx="32" cy="26" r="14" fill="url(#gold-badge)" />
          <circle cx="32" cy="26" r="10.5" fill="#FFFBEB" opacity="0.3" />
          <circle cx="32" cy="26" r="8.5" fill="#D97706" />
          <path d="M28 26l2.8 2.8 5.4-5.6" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="15" cy="15" r="2" fill="#FEF08A" />
          <circle cx="50" cy="16" r="1.6" fill="#FFFFFF" />
        </svg>
      );
  }
}
