import type { ReactNode } from 'react';

interface UnitIllustrationProps {
  unitId: string;
  className?: string;
}

interface BadgeDef {
  bg: string;
  ring: string;
  art: ReactNode;
}

function getUnitBadge(unitId: string): BadgeDef {
  switch (unitId) {
    /* -------------------- 2. SINIF -------------------- */
    case 'g2-u1': // Words (ABC blocks)
      return {
        bg: '#FEF3C7', ring: '#FDE68A',
        art: (
          <>
            <rect x="12" y="28" width="18" height="18" rx="4" fill="#F43F5E" />
            <text x="21" y="42" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="800">A</text>
            <rect x="34" y="28" width="18" height="18" rx="4" fill="#0EA5E9" />
            <text x="43" y="42" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="800">B</text>
            <rect x="23" y="13" width="18" height="18" rx="4" fill="#10B981" />
            <text x="32" y="27" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="800">C</text>
            <circle cx="52" cy="14" r="3" fill="#F59E0B" />
          </>
        ),
      };
    case 'g2-u2': // Friends
      return {
        bg: '#FCE7F3', ring: '#FBCFE8',
        art: (
          <>
            <circle cx="23" cy="24" r="8" fill="#FDBA74" />
            <path d="M12 46 C12 35 34 35 34 46 Z" fill="#0EA5E9" />
            <circle cx="41" cy="24" r="8" fill="#FDE68A" />
            <path d="M30 46 C30 35 52 35 52 46 Z" fill="#F43F5E" />
            <path d="M29 14 C31 11 33 11 32 14 C33 11 35 11 37 14 C37 17 32 20 32 20 C32 20 27 17 29 14 Z" fill="#EC4899" />
            <circle cx="20.5" cy="24" r="1.2" fill="#1E293B" /><circle cx="25.5" cy="24" r="1.2" fill="#1E293B" />
            <circle cx="38.5" cy="24" r="1.2" fill="#1E293B" /><circle cx="43.5" cy="24" r="1.2" fill="#1E293B" />
          </>
        ),
      };
    case 'g2-u3': // In the Classroom
      return {
        bg: '#DBEAFE', ring: '#BFDBFE',
        art: (
          <>
            <rect x="13" y="15" width="38" height="26" rx="4" fill="#047857" stroke="#92400E" strokeWidth="3" />
            <path d="M19 24 H37 M19 30 H31" stroke="#ECFDF5" strokeWidth="2.5" strokeLinecap="round" />
            <g transform="translate(38, 22) rotate(32)">
              <rect x="0" y="0" width="7" height="22" rx="2" fill="#F59E0B" />
              <polygon points="0,22 7,22 3.5,29" fill="#FED7AA" />
              <rect x="0" y="0" width="7" height="4" rx="1" fill="#FB7185" />
            </g>
            <circle cx="22" cy="48" r="5" fill="#EF4444" />
            <path d="M22 43 Q24 40 26 42" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
          </>
        ),
      };
    case 'g2-u4': // Numbers
      return {
        bg: '#EDE9FE', ring: '#DDD6FE',
        art: (
          <>
            <rect x="11" y="18" width="14" height="28" rx="4" fill="#8B5CF6" />
            <text x="18" y="37" textAnchor="middle" fill="#FFF" fontSize="14" fontWeight="800">1</text>
            <rect x="25" y="12" width="14" height="34" rx="4" fill="#F59E0B" />
            <text x="32" y="34" textAnchor="middle" fill="#FFF" fontSize="14" fontWeight="800">2</text>
            <rect x="39" y="21" width="14" height="25" rx="4" fill="#10B981" />
            <text x="46" y="38" textAnchor="middle" fill="#FFF" fontSize="14" fontWeight="800">3</text>
            <circle cx="18" cy="12" r="2.5" fill="#F43F5E" />
          </>
        ),
      };
    case 'g2-u5': // Colors
      return {
        bg: '#FFF1F2', ring: '#FECDD3',
        art: (
          <>
            <path d="M32 12 C18 12 10 22 10 34 C10 44 18 52 29 52 C33 52 36 49 36 46 C36 43 34 42 36 39 C38 36 43 38 47 36 C52 34 54 29 54 25 C54 17 44 12 32 12 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
            <circle cx="22" cy="24" r="4.5" fill="#EF4444" />
            <circle cx="33" cy="20" r="4.5" fill="#3B82F6" />
            <circle cx="44" cy="25" r="4.5" fill="#10B981" />
            <circle cx="20" cy="36" r="4.5" fill="#A855F7" />
            <circle cx="28" cy="44" r="3.5" fill="#FFF" />
          </>
        ),
      };
    case 'g2-u6': // At the Playground
      return {
        bg: '#DCFCE7', ring: '#BBF7D0',
        art: (
          <>
            <circle cx="48" cy="15" r="6" fill="#FBBF24" />
            <path d="M12 48 H52" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
            <path d="M18 48 V22 H26 C32 22 36 40 48 44" stroke="#0EA5E9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <line x1="18" y1="28" x2="12" y2="33" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="18" y1="36" x2="12" y2="41" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="26" cy="24" r="4" fill="#F43F5E" />
          </>
        ),
      };
    case 'g2-u7': // Body Parts
      return {
        bg: '#FFEDD5', ring: '#FED7AA',
        art: (
          <>
            <circle cx="14" cy="32" r="5" fill="#FDBA74" />
            <circle cx="50" cy="32" r="5" fill="#FDBA74" />
            <circle cx="32" cy="32" r="18" fill="#FED7AA" />
            <path d="M16 26 Q32 10 48 26 Q39 20 32 23 Q23 19 16 26 Z" fill="#78350F" />
            <circle cx="25" cy="31" r="2.8" fill="#1E293B" />
            <circle cx="39" cy="31" r="2.8" fill="#1E293B" />
            <circle cx="32" cy="35" r="2.2" fill="#F97316" />
            <path d="M25 40 Q32 46 39 40" stroke="#DC2626" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <circle cx="20" cy="36" r="2.8" fill="#FB7185" fillOpacity="0.45" />
            <circle cx="44" cy="36" r="2.8" fill="#FB7185" fillOpacity="0.45" />
          </>
        ),
      };
    case 'g2-u8': // Pets
      return {
        bg: '#FEF9C3', ring: '#FEF08A',
        art: (
          <>
            <polygon points="18,28 16,13 28,22" fill="#F97316" />
            <polygon points="46,28 48,13 36,22" fill="#F97316" />
            <circle cx="32" cy="34" r="16" fill="#FB923C" />
            <ellipse cx="32" cy="39" rx="7" ry="5" fill="#FFF7ED" />
            <circle cx="26" cy="31" r="2.3" fill="#1E293B" />
            <circle cx="38" cy="31" r="2.3" fill="#1E293B" />
            <circle cx="32" cy="37" r="2.2" fill="#EC4899" />
            <path d="M12 36 H22 M12 40 H22 M42 36 H52 M42 40 H52" stroke="#7C2D12" strokeWidth="1.6" strokeLinecap="round" />
          </>
        ),
      };
    case 'g2-u9': // Fruits
      return {
        bg: '#FEE2E2', ring: '#FECACA',
        art: (
          <>
            <path d="M36 16 C40 12 46 13 48 16 C44 20 39 19 36 16 Z" fill="#16A34A" />
            <path d="M32 19 Q32 12 36 11" stroke="#78350F" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M32 21 C20 16 14 27 16 38 C18 48 25 51 32 47 C39 51 46 48 48 38 C50 27 44 16 32 21 Z" fill="#EF4444" />
            <ellipse cx="23" cy="29" rx="3" ry="6" transform="rotate(-15 23 29)" fill="#FCA5A5" fillOpacity="0.65" />
            <circle cx="27" cy="35" r="1.7" fill="#1E293B" /><circle cx="37" cy="35" r="1.7" fill="#1E293B" />
            <path d="M29 40 Q32 43 35 40" stroke="#7F1D1D" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          </>
        ),
      };
    case 'g2-u10': // Animals
      return {
        bg: '#FEF3C7', ring: '#FDE68A',
        art: (
          <>
            <circle cx="32" cy="32" r="20" fill="#B45309" />
            <circle cx="20" cy="19" r="5" fill="#D97706" />
            <circle cx="44" cy="19" r="5" fill="#D97706" />
            <circle cx="32" cy="33" r="13.5" fill="#FCD34D" />
            <circle cx="27" cy="31" r="2" fill="#1E293B" /><circle cx="37" cy="31" r="2" fill="#1E293B" />
            <polygon points="29,36 35,36 32,39.5" fill="#78350F" />
            <path d="M28 41 Q32 44 36 41" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          </>
        ),
      };

    /* -------------------- 3. SINIF -------------------- */
    case 'g3-u1': // Greeting
      return {
        bg: '#E0F2FE', ring: '#BAE6FD',
        art: (
          <>
            <rect x="10" y="16" width="32" height="22" rx="10" fill="#0EA5E9" />
            <polygon points="18,37 14,45 26,37" fill="#0EA5E9" />
            <text x="26" y="31" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="800">HI!</text>
            <rect x="26" y="30" width="28" height="19" rx="9" fill="#10B981" />
            <polygon points="46,48 51,55 40,48" fill="#10B981" />
            <circle cx="34" cy="39.5" r="2" fill="#FFF" /><circle cx="40" cy="39.5" r="2" fill="#FFF" /><circle cx="46" cy="39.5" r="2" fill="#FFF" />
          </>
        ),
      };
    case 'g3-u2': // My Family
      return {
        bg: '#FFE4E6', ring: '#FECDD3',
        art: (
          <>
            <polygon points="32,12 11,30 53,30" fill="#F43F5E" />
            <rect x="17" y="30" width="30" height="22" rx="3" fill="#FFF1F2" stroke="#FB7185" strokeWidth="2" />
            <path d="M32 37 C29 33 24 35 24 39 C24 43 32 48 32 48 C32 48 40 43 40 39 C40 35 35 33 32 37 Z" fill="#E11D48" />
          </>
        ),
      };
    case 'g3-u3': // People I Love
      return {
        bg: '#FCE7F3', ring: '#FBCFE8',
        art: (
          <>
            <circle cx="32" cy="24" r="10" fill="#FDE68A" />
            <path d="M16 50 C16 37 48 37 48 50 Z" fill="#8B5CF6" />
            <path d="M32 37 C29 33 24 35 24 39 C24 43 32 48 32 48 C32 48 40 43 40 39 C40 35 35 33 32 37 Z" fill="#F43F5E" />
            <circle cx="28.5" cy="23.5" r="1.6" fill="#1E293B" /><circle cx="35.5" cy="23.5" r="1.6" fill="#1E293B" />
            <path d="M29 28 Q32 31 35 28" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          </>
        ),
      };
    case 'g3-u4': // Feelings
      return {
        bg: '#FEF9C3', ring: '#FDE047',
        art: (
          <>
            <circle cx="25" cy="28" r="14" fill="#FBBF24" />
            <circle cx="20" cy="25" r="2" fill="#78350F" /><circle cx="30" cy="25" r="2" fill="#78350F" />
            <path d="M19 31 Q25 38 31 31" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <circle cx="43" cy="39" r="11" fill="#38BDF8" stroke="#FFF" strokeWidth="2" />
            <circle cx="39.5" cy="37" r="1.5" fill="#0F172A" /><circle cx="46.5" cy="37" r="1.5" fill="#0F172A" />
            <circle cx="43" cy="43" r="2.2" fill="#0F172A" />
          </>
        ),
      };
    case 'g3-u5': // Toys and Games
      return {
        bg: '#FFEDD5', ring: '#FED7AA',
        art: (
          <>
            <polygon points="32,10 47,26 32,42 17,26" fill="#F43F5E" />
            <polygon points="32,10 47,26 32,26" fill="#FBBF24" />
            <polygon points="17,26 32,26 32,42" fill="#0EA5E9" />
            <line x1="32" y1="10" x2="32" y2="42" stroke="#FFF" strokeWidth="1.5" />
            <line x1="17" y1="26" x2="47" y2="26" stroke="#FFF" strokeWidth="1.5" />
            <path d="M32 42 Q26 48 36 52 T28 56" stroke="#64748B" strokeWidth="2" strokeLinecap="round" fill="none" />
          </>
        ),
      };
    case 'g3-u6': // My House
      return {
        bg: '#DCFCE7', ring: '#BBF7D0',
        art: (
          <>
            <rect x="42" y="15" width="7" height="12" rx="1" fill="#DC2626" />
            <polygon points="32,11 10,30 54,30" fill="#F97316" />
            <rect x="16" y="30" width="32" height="22" rx="2" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <rect x="27" y="38" width="10" height="14" rx="2" fill="#92400E" />
            <rect x="20" y="34" width="5" height="5" rx="1" fill="#38BDF8" />
            <rect x="39" y="34" width="5" height="5" rx="1" fill="#38BDF8" />
          </>
        ),
      };
    case 'g3-u7': // In My City
      return {
        bg: '#DBEAFE', ring: '#BFDBFE',
        art: (
          <>
            <rect x="11" y="26" width="14" height="26" rx="2" fill="#3B82F6" />
            <rect x="25" y="14" width="16" height="38" rx="2" fill="#0EA5E9" />
            <rect x="41" y="22" width="12" height="30" rx="2" fill="#6366F1" />
            <g fill="#FEF08A">
              <rect x="14" y="31" width="3" height="4" /><rect x="19" y="31" width="3" height="4" />
              <rect x="29" y="20" width="3" height="4" /><rect x="35" y="20" width="3" height="4" />
              <rect x="29" y="28" width="3" height="4" /><rect x="35" y="28" width="3" height="4" />
              <rect x="45" y="28" width="3" height="4" />
            </g>
          </>
        ),
      };
    case 'g3-u8': // Transportation
      return {
        bg: '#E0F2FE', ring: '#BAE6FD',
        art: (
          <>
            <path d="M12 36 L50 20 C54 18 56 23 52 26 L16 42 Z" fill="#EF4444" />
            <path d="M26 30 L20 18 L27 16 L36 26 Z" fill="#0EA5E9" />
            <path d="M30 35 L39 46 L45 43 L38 31 Z" fill="#0EA5E9" />
            <path d="M14 37 L10 29 L15 28 L20 34 Z" fill="#F59E0B" />
            <path d="M10 47 H50" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
          </>
        ),
      };
    case 'g3-u9': // Weather
      return {
        bg: '#E0F2FE', ring: '#BAE6FD',
        art: (
          <>
            <circle cx="40" cy="22" r="10" fill="#FBBF24" />
            <path d="M14 40 C14 32 21 28 28 30 C31 22 44 22 47 30 C52 30 55 34 54 40 Z" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
            <path d="M23 45 L21 51 M32 45 L30 51 M41 45 L39 51" stroke="#0EA5E9" strokeWidth="2.8" strokeLinecap="round" />
          </>
        ),
      };
    case 'g3-u10': // Nature
      return {
        bg: '#DCFCE7', ring: '#BBF7D0',
        art: (
          <>
            <rect x="28" y="34" width="8" height="17" rx="3" fill="#92400E" />
            <circle cx="32" cy="24" r="14" fill="#10B981" />
            <circle cx="22" cy="30" r="8" fill="#059669" />
            <circle cx="42" cy="30" r="8" fill="#059669" />
            <circle cx="27" cy="21" r="4" fill="#6EE7B7" fillOpacity="0.6" />
            <circle cx="47" cy="46" r="4" fill="#EF4444" />
            <circle cx="47" cy="46" r="1.4" fill="#1E293B" />
          </>
        ),
      };

    /* -------------------- 4. SINIF -------------------- */
    case 'g4-u1': // Classroom Rules
      return {
        bg: '#E0E7FF', ring: '#C7D2FE',
        art: (
          <>
            <rect x="17" y="14" width="30" height="38" rx="5" fill="#FFF" stroke="#6366F1" strokeWidth="2.5" />
            <rect x="25" y="10" width="14" height="8" rx="3" fill="#F59E0B" />
            <path d="M23 26 L26 29 L31 23" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="34" y1="26" x2="41" y2="26" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M23 36 L26 39 L31 33" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="34" y1="36" x2="41" y2="36" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          </>
        ),
      };
    case 'g4-u2': // Nationality
      return {
        bg: '#CCFBF1', ring: '#99F6E4',
        art: (
          <>
            <circle cx="32" cy="32" r="18" fill="#0EA5E9" />
            <path d="M21 20 C27 22 28 28 23 33 C18 38 22 44 27 48 C18 46 14 39 14 32 C14 27 17 22 21 20 Z" fill="#10B981" />
            <path d="M36 16 C42 18 47 23 48 31 C42 32 39 36 42 42 C46 42 49 38 49 36 C47 44 40 49 33 49 C33 42 38 35 34 29 C31 24 35 20 36 16 Z" fill="#10B981" />
            <circle cx="44" cy="18" r="5" fill="#EF4444" stroke="#FFF" strokeWidth="1.5" />
          </>
        ),
      };
    case 'g4-u3': // Cartoon Characters
      return {
        bg: '#FEF3C7', ring: '#FDE68A',
        art: (
          <>
            <path d="M32 10 L38 24 L53 25 L41.5 34.5 L45 49 L32 41 L19 49 L22.5 34.5 L11 25 L26 24 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
            <circle cx="27" cy="29" r="2.2" fill="#1E293B" />
            <circle cx="37" cy="29" r="2.2" fill="#1E293B" />
            <path d="M28 34 Q32 38 36 34" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
          </>
        ),
      };
    case 'g4-u4': // Free Time
      return {
        bg: '#DCFCE7', ring: '#BBF7D0',
        art: (
          <>
            <circle cx="19" cy="40" r="9" stroke="#059669" strokeWidth="3.5" fill="none" />
            <circle cx="45" cy="40" r="9" stroke="#059669" strokeWidth="3.5" fill="none" />
            <path d="M19 40 L29 28 L41 28 L45 40 M29 28 L33 40 H19" stroke="#F43F5E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M39 22 H44" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <circle cx="49" cy="15" r="4" fill="#FBBF24" />
          </>
        ),
      };
    case 'g4-u5': // My Day
      return {
        bg: '#FFEDD5', ring: '#FED7AA',
        art: (
          <>
            <circle cx="20" cy="17" r="6" fill="#F97316" />
            <circle cx="44" cy="17" r="6" fill="#F97316" />
            <circle cx="32" cy="34" r="16" fill="#FFF" stroke="#F97316" strokeWidth="4" />
            <path d="M32 25 V34 L39 38" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="34" r="2.5" fill="#F97316" />
          </>
        ),
      };
    case 'g4-u6': // Fun with Science
      return {
        bg: '#ECFEFF', ring: '#A5F3FC',
        art: (
          <>
            <path d="M26 14 H38 M28 14 V26 L16 46 C14 49 16 52 20 52 H44 C48 52 50 49 48 46 L36 26 V14" fill="#FFF" stroke="#0891B2" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M21 38 H43 L47 46 C48 48 47 50 44 50 H20 C17 50 16 48 17 46 Z" fill="#10B981" />
            <circle cx="29" cy="43" r="2.5" fill="#A7F3D0" />
            <circle cx="36" cy="33" r="2.2" fill="#22D3EE" />
            <circle cx="31" cy="21" r="2" fill="#F59E0B" />
          </>
        ),
      };
    case 'g4-u7': // Jobs
      return {
        bg: '#DBEAFE', ring: '#BFDBFE',
        art: (
          <>
            <rect x="14" y="24" width="36" height="26" rx="5" fill="#2563EB" />
            <path d="M25 24 V19 C25 16 27 15 29 15 H35 C37 15 39 16 39 19 V24" stroke="#1E3A8A" strokeWidth="3.5" fill="none" />
            <rect x="14" y="33" width="36" height="3.5" fill="#1D4ED8" />
            <rect x="28" y="31" width="8" height="8" rx="2" fill="#FBBF24" />
          </>
        ),
      };
    case 'g4-u8': // My Clothes
      return {
        bg: '#FCE7F3', ring: '#FBCFE8',
        art: (
          <>
            <path d="M22 15 L12 22 L17 31 L22 28 V49 H42 V28 L47 31 L52 22 L42 15 C39 19 25 19 22 15 Z" fill="#EC4899" />
            <path d="M26 16 Q32 23 38 16" stroke="#FCE7F3" strokeWidth="2.5" fill="none" />
            <path d="M32 29 L34 33 L38 33.5 L35 36.5 L35.8 40.5 L32 38.5 L28.2 40.5 L29 36.5 L26 33.5 L30 33 Z" fill="#FDE047" />
          </>
        ),
      };
    case 'g4-u9': // My Friends
      return {
        bg: '#FEF9C3', ring: '#FEF08A',
        art: (
          <>
            <circle cx="32" cy="32" r="18" fill="#FDE68A" />
            <path d="M14 29 Q32 9 50 29 Q40 20 32 24 Q24 18 14 29 Z" fill="#78350F" />
            <circle cx="25" cy="32" r="3" fill="#0EA5E9" stroke="#1E293B" strokeWidth="1.2" />
            <circle cx="39" cy="32" r="3" fill="#0EA5E9" stroke="#1E293B" strokeWidth="1.2" />
            <path d="M25 40 Q32 45 39 40" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </>
        ),
      };
    case 'g4-u10': // Food and Drinks
      return {
        bg: '#FFE4E6', ring: '#FECDD3',
        art: (
          <>
            <polygon points="18,32 46,32 42,50 22,50" fill="#F59E0B" />
            <path d="M16 32 C16 23 23 19 32 19 C41 19 48 23 48 32 Z" fill="#FB7185" />
            <circle cx="32" cy="17" r="4.5" fill="#DC2626" />
            <path d="M24 32 V50 M32 32 V50 M40 32 V50" stroke="#B45309" strokeWidth="1.5" strokeOpacity="0.4" />
            <circle cx="24" cy="25" r="2" fill="#FEF08A" /><circle cx="38" cy="26" r="2" fill="#E0F2FE" />
          </>
        ),
      };

    /* -------------------- 5. SINIF -------------------- */
    case 'g5-u1': // Hello!
      return {
        bg: '#DCFCE7', ring: '#BBF7D0',
        art: (
          <>
            <rect x="16" y="20" width="32" height="31" rx="8" fill="#10B981" />
            <path d="M24 20 V16 C24 12 40 12 40 16 V20" stroke="#047857" strokeWidth="3.5" fill="none" />
            <rect x="22" y="34" width="20" height="12" rx="4" fill="#FBBF24" />
            <rect x="20" y="26" width="24" height="4" rx="2" fill="#059669" />
          </>
        ),
      };
    case 'g5-u2': // My Town
      return {
        bg: '#E0F2FE', ring: '#BAE6FD',
        art: (
          <>
            <path d="M12 20 L25 14 L39 20 L52 14 V46 L39 52 L25 46 L12 52 Z" fill="#DBEAFE" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />
            <path d="M25 14 V46 M39 20 V52" stroke="#0284C7" strokeWidth="1.5" strokeOpacity="0.4" />
            <path d="M32 18 C26 18 22 22 22 28 C22 35 32 44 32 44 C32 44 42 35 42 28 C42 22 38 18 32 18 Z" fill="#F43F5E" />
            <circle cx="32" cy="28" r="4" fill="#FFF" />
          </>
        ),
      };
    case 'g5-u3': // Games and Hobbies
      return {
        bg: '#EDE9FE', ring: '#DDD6FE',
        art: (
          <>
            <rect x="13" y="22" width="38" height="24" rx="12" fill="#6366F1" />
            <path d="M24 29 V39 M19 34 H29" stroke="#FFF" strokeWidth="3" strokeLinecap="round" />
            <circle cx="40" cy="31" r="2.6" fill="#FDE047" />
            <circle cx="45" cy="36" r="2.6" fill="#FB7185" />
            <circle cx="36" cy="36" r="2.6" fill="#34D399" />
          </>
        ),
      };
    case 'g5-u4': // My Daily Routine
      return {
        bg: '#FEF3C7', ring: '#FDE68A',
        art: (
          <>
            <circle cx="32" cy="32" r="18" fill="#FFF" stroke="#F59E0B" strokeWidth="4" />
            <path d="M32 20 V32 L41 37" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="32" r="3" fill="#059669" />
            <circle cx="48" cy="15" r="4" fill="#0EA5E9" />
          </>
        ),
      };
    case 'g5-u5': // Health
      return {
        bg: '#FFE4E6', ring: '#FECDD3',
        art: (
          <>
            <rect x="12" y="21" width="40" height="29" rx="6" fill="#FFF" stroke="#E11D48" strokeWidth="2.5" />
            <path d="M25 21 V17 C25 14 27 13 29 13 H35 C37 13 39 14 39 17 V21" stroke="#E11D48" strokeWidth="3" fill="none" />
            <rect x="28" y="27" width="8" height="17" rx="2" fill="#E11D48" />
            <rect x="23.5" y="31.5" width="17" height="8" rx="2" fill="#E11D48" />
          </>
        ),
      };
    case 'g5-u6': // Movies
      return {
        bg: '#E0E7FF', ring: '#C7D2FE',
        art: (
          <>
            <rect x="12" y="26" width="40" height="25" rx="4" fill="#1E293B" />
            <polygon points="12,26 52,26 48,14 8,14" transform="rotate(-6 12 26)" fill="#4F46E5" />
            <polygon points="27,32 27,45 40,38.5" fill="#FBBF24" />
            <path d="M18 17 L24 25 M30 15 L36 24 M42 14 L48 22" stroke="#FFF" strokeWidth="3" />
          </>
        ),
      };
    case 'g5-u7': // Party Time
      return {
        bg: '#FCE7F3', ring: '#FBCFE8',
        art: (
          <>
            <polygon points="32,12 16,46 48,46" fill="#EC4899" />
            <path d="M22 33 L42 33 M26 24 L38 24" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="11" r="4" fill="#FBBF24" />
            <circle cx="14" cy="20" r="2.5" fill="#0EA5E9" /><circle cx="50" cy="22" r="2.5" fill="#10B981" />
          </>
        ),
      };
    case 'g5-u8': // Fitness
      return {
        bg: '#CCFBF1', ring: '#99F6E4',
        art: (
          <>
            <rect x="12" y="24" width="7" height="16" rx="3" fill="#0D9488" />
            <rect x="45" y="24" width="7" height="16" rx="3" fill="#0D9488" />
            <rect x="19" y="28" width="26" height="8" rx="3" fill="#14B8A6" />
            <rect x="16" y="20" width="5" height="24" rx="2.5" fill="#0F766E" />
            <rect x="43" y="20" width="5" height="24" rx="2.5" fill="#0F766E" />
          </>
        ),
      };
    case 'g5-u9': // The Animal Shelter
      return {
        bg: '#FEF3C7', ring: '#FDE68A',
        art: (
          <>
            <circle cx="32" cy="37" r="10" fill="#D97706" />
            <circle cx="19" cy="27" r="5" fill="#F59E0B" />
            <circle cx="27" cy="20" r="5" fill="#F59E0B" />
            <circle cx="37" cy="20" r="5" fill="#F59E0B" />
            <circle cx="45" cy="27" r="5" fill="#F59E0B" />
            <path d="M32 34 C30 31 26 32 26 35 C26 38 32 42 32 42 C32 42 38 38 38 35 C38 32 34 31 32 34 Z" fill="#FFF" />
          </>
        ),
      };
    case 'g5-u10': // Festivals
      return {
        bg: '#FEE2E2', ring: '#FECACA',
        art: (
          <>
            <path d="M10 18 Q32 32 54 18" stroke="#475569" strokeWidth="2" fill="none" />
            <polygon points="14,21 24,25 17,33" fill="#EF4444" />
            <polygon points="27,26 37,26 32,37" fill="#F59E0B" />
            <polygon points="40,25 50,21 47,33" fill="#0EA5E9" />
            <path d="M32 41 L34 45 L38 46 L35 49 L35.5 53 L32 51 L28.5 53 L29 49 L26 46 L30 45 Z" fill="#10B981" />
          </>
        ),
      };

    /* -------------------- 6. SINIF -------------------- */
    case 'g6-u1': // Life
      return {
        bg: '#DBEAFE', ring: '#BFDBFE',
        art: (
          <>
            <rect x="16" y="13" width="32" height="38" rx="5" fill="#2563EB" />
            <rect x="21" y="13" width="27" height="38" rx="3" fill="#FFF" />
            <rect x="13" y="21" width="6" height="4" rx="2" fill="#F59E0B" />
            <rect x="13" y="30" width="6" height="4" rx="2" fill="#F59E0B" />
            <rect x="13" y="39" width="6" height="4" rx="2" fill="#F59E0B" />
            <path d="M27 24 H41 M27 31 H41 M27 38 H36" stroke="#93C5FD" strokeWidth="2.8" strokeLinecap="round" />
          </>
        ),
      };
    case 'g6-u2': // Yummy Breakfast
      return {
        bg: '#FFEDD5', ring: '#FED7AA',
        art: (
          <>
            <circle cx="28" cy="34" r="15" fill="#D97706" />
            <circle cx="28" cy="34" r="5" fill="#FFEDD5" />
            <circle cx="21" cy="28" r="1.3" fill="#FEF3C7" /><circle cx="34" cy="27" r="1.3" fill="#FEF3C7" />
            <circle cx="36" cy="40" r="1.3" fill="#FEF3C7" /><circle cx="22" cy="40" r="1.3" fill="#FEF3C7" />
            <rect x="42" y="22" width="12" height="24" rx="3" fill="#FBBF24" stroke="#F59E0B" strokeWidth="1.5" />
            <line x1="48" y1="22" x2="52" y2="12" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          </>
        ),
      };
    case 'g6-u3': // Downtown
      return {
        bg: '#E0E7FF', ring: '#C7D2FE',
        art: (
          <>
            <rect x="12" y="24" width="13" height="28" rx="2" fill="#6366F1" />
            <rect x="25" y="12" width="15" height="40" rx="2" fill="#312E81" />
            <rect x="40" y="28" width="13" height="24" rx="2" fill="#0EA5E9" />
            <g fill="#FDE047">
              <rect x="29" y="18" width="3" height="4" /><rect x="34" y="18" width="3" height="4" />
              <rect x="29" y="26" width="3" height="4" /><rect x="34" y="26" width="3" height="4" />
              <rect x="29" y="34" width="3" height="4" /><rect x="34" y="34" width="3" height="4" />
            </g>
          </>
        ),
      };
    case 'g6-u4': // Weather and Emotions
      return {
        bg: '#E0F2FE', ring: '#BAE6FD',
        art: (
          <>
            <path d="M14 34 C14 26 21 22 28 24 C31 15 44 15 47 24 C52 24 55 29 54 34 Z" fill="#64748B" />
            <polygon points="34,34 26,44 33,44 30,54 41,41 34,41" fill="#FBBF24" />
          </>
        ),
      };
    case 'g6-u5': // At the Fair
      return {
        bg: '#FCE7F3', ring: '#FBCFE8',
        art: (
          <>
            <circle cx="32" cy="28" r="15" stroke="#EC4899" strokeWidth="3.5" fill="none" />
            <path d="M32 28 L22 50 M32 28 L42 50 M18 50 H46" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="13" r="3.5" fill="#F59E0B" />
            <circle cx="47" cy="28" r="3.5" fill="#0EA5E9" />
            <circle cx="17" cy="28" r="3.5" fill="#10B981" />
            <circle cx="32" cy="43" r="3.5" fill="#8B5CF6" />
          </>
        ),
      };
    case 'g6-u6': // Occupations
      return {
        bg: '#FEF3C7', ring: '#FDE68A',
        art: (
          <>
            <path d="M14 37 C14 23 22 16 32 16 C42 16 50 23 50 37 Z" fill="#F59E0B" />
            <rect x="29" y="13" width="6" height="16" rx="3" fill="#D97706" />
            <rect x="10" y="37" width="44" height="6" rx="3" fill="#B45309" />
            <circle cx="32" cy="30" r="3" fill="#FFF" />
          </>
        ),
      };
    case 'g6-u7': // Holidays
      return {
        bg: '#DCFCE7', ring: '#BBF7D0',
        art: (
          <>
            <circle cx="47" cy="16" r="5" fill="#FBBF24" />
            <polygon points="32,18 12,48 52,48" fill="#059669" />
            <polygon points="32,18 25,48 39,48" fill="#047857" />
            <polygon points="32,33 27,48 37,48" fill="#FEF3C7" />
            <rect x="10" y="48" width="44" height="4" rx="2" fill="#15803D" />
          </>
        ),
      };
    case 'g6-u8': // Bookworms
      return {
        bg: '#EDE9FE', ring: '#DDD6FE',
        art: (
          <>
            <rect x="14" y="36" width="36" height="10" rx="3" fill="#8B5CF6" />
            <rect x="16" y="25" width="32" height="10" rx="3" fill="#0EA5E9" />
            <rect x="19" y="14" width="26" height="10" rx="3" fill="#10B981" />
            <rect x="22" y="39" width="20" height="4" rx="1" fill="#EDE9FE" />
            <rect x="24" y="28" width="16" height="4" rx="1" fill="#E0F2FE" />
          </>
        ),
      };
    case 'g6-u9': // Saving the Planet
      return {
        bg: '#DCFCE7', ring: '#BBF7D0',
        art: (
          <>
            <circle cx="32" cy="34" r="16" fill="#0EA5E9" />
            <path d="M23 23 C28 24 30 30 25 35 C20 40 24 46 28 48 C19 46 16 40 16 34 C16 29 19 25 23 23 Z" fill="#10B981" />
            <path d="M38 22 C44 25 46 31 44 37 C40 37 37 40 40 44 C35 45 34 39 36 33 C37 29 36 25 38 22 Z" fill="#10B981" />
            <path d="M32 10 C38 10 42 14 40 19 C35 19 31 16 32 10 Z" fill="#22C55E" />
          </>
        ),
      };
    case 'g6-u10': // Democracy
      return {
        bg: '#DBEAFE', ring: '#BFDBFE',
        art: (
          <>
            <rect x="13" y="28" width="38" height="23" rx="4" fill="#1D4ED8" />
            <rect x="21" y="32" width="22" height="4" rx="2" fill="#0F172A" />
            <rect x="24" y="12" width="16" height="21" rx="2" fill="#FFF" stroke="#93C5FD" strokeWidth="1.5" />
            <path d="M28 21 L31 24 L37 18" stroke="#10B981" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ),
      };

    /* -------------------- 7. SINIF -------------------- */
    case 'g7-u1': // Appearance and Personality
      return {
        bg: '#CCFBF1', ring: '#99F6E4',
        art: (
          <>
            <rect x="17" y="12" width="30" height="40" rx="14" fill="#FFF" stroke="#0D9488" strokeWidth="3" />
            <circle cx="32" cy="28" r="8" fill="#14B8A6" />
            <path d="M21 44 C21 38 43 38 43 44" fill="#0D9488" />
            <path d="M46 13 L48 17 L52 18 L48 19 L46 23 L44 19 L40 18 L44 17 Z" fill="#F59E0B" />
          </>
        ),
      };
    case 'g7-u2': // Sports
      return {
        bg: '#CCFBF1', ring: '#99F6E4',
        art: (
          <>
            <circle cx="30" cy="34" r="18" fill="#EF4444" />
            <circle cx="30" cy="34" r="12" fill="#FFF" />
            <circle cx="30" cy="34" r="6" fill="#EF4444" />
            <line x1="51" y1="13" x2="31" y2="33" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
            <polygon points="46,12 52,12 52,18" fill="#10B981" />
          </>
        ),
      };
    case 'g7-u3': // Biographies
      return {
        bg: '#FEF3C7', ring: '#FDE68A',
        art: (
          <>
            <circle cx="32" cy="28" r="13" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
            <polygon points="26,39 21,54 32,48 43,54 38,39" fill="#0D9488" />
            <path d="M32 21 L34 26 L39 26.5 L35 29.8 L36.2 35 L32 32.2 L27.8 35 L29 29.8 L25 26.5 L30 26 Z" fill="#FFF" />
          </>
        ),
      };
    case 'g7-u4': // Wild Animals
      return {
        bg: '#DCFCE7', ring: '#BBF7D0',
        art: (
          <>
            <circle cx="20" cy="21" r="6" fill="#1E293B" />
            <circle cx="44" cy="21" r="6" fill="#1E293B" />
            <circle cx="32" cy="34" r="16" fill="#FFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <ellipse cx="26" cy="32" rx="4.5" ry="5.5" fill="#1E293B" />
            <ellipse cx="38" cy="32" rx="4.5" ry="5.5" fill="#1E293B" />
            <circle cx="26" cy="31.5" r="1.5" fill="#FFF" /><circle cx="38" cy="31.5" r="1.5" fill="#FFF" />
            <ellipse cx="32" cy="39" rx="3" ry="2" fill="#1E293B" />
          </>
        ),
      };
    case 'g7-u5': // Television
      return {
        bg: '#E0E7FF', ring: '#C7D2FE',
        art: (
          <>
            <path d="M24 14 L32 22 L40 14" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            <rect x="12" y="22" width="40" height="28" rx="6" fill="#334155" />
            <rect x="17" y="27" width="24" height="18" rx="3" fill="#38BDF8" />
            <polygon points="26,31 26,41 35,36" fill="#FFF" />
            <circle cx="46.5" cy="31" r="2.2" fill="#FBBF24" />
            <circle cx="46.5" cy="39" r="2.2" fill="#FB7185" />
          </>
        ),
      };
    case 'g7-u6': // Celebrations
      return {
        bg: '#FFE4E6', ring: '#FECDD3',
        art: (
          <>
            <rect x="15" y="32" width="34" height="18" rx="4" fill="#F43F5E" />
            <path d="M15 36 Q20 41 25 36 T35 36 T49 36 V32 H15 Z" fill="#FFF" />
            <rect x="23" y="21" width="4" height="11" rx="1" fill="#0EA5E9" />
            <rect x="30" y="19" width="4" height="13" rx="1" fill="#10B981" />
            <rect x="37" y="21" width="4" height="11" rx="1" fill="#8B5CF6" />
            <circle cx="25" cy="17" r="2.5" fill="#FBBF24" />
            <circle cx="32" cy="15" r="2.5" fill="#FBBF24" />
            <circle cx="39" cy="17" r="2.5" fill="#FBBF24" />
          </>
        ),
      };
    case 'g7-u7': // Dreams
      return {
        bg: '#E0F2FE', ring: '#BAE6FD',
        art: (
          <>
            <path d="M32 10 C40 16 42 28 42 36 H22 C22 28 24 16 32 10 Z" fill="#0EA5E9" />
            <polygon points="22,30 14,42 22,40" fill="#F43F5E" />
            <polygon points="42,30 50,42 42,40" fill="#F43F5E" />
            <circle cx="32" cy="24" r="4.5" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
            <path d="M27 38 L32 52 L37 38 Z" fill="#FBBF24" />
          </>
        ),
      };
    case 'g7-u8': // Public Buildings
      return {
        bg: '#E0E7FF', ring: '#C7D2FE',
        art: (
          <>
            <polygon points="32,12 12,24 52,24" fill="#4F46E5" />
            <rect x="16" y="25" width="5" height="19" rx="1" fill="#818CF8" />
            <rect x="29.5" y="25" width="5" height="19" rx="1" fill="#818CF8" />
            <rect x="43" y="25" width="5" height="19" rx="1" fill="#818CF8" />
            <rect x="11" y="44" width="42" height="6" rx="2" fill="#312E81" />
          </>
        ),
      };
    case 'g7-u9': // Environment
      return {
        bg: '#DCFCE7', ring: '#BBF7D0',
        art: (
          <>
            <rect x="30" y="28" width="4" height="23" rx="2" fill="#475569" />
            <circle cx="32" cy="28" r="3.5" fill="#0F172A" />
            <path d="M32 28 L32 11 C36 14 36 22 32 28 Z" fill="#10B981" />
            <path d="M32 28 L47 36 C43 39 36 35 32 28 Z" fill="#0EA5E9" />
            <path d="M32 28 L17 36 C17 31 24 27 32 28 Z" fill="#10B981" />
          </>
        ),
      };
    case 'g7-u10': // Planets
      return {
        bg: '#EDE9FE', ring: '#DDD6FE',
        art: (
          <>
            <circle cx="32" cy="32" r="13" fill="#F59E0B" />
            <ellipse cx="32" cy="32" rx="24" ry="7" transform="rotate(-22 32 32)" stroke="#6366F1" strokeWidth="4" fill="none" />
            <circle cx="15" cy="14" r="2.2" fill="#8B5CF6" />
            <circle cx="51" cy="48" r="2.2" fill="#0EA5E9" />
          </>
        ),
      };

    /* -------------------- 8. SINIF (LGS) -------------------- */
    case 'g8-u1': // Friendship
      return {
        bg: '#FFEDD5', ring: '#FED7AA',
        art: (
          <>
            <path d="M12 24 H28 L25 32 H12 Z" fill="#F97316" />
            <path d="M52 24 H36 L39 32 H52 Z" fill="#0EA5E9" />
            <path d="M23 30 C23 23 32 24 32 30 C32 24 41 23 41 30 C41 38 32 45 32 45 C32 45 23 38 23 30 Z" fill="#F43F5E" />
            <circle cx="32" cy="14" r="3" fill="#FBBF24" />
          </>
        ),
      };
    case 'g8-u2': // Teen Life
      return {
        bg: '#FFF7ED', ring: '#FED7AA',
        art: (
          <>
            <path d="M16 34 C16 20 48 20 48 34" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" fill="none" />
            <rect x="12" y="30" width="9" height="16" rx="4" fill="#F97316" />
            <rect x="43" y="30" width="9" height="16" rx="4" fill="#F97316" />
            <circle cx="32" cy="41" r="6" fill="#0EA5E9" />
            <path d="M30 39 L30 43 L35 41 Z" fill="#FFF" />
          </>
        ),
      };
    case 'g8-u3': // In the Kitchen
      return {
        bg: '#FEF3C7', ring: '#FDE68A',
        art: (
          <>
            <path d="M19 32 C12 32 11 21 20 20 C21 12 31 10 32 16 C33 10 43 12 44 20 C53 21 52 32 45 32 Z" fill="#FFF" stroke="#D97706" strokeWidth="2" />
            <rect x="19" y="32" width="26" height="14" rx="3" fill="#FFF" stroke="#D97706" strokeWidth="2" />
            <line x1="25" y1="36" x2="25" y2="43" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
            <line x1="32" y1="36" x2="32" y2="43" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
            <line x1="39" y1="36" x2="39" y2="43" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          </>
        ),
      };
    case 'g8-u4': // On the Phone
      return {
        bg: '#E0F2FE', ring: '#BAE6FD',
        art: (
          <>
            <rect x="20" y="11" width="24" height="42" rx="6" fill="#1E293B" />
            <rect x="23" y="16" width="18" height="30" rx="2.5" fill="#38BDF8" />
            <circle cx="32" cy="49.5" r="2" fill="#94A3B8" />
            <rect x="27" y="23" width="14" height="9" rx="3" fill="#FFF" />
            <circle cx="48" cy="18" r="5" fill="#10B981" />
          </>
        ),
      };
    case 'g8-u5': // The Internet
      return {
        bg: '#E0E7FF', ring: '#C7D2FE',
        art: (
          <>
            <path d="M13 24 C23 14 41 14 51 24" stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M20 31 C27 24 37 24 44 31" stroke="#6366F1" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M26 38 C29 35 35 35 38 38" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" fill="none" />
            <circle cx="32" cy="45" r="4" fill="#10B981" />
          </>
        ),
      };
    case 'g8-u6': // Adventures
      return {
        bg: '#FFE4E6', ring: '#FECDD3',
        art: (
          <>
            <path d="M13 26 C15 11 49 11 51 26 Z" fill="#F43F5E" />
            <path d="M22 26 C24 14 40 14 42 26 Z" fill="#FBBF24" />
            <path d="M16 26 L30 44 M48 26 L34 44 M25 26 L31 44 M39 26 L33 44" stroke="#475569" strokeWidth="1.5" />
            <circle cx="32" cy="46" r="4" fill="#0F172A" />
          </>
        ),
      };
    case 'g8-u7': // Tourism
      return {
        bg: '#CCFBF1', ring: '#99F6E4',
        art: (
          <>
            <path d="M32 10 C20 10 15 20 18 29 C20 35 26 40 27 42 H37 C38 40 44 35 46 29 C49 20 44 10 32 10 Z" fill="#F97316" />
            <path d="M32 10 C26 10 24 20 26 29 C27 35 29 40 30 42 H34 C35 40 37 35 38 29 C40 20 38 10 32 10 Z" fill="#FDE047" />
            <rect x="28" y="45" width="8" height="7" rx="2" fill="#92400E" />
            <path d="M28 42 L29 45 M36 42 L35 45" stroke="#475569" strokeWidth="1.5" />
          </>
        ),
      };
    case 'g8-u8': // Chores
      return {
        bg: '#DCFCE7', ring: '#BBF7D0',
        art: (
          <>
            <line x1="42" y1="12" x2="26" y2="38" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
            <path d="M18 35 L33 44 L25 53 L11 45 Z" fill="#F59E0B" />
            <path d="M16 42 L13 46 M22 45 L19 49 M28 48 L25 52" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
            <path d="M46 24 L48 28 L52 29 L48 30 L46 34 L44 30 L40 29 L44 28 Z" fill="#10B981" />
          </>
        ),
      };
    case 'g8-u9': // Science
      return {
        bg: '#E0F2FE', ring: '#BAE6FD',
        art: (
          <>
            <ellipse cx="32" cy="32" rx="20" ry="8" stroke="#0EA5E9" strokeWidth="2.8" fill="none" />
            <ellipse cx="32" cy="32" rx="20" ry="8" transform="rotate(60 32 32)" stroke="#6366F1" strokeWidth="2.8" fill="none" />
            <ellipse cx="32" cy="32" rx="20" ry="8" transform="rotate(-60 32 32)" stroke="#10B981" strokeWidth="2.8" fill="none" />
            <circle cx="32" cy="32" r="4.5" fill="#F59E0B" />
          </>
        ),
      };
    case 'g8-u10': // Natural Forces
      return {
        bg: '#FFE4E6', ring: '#FECDD3',
        art: (
          <>
            <polygon points="32,18 11,48 53,48" fill="#64748B" />
            <path d="M27 25 Q32 31 37 25 L32 18 Z" fill="#F97316" />
            <path d="M32 17 C27 12 31 8 36 11 C41 8 44 13 38 17" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M12 50 H52" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" />
          </>
        ),
      };

    default:
      return {
        bg: '#ECFDF5',
        ring: '#A7F3D0',
        art: (
          <>
            <rect x="16" y="16" width="32" height="32" rx="8" fill="#10B981" />
            <path d="M26 32 L30 36 L39 27" stroke="#FFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ),
      };
  }
}

export function UnitIllustration({ unitId, className = 'h-14 w-14 shrink-0' }: UnitIllustrationProps) {
  const { bg, ring, art } = getUnitBadge(unitId);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="16" fill={bg} />
      <rect x="1" y="1" width="62" height="62" rx="15" stroke={ring} strokeWidth="2" />
      {art}
    </svg>
  );
}
