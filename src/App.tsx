import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ROLE_RULES, VERIFICATION_REQUIREMENTS, normalizeUsername } from './rulesConfig';
import { UZBEKISTAN_REGIONS as MK_REGIONS, GIFT_OPTIONS, MAX_LISTING_IMAGES, FORM_MESSAGES } from './regionsConfig';
import { THEME_CONFIG, UI_ACCENTS, SWIPE_RULES } from './uiConfig';

import {
  Apple,
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Award,
  BadgeCheck,
  BarChart3,
  Bell,
  Bookmark,
  Bot,
  Boxes,
  BrickWall,
  Briefcase,
  Building2,
  CalendarClock,
  Camera,
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Cloud,
  Cog,
  Compass,
  Contrast,
  Copy,
  CreditCard,
  Crown,
  DoorOpen,
  Download,
  Droplets,
  Dumbbell,
  ExternalLink,
  Eye,
  EyeOff,
  Factory,
  FileCheck2,
  Flag,
  Flame,
  Gift,
  Globe,
  Hammer,
  HardDrive,
  Headphones,
  Heart,
  HeartHandshake,
  HeartPulse,
  History,
  Home,
  ImagePlus,
  Info,
  Instagram,
  KeyRound,
  Layers,
  LayoutGrid,
  LayoutList,
  LifeBuoy,
  List,
  LocateFixed,
  Lock,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Minus,
  Moon,
  Package,
  Paintbrush,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Phone,
  Pin,
  Play,
  PlayCircle,
  Plus,
  PlusCircle,
  QrCode,
  RefreshCw,
  RotateCcw,
  Scale,
  Scissors,
  Search,
  Send,
  Settings,
  Share2,
  Shield,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  SlidersHorizontal,
  Smartphone,
  Snowflake,
  Sofa,
  Sparkles,
  Star,
  Store,
  Sun,
  Tag,
  TicketPercent,
  Trash2,
  Trees,
  Trophy,
  Truck,
  Tv,
  Unlock,
  User,
  UserCheck,
  UserPlus,
  Users,
  Utensils,
  Video,
  Volume2,
  VolumeX,
  Wallet,
  Wheat,
  WifiOff,
  Wrench,
  X,
  Zap,
} from 'lucide-react';

type Lang = 'uz_lat' | 'uz_cyr' | 'ru';
type ScreenMode = 'light' | 'dark' | 'solar';
type TabId = 'home' | 'search' | 'add' | 'chat' | 'profile';
type Currency = 'UZS' | 'USD';
type FeedViewMode = 'compact' | 'medium' | 'full';
type InfoTopic =
  | 'gestures'
  | 'leaders'
  | 'vip'
  | 'opendata'
  | 'screenmodes'
  | 'filters'
  | 'external'
  | 'ai'
  | 'preorder'
  | 'auth'
  | 'addrole'
  | 'plans'
  | 'adslots'
  | 'recovery'
  | 'trustedcontact'
  | 'identityproof'
  | 'vault'
  | 'support'
  | 'history'
  | 'brandprotect'
  | 'officialpay'
  | 'areazone'
  | 'hybridstorage';
type VipDuration = '1d' | '3d' | '1m';
type PlanTier = '1d' | '3d' | '1m' | '3m' | '1y';
type AddRole = 'ordinary' | 'seller' | 'brand';
type ProfileTier = 'ordinary' | 'seller' | 'dealer' | 'brand';
type HighlightId = 'prices' | 'works' | 'address' | 'warranty';
type AdSlotType = 'top_banner' | 'feed_slot' | 'search_spotlight';
type FeaturePerk = 'delivery' | 'installment' | 'warranty' | 'custom_order' | 'available_24_7';
type CategoryKey =
  | 'all'
  | 'build'
  | 'doors_furniture'
  | 'masters_services'
  | 'electronics'
  | 'auto'
  | 'fashion'
  | 'food_agro'
  | 'home_garden'
  | 'health_sport'
  | 'b2b_logistics';
type MainCategoryKey = Exclude<CategoryKey, 'all'>;
type ActivityRole =
  | 'manufacturer'
  | 'wholesale'
  | 'retail'
  | 'dealer'
  | 'importer'
  | 'craftsman'
  | 'artisan'
  | 'brand_network'
  | 'logistics'
  | 'opendata';
type BusinessActivityRole = Exclude<ActivityRole, 'opendata'>;
type SearchViewMode = 'profile' | 'items';
type SearchSort =
  | 'recommended'
  | 'price_asc'
  | 'rating_desc'
  | 'jobs_desc'
  | 'experience_desc'
  | 'external_first';
type OrderStatus = 'pending' | 'agreed' | 'on_the_way';
type ChatFilterTab = 'all' | 'unread' | 'pinned';

interface AiSearchFilterPayload {
  query?: string;
  maxPriceUzs?: number;
  sort?: SearchSort;
  enableExternal?: boolean;
  openCompare?: boolean;
}

interface LocalizedText {
  uz_lat: string;
  uz_cyr: string;
  ru: string;
}

interface CatalogWorkItem {
  id: string;
  listingId: string;
  title: LocalizedText;
  spec: LocalizedText;
  priceUzs: number;
  unit: LocalizedText;
}

interface BranchItem {
  id: string;
  name: string;
  district: string;
  landmark: string;
  phone: string;
}

interface ListingItem {
  id: string;
  type: 'craft' | 'shop';
  category: MainCategoryKey;
  subCategory?: string;
  activityRoles: ActivityRole[];
  featurePerks?: FeaturePerk[];
  branches?: BranchItem[];
  portfolioTags?: string[];
  ownerRole?: AddRole;
  verified: boolean;
  name: LocalizedText;
  specialty: LocalizedText;
  district: LocalizedText;
  mahalla: LocalizedText;
  landmark: LocalizedText;
  image: string;
  rating: number;
  experienceYears: number;
  completedJobs: number;
  startingPrice: number;
  priceUnit: LocalizedText;
  phone: string;
  telegram: string;
  whatsapp: string;
  instagram: string;
  leaderBadge?: 'week' | 'month';
  responseTime: LocalizedText;
  sampleService: LocalizedText;
  works: CatalogWorkItem[];
  ownerUsername?: string;
  priceDropped?: boolean;
  previousPriceUzs?: number;
  isSoldOut?: boolean;
  isOwn?: boolean;
  photos?: string[];
  videoUrl?: string;
  videoName?: string;
  videoDurationSec?: number;
  region?: string;
  description?: string;
  viewsCount?: number;
  likesCount?: number;
  inquiriesCount?: number;
}

interface OpenDataBusiness {
  id: string;
  name: LocalizedText;
  category: LocalizedText;
  district: LocalizedText;
  address: LocalizedText;
  hours: string;
  sourceLabel: LocalizedText;
  phonePublic: string;
  estimatedPriceUzs: number;
}

interface ExternalMarketItem {
  id: string;
  title: LocalizedText;
  source: LocalizedText;
  categoryLabel: LocalizedText;
  priceUzs: number;
  rating: number;
  location: LocalizedText;
  roleLabel: LocalizedText;
  urlHint: string;
}

interface CompareEntry {
  id: string;
  isExternal: boolean;
  listingId?: string;
  title: LocalizedText;
  providerName: LocalizedText;
  priceUzs: number;
  rating: number;
  roleLabel: LocalizedText;
  locationOrSource: LocalizedText;
  experienceYears?: number;
  completedJobs?: number;
  unit?: LocalizedText;
}

interface CartItem {
  itemId: string;
  listingId: string;
  title: LocalizedText;
  providerName: LocalizedText;
  priceUzs: number;
  originalPriceUzs?: number;
  unit: LocalizedText;
  quantity: number;
}

interface PreOrderSummary {
  orderCode: string;
  items: CartItem[];
  totalUzs: number;
  status: OrderStatus;
  createdAt: string;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'provider';
  text: string;
  time: string;
  preOrder?: PreOrderSummary;
}

interface AiMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  matchedListingIds?: string[];
  suggestCompare?: boolean;
  applyFilterPayload?: AiSearchFilterPayload;
}

interface ActiveSubscription {
  plan: PlanTier;
  startedAt: number;
  expiresAt: number;
  postsAllowance: number;
  postsUsed: number;
}

interface GiftRecord {
  id: string;
  recipient: string;
  plan: PlanTier;
  sentAt: string;
  note: string;
}

interface BookedAdSlot {
  id: string;
  slotType: AdSlotType;
  duration: VipDuration;
  businessName: string;
  advertiserName?: string;
  advertiserHandle?: string;
  mediaType?: 'image' | 'video';
  bannerImageUrl?: string;
  videoUrl?: string;
  videoDurationSec?: number;
  linkedListingId?: string;
  bookedAt: number;
  expiresAt: number;
}

interface SupportTicket {
  id: string;
  category: 'recovery' | 'complaint' | 'billing' | 'tech';
  subject: string;
  message: string;
  createdAt: string;
  status: 'open' | 'answered';
  reply?: string;
}

interface IdentityRecoveryRequest {
  id: string;
  oldPhone: string;
  newPhone: string;
  activityClue: string;
  proofType: string;
  submittedAt: string;
}

interface ActivityNotification {
  id: string;
  kind: 'price_drop' | 'brand' | 'plan' | 'role';
  title: LocalizedText;
  body: LocalizedText;
  time: string;
  read: boolean;
}

const USD_RATE = 12800;
const VIP_IMAGE = '/src/assets/images/vip_tandir_samsa_1797261638562.jpg';

const OFFICIAL_PLATFORM_PAYMENT = Object.freeze({
  ownerCardNumber: '9860 1201 0044 7742',
  ownerCardMask: '9860 12•• •••• 7742',
  ownerAccountLabel: {
    uz_lat: 'Mahalla Katalogi Rasmiy Hisobi (Humo / Uzcard)',
    uz_cyr: 'Маҳалла Каталоги Расмий Ҳисоби (Humo / Uzcard)',
    ru: 'Официальный счёт Mahalla Katalogi (Humo / Uzcard)',
  },
  recipientName: 'MAHALLA KATALOGI PLATFORM',
  clickPayUrl: 'https://my.click.uz/services/pay',
  merchantCode: 'MK-OFFICIAL-24',
  donationAmountsUzs: [10000, 25000, 50000, 100000] as const,
});

function safeStorageGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota / private mode restrictions
  }
}

function safeStorageRemove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface DraftPostState {
  addRole?: AddRole;
  title: string;
  specialty: string;
  category: MainCategoryKey;
  subCategory: string;
  region?: string;
  district: string;
  mahalla: string;
  landmark: string;
  priceInput: string;
  photos: string[];
  videoName?: string;
  updatedAt: number;
}

interface StoredSearchFilters {
  query: string;
  category: CategoryKey;
  subCategory: string;
  minPrice: string;
  maxPrice: string;
  roles: ActivityRole[];
  minRating: number;
  verifiedOnly: boolean;
  sort: SearchSort;
}

const MK_IDB_NAME = 'mk_local_db';
const MK_IDB_VERSION = 1;
const MK_IDB_STORES = ['ephemeral_state', 'media_cache'] as const;
type MkIdbStore = (typeof MK_IDB_STORES)[number];

function openLocalHybridDb(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    try {
      if (typeof window === 'undefined' || !('indexedDB' in window)) {
        resolve(null);
        return;
      }
      const req = window.indexedDB.open(MK_IDB_NAME, MK_IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        MK_IDB_STORES.forEach((storeName) => {
          if (!db.objectStoreNames.contains(storeName)) {
            db.createObjectStore(storeName);
          }
        });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbPut(storeName: MkIdbStore, key: string, value: unknown): Promise<void> {
  const db = await openLocalHybridDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(value, key);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

async function idbClearStores(stores: readonly MkIdbStore[]): Promise<void> {
  const db = await openLocalHybridDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction([...stores], 'readwrite');
      stores.forEach((storeName) => {
        if (db.objectStoreNames.contains(storeName)) {
          tx.objectStore(storeName).clear();
        }
      });
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

async function idbMeasureUsage(): Promise<{ bytes: number; mediaCount: number }> {
  const db = await openLocalHybridDb();
  if (!db) return { bytes: 0, mediaCount: 0 };
  return new Promise((resolve) => {
    try {
      const tx = db.transaction([...MK_IDB_STORES], 'readonly');
      let totalBytes = 0;
      let mediaCount = 0;

      const ephReq = tx.objectStore('ephemeral_state').getAll();
      ephReq.onsuccess = () => {
        const items = Array.isArray(ephReq.result) ? ephReq.result : [];
        items.forEach((item) => {
          try {
            totalBytes += JSON.stringify(item).length * 2;
          } catch {
            // ignore
          }
        });
      };

      const mediaReq = tx.objectStore('media_cache').getAll();
      mediaReq.onsuccess = () => {
        const items = Array.isArray(mediaReq.result) ? mediaReq.result : [];
        mediaCount = items.length;
        items.forEach((item) => {
          try {
            totalBytes += JSON.stringify(item).length * 2;
          } catch {
            // ignore
          }
        });
      };

      tx.oncomplete = () => {
        db.close();
        resolve({ bytes: totalBytes, mediaCount });
      };
      tx.onerror = () => {
        db.close();
        resolve({ bytes: 0, mediaCount: 0 });
      };
    } catch {
      db.close();
      resolve({ bytes: 0, mediaCount: 0 });
    }
  });
}

function measureLocalStorageBytes(): number {
  try {
    let bytes = 0;
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith('mk_')) {
        const val = window.localStorage.getItem(key) || '';
        bytes += (key.length + val.length) * 2;
      }
    }
    return bytes;
  } catch {
    return 0;
  }
}

function formatBytesHuman(bytes: number): string {
  if (bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.max(1, Math.round(kb))} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

function sanitizePersistedUrl(url: unknown): string | null {
  if (typeof url !== 'string' || !url.trim()) return null;
  if (url.startsWith('blob:')) return null;
  return url;
}

function readInitialDraftPost(): DraftPostState | null {
  try {
    const raw = safeStorageGet('mk_draft_post');
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DraftPostState>;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const validRole: AddRole =
      parsed.addRole === 'seller' || parsed.addRole === 'brand' ? parsed.addRole : 'ordinary';
    const validPhotos = Array.isArray(parsed.photos)
      ? parsed.photos.filter((p): p is string => typeof p === 'string' && !p.startsWith('blob:'))
      : [];
    return {
      addRole: validRole,
      title: typeof parsed.title === 'string' ? parsed.title : '',
      specialty: typeof parsed.specialty === 'string' ? parsed.specialty : '',
      category: normalizeCategoryKey(typeof parsed.category === 'string' ? parsed.category : 'build'),
      subCategory: typeof parsed.subCategory === 'string' ? parsed.subCategory : 'cement_brick',
      region: typeof parsed.region === 'string' ? parsed.region : 'andijon',
      district: typeof parsed.district === 'string' ? parsed.district : 'Buloqboshi',
      mahalla: typeof parsed.mahalla === 'string' ? parsed.mahalla : 'Bog‘ishamol MFY',
      landmark: typeof parsed.landmark === 'string' ? parsed.landmark : '',
      priceInput: typeof parsed.priceInput === 'string' ? parsed.priceInput : '150000',
      photos: validPhotos,
      videoName: typeof parsed.videoName === 'string' ? parsed.videoName : undefined,
      updatedAt: typeof parsed.updatedAt === 'number' && Number.isFinite(parsed.updatedAt) ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

function readInitialSearchFilters(): StoredSearchFilters | null {
  try {
    const raw = safeStorageGet('mk_search_filters');
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredSearchFilters>;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const validRoles = Array.isArray(parsed.roles)
      ? parsed.roles
          .filter((r): r is ActivityRole => typeof r === 'string')
          .map((r) => normalizeActivityRole(r))
      : [];
    const validSort: SearchSort =
      parsed.sort === 'price_asc' ||
      parsed.sort === 'rating_desc' ||
      parsed.sort === 'jobs_desc' ||
      parsed.sort === 'experience_desc' ||
      parsed.sort === 'external_first'
        ? parsed.sort
        : 'recommended';
    return {
      query: typeof parsed.query === 'string' ? parsed.query : '',
      category:
        parsed.category === 'all'
          ? 'all'
          : normalizeCategoryKey(typeof parsed.category === 'string' ? parsed.category : 'all'),
      subCategory: typeof parsed.subCategory === 'string' ? parsed.subCategory : 'all',
      minPrice: typeof parsed.minPrice === 'string' ? parsed.minPrice : '',
      maxPrice: typeof parsed.maxPrice === 'string' ? parsed.maxPrice : '',
      roles: validRoles,
      minRating:
        typeof parsed.minRating === 'number' && Number.isFinite(parsed.minRating)
          ? Math.max(0, Math.min(5, parsed.minRating))
          : 0,
      verifiedOnly: Boolean(parsed.verifiedOnly),
      sort: validSort,
    };
  } catch {
    return null;
  }
}

function hasUnauthorizedPaymentInjection(text: string): boolean {
  const lower = text.toLowerCase();
  if (
    /https?:\/\/[^\s]*(click\.uz|payme\.uz|paynet|uzum\.uz\/pay|apelsin|oson|t\.me\/wallet)/i.test(lower) ||
    /(click\.uz|payme\.uz|t\.me\/wallet)/i.test(lower)
  ) {
    return true;
  }
  const compactDigits = text.replace(/[\s-]+/g, '');
  if (/(8600|9860|5614|5440|4000|5500)\d{12}/.test(compactDigits)) {
    return true;
  }
  return false;
}

const PLAN_CATALOG: Record<
  PlanTier,
  {
    priceUzs: number;
    durationMs: number;
    postLimitLabel: LocalizedText;
    postsAllowance: number;
    label: LocalizedText;
  }
> = {
  '1d': {
    priceUzs: 12000,
    durationMs: 24 * 60 * 60 * 1000,
    postsAllowance: 3,
    label: { uz_lat: '1 kunlik', uz_cyr: '1 кунлик', ru: '1 день' },
    postLimitLabel: { uz_lat: 'Kuniga 3 tagacha e’lon', uz_cyr: 'Кунига 3 тагача эълон', ru: 'До 3 объявлений в день' },
  },
  '3d': {
    priceUzs: 29000,
    durationMs: 3 * 24 * 60 * 60 * 1000,
    postsAllowance: 10,
    label: { uz_lat: '3 kunlik', uz_cyr: '3 кунлик', ru: '3 дня' },
    postLimitLabel: { uz_lat: 'Jami 10 tagacha e’lon', uz_cyr: 'Жами 10 тагача эълон', ru: 'До 10 объявлений' },
  },
  '1m': {
    priceUzs: 99000,
    durationMs: 30 * 24 * 60 * 60 * 1000,
    postsAllowance: 45,
    label: { uz_lat: 'Oylik', uz_cyr: 'Ойлик', ru: 'Месячный' },
    postLimitLabel: { uz_lat: 'Oyiga 45 ta e’lon + Do‘kon sahifasi', uz_cyr: 'Ойига 45 та эълон + Дўкон саҳифаси', ru: '45 объявлений + Витрина' },
  },
  '3m': {
    priceUzs: 249000,
    durationMs: 90 * 24 * 60 * 60 * 1000,
    postsAllowance: 150,
    label: { uz_lat: '3 oylik', uz_cyr: '3 ойлик', ru: '3 месяца' },
    postLimitLabel: { uz_lat: '150 ta e’lon + Filiallar boshqaruvi', uz_cyr: '150 та эълон + Филиаллар бошқаруви', ru: '150 объявлений + Филиалы' },
  },
  '1y': {
    priceUzs: 790000,
    durationMs: 365 * 24 * 60 * 60 * 1000,
    postsAllowance: 800,
    label: { uz_lat: 'Yillik', uz_cyr: 'Йиллик', ru: 'Годовой' },
    postLimitLabel: { uz_lat: '800 ta e’lon + Brend Seyfi himoyasi', uz_cyr: '800 та эълон + Бренд Сейфи ҳимояси', ru: '800 объявлений + Защита Бизнес-сейфа' },
  },
};

const AD_SLOT_CATALOG: Record<
  AdSlotType,
  {
    capacity: number;
    initiallyOccupied: number;
    prices: Record<VipDuration, number>;
    eligibleTier: 'all' | 'seller_master' | 'brand_vip';
    eligibleLabel: LocalizedText;
    title: LocalizedText;
    desc: LocalizedText;
  }
> = {
  top_banner: {
    capacity: 3,
    initiallyOccupied: 1,
    prices: { '1d': 18000, '3d': 45000, '1m': 240000 },
    eligibleTier: 'all',
    eligibleLabel: {
      uz_lat: 'Barcha rollar uchun ochiq (Oddiy, Sotuvchi, Diler, Brend)',
      uz_cyr: 'Барча роллар учун очиқ (Оддий, Сотувчи, Дилер, Бренд)',
      ru: 'Открыто для всех ролей (Обычный, Продавец, Дилер, Бренд)',
    },
    title: {
      uz_lat: 'Umumiy Reklama',
      uz_cyr: 'Умумий Реклама',
      ru: 'Общая Реклама',
    },
    desc: {
      uz_lat: 'Bosh sahifa tepasida — barcha foydalanuvchilar uchun 3 o‘rinli 24/7 jonli tasma.',
      uz_cyr: 'Бош саҳифа тепасида — барча фойдаланувчилар учун 3 ўринли 24/7 жонли тасма.',
      ru: 'Верх главной — живая 24/7 строка на 3 слота для всех пользователей.',
    },
  },
  feed_slot: {
    capacity: 3,
    initiallyOccupied: 1,
    prices: { '1d': 22000, '3d': 55000, '1m': 290000 },
    eligibleTier: 'seller_master',
    eligibleLabel: {
      uz_lat: 'Faqat tasdiqlangan Sotuvchi / Usta uchun',
      uz_cyr: 'Фақат тасдиқланган Сотувчи / Уста учун',
      ru: 'Только для верифицированных Продавцов и Мастеров',
    },
    title: {
      uz_lat: 'Sotuvchilar Reklamasi',
      uz_cyr: 'Сотувчилар Рекламаси',
      ru: 'Реклама Продавцов',
    },
    desc: {
      uz_lat: 'Bosh sahifa o‘rtasida — faqat tasdiqlangan sotuvchi va ustalar uchun 3 o‘rinli tasma.',
      uz_cyr: 'Бош саҳифа ўртасида — фақат тасдиқланган сотувчи ва усталар учун 3 ўринли тасма.',
      ru: 'Середина главной — 3-слотовая лента строго для продавцов и мастеров.',
    },
  },
  search_spotlight: {
    capacity: 3,
    initiallyOccupied: 1,
    prices: { '1d': 35000, '3d': 89000, '1m': 450000 },
    eligibleTier: 'brand_vip',
    eligibleLabel: {
      uz_lat: 'Faqat tasdiqlangan Brend / Diler uchun',
      uz_cyr: 'Фақат тасдиқланган Бренд / Дилер учун',
      ru: 'Только для верифицированных Брендов и Дилеров',
    },
    title: {
      uz_lat: 'Brend va Yirik Tadbirkorlar',
      uz_cyr: 'Бренд ва Йирик Тадбиркорлар',
      ru: 'Бренды и Крупный Бизнес',
    },
    desc: {
      uz_lat: 'Qidiruv tepasi va Bosh sahifada — faqat brend va yirik tadbirkorlar uchun 3 o‘rinli vitrina.',
      uz_cyr: 'Қидирув тепаси ва Бош саҳифада — фақат бренд ва йирик тадбиркорлар учун 3 ўринли витрина.',
      ru: 'Верх Поиска и Главная — 3-слотовая витрина строго для брендов и крупного бизнеса.',
    },
  },
};

const FEATURE_PERK_LABELS: Record<FeaturePerk, LocalizedText> = {
  delivery: { uz_lat: 'Yetkazib berish bor', uz_cyr: 'Етказиб бериш бор', ru: 'Есть доставка' },
  installment: { uz_lat: 'Bo‘lib to‘lash / Nasiya', uz_cyr: 'Бўлиб тўлаш / Насия', ru: 'Рассрочка / Насия' },
  warranty: { uz_lat: 'Kafolat beriladi', uz_cyr: 'Кафолат берилади', ru: 'Есть гарантия' },
  custom_order: { uz_lat: 'Buyurtma asosida', uz_cyr: 'Буюртма асосида', ru: 'Под заказ' },
  available_24_7: { uz_lat: '24/7 ishlaydi', uz_cyr: '24/7 ишлайди', ru: 'Работает 24/7' },
};

const INITIAL_LISTINGS: ListingItem[] = [
  {
    id: 'usta-bahromjon',
    type: 'craft',
    category: 'doors_furniture',
    subCategory: 'cnc_carving',
    activityRoles: ['artisan', 'manufacturer'],
    verified: true,
    leaderBadge: 'week',
    name: {
      uz_lat: 'Usta Bahromjon Qodirov',
      uz_cyr: 'Уста Баҳромжон Қодиров',
      ru: 'Мастер Бахромжон Кодиров',
    },
    specialty: {
      uz_lat: 'Yog‘och o‘ymakorligi, CNC naqsh va milliy darvoza-eshiklar',
      uz_cyr: 'Ёғоч ўймакорлиги, CNC нақш ва миллий дарвоза-эшиклар',
      ru: 'Резьба по дереву, CNC-гравировка и резные двери',
    },
    district: { uz_lat: 'Buloqboshi', uz_cyr: 'Булоқбоши', ru: 'Булокбоши' },
    mahalla: { uz_lat: 'Shirmonbuloq MFY', uz_cyr: 'Ширмонбулоқ МФЙ', ru: 'МСГ Ширмонбулок' },
    landmark: {
      uz_lat: 'Shirmonbuloq chashmasi yo‘li, 18-uy',
      uz_cyr: 'Ширмонбулоқ чашмаси йўли, 18-уй',
      ru: 'Улица родника Ширмонбулок, дом 18',
    },
    image: '/src/assets/images/usta_woodcraft_carving_1797261638533.jpg',
    rating: 4.9,
    experienceYears: 16,
    completedJobs: 142,
    startingPrice: 1450000,
    priceUnit: { uz_lat: 'eshikdan', uz_cyr: 'эшикдан', ru: 'за дверь' },
    phone: '+998 90 542 18 09',
    telegram: 'usta_bahrom_wood',
    whatsapp: '+998905421809',
    instagram: 'bahrom_oymakor',
    responseTime: { uz_lat: '~15 daqiqada javob', uz_cyr: '~15 дақиқада жавоб', ru: 'Ответ за ~15 мин' },
    sampleService: {
      uz_lat: 'Yong‘oq yog‘ochidan o‘ymakor xona eshigi',
      uz_cyr: 'Ёнғоқ ёғочидан ўймакор хона эшиги',
      ru: 'Резная межкомнатная дверь из ореха',
    },
    works: [
      {
        id: 'w-bahrom-1',
        listingId: 'usta-bahromjon',
        title: {
          uz_lat: 'Yong‘oq yog‘ochidan o‘ymakor xona eshigi',
          uz_cyr: 'Ёнғоқ ёғочидан ўймакор хона эшиги',
          ru: 'Резная межкомнатная дверь из ореха',
        },
        spec: {
          uz_lat: '200×90 sm · Tabiiy lak · O‘rnatish bilan',
          uz_cyr: '200×90 см · Табиий лак · Ўрнатиш билан',
          ru: '200×90 см · Натуральный лак · С установкой',
        },
        priceUzs: 1450000,
        unit: { uz_lat: 'dona', uz_cyr: 'дона', ru: 'шт.' },
      },
      {
        id: 'w-bahrom-2',
        listingId: 'usta-bahromjon',
        title: {
          uz_lat: 'Milliy naqshli mehmonxona xontaxtasi',
          uz_cyr: 'Миллий нақшли меҳмонхона хонтахтаси',
          ru: 'Резной низкий стол (хонтахта) с узором',
        },
        spec: {
          uz_lat: '180×95 sm · Qayrag‘och yog‘ochi',
          uz_cyr: '180×95 см · Қайрағоч ёғочи',
          ru: '180×95 см · Массив карагача',
        },
        priceUzs: 1950000,
        unit: { uz_lat: 'dona', uz_cyr: 'дона', ru: 'шт.' },
      },
    ],
  },
  {
    id: 'vodiy-bog-dokon',
    type: 'shop',
    category: 'home_garden',
    subCategory: 'garden_tools',
    activityRoles: ['retail', 'dealer'],
    verified: true,
    leaderBadge: 'month',
    name: {
      uz_lat: 'Vodiy Bog‘ va Xo‘jalik Do‘koni',
      uz_cyr: 'Водий Боғ ва Хўжалик Дўкони',
      ru: 'Магазин «Водий Сад и Хозтовары»',
    },
    specialty: {
      uz_lat: 'Bog‘dorchilik asboblari, tomchilatib sug‘orish va urug‘lar',
      uz_cyr: 'Боғдорчилик асбоблари, томчилатиб суғориш ва уруғлар',
      ru: 'Садовый инвентарь, капельный полив и семена',
    },
    district: { uz_lat: 'Andijon sh.', uz_cyr: 'Андижон ш.', ru: 'г. Андижан' },
    mahalla: { uz_lat: 'Bobur shohko‘chasi', uz_cyr: 'Бобур шоҳкўчаси', ru: 'Пр. Бобура' },
    landmark: {
      uz_lat: 'Yangi bozor chorrahasi, 4-pavilon',
      uz_cyr: 'Янги бозор чорраҳаси, 4-павильон',
      ru: 'Перекресток Янги Бозор, павильон 4',
    },
    image: '/src/assets/images/shop_agro_garden_1797261639917.jpg',
    rating: 4.8,
    experienceYears: 9,
    completedJobs: 318,
    startingPrice: 85000,
    priceUnit: { uz_lat: 'to‘plam', uz_cyr: 'тўплам', ru: 'комплект' },
    phone: '+998 91 604 33 12',
    telegram: 'vodiy_bog_andijon',
    whatsapp: '+998916043312',
    instagram: 'vodiy_bog_shop',
    responseTime: { uz_lat: '~10 daqiqada javob', uz_cyr: '~10 дақиқада жавоб', ru: 'Ответ за ~10 мин' },
    sampleService: {
      uz_lat: '10 sotix bog‘ uchun tomchilatib sug‘orish to‘plami',
      uz_cyr: '10 сотих боғ учун томчилатиб суғориш тўплами',
      ru: 'Набор капельного полива для 10 соток',
    },
    works: [
      {
        id: 'w-vodiy-1',
        listingId: 'vodiy-bog-dokon',
        title: {
          uz_lat: '10 sotix tomchilatib sug‘orish shlang to‘plami',
          uz_cyr: '10 сотих томчилатиб суғориш шланг тўплами',
          ru: 'Комплект капельного полива на 10 соток',
        },
        spec: {
          uz_lat: '200 m lenta + filtr + ulagichlar',
          uz_cyr: '200 м лента + филтр + улагичлар',
          ru: '200 м лента + фильтр + фитинги',
        },
        priceUzs: 290000,
        unit: { uz_lat: 'to‘plam', uz_cyr: 'тўплам', ru: 'комплект' },
      },
      {
        id: 'w-vodiy-2',
        listingId: 'vodiy-bog-dokon',
        title: {
          uz_lat: 'Bog‘ tok qaychisi (original po‘lat)',
          uz_cyr: 'Боғ ток қайчиси (оригинал пўлат)',
          ru: 'Садовый секатор (кованая сталь)',
        },
        spec: {
          uz_lat: 'Zanglamas tig‘ · 2 yil kafolat',
          uz_cyr: 'Зангламас тиғ · 2 йил кафолат',
          ru: 'Нержавеющее лезвие · Гарантия 2 года',
        },
        priceUzs: 85000,
        unit: { uz_lat: 'dona', uz_cyr: 'дона', ru: 'шт.' },
      },
    ],
  },
  {
    id: 'usta-sardor-temir',
    type: 'craft',
    category: 'build',
    subCategory: 'cement_brick',
    activityRoles: ['manufacturer', 'craftsman'],
    verified: true,
    name: {
      uz_lat: 'Sardorbek Temir & Qurilish Bazasi',
      uz_cyr: 'Сардорбек Темир & Қурилиш Базаси',
      ru: 'Стройбаза и цех Сардорбека',
    },
    specialty: {
      uz_lat: 'Temir darvozalar, sement-g‘isht va naves konstruksiyalari',
      uz_cyr: 'Темир дарвозалар, семент-ғишт ва навес конструкциялари',
      ru: 'Кованые ворота, цемент/кирпич и навесы',
    },
    district: { uz_lat: 'Buloqboshi', uz_cyr: 'Булоқбоши', ru: 'Булокбоши' },
    mahalla: { uz_lat: 'Toshkechik MFY', uz_cyr: 'Тошкечик МФЙ', ru: 'МСГ Тошкечик' },
    landmark: {
      uz_lat: 'Markaziy ko‘prik yonida, 2-ustaxona',
      uz_cyr: 'Марказий кўприк ёнида, 2-устахона',
      ru: 'Возле центрального моста, цех 2',
    },
    image: '/src/assets/images/usta_welding_gates_1797261638429.jpg',
    rating: 4.8,
    experienceYears: 11,
    completedJobs: 96,
    startingPrice: 3200000,
    priceUnit: { uz_lat: 'buyurtma', uz_cyr: 'буюртма', ru: 'за заказ' },
    phone: '+998 93 412 77 50',
    telegram: 'sardor_temir_buloq',
    whatsapp: '+998934127750',
    instagram: 'sardor_gates_uz',
    responseTime: { uz_lat: '~25 daqiqada javob', uz_cyr: '~25 дақиқада жавоб', ru: 'Ответ за ~25 мин' },
    sampleService: {
      uz_lat: 'Hovli uchun mustahkam temir darvoza (o‘lchov bepul)',
      uz_cyr: 'Ҳовли учун мустаҳкам темир дарвоза (ўлчов бепул)',
      ru: 'Прочные дворовые ворота (замер бесплатно)',
    },
    works: [
      {
        id: 'w-sardor-1',
        listingId: 'usta-sardor-temir',
        title: {
          uz_lat: 'Hovli uchun list va profil temir darvoza',
          uz_cyr: 'Ҳовли учун лист ва профил темир дарвоза',
          ru: 'Дворовые металлические ворота из профлиста',
        },
        spec: {
          uz_lat: '3.2×2.6 m · Grunt + bo‘yoq · O‘lchov bepul',
          uz_cyr: '3.2×2.6 м · Грунт + бўёқ · Ўлчов бепул',
          ru: '3.2×2.6 м · Грунт + покраска · Замер бесплатно',
        },
        priceUzs: 3200000,
        unit: { uz_lat: 'to‘liq', uz_cyr: 'тўлиқ', ru: 'под ключ' },
      },
      {
        id: 'w-sardor-2',
        listingId: 'usta-sardor-temir',
        title: {
          uz_lat: 'Sement M-450 (qop 50 kg, ulgurji)',
          uz_cyr: 'Семент М-450 (қоп 50 кг, улгуржи)',
          ru: 'Цемент М-450 (мешок 50 кг, оптом)',
        },
        spec: {
          uz_lat: '50 qopdan ortiqqa yetkazib berish bor',
          uz_cyr: '50 қопдан ортиққа етказиб бериш бор',
          ru: 'Доставка при заказе от 50 мешков',
        },
        priceUzs: 48000,
        unit: { uz_lat: 'qop', uz_cyr: 'қоп', ru: 'мешок' },
      },
    ],
  },
  {
    id: 'buloqboshi-tandir',
    type: 'shop',
    category: 'food_agro',
    subCategory: 'flour_oil',
    activityRoles: ['manufacturer', 'retail'],
    verified: true,
    name: {
      uz_lat: 'Buloqboshi Tandir & Somsa',
      uz_cyr: 'Булоқбоши Тандир & Сомса',
      ru: 'Булокбоши Тандир и Самса',
    },
    specialty: {
      uz_lat: 'Yangi uzilgan tandir somsa, patir non va to‘y buyurtmalari',
      uz_cyr: 'Янги узилган тандир сомса, патир нон ва тўй буюртмалари',
      ru: 'Свежая тандырная самса, лепешки патир и заказы на мероприятия',
    },
    district: { uz_lat: 'Buloqboshi', uz_cyr: 'Булоқбоши', ru: 'Булокбоши' },
    mahalla: { uz_lat: 'Uchtepa MFY', uz_cyr: 'Учтепа МФЙ', ru: 'МСГ Учтепа' },
    landmark: {
      uz_lat: 'Tuman hokimligi qarshisida',
      uz_cyr: 'Туман ҳокимлиги қаршисида',
      ru: 'Напротив районного хокимията',
    },
    image: VIP_IMAGE,
    rating: 4.9,
    experienceYears: 8,
    completedJobs: 412,
    startingPrice: 12000,
    priceUnit: { uz_lat: 'dona', uz_cyr: 'дона', ru: 'за шт.' },
    phone: '+998 99 305 11 40',
    telegram: 'buloq_tandir',
    whatsapp: '+998993051140',
    instagram: 'buloqboshi_tandir',
    responseTime: { uz_lat: '~5 daqiqada javob', uz_cyr: '~5 дақиқада жавоб', ru: 'Ответ за ~5 мин' },
    sampleService: {
      uz_lat: '10 dona qo‘y go‘shtli tandir somsa + 4 ta issiq patir',
      uz_cyr: '10 дона қўй гўштли тандир сомса + 4 та иссиқ патир',
      ru: '10 тандырных самс с бараниной + 4 горячие лепешки',
    },
    works: [
      {
        id: 'w-tandir-1',
        listingId: 'buloqboshi-tandir',
        title: {
          uz_lat: 'Qo‘y go‘shtli tandir somsa (10 dona to‘plam)',
          uz_cyr: 'Қўй гўштли тандир сомса (10 дона тўплам)',
          ru: 'Тандырная самса с бараниной (набор 10 шт.)',
        },
        spec: {
          uz_lat: 'Issiq yetkazish · Buloqboshi ichida bepul',
          uz_cyr: 'Иссиқ етказиш · Булоқбоши ичида бепул',
          ru: 'Горячая доставка · По Булокбоши бесплатно',
        },
        priceUzs: 120000,
        unit: { uz_lat: 'to‘plam', uz_cyr: 'тўплам', ru: 'набор' },
      },
      {
        id: 'w-tandir-2',
        listingId: 'buloqboshi-tandir',
        title: {
          uz_lat: 'Andijon yog‘li patir non (1 dona)',
          uz_cyr: 'Андижон ёғли патир нон (1 дона)',
          ru: 'Сдобный андижанский патир (1 шт.)',
        },
        spec: {
          uz_lat: 'Kunlik yangi tandirdan',
          uz_cyr: 'Кунлик янги тандирдан',
          ru: 'Свежий прямо из тандыра',
        },
        priceUzs: 12000,
        unit: { uz_lat: 'dona', uz_cyr: 'дона', ru: 'шт.' },
      },
    ],
  },
  {
    id: 'usta-jasur-santexnik',
    type: 'craft',
    category: 'masters_services',
    subCategory: 'plumber_master',
    activityRoles: ['craftsman', 'dealer'],
    verified: true,
    name: {
      uz_lat: 'Usta Jasurbek — Santexnika va Isitish',
      uz_cyr: 'Уста Жасурбек — Сантехника ва Иситиш',
      ru: 'Мастер Жасурбек — Сантехника и отопление',
    },
    specialty: {
      uz_lat: 'Ikki konturli qozon (kotel), issiq pol va suv tarmoqlari',
      uz_cyr: 'Икки контурли қозон (котел), иссиқ пол ва сув тармоқлари',
      ru: 'Двухконтурные котлы, теплый пол и водоснабжение',
    },
    district: { uz_lat: 'Andijon tumani', uz_cyr: 'Андижон тумани', ru: 'Андижанский р-н' },
    mahalla: { uz_lat: 'Kuyganyor MFY', uz_cyr: 'Куйганёр МФЙ', ru: 'МСГ Куйганёр' },
    landmark: {
      uz_lat: 'Kuyganyor bozori orqa ko‘chasi',
      uz_cyr: 'Куйганёр бозори орқа кўчаси',
      ru: 'За рынком Куйганёр',
    },
    image: '/src/assets/images/usta_plumber_repair_1797261640477.jpg',
    rating: 4.7,
    experienceYears: 12,
    completedJobs: 184,
    startingPrice: 250000,
    priceUnit: { uz_lat: 'xizmatdan', uz_cyr: 'хизматдан', ru: 'от услуги' },
    phone: '+998 94 218 90 04',
    telegram: 'jasur_isitish_uz',
    whatsapp: '+998942189004',
    instagram: 'jasur_santexnika',
    responseTime: { uz_lat: '~20 daqiqada javob', uz_cyr: '~20 дақиқада жавоб', ru: 'Ответ за ~20 мин' },
    sampleService: {
      uz_lat: 'Isitish qozonini mavsumiy texnik ko‘rik va yuvish',
      uz_cyr: 'Иситиш қозонини мавсумий техник кўрик ва ювиш',
      ru: 'Сезонное обслуживание и промывка котла',
    },
    works: [
      {
        id: 'w-jasur-1',
        listingId: 'usta-jasur-santexnik',
        title: {
          uz_lat: 'Isitish qozonini (kotel) yuvish va sozlash',
          uz_cyr: 'Иситиш қозонини (котел) ювиш ва созлаш',
          ru: 'Промывка и настройка двухконтурного котла',
        },
        spec: {
          uz_lat: 'Barcha brendlar · Andijon va Buloqboshiga chiqish',
          uz_cyr: 'Барча брендлар · Андижон ва Булоқбошига чиқиш',
          ru: 'Все бренды · Выезд по Андижану и Булокбоши',
        },
        priceUzs: 250000,
        unit: { uz_lat: 'xizmat', uz_cyr: 'хизмат', ru: 'услуга' },
      },
      {
        id: 'w-jasur-2',
        listingId: 'usta-jasur-santexnik',
        title: {
          uz_lat: 'Issiq pol kollektor montaji (1 nuqta)',
          uz_cyr: 'Иссиқ пол коллектор монтажи (1 нуқта)',
          ru: 'Монтаж коллектора теплого пола (1 контур)',
        },
        spec: {
          uz_lat: 'Bosim tekshiruvi bilan · 3 yil kafolat',
          uz_cyr: 'Босим текшируви билан · 3 йил кафолат',
          ru: 'С опрессовкой · Гарантия 3 года',
        },
        priceUzs: 180000,
        unit: { uz_lat: 'kontur', uz_cyr: 'контур', ru: 'контур' },
      },
    ],
  },
  {
    id: 'andijon-atlas-atelier',
    type: 'shop',
    category: 'fashion',
    subCategory: 'sewing_atelier',
    activityRoles: ['artisan', 'wholesale', 'retail'],
    verified: true,
    name: {
      uz_lat: 'Andijon Xonatlas va Tikuvchilik Sexi',
      uz_cyr: 'Андижон Хонатлас ва Тикувчилик Цехи',
      ru: 'Центр хан-атласа и швейный цех «Андижан»',
    },
    specialty: {
      uz_lat: 'Tabiiy ipak xonatlas, erkaklar-ayollar kiyimlari va tikuvchilik sexi',
      uz_cyr: 'Табиий ипак хонатлас, эркаклар-аёллар кийимлари ва тикувчилик цехи',
      ru: 'Шелковый хан-атлас, одежда и собственный швейный цех',
    },
    district: { uz_lat: 'Andijon sh.', uz_cyr: 'Андижон ш.', ru: 'г. Андижан' },
    mahalla: { uz_lat: 'Eski shahar', uz_cyr: 'Эски шаҳар', ru: 'Старый город' },
    landmark: {
      uz_lat: 'Jome masjidi ro‘parasida, 12-do‘kon',
      uz_cyr: 'Жоме масжиди рўпарасида, 12-дўкон',
      ru: 'Напротив мечети Жоме, магазин 12',
    },
    image: '/src/assets/images/shop_national_textiles_1797261639862.jpg',
    rating: 4.9,
    experienceYears: 14,
    completedJobs: 265,
    startingPrice: 180000,
    priceUnit: { uz_lat: 'metrdan', uz_cyr: 'метрдан', ru: 'от / метр' },
    phone: '+998 90 175 44 88',
    telegram: 'andijon_atlas_atelier',
    whatsapp: '+998901754488',
    instagram: 'andijon_xonatlas',
    responseTime: { uz_lat: '~15 daqiqada javob', uz_cyr: '~15 дақиқада жавоб', ru: 'Ответ за ~15 мин' },
    sampleService: {
      uz_lat: '100% ipak xonatlas mato (3 metr) + sovg‘a qutisi',
      uz_cyr: '100% ипак хонатлас мато (3 метр) + совға қутиси',
      ru: '100% шелковый хан-атлас (3 метра) + подарочная коробка',
    },
    works: [
      {
        id: 'w-atlas-1',
        listingId: 'andijon-atlas-atelier',
        title: {
          uz_lat: '100% tabiiy ipak xonatlas (3 metr sovg‘a qutisi)',
          uz_cyr: '100% табиий ипак хонатлас (3 метр совға қутиси)',
          ru: '100% шелковый хан-атлас (3 м в подарочной коробке)',
        },
        spec: {
          uz_lat: 'Qo‘lda to‘qilgan · Optom va chakana',
          uz_cyr: 'Қўлда тўқилган · Оптом ва чакана',
          ru: 'Ручное ткачество · Опт и розница',
        },
        priceUzs: 540000,
        unit: { uz_lat: 'quti', uz_cyr: 'қути', ru: 'набор' },
      },
      {
        id: 'w-atlas-2',
        listingId: 'andijon-atlas-atelier',
        title: {
          uz_lat: 'Erkaklar va ayollar milliy chopon / ko‘ylak tikish',
          uz_cyr: 'Эркаклар ва аёллар миллий чопон / кўйлак тикиш',
          ru: 'Пошив национальной и повседневной одежды (партия)',
        },
        spec: {
          uz_lat: 'Individual o‘lcham yoki ulgurji buyurtma',
          uz_cyr: 'Индивидуал ўлчам ёки улгуржи буюртма',
          ru: 'По индивидуальным меркам или оптом',
        },
        priceUzs: 180000,
        unit: { uz_lat: 'dona', uz_cyr: 'дона', ru: 'шт.' },
      },
    ],
  },
  {
    id: 'asaka-mebel-brend',
    type: 'shop',
    category: 'doors_furniture',
    subCategory: 'furniture',
    activityRoles: ['brand_network', 'manufacturer', 'wholesale'],
    featurePerks: ['delivery', 'installment', 'warranty', 'custom_order'],
    ownerRole: 'brand',
    branches: [
      { id: 'br-asaka-1', name: 'Asaka Bosh Fabrikasi', district: 'Asaka', landmark: 'Yoshlik ko‘chasi, 12', phone: '+998 90 220 44 10' },
      { id: 'br-asaka-2', name: 'Andijon Shourumi', district: 'Andijon sh.', landmark: 'Navoiy shohko‘chasi, 45', phone: '+998 91 220 44 11' },
      { id: 'br-asaka-3', name: 'Buloqboshi Filiali', district: 'Buloqboshi', landmark: 'Markaziy shifoxona yonida', phone: '+998 93 220 44 12' },
    ],
    portfolioTags: ['Oshxona mebellari', 'Yotoqxona to‘plami', 'Bepul o‘lchov'],
    verified: true,
    name: {
      uz_lat: 'Asaka Mebel Uyi — Milliy va Zamonaviy',
      uz_cyr: 'Асака Мебел Уйи — Миллий ва Замонавий',
      ru: 'Мебельный Дом «Асака» — Классика и Модерн',
    },
    specialty: {
      uz_lat: 'Oshxona, mehmonxona va yotoqxona mebellari buyurtma asosida',
      uz_cyr: 'Ошхона, меҳмонхона ва ётоқхона мебеллари буюртма асосида',
      ru: 'Кухонные гарнитуры, спальни и гостиные на заказ',
    },
    district: { uz_lat: 'Asaka', uz_cyr: 'Асака', ru: 'г. Асака' },
    mahalla: { uz_lat: 'Yoshlik MFY', uz_cyr: 'Ёшлик МФЙ', ru: 'МСГ Ёшлик' },
    landmark: {
      uz_lat: 'Asaka avtovokzali qarshisida, 3 ta filial',
      uz_cyr: 'Асака автовокзали қаршисида, 3 та филиал',
      ru: 'Напротив автовокзала Асака, 3 филиала',
    },
    image: 'svg:mebel',
    rating: 4.9,
    experienceYears: 15,
    completedJobs: 520,
    startingPrice: 2800000,
    priceUnit: { uz_lat: 'to‘plamdan', uz_cyr: 'тўпламдан', ru: 'от комплекта' },
    phone: '+998 90 220 44 10',
    telegram: 'asaka_mebel_uz',
    whatsapp: '+998902204410',
    instagram: 'asaka_mebel_house',
    responseTime: { uz_lat: '~10 daqiqada javob', uz_cyr: '~10 дақиқада жавоб', ru: 'Ответ за ~10 мин' },
    sampleService: {
      uz_lat: 'Akril oshxona mebeli (1 pogon metr)',
      uz_cyr: 'Акрил ошхона мебели (1 погон метр)',
      ru: 'Кухонный гарнитур акрил (1 пог. метр)',
    },
    works: [
      {
        id: 'w-asaka-1',
        listingId: 'asaka-mebel-brend',
        title: {
          uz_lat: 'Akril va MDF oshxona mebeli (1 p.m)',
          uz_cyr: 'Акрил ва MDF ошхона мебели (1 п.м)',
          ru: 'Кухня из акрила и МДФ (1 пог. м)',
        },
        spec: {
          uz_lat: 'O‘lchov va o‘rnatish bepul · 3 yil kafolat',
          uz_cyr: 'Ўлчов ва ўрнатиш бепул · 3 йил кафолат',
          ru: 'Замер и монтаж бесплатно · Гарантия 3 года',
        },
        priceUzs: 2800000,
        unit: { uz_lat: 'pogon metr', uz_cyr: 'погон метр', ru: 'пог. м' },
      },
      {
        id: 'w-asaka-2',
        listingId: 'asaka-mebel-brend',
        title: {
          uz_lat: '6 kishilik yumshoq divan-burchak',
          uz_cyr: '6 кишилик юмшоқ диван-бурчак',
          ru: 'Угловой диван-трансформер',
        },
        spec: {
          uz_lat: 'Ortopedik asos · Bo‘lib to‘lash bor',
          uz_cyr: 'Ортопедик асос · Бўлиб тўлаш бор',
          ru: 'Ортопедическое основание · Есть рассрочка',
        },
        priceUzs: 4900000,
        unit: { uz_lat: 'to‘plam', uz_cyr: 'тўплам', ru: 'комплект' },
      },
    ],
  },
  {
    id: 'buloqboshi-elektr-usta',
    type: 'craft',
    category: 'masters_services',
    subCategory: 'electrician_master',
    activityRoles: ['craftsman', 'importer'],
    featurePerks: ['warranty', 'available_24_7'],
    verified: true,
    name: {
      uz_lat: 'Usta Dilshodbek — Elektr va Quyosh Panellari',
      uz_cyr: 'Уста Дилшодбек — Электр ва Қуёш Панеллари',
      ru: 'Мастер Дилшодбек — Электрика и солнечные панели',
    },
    specialty: {
      uz_lat: 'Uy elektr montaji, stabilizatorlar va quyosh panellari o‘rnatish',
      uz_cyr: 'Уй электр монтажи, стабилизаторлар ва қуёш панеллари ўрнатиш',
      ru: 'Электромонтаж, стабилизаторы и установка солнечных станций',
    },
    district: { uz_lat: 'Buloqboshi', uz_cyr: 'Булоқбоши', ru: 'Булокбоши' },
    mahalla: { uz_lat: 'Andijon ko‘chasi MFY', uz_cyr: 'Андижон кўчаси МФЙ', ru: 'МСГ Андижан' },
    landmark: {
      uz_lat: 'Buloqboshi dehqon bozori chiqishi, 7-do‘kon yonida',
      uz_cyr: 'Булоқбоши деҳқон бозори чиқиши, 7-дўкон ёнида',
      ru: 'Выход из дехканского рынка Булокбоши',
    },
    image: 'svg:elektr',
    rating: 4.8,
    experienceYears: 10,
    completedJobs: 215,
    startingPrice: 150000,
    priceUnit: { uz_lat: 'xizmatdan', uz_cyr: 'хизматдан', ru: 'от услуги' },
    phone: '+998 91 482 19 30',
    telegram: 'dilshod_solar_uz',
    whatsapp: '+998914821930',
    instagram: 'dilshod_elektr_andijon',
    responseTime: { uz_lat: '~10 daqiqada javob · 24/7', uz_cyr: '~10 дақиқада жавоб · 24/7', ru: 'Ответ ~10 мин · 24/7' },
    sampleService: {
      uz_lat: '3 kVt quyosh paneli va inverter montaji',
      uz_cyr: '3 кВт қуёш панели ва инвертер монтажи',
      ru: 'Монтаж солнечной станции 3 кВт',
    },
    works: [
      {
        id: 'w-elektr-1',
        listingId: 'buloqboshi-elektr-usta',
        title: {
          uz_lat: 'Elektr shit va avtomat himoya montaji',
          uz_cyr: 'Электр шит ва автомат ҳимоя монтажи',
          ru: 'Сборка электрощита с защитой',
        },
        spec: {
          uz_lat: 'Tezkor chaqiruv 24/7 · Kafolat 2 yil',
          uz_cyr: 'Тезкор чақирув 24/7 · Кафолат 2 йил',
          ru: 'Срочный выезд 24/7 · Гарантия 2 года',
        },
        priceUzs: 150000,
        unit: { uz_lat: 'xizmat', uz_cyr: 'хизмат', ru: 'услуга' },
      },
      {
        id: 'w-elektr-2',
        listingId: 'buloqboshi-elektr-usta',
        title: {
          uz_lat: 'Uy uchun quyosh panellari (3 kVt to‘liq)',
          uz_cyr: 'Уй учун қуёш панеллари (3 кВт тўлиқ)',
          ru: 'Солнечная система для дома 3 кВт',
        },
        spec: {
          uz_lat: 'Gibrid inverter + akkumulyator sozlash',
          uz_cyr: 'Гибрид инвертер + аккумулятор созлаш',
          ru: 'Гибридный инвертор и настройка АКБ',
        },
        priceUzs: 1450000,
        unit: { uz_lat: 'montaj', uz_cyr: 'монтаж', ru: 'монтаж' },
      },
    ],
  },
  {
    id: 'shahrixon-pichoq-ustaxona',
    type: 'craft',
    category: 'home_garden',
    subCategory: 'kitchenware',
    activityRoles: ['artisan', 'wholesale', 'retail'],
    featurePerks: ['delivery', 'custom_order', 'warranty'],
    verified: true,
    name: {
      uz_lat: 'Shahrixon Pichoqchilari — Usta Olimjon',
      uz_cyr: 'Шаҳрихон Пичоқчилари — Уста Олимжон',
      ru: 'Шахриханские ножи — Мастер Олимжон',
    },
    specialty: {
      uz_lat: 'Qo‘lda zarb qilingan oshxona va sovg‘a pichoqlari, idish-tovoq to‘plamlari',
      uz_cyr: 'Қўлда зарб қилинган ошхона ва совға пичоқлари, идиш-товоқ тўпламлари',
      ru: 'Кованые кухонные и подарочные ножи ручной работы',
    },
    district: { uz_lat: 'Shahrixon', uz_cyr: 'Шаҳрихон', ru: 'г. Шахрихан' },
    mahalla: { uz_lat: 'Chorsu MFY', uz_cyr: 'Чорсу МФЙ', ru: 'МСГ Чорсу' },
    landmark: {
      uz_lat: 'Shahrixon hunarmandlar rastasi, 4-ustaxona',
      uz_cyr: 'Шаҳрихон ҳунармандлар растаси, 4-устахона',
      ru: 'Ремесленный ряд Шахрихана, мастерская 4',
    },
    image: 'svg:pichoq',
    rating: 4.9,
    experienceYears: 22,
    completedJobs: 640,
    startingPrice: 140000,
    priceUnit: { uz_lat: 'donadan', uz_cyr: 'донадан', ru: 'от / шт.' },
    phone: '+998 93 780 12 05',
    telegram: 'shahrixon_pichoq',
    whatsapp: '+998937801205',
    instagram: 'shahrixon_olimjon',
    responseTime: { uz_lat: '~15 daqiqada javob', uz_cyr: '~15 дақиқада жавоб', ru: 'Ответ за ~15 мин' },
    sampleService: {
      uz_lat: 'Oshxona uchun 3 talik po‘lat pichoq to‘plami',
      uz_cyr: 'Ошхона учун 3 талик пўлат пичоқ тўплами',
      ru: 'Кухонный набор из 3 кованых ножей',
    },
    works: [
      {
        id: 'w-pichoq-1',
        listingId: 'shahrixon-pichoq-ustaxona',
        title: {
          uz_lat: 'Oshpaz pichog‘i (ShX-15 po‘lat, sadaf dasta)',
          uz_cyr: 'Ошпаз пичоғи (ШХ-15 пўлат, садаф даста)',
          ru: 'Пчак поварской (сталь ШХ-15, перламутр)',
        },
        spec: {
          uz_lat: 'Charm g‘ilof bilan · O‘zbekiston bo‘ylab pochta',
          uz_cyr: 'Чарм ғилоф билан · Ўзбекистон бўйлаб почта',
          ru: 'С кожаным чехлом · Доставка по всему Узбекистану',
        },
        priceUzs: 210000,
        unit: { uz_lat: 'dona', uz_cyr: 'дона', ru: 'шт.' },
      },
      {
        id: 'w-pichoq-2',
        listingId: 'shahrixon-pichoq-ustaxona',
        title: {
          uz_lat: 'Sovg‘a qutisida 3 talik pichoq to‘plami',
          uz_cyr: 'Совға қутисида 3 талик пичоқ тўплами',
          ru: 'Подарочный набор из 3 ножей в футляре',
        },
        spec: {
          uz_lat: 'Ismli gravirovka xizmati bepul',
          uz_cyr: 'Исмли гравировка хизмати бепул',
          ru: 'Именная гравировка в подарок',
        },
        priceUzs: 520000,
        unit: { uz_lat: 'quti', uz_cyr: 'қути', ru: 'набор' },
      },
    ],
  },
  {
    id: 'andijon-avto-deteyling',
    type: 'shop',
    category: 'auto',
    subCategory: 'oil_filter',
    activityRoles: ['dealer', 'retail', 'craftsman'],
    featurePerks: ['warranty', 'available_24_7'],
    verified: true,
    name: {
      uz_lat: 'Andijon Avto Jihozlar & Moy Markazi',
      uz_cyr: 'Андижон Авто Жиҳозлар & Мой Маркази',
      ru: 'Автоцентр и масла «Андижан Авто»',
    },
    specialty: {
      uz_lat: 'Original motor moylari, akkumulyatorlar va tez diagnostika',
      uz_cyr: 'Оригинал мотор мойлари, аккумуляторлар ва тез диагностика',
      ru: 'Оригинальные моторные масла, АКБ и экспресс-диагностика',
    },
    district: { uz_lat: 'Andijon sh.', uz_cyr: 'Андижон ш.', ru: 'г. Андижан' },
    mahalla: { uz_lat: 'Soy bo‘yi MFY', uz_cyr: 'Сой бўйи МФЙ', ru: 'МСГ Сой буйи' },
    landmark: {
      uz_lat: 'Aylanma yo‘l, Avtoservislar majmuasi 9-boks',
      uz_cyr: 'Айланма йўл, Автосервислар мажмуаси 9-бокс',
      ru: 'Объездная дорога, автокомплекс, бокс 9',
    },
    image: 'svg:avto',
    rating: 4.8,
    experienceYears: 7,
    completedJobs: 380,
    startingPrice: 95000,
    priceUnit: { uz_lat: 'xizmatdan', uz_cyr: 'хизматдан', ru: 'от услуги' },
    phone: '+998 90 388 55 99',
    telegram: 'andijon_avto_9',
    whatsapp: '+998903885599',
    instagram: 'andijon_avto_markaz',
    responseTime: { uz_lat: '~5 daqiqada javob', uz_cyr: '~5 дақиқада жавоб', ru: 'Ответ за ~5 мин' },
    sampleService: {
      uz_lat: 'Kompyuter diagnostika + moy almashtirish',
      uz_cyr: 'Компютер диагностика + мой алмаштириш',
      ru: 'Компьютерная диагностика + замена масла',
    },
    works: [
      {
        id: 'w-avto-1',
        listingId: 'andijon-avto-deteyling',
        title: {
          uz_lat: 'Sintetik motor moyi 5W-30 + filtr almashtirish',
          uz_cyr: 'Синтетик мотор мойи 5W-30 + филтр алмаштириш',
          ru: 'Замена синтетического масла 5W-30 + фильтр',
        },
        spec: {
          uz_lat: 'Original sertifikatli moy · Almashtirish bepul',
          uz_cyr: 'Оригинал сертификатли мой · Алмаштириш бепул',
          ru: 'Сертифицированное масло · Работа бесплатно',
        },
        priceUzs: 340000,
        unit: { uz_lat: 'to‘plam', uz_cyr: 'тўплам', ru: 'комплект' },
      },
      {
        id: 'w-avto-2',
        listingId: 'andijon-avto-deteyling',
        title: {
          uz_lat: 'To‘liq kompyuter diagnostika',
          uz_cyr: 'Тўлиқ компютер диагностика',
          ru: 'Полная компьютерная диагностика',
        },
        spec: {
          uz_lat: 'Barcha rusumlar · 20 daqiqada xulosa',
          uz_cyr: 'Барча русумлар · 20 дақиқада хулоса',
          ru: 'Все марки · Отчет за 20 минут',
        },
        priceUzs: 95000,
        unit: { uz_lat: 'xizmat', uz_cyr: 'хизмат', ru: 'услуга' },
      },
    ],
  },
  {
    id: 'andijon-smart-texnika',
    type: 'shop',
    category: 'electronics',
    subCategory: 'cameras',
    activityRoles: ['importer', 'retail', 'dealer'],
    featurePerks: ['warranty', 'installment', 'delivery'],
    verified: true,
    name: {
      uz_lat: 'Andijon Smart Texnika & Kamera Markazi',
      uz_cyr: 'Андижон Smart Техника & Камера Маркази',
      ru: 'Центр электроники и камер «Андижан Смарт»',
    },
    specialty: {
      uz_lat: 'Smartfonlar, maishiy texnika, kuzatuv kameralari va ehtiyot qismlar',
      uz_cyr: 'Смартфонлар, маиший техника, кузатув камералари ва эҳтиёт қисмлар',
      ru: 'Смартфоны, бытовая техника, камеры наблюдения и запчасти',
    },
    district: { uz_lat: 'Andijon sh.', uz_cyr: 'Андижон ш.', ru: 'г. Андижан' },
    mahalla: { uz_lat: 'O‘zbegim MFY', uz_cyr: 'Ўзбегим МФЙ', ru: 'МСГ Узбегим' },
    landmark: {
      uz_lat: 'O‘zbegim savdo markazi ro‘parasi, 2-qavat',
      uz_cyr: 'Ўзбегим савдо маркази рўпараси, 2-қават',
      ru: 'Напротив ТЦ Узбегим, 2 этаж',
    },
    image: 'svg:elektronika',
    rating: 4.9,
    experienceYears: 6,
    completedJobs: 290,
    startingPrice: 450000,
    priceUnit: { uz_lat: 'tovardan', uz_cyr: 'товардан', ru: 'от товара' },
    phone: '+998 90 711 24 00',
    telegram: 'andijon_smart_tech',
    whatsapp: '+998907112400',
    instagram: 'andijon_smart_uz',
    responseTime: { uz_lat: '~8 daqiqada javob', uz_cyr: '~8 дақиқада жавоб', ru: 'Ответ за ~8 мин' },
    sampleService: {
      uz_lat: '4 ta FullHD kuzatuv kamerasi + o‘rnatish to‘plami',
      uz_cyr: '4 та FullHD кузатув камераси + ўрнатиш тўплами',
      ru: 'Комплект из 4 камер видеонаблюдения с монтажом',
    },
    works: [
      {
        id: 'w-tech-1',
        listingId: 'andijon-smart-texnika',
        title: {
          uz_lat: '4 ta Hikvision Wi-Fi kuzatuv kamerasi + xotira',
          uz_cyr: '4 та Hikvision Wi-Fi кузатув камераси + хотира',
          ru: 'Комплект 4 Wi-Fi камеры наблюдения + память',
        },
        spec: {
          uz_lat: 'Telefondan jonli ko‘rish · 1 yil rasmiy kafolat',
          uz_cyr: 'Телефондан жонли кўриш · 1 йил расмий кафолат',
          ru: 'Просмотр со смартфона · Гарантия 1 год',
        },
        priceUzs: 1650000,
        unit: { uz_lat: 'to‘plam', uz_cyr: 'тўплам', ru: 'комплект' },
      },
      {
        id: 'w-tech-2',
        listingId: 'andijon-smart-texnika',
        title: {
          uz_lat: 'Smartfon ekrani va akkumulyator almashtirish',
          uz_cyr: 'Смартфон экрани ва аккумулятор алмаштириш',
          ru: 'Замена дисплея и аккумулятора смартфона',
        },
        spec: {
          uz_lat: 'Original qism · 40 daqiqada tayyor',
          uz_cyr: 'Оригинал қисм · 40 дақиқада тайёр',
          ru: 'Оригинальная деталь · Готово за 40 мин',
        },
        priceUzs: 450000,
        unit: { uz_lat: 'xizmat', uz_cyr: 'хизмат', ru: 'услуга' },
      },
    ],
  },
  {
    id: 'vodiy-sport-shifo',
    type: 'shop',
    category: 'health_sport',
    subCategory: 'natural_products',
    activityRoles: ['retail', 'brand_network'],
    featurePerks: ['delivery', 'warranty'],
    verified: true,
    name: {
      uz_lat: 'Vodiy Sport & Tabiiy Shifo Markazi',
      uz_cyr: 'Водий Спорт & Табиий Шифо Маркази',
      ru: 'Центр спорта и натуральных продуктов «Водий»',
    },
    specialty: {
      uz_lat: 'Tog‘ asali, tabiiy mahsulotlar, sport anjomlari va sartaroshxona jihozlari',
      uz_cyr: 'Тоғ асали, табиий маҳсулотлар, спорт анжомлари ва сартарошхона жиҳозлари',
      ru: 'Горный мед, натуральные продукты, спорттовары и барбер-инвентарь',
    },
    district: { uz_lat: 'Buloqboshi', uz_cyr: 'Булоқбоши', ru: 'Булокбоши' },
    mahalla: { uz_lat: 'Shirmonbuloq MFY', uz_cyr: 'Ширмонбулоқ МФЙ', ru: 'МСГ Ширмонбулок' },
    landmark: {
      uz_lat: 'Shifobaxsh buloq xiyoboni, 3-do‘kon',
      uz_cyr: 'Шифобахш булоқ хиёбони, 3-дўкон',
      ru: 'Аллея целебного родника, магазин 3',
    },
    image: 'svg:sport',
    rating: 4.9,
    experienceYears: 8,
    completedJobs: 230,
    startingPrice: 110000,
    priceUnit: { uz_lat: 'dona / kg', uz_cyr: 'дона / кг', ru: 'шт. / кг' },
    phone: '+998 93 610 88 15',
    telegram: 'vodiy_shifo_sport',
    whatsapp: '+998936108815',
    instagram: 'vodiy_tabiiy_shifo',
    responseTime: { uz_lat: '~12 daqiqada javob', uz_cyr: '~12 дақиқада жавоб', ru: 'Ответ за ~12 мин' },
    sampleService: {
      uz_lat: '100% tabiiy tog‘ gullari asali (1 kg shisha idish)',
      uz_cyr: '100% табиий тоғ гуллари асали (1 кг шиша идиш)',
      ru: '100% натуральный горный мед (1 кг)',
    },
    works: [
      {
        id: 'w-shifo-1',
        listingId: 'vodiy-sport-shifo',
        title: {
          uz_lat: 'Toza tog‘ asali + qora sedana yog‘i to‘plami',
          uz_cyr: 'Тоза тоғ асали + қора седана ёғи тўплами',
          ru: 'Набор: горный мед + масло черного тмина',
        },
        spec: {
          uz_lat: 'Laboratoriya tekshirilgan · Shakarsiz',
          uz_cyr: 'Лаборатория текширилган · Шакарсиз',
          ru: 'Проверено в лаборатории · Без сахара',
        },
        priceUzs: 165000,
        unit: { uz_lat: 'to‘plam', uz_cyr: 'тўплам', ru: 'набор' },
      },
      {
        id: 'w-shifo-2',
        listingId: 'vodiy-sport-shifo',
        title: {
          uz_lat: 'Uy mashg‘uloti uchun gantel va turnik to‘plami (20 kg)',
          uz_cyr: 'Уй машғулоти учун гантел ва турник тўплами (20 кг)',
          ru: 'Разборные гантели 20 кг + настенный турник',
        },
        spec: {
          uz_lat: 'Mustahkam po‘lat · Yetkazib berish bor',
          uz_cyr: 'Мустаҳкам пўлат · Етказиб бериш бор',
          ru: 'Прочная сталь · Есть доставка',
        },
        priceUzs: 480000,
        unit: { uz_lat: 'to‘plam', uz_cyr: 'тўплам', ru: 'комплект' },
      },
    ],
  },
  {
    id: 'vodiy-stanok-logistika',
    type: 'shop',
    category: 'b2b_logistics',
    subCategory: 'freight_delivery',
    activityRoles: ['manufacturer', 'wholesale', 'logistics'],
    featurePerks: ['delivery', 'custom_order', 'warranty'],
    verified: true,
    name: {
      uz_lat: 'Vodiy Stanok & Yuk Ekspress (B2B)',
      uz_cyr: 'Водий Станок & Юк Экспресс (B2B)',
      ru: 'Станки, упаковка и грузоперевозки «Водий B2B»',
    },
    specialty: {
      uz_lat: 'CNC stanoklar, qadoqlash uskunalari va vodiy-Toshkent yuk tashish',
      uz_cyr: 'CNC станоклар, қадоқлаш ускуналари ва водий-Тошкент юк ташиш',
      ru: 'Станки с ЧПУ, упаковочные линии и грузоперевозки по Узбекистану',
    },
    district: { uz_lat: 'Xo‘jaobod', uz_cyr: 'Хўжаобод', ru: 'Ходжаабад' },
    mahalla: { uz_lat: 'Mustaqillik MFY', uz_cyr: 'Мустақиллик МФЙ', ru: 'МСГ Мустакиллик' },
    landmark: {
      uz_lat: 'Andijon – Toshkent trassasi, Logistika terminali 3',
      uz_cyr: 'Андижон – Тошкент трассаси, Логистика терминали 3',
      ru: 'Трасса Андижан – Ташкент, логистический терминал 3',
    },
    image: 'svg:logistika',
    rating: 4.8,
    experienceYears: 11,
    completedJobs: 440,
    startingPrice: 280000,
    priceUnit: { uz_lat: 'reysdan', uz_cyr: 'рейсдан', ru: 'за рейс' },
    phone: '+998 91 509 70 00',
    telegram: 'vodiy_b2b_cargo',
    whatsapp: '+998915097000',
    instagram: 'vodiy_stanok_cargo',
    responseTime: { uz_lat: '~10 daqiqada javob', uz_cyr: '~10 дақиқада жавоб', ru: 'Ответ за ~10 мин' },
    sampleService: {
      uz_lat: 'Andijon — Toshkent kunlik yuk tashish (Gazel / Isuzu)',
      uz_cyr: 'Андижон — Тошкент кунлик юк ташиш (Gazel / Isuzu)',
      ru: 'Ежедневная доставка грузов Андижан — Ташкент',
    },
    works: [
      {
        id: 'w-b2b-1',
        listingId: 'vodiy-stanok-logistika',
        title: {
          uz_lat: 'Andijon – Toshkent yuk tashish (1.5 tonna Gazel)',
          uz_cyr: 'Андижон – Тошкент юк ташиш (1.5 тонна Gazel)',
          ru: 'Грузоперевозка Андижан – Ташкент (Газель 1.5 т)',
        },
        spec: {
          uz_lat: 'Eshikdan eshikkacha · Har kuni qatnov',
          uz_cyr: 'Эшикдан эшиккача · Ҳар куни қатнов',
          ru: 'От двери до двери · Ежедневные рейсы',
        },
        priceUzs: 750000,
        unit: { uz_lat: 'reys', uz_cyr: 'рейс', ru: 'рейс' },
      },
      {
        id: 'w-b2b-2',
        listingId: 'vodiy-stanok-logistika',
        title: {
          uz_lat: 'Ulgurji qadoqlash gofra-karobka (500 dona)',
          uz_cyr: 'Улгуржи қадоқлаш гофра-каробка (500 дона)',
          ru: 'Оптовая партия гофрокоробов для упаковки (500 шт.)',
        },
        spec: {
          uz_lat: 'Logotip bosish bilan · 3 kun ichida tayyor',
          uz_cyr: 'Логотип босиш билан · 3 кун ичида тайёр',
          ru: 'С нанесением логотипа · Готовность за 3 дня',
        },
        priceUzs: 1950000,
        unit: { uz_lat: 'partiya', uz_cyr: 'партия', ru: 'партия' },
      },
    ],
  },
];

const OPEN_DATA_BUSINESSES: OpenDataBusiness[] = [
  {
    id: 'od-dorixona-1',
    name: {
      uz_lat: 'Shirmonbuloq Markaziy Dorixonasi',
      uz_cyr: 'Ширмонбулоқ Марказий Дорихонаси',
      ru: 'Центральная аптека Ширмонбулок',
    },
    category: { uz_lat: 'Dorixona', uz_cyr: 'Дорихона', ru: 'Аптека' },
    district: { uz_lat: 'Buloqboshi', uz_cyr: 'Булоқбоши', ru: 'Булокбоши' },
    address: {
      uz_lat: 'Shirmonbuloq MFY, Mustaqillik ko‘chasi, 5-uy',
      uz_cyr: 'Ширмонбулоқ МФЙ, Мустақиллик кўчаси, 5-уй',
      ru: 'МСГ Ширмонбулок, ул. Мустакиллик, 5',
    },
    hours: '08:00 – 22:00',
    sourceLabel: {
      uz_lat: 'Ochiq manba (OSM / Reestr)',
      uz_cyr: 'Очиқ манба (OSM / Реестр)',
      ru: 'Открытый источник (OSM / Реестр)',
    },
    phonePublic: '+998 74 373 14 20',
    estimatedPriceUzs: 45000,
  },
  {
    id: 'od-avtoservis-2',
    name: {
      uz_lat: 'Buloqboshi Avto Diagnostika va Moy Almashtirish',
      uz_cyr: 'Булоқбоши Авто Диагностика ва Мой Алмаштириш',
      ru: 'Автодиагностика и замена масла Булокбоши',
    },
    category: { uz_lat: 'Avto xizmat', uz_cyr: 'Авто хизмат', ru: 'Автосервис' },
    district: { uz_lat: 'Buloqboshi', uz_cyr: 'Булоқбоши', ru: 'Булокбоши' },
    address: {
      uz_lat: 'Nayman MFY, Andijon–Buloqboshi trassasi, 14-km',
      uz_cyr: 'Найман МФЙ, Андижон–Булоқбоши трассаси, 14-км',
      ru: 'МСГ Найман, трасса Андижан–Булокбоши, 14-й км',
    },
    hours: '08:30 – 19:30',
    sourceLabel: {
      uz_lat: 'Ochiq ma’lumotlar bazasi',
      uz_cyr: 'Очиқ маълумотлар базаси',
      ru: 'База открытых данных',
    },
    phonePublic: '+998 74 373 29 11',
    estimatedPriceUzs: 120000,
  },
  {
    id: 'od-qurilish-3',
    name: {
      uz_lat: 'Kuyganyor Qurilish Materiallari Bazasi #4',
      uz_cyr: 'Куйганёр Қурилиш Материаллари Базаси #4',
      ru: 'База стройматериалов Куйганёр №4',
    },
    category: { uz_lat: 'Qurilish mollari', uz_cyr: 'Қурилиш моллари', ru: 'Стройматериалы' },
    district: { uz_lat: 'Andijon tumani', uz_cyr: 'Андижон тумани', ru: 'Андижанский р-н' },
    address: {
      uz_lat: 'Kuyganyor shaharchasi, Sanoat ko‘chasi, 42',
      uz_cyr: 'Куйганёр шаҳарчаси, Саноат кўчаси, 42',
      ru: 'Поселок Куйганёр, ул. Саноат, 42',
    },
    hours: '08:00 – 18:00',
    sourceLabel: {
      uz_lat: 'Ochiq mahalla xaritasi',
      uz_cyr: 'Очиқ маҳалла харитаси',
      ru: 'Открытая карта махалли',
    },
    phonePublic: '+998 74 224 81 05',
    estimatedPriceUzs: 95000,
  },
  {
    id: 'od-stomatologiya-4',
    name: {
      uz_lat: 'Marhamat Oilaviy Stomatologiya Markazi',
      uz_cyr: 'Марҳамат Оилавий Стоматология Маркази',
      ru: 'Семейная стоматология Мархамат',
    },
    category: { uz_lat: 'Tibbiyot / Stomatologiya', uz_cyr: 'Тиббиёт / Стоматология', ru: 'Стоматология' },
    district: { uz_lat: 'Marhamat', uz_cyr: 'Марҳамат', ru: 'г. Мархамат' },
    address: {
      uz_lat: 'Markaz MFY, Alisher Navoiy ko‘chasi, 21',
      uz_cyr: 'Марказ МФЙ, Алишер Навоий кўчаси, 21',
      ru: 'МСГ Марказ, ул. Алишера Навои, 21',
    },
    hours: '08:30 – 20:00',
    sourceLabel: {
      uz_lat: 'Ochiq ma’lumot (OSM)',
      uz_cyr: 'Очиқ маълумот (OSM)',
      ru: 'Открытые данные (OSM)',
    },
    phonePublic: '+998 74 392 40 18',
    estimatedPriceUzs: 110000,
  },
];

const EXTERNAL_FALLBACK_POOL: ExternalMarketItem[] = [
  {
    id: 'ext-1',
    title: {
      uz_lat: 'MDF laminat xona eshigi (standart o‘lcham)',
      uz_cyr: 'MDF ламинат хона эшиги (стандарт ўлчам)',
      ru: 'Межкомнатная дверь МДФ ламинированная',
    },
    source: { uz_lat: 'Tashqi bozor · OLX / Bozorbop', uz_cyr: 'Ташқи бозор · OLX / Bozorbop', ru: 'Внешний рынок · OLX / Bozorbop' },
    categoryLabel: { uz_lat: 'Eshik va yog‘och', uz_cyr: 'Эшик ва ёғоч', ru: 'Двери и дерево' },
    priceUzs: 980000,
    rating: 4.3,
    location: { uz_lat: 'Farg‘ona / Yetkazish 2 kun', uz_cyr: 'Фарғона / Етказиш 2 кун', ru: 'Фергана / Доставка 2 дня' },
    roleLabel: { uz_lat: 'Tashqi ulgurji e’lon', uz_cyr: 'Ташқи улгуржи эълон', ru: 'Внешнее оптовое объявление' },
    urlHint: 'olx.uz',
  },
  {
    id: 'ext-2',
    title: {
      uz_lat: 'Tomchilatib sug‘orish shlangi (100 m rulon)',
      uz_cyr: 'Томчилатиб суғориш шланги (100 м рулон)',
      ru: 'Шланг капельного полива (рулон 100 м)',
    },
    source: { uz_lat: 'Tashqi bozor · Glotr / AgroMarket', uz_cyr: 'Ташқи бозор · Glotr / AgroMarket', ru: 'Внешний рынок · Glotr / AgroMarket' },
    categoryLabel: { uz_lat: 'Bog‘dorchilik', uz_cyr: 'Боғдорчилик', ru: 'Садоводство' },
    priceUzs: 215000,
    rating: 4.4,
    location: { uz_lat: 'Namangan / Pochta orqali', uz_cyr: 'Наманган / Почта орқали', ru: 'Наманган / Почтой' },
    roleLabel: { uz_lat: 'Tashqi do‘kon', uz_cyr: 'Ташқи дўкон', ru: 'Внешний магазин' },
    urlHint: 'glotr.uz',
  },
  {
    id: 'ext-3',
    title: {
      uz_lat: 'Sement M400 qop (50 kg, ulgurji narx)',
      uz_cyr: 'Цемент М400 қоп (50 кг, улгуржи нарх)',
      ru: 'Цемент М400 мешок (50 кг, опт)',
    },
    source: { uz_lat: 'Tashqi bozor · StroyBaza', uz_cyr: 'Ташқи бозор · StroyBaza', ru: 'Внешний рынок · StroyBaza' },
    categoryLabel: { uz_lat: 'Qurilish', uz_cyr: 'Қурилиш', ru: 'Стройматериалы' },
    priceUzs: 48000,
    rating: 4.2,
    location: { uz_lat: 'Quvasoy / Yuk mashinasi bilan', uz_cyr: 'Қувасой / Юк машинаси билан', ru: 'Кувасай / Самовывоз и фура' },
    roleLabel: { uz_lat: 'Tashqi zavod ombori', uz_cyr: 'Ташқи завод омбори', ru: 'Внешний склад завода' },
    urlHint: 'stroybaza.uz',
  },
  {
    id: 'ext-4',
    title: {
      uz_lat: 'Ikki konturli gaz qozoni texnik xizmati (viloyat)',
      uz_cyr: 'Икки контурли газ қозони техник хизмати (вилоят)',
      ru: 'Обслуживание газового котла (область)',
    },
    source: { uz_lat: 'Tashqi bozor · UstaTop', uz_cyr: 'Ташқи бозор · UstaTop', ru: 'Внешний рынок · UstaTop' },
    categoryLabel: { uz_lat: 'Santexnika', uz_cyr: 'Сантехника', ru: 'Сантехника' },
    priceUzs: 280000,
    rating: 4.5,
    location: { uz_lat: 'Andijon viloyati bo‘ylab', uz_cyr: 'Андижон вилояти бўйлаб', ru: 'По Андижанской области' },
    roleLabel: { uz_lat: 'Tashqi e’lon', uz_cyr: 'Ташқи эълон', ru: 'Внешнее объявление' },
    urlHint: 'ustatop.uz',
  },
  {
    id: 'ext-5',
    title: {
      uz_lat: 'Temir darvoza tayyorlash (arzonlashtirilgan profnastil)',
      uz_cyr: 'Темир дарвоза тайёрлаш (арзонлаштирилган профнастил)',
      ru: 'Изготовление ворот из тонкого профнастила',
    },
    source: { uz_lat: 'Tashqi bozor · Telegram e’lonlar', uz_cyr: 'Ташқи бозор · Telegram эълонлар', ru: 'Внешний рынок · Telegram каналы' },
    categoryLabel: { uz_lat: 'Temirchilik', uz_cyr: 'Темирчилик', ru: 'Металлоизделия' },
    priceUzs: 2650000,
    rating: 4.1,
    location: { uz_lat: 'Asaka tumani', uz_cyr: 'Асака тумани', ru: 'Асакинский р-н' },
    roleLabel: { uz_lat: 'Tashqi ustaxona', uz_cyr: 'Ташқи устахона', ru: 'Внешний цех' },
    urlHint: 't.me',
  },
  {
    id: 'ext-6',
    title: {
      uz_lat: 'Marg‘ilon aralash ipak mato (1 metr)',
      uz_cyr: 'Марғилон аралаш ипак мато (1 метр)',
      ru: 'Маргиланский полушелк (1 метр)',
    },
    source: { uz_lat: 'Tashqi bozor · Uzum / MilliyMarket', uz_cyr: 'Ташқи бозор · Uzum / MilliyMarket', ru: 'Внешний рынок · Uzum / MilliyMarket' },
    categoryLabel: { uz_lat: 'Matolar', uz_cyr: 'Матолар', ru: 'Ткани' },
    priceUzs: 135000,
    rating: 4.6,
    location: { uz_lat: 'Marg‘ilon / 1–2 kunda yetkazish', uz_cyr: 'Марғилон / 1–2 кунда етказиш', ru: 'Маргилан / Доставка 1–2 дня' },
    roleLabel: { uz_lat: 'Tashqi sotuvchi', uz_cyr: 'Ташқи сотувчи', ru: 'Внешний продавец' },
    urlHint: 'milliymarket.uz',
  },
  {
    id: 'ext-7',
    title: {
      uz_lat: 'Quyosh paneli mini bog‘ chirog‘i (4 dona)',
      uz_cyr: 'Қуёш панели мини боғ чироғи (4 дона)',
      ru: 'Садовый фонарь на солнечной батарее (4 шт.)',
    },
    source: { uz_lat: 'Tashqi bozor · Uzum / AliExpress', uz_cyr: 'Ташқи бозор · Uzum / AliExpress', ru: 'Внешний рынок · Uzum / AliExpress' },
    categoryLabel: { uz_lat: 'Xo‘jalik mollari', uz_cyr: 'Хўжалик моллари', ru: 'Хозтовары' },
    priceUzs: 145000,
    rating: 4.3,
    location: { uz_lat: 'Toshkent ombori', uz_cyr: 'Тошкент омбори', ru: 'Склад Ташкент' },
    roleLabel: { uz_lat: 'Tashqi marketplace', uz_cyr: 'Ташқи маркетплейс', ru: 'Внешний маркетплейс' },
    urlHint: 'uzum.uz',
  },
  {
    id: 'ext-8',
    title: {
      uz_lat: 'Avto moy almashtirish + filtr to‘plami (Sintetika 5W30)',
      uz_cyr: 'Авто мой алмаштириш + филтр тўплами (Синтетика 5W30)',
      ru: 'Замена масла + фильтр (Синтетика 5W30)',
    },
    source: { uz_lat: 'Tashqi bozor · AvtoElon', uz_cyr: 'Ташқи бозор · AvtoElon', ru: 'Внешний рынок · AvtoElon' },
    categoryLabel: { uz_lat: 'Avto xizmat', uz_cyr: 'Авто хизмат', ru: 'Автосервис' },
    priceUzs: 360000,
    rating: 4.5,
    location: { uz_lat: 'Andijon aylanma yo‘li', uz_cyr: 'Андижон айланма йўли', ru: 'Объездная Андижана' },
    roleLabel: { uz_lat: 'Tashqi servis', uz_cyr: 'Ташқи сервис', ru: 'Внешний сервис' },
    urlHint: 'avtoelon.uz',
  },
  {
    id: 'ext-9',
    title: {
      uz_lat: 'Tandir somsa pechi (elektr ko‘chma)',
      uz_cyr: 'Тандир сомса печи (электр кўчма)',
      ru: 'Переносной электротандыр для самсы',
    },
    source: { uz_lat: 'Tashqi bozor · Texnomart / OLX', uz_cyr: 'Ташқи бозор · Texnomart / OLX', ru: 'Внешний рынок · Texnomart / OLX' },
    categoryLabel: { uz_lat: 'Oshxona texnikasi', uz_cyr: 'Ошхона техникаси', ru: 'Кухонная техника' },
    priceUzs: 790000,
    rating: 4.4,
    location: { uz_lat: 'Qo‘qon / Yetkazish bor', uz_cyr: 'Қўқон / Етказиш бор', ru: 'Коканд / Есть доставка' },
    roleLabel: { uz_lat: 'Tashqi ishlab chiqaruvchi', uz_cyr: 'Ташқи ишлаб чиқарувчи', ru: 'Внешний производитель' },
    urlHint: 'olx.uz',
  },
  {
    id: 'ext-10',
    title: {
      uz_lat: 'Yong‘oq daraxti o‘ymakor bezak romi',
      uz_cyr: 'Ёнғоқ дарахти ўймакор безак роми',
      ru: 'Резная декоративная рама из ореха',
    },
    source: { uz_lat: 'Tashqi bozor · Hunarmandlar portali', uz_cyr: 'Ташқи бозор · Ҳунармандлар портали', ru: 'Внешний рынок · Портал ремесленников' },
    categoryLabel: { uz_lat: 'Yog‘och o‘ymakorligi', uz_cyr: 'Ёғоч ўймакорлиги', ru: 'Резьба по дереву' },
    priceUzs: 420000,
    rating: 4.7,
    location: { uz_lat: 'Xiva / Pochta orqali', uz_cyr: 'Хива / Почта орқали', ru: 'Хива / Почтой' },
    roleLabel: { uz_lat: 'Tashqi usta', uz_cyr: 'Ташқи уста', ru: 'Внешний мастер' },
    urlHint: 'craft.uz',
  },
];

const ROLE_LABELS: Record<ActivityRole, LocalizedText> = {
  manufacturer: {
    uz_lat: 'Ishlab chiqaruvchi / Zavod / Sex',
    uz_cyr: 'Ишлаб чиқарувчи / Завод / Цех',
    ru: 'Производитель / Завод / Цех',
  },
  wholesale: {
    uz_lat: 'Ulgurji sotuvchi (Optom / Baza)',
    uz_cyr: 'Улгуржи сотувчи (Оптом / База)',
    ru: 'Оптовый продавец (Опт / База)',
  },
  retail: {
    uz_lat: 'Chakana sotuvchi (Do‘kon)',
    uz_cyr: 'Чакана сотувчи (Дўкон)',
    ru: 'Розничный магазин',
  },
  dealer: {
    uz_lat: 'Rasmiy Diler / Distribyutor',
    uz_cyr: 'Расмий Дилер / Дистрибютор',
    ru: 'Офиц. дилер / Дистрибьютор',
  },
  importer: {
    uz_lat: 'Importyor / Tashqi ta’minotchi',
    uz_cyr: 'Импортёр / Ташқи таъминотчи',
    ru: 'Импортёр / Внешний поставщик',
  },
  craftsman: {
    uz_lat: 'Usta / Xizmat ko‘rsatuvchi',
    uz_cyr: 'Уста / Хизмат кўрсатувчи',
    ru: 'Мастер / Сервис и услуги',
  },
  artisan: {
    uz_lat: 'Hunarmand / Oilaviy ustaxona',
    uz_cyr: 'Ҳунарманд / Оилавий устахона',
    ru: 'Ремесленник / Семейная мастерская',
  },
  brand_network: {
    uz_lat: 'Asosiy Brend / Filiallar tarmog‘i',
    uz_cyr: 'Асосий Бренд / Филиаллар тармоғи',
    ru: 'Основной бренд / Сеть филиалов',
  },
  logistics: {
    uz_lat: 'Logistika / Yuk yetkazib berish',
    uz_cyr: 'Логистика / Юк етказиб бериш',
    ru: 'Логистика / Грузоперевозки',
  },
  opendata: {
    uz_lat: 'Ochiq ma’lumot',
    uz_cyr: 'Очиқ маълумот',
    ru: 'Открытые данные',
  },
};

const BUSINESS_ROLE_ORDER: BusinessActivityRole[] = [
  'manufacturer',
  'wholesale',
  'retail',
  'dealer',
  'importer',
  'craftsman',
  'artisan',
  'brand_network',
  'logistics',
];

const ALL_ACTIVITY_ROLES: ActivityRole[] = [...BUSINESS_ROLE_ORDER, 'opendata'];

interface SubCategoryMeta {
  id: string;
  label: LocalizedText;
  Icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
}

const UZBEKISTAN_REGIONS: { id: string; label: LocalizedText }[] = [
  { id: 'toshkent_sh', label: { uz_lat: 'Toshkent shahri', uz_cyr: 'Тошкент шаҳри', ru: 'г. Ташкент' } },
  { id: 'toshkent_vil', label: { uz_lat: 'Toshkent viloyati', uz_cyr: 'Тошкент вилояти', ru: 'Ташкентская обл.' } },
  { id: 'andijon', label: { uz_lat: 'Andijon viloyati', uz_cyr: 'Андижон вилояти', ru: 'Андижанская обл.' } },
  { id: 'fargona', label: { uz_lat: 'Farg‘ona viloyati', uz_cyr: 'Фарғона вилояти', ru: 'Ферганская обл.' } },
  { id: 'namangan', label: { uz_lat: 'Namangan viloyati', uz_cyr: 'Наманган вилояти', ru: 'Наманганская обл.' } },
  { id: 'samarqand', label: { uz_lat: 'Samarqand viloyati', uz_cyr: 'Самарқанд вилояти', ru: 'Самаркандская обл.' } },
  { id: 'buxoro', label: { uz_lat: 'Buxoro viloyati', uz_cyr: 'Бухоро вилояти', ru: 'Бухарская обл.' } },
  { id: 'xorazm', label: { uz_lat: 'Xorazm viloyati', uz_cyr: 'Хоразм вилояти', ru: 'Хорезмская обл.' } },
  { id: 'qashqadaryo', label: { uz_lat: 'Qashqadaryo viloyati', uz_cyr: 'Қашқадарё вилояти', ru: 'Кашкадарьинская обл.' } },
  { id: 'surxondaryo', label: { uz_lat: 'Surxondaryo viloyati', uz_cyr: 'Сурхондарё вилояти', ru: 'Сурхандарьинская обл.' } },
  { id: 'navoiy', label: { uz_lat: 'Navoiy viloyati', uz_cyr: 'Навоий вилояти', ru: 'Навоийская обл.' } },
  { id: 'jizzax', label: { uz_lat: 'Jizzax viloyati', uz_cyr: 'Жиззах вилояти', ru: 'Джизакская обл.' } },
  { id: 'sirdaryo', label: { uz_lat: 'Sirdaryo viloyati', uz_cyr: 'Сирдарё вилояти', ru: 'Сырдарьинская обл.' } },
  { id: 'qoraqalpogiston', label: { uz_lat: 'Qoraqalpog‘iston', uz_cyr: 'Қорақалпоғистон', ru: 'Каракалпакстан' } },
];

const COVER_BANNERS: { id: string; gradient: string; label: LocalizedText }[] = [
  { id: 'indigo_warm', gradient: 'from-[#1D4ED8] via-indigo-600 to-amber-500', label: { uz_lat: 'Mahalla Moviy', uz_cyr: 'Маҳалла Мовий', ru: 'Синий рассвет' } },
  { id: 'emerald_craft', gradient: 'from-emerald-600 via-teal-600 to-sky-600', label: { uz_lat: 'Vodiy Yashil', uz_cyr: 'Водий Яшил', ru: 'Изумрудный' } },
  { id: 'amber_sun', gradient: 'from-amber-500 via-orange-500 to-rose-500', label: { uz_lat: 'Quyoshli Zamin', uz_cyr: 'Қуёшли Замин', ru: 'Янтарный' } },
  { id: 'slate_pro', gradient: 'from-slate-800 via-indigo-900 to-blue-800', label: { uz_lat: 'Usta Klassik', uz_cyr: 'Уста Классик', ru: 'Классик Про' } },
];

const CATEGORY_DESCRIPTIONS: Record<MainCategoryKey, LocalizedText> = {
  build: { uz_lat: 'Sement, g‘isht, yog‘och, santexnika va bo‘yoqlar', uz_cyr: 'Семент, ғишт, ёғоч, сантехника ва бўёқлар', ru: 'Цемент, кирпич, лес, сантехника и краски' },
  doors_furniture: { uz_lat: 'MDF eshiklar, AKFA romlar, mebel va CNC', uz_cyr: 'MDF эшиклар, AKFA ромлар, мебел ва CNC', ru: 'Двери МДФ, окна AKFA, мебель и CNC' },
  masters_services: { uz_lat: 'Payvandchi, elektrik, santexnik va suvoqchilar', uz_cyr: 'Пайвандчи, электрик, сантехник ва сувоқчилар', ru: 'Сварщики, электрики, сантехники и отделка' },
  electronics: { uz_lat: 'Telefonlar, maishiy texnika, kameralar', uz_cyr: 'Телефонлар, маиший техника, камералар', ru: 'Телефоны, бытовая техника, камеры' },
  auto: { uz_lat: 'Avto-servis, shina, moy, filtr va kuzov', uz_cyr: 'Авто-сервис, шина, мой, филтр ва кузов', ru: 'Автосервис, шины, масла и кузовные работы' },
  fashion: { uz_lat: 'Kundalik kiyimlar va tikuvchilik sexlari', uz_cyr: 'Кундалик кийимлар ва тикувчилик цехлари', ru: 'Одежда для всей семьи и швейные цеха' },
  food_agro: { uz_lat: 'Tandir non, go‘sht-sut, meva va yem-xashak', uz_cyr: 'Тандир нон, гўшт-сут, мева ва ем-хашак', ru: 'Выпечка, мясо-молоко, овощи и корма' },
  home_garden: { uz_lat: 'Idish-tovoq, gilam-parda, isitish va bog‘', uz_cyr: 'Идиш-товоқ, гилам-парда, иситиш ва боғ', ru: 'Посуда, ковры, шторы, котлы и сад' },
  health_sport: { uz_lat: 'Sport anjomlari, sartaroshxona va tabiiy mahsulotlar', uz_cyr: 'Спорт анжомлари, сартарошхона ва табиий маҳсулотлар', ru: 'Спорт, парикмахерская и эко-продукты' },
  b2b_logistics: { uz_lat: 'Stanoklar, qadoqlash va yuk tashish xizmati', uz_cyr: 'Станоклар, қадоқлаш ва юк ташиш хизмати', ru: 'Станки, упаковка и грузоперевозки' },
};

interface MainCategoryMeta {
  id: MainCategoryKey;
  label: LocalizedText;
  Icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  activeClass: string;
  softBadge: string;
  subcategories: SubCategoryMeta[];
}

const CATEGORY_TREE: MainCategoryMeta[] = [
  {
    id: 'build',
    label: {
      uz_lat: 'Qurilish va Ta’mirlash',
      uz_cyr: 'Қурилиш ва Таъмирлаш',
      ru: 'Строительство и ремонт',
    },
    Icon: BrickWall,
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    activeClass: 'bg-emerald-600 text-white border-emerald-600 shadow-sm',
    softBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    subcategories: [
      { id: 'cement_brick', label: { uz_lat: 'Sement / G‘isht', uz_cyr: 'Семент / Ғишт', ru: 'Цемент / Кирпич' }, Icon: Boxes, iconColor: 'text-stone-600 dark:text-stone-300' },
      { id: 'wood_lumber', label: { uz_lat: 'Yog‘och / Taxta', uz_cyr: 'Ёғоч / Тахта', ru: 'Дерево / Пиломатериалы' }, Icon: Trees, iconColor: 'text-amber-700 dark:text-amber-400' },
      { id: 'plumbing_parts', label: { uz_lat: 'Santexnika', uz_cyr: 'Сантехника', ru: 'Сантехника' }, Icon: Droplets, iconColor: 'text-sky-600 dark:text-sky-400' },
      { id: 'paints', label: { uz_lat: 'Bo‘yoqlar', uz_cyr: 'Бўёқлар', ru: 'Краски и лаки' }, Icon: Paintbrush, iconColor: 'text-rose-600 dark:text-rose-400' },
    ],
  },
  {
    id: 'doors_furniture',
    label: {
      uz_lat: 'Eshik, Rom va Mebel',
      uz_cyr: 'Эшик, Ром ва Мебел',
      ru: 'Двери, окна и мебель',
    },
    Icon: DoorOpen,
    iconColor: 'text-amber-600 dark:text-amber-400',
    activeClass: 'bg-amber-600 text-white border-amber-600 shadow-sm',
    softBadge: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    subcategories: [
      { id: 'mdf_doors', label: { uz_lat: 'MDF Eshiklar', uz_cyr: 'MDF Эшиклар', ru: 'Двери МДФ' }, Icon: DoorOpen, iconColor: 'text-amber-700 dark:text-amber-400' },
      { id: 'akfa_windows', label: { uz_lat: 'AKFA / Romlar', uz_cyr: 'AKFA / Ромлар', ru: 'Окна AKFA' }, Icon: LayoutGrid, iconColor: 'text-sky-600 dark:text-sky-400' },
      { id: 'furniture', label: { uz_lat: 'Mebel', uz_cyr: 'Мебел', ru: 'Мебель' }, Icon: Sofa, iconColor: 'text-indigo-600 dark:text-indigo-400' },
      { id: 'cnc_carving', label: { uz_lat: 'CNC O‘ymakorlik', uz_cyr: 'CNC Ўймакорлик', ru: 'CNC-резьба' }, Icon: Sparkles, iconColor: 'text-purple-600 dark:text-purple-400' },
    ],
  },
  {
    id: 'masters_services',
    label: {
      uz_lat: 'Ustalar va Xizmatlar',
      uz_cyr: 'Усталар ва Хизматлар',
      ru: 'Мастера и услуги',
    },
    Icon: Wrench,
    iconColor: 'text-rose-600 dark:text-rose-400',
    activeClass: 'bg-rose-600 text-white border-rose-600 shadow-sm',
    softBadge: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
    subcategories: [
      { id: 'welder_master', label: { uz_lat: 'Payvandchi', uz_cyr: 'Пайвандчи', ru: 'Сварщик' }, Icon: Flame, iconColor: 'text-orange-600 dark:text-orange-400' },
      { id: 'electrician_master', label: { uz_lat: 'Elektrik', uz_cyr: 'Электрик', ru: 'Электрик' }, Icon: Zap, iconColor: 'text-amber-500 dark:text-amber-400' },
      { id: 'plumber_master', label: { uz_lat: 'Santexnik', uz_cyr: 'Сантехник', ru: 'Сантехник' }, Icon: Droplets, iconColor: 'text-sky-600 dark:text-sky-400' },
      { id: 'plaster_tile', label: { uz_lat: 'Suvoqchi / Kafelchi', uz_cyr: 'Сувоқчи / Кафелчи', ru: 'Штукатур / Плиточник' }, Icon: Hammer, iconColor: 'text-emerald-600 dark:text-emerald-400' },
    ],
  },
  {
    id: 'electronics',
    label: {
      uz_lat: 'Elektronika va Texnika',
      uz_cyr: 'Электроника ва Техника',
      ru: 'Электроника и техника',
    },
    Icon: Smartphone,
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    activeClass: 'bg-indigo-600 text-white border-indigo-600 shadow-sm',
    softBadge: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
    subcategories: [
      { id: 'phones', label: { uz_lat: 'Telefonlar', uz_cyr: 'Телефонлар', ru: 'Телефоны' }, Icon: Smartphone, iconColor: 'text-indigo-600 dark:text-indigo-400' },
      { id: 'appliances', label: { uz_lat: 'Maishiy texnika', uz_cyr: 'Маиший техника', ru: 'Бытовая техника' }, Icon: Tv, iconColor: 'text-sky-600 dark:text-sky-400' },
      { id: 'cameras', label: { uz_lat: 'Kameralar', uz_cyr: 'Камералар', ru: 'Камеры' }, Icon: Camera, iconColor: 'text-emerald-600 dark:text-emerald-400' },
      { id: 'tech_parts', label: { uz_lat: 'Ehtiyot qismlar', uz_cyr: 'Эҳтиёт қисмлар', ru: 'Запчасти' }, Icon: Cog, iconColor: 'text-slate-600 dark:text-slate-300' },
    ],
  },
  {
    id: 'auto',
    label: {
      uz_lat: 'Avto va Ehtiyot qismlar',
      uz_cyr: 'Авто ва Эҳтиёт қисмлар',
      ru: 'Авто и автозапчасти',
    },
    Icon: Car,
    iconColor: 'text-sky-600 dark:text-sky-400',
    activeClass: 'bg-sky-600 text-white border-sky-600 shadow-sm',
    softBadge: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
    subcategories: [
      { id: 'auto_service', label: { uz_lat: 'Avto-servis', uz_cyr: 'Авто-сервис', ru: 'Автосервис' }, Icon: Wrench, iconColor: 'text-sky-600 dark:text-sky-400' },
      { id: 'tires_battery', label: { uz_lat: 'Shina / Akkumulyator', uz_cyr: 'Шина / Аккумулятор', ru: 'Шины и АКБ' }, Icon: Zap, iconColor: 'text-amber-600 dark:text-amber-400' },
      { id: 'oil_filter', label: { uz_lat: 'Moy / Filtr', uz_cyr: 'Мой / Филтр', ru: 'Масла и фильтры' }, Icon: Droplets, iconColor: 'text-emerald-600 dark:text-emerald-400' },
      { id: 'auto_body', label: { uz_lat: 'Kuzov', uz_cyr: 'Кузов', ru: 'Кузовные работы' }, Icon: Car, iconColor: 'text-indigo-600 dark:text-indigo-400' },
    ],
  },
  {
    id: 'fashion',
    label: {
      uz_lat: 'Kiyim va Poyabzal',
      uz_cyr: 'Кийим ва Поябзал',
      ru: 'Одежда и обувь',
    },
    Icon: Shirt,
    iconColor: 'text-violet-600 dark:text-violet-400',
    activeClass: 'bg-violet-600 text-white border-violet-600 shadow-sm',
    softBadge: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800',
    subcategories: [
      { id: 'mens_wear', label: { uz_lat: 'Erkaklar', uz_cyr: 'Эркаклар', ru: 'Мужская' }, Icon: Shirt, iconColor: 'text-blue-600 dark:text-blue-400' },
      { id: 'womens_wear', label: { uz_lat: 'Ayollar', uz_cyr: 'Аёллар', ru: 'Женская' }, Icon: Sparkles, iconColor: 'text-pink-600 dark:text-pink-400' },
      { id: 'kids_wear', label: { uz_lat: 'Bolalar', uz_cyr: 'Болалар', ru: 'Детская' }, Icon: Gift, iconColor: 'text-amber-600 dark:text-amber-400' },
      { id: 'sewing_atelier', label: { uz_lat: 'Tikuvchilik sexlari', uz_cyr: 'Тикувчилик цехлари', ru: 'Швейные цеха' }, Icon: Scissors, iconColor: 'text-violet-600 dark:text-violet-400' },
    ],
  },
  {
    id: 'food_agro',
    label: {
      uz_lat: 'Oziq-ovqat va Qishloq xo‘jaligi',
      uz_cyr: 'Озиқ-овқат ва Қишлоқ хўжалиги',
      ru: 'Продукты и сельхозтовары',
    },
    Icon: Wheat,
    iconColor: 'text-orange-600 dark:text-orange-400',
    activeClass: 'bg-orange-600 text-white border-orange-600 shadow-sm',
    softBadge: 'bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800',
    subcategories: [
      { id: 'flour_oil', label: { uz_lat: 'Un / Yog‘ / Tandir', uz_cyr: 'Ун / Ёғ / Тандир', ru: 'Мука / Масло / Выпечка' }, Icon: Wheat, iconColor: 'text-amber-600 dark:text-amber-400' },
      { id: 'meat_dairy', label: { uz_lat: 'Go‘sht / Sut', uz_cyr: 'Гўшт / Сут', ru: 'Мясо / Молочные' }, Icon: Utensils, iconColor: 'text-rose-600 dark:text-rose-400' },
      { id: 'fruits_veg', label: { uz_lat: 'Meva-sabzavot', uz_cyr: 'Мева-сабзавот', ru: 'Овощи и фрукты' }, Icon: Apple, iconColor: 'text-emerald-600 dark:text-emerald-400' },
      { id: 'animal_feed', label: { uz_lat: 'Yem-xashak', uz_cyr: 'Ем-хашак', ru: 'Корма' }, Icon: Package, iconColor: 'text-stone-600 dark:text-stone-300' },
    ],
  },
  {
    id: 'home_garden',
    label: {
      uz_lat: 'Uy-ro‘zg‘or va Bog‘',
      uz_cyr: 'Уй-рўзғор ва Боғ',
      ru: 'Дом, быт и сад',
    },
    Icon: Home,
    iconColor: 'text-teal-600 dark:text-teal-400',
    activeClass: 'bg-teal-600 text-white border-teal-600 shadow-sm',
    softBadge: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800',
    subcategories: [
      { id: 'kitchenware', label: { uz_lat: 'Idish-tovoq', uz_cyr: 'Идиш-товоқ', ru: 'Посуда и ножи' }, Icon: Utensils, iconColor: 'text-teal-600 dark:text-teal-400' },
      { id: 'carpet_curtain', label: { uz_lat: 'Gilam / Parda', uz_cyr: 'Гилам / Парда', ru: 'Ковры и шторы' }, Icon: Layers, iconColor: 'text-indigo-600 dark:text-indigo-400' },
      { id: 'heating_boilers', label: { uz_lat: 'Isitish qozonlari', uz_cyr: 'Иситиш қозонлари', ru: 'Отопительные котлы' }, Icon: Flame, iconColor: 'text-orange-600 dark:text-orange-400' },
      { id: 'garden_tools', label: { uz_lat: 'Bog‘ anjomlari', uz_cyr: 'Боғ анжомлари', ru: 'Садовый инвентарь' }, Icon: Trees, iconColor: 'text-emerald-600 dark:text-emerald-400' },
    ],
  },
  {
    id: 'health_sport',
    label: {
      uz_lat: 'Salomatlik va Sport',
      uz_cyr: 'Саломатлик ва Спорт',
      ru: 'Здоровье и спорт',
    },
    Icon: HeartPulse,
    iconColor: 'text-pink-600 dark:text-pink-400',
    activeClass: 'bg-pink-600 text-white border-pink-600 shadow-sm',
    softBadge: 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/60 dark:text-pink-300 dark:border-pink-800',
    subcategories: [
      { id: 'sport_gear', label: { uz_lat: 'Sport anjomlari', uz_cyr: 'Спорт анжомлари', ru: 'Спорттовары' }, Icon: Dumbbell, iconColor: 'text-indigo-600 dark:text-indigo-400' },
      { id: 'barbershop', label: { uz_lat: 'Sartaroshxona', uz_cyr: 'Сартарошхона', ru: 'Парикмахерская' }, Icon: Scissors, iconColor: 'text-rose-600 dark:text-rose-400' },
      { id: 'natural_products', label: { uz_lat: 'Tabiiy mahsulotlar', uz_cyr: 'Табиий маҳсулотлар', ru: 'Натуральные продукты' }, Icon: HeartPulse, iconColor: 'text-emerald-600 dark:text-emerald-400' },
    ],
  },
  {
    id: 'b2b_logistics',
    label: {
      uz_lat: 'B2B, Uskunalar va Logistika',
      uz_cyr: 'B2B, Ускуналар ва Логистика',
      ru: 'B2B, станки и логистика',
    },
    Icon: Truck,
    iconColor: 'text-cyan-600 dark:text-cyan-400',
    activeClass: 'bg-cyan-700 text-white border-cyan-700 shadow-sm',
    softBadge: 'bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800',
    subcategories: [
      { id: 'cnc_machines', label: { uz_lat: 'Stanoklar / CNC', uz_cyr: 'Станоклар / CNC', ru: 'Станки / CNC' }, Icon: Cog, iconColor: 'text-indigo-600 dark:text-indigo-400' },
      { id: 'packaging', label: { uz_lat: 'Qadoqlash', uz_cyr: 'Қадоқлаш', ru: 'Упаковка и тара' }, Icon: Boxes, iconColor: 'text-amber-600 dark:text-amber-400' },
      { id: 'freight_delivery', label: { uz_lat: 'Yuk tashish', uz_cyr: 'Юк ташиш', ru: 'Грузоперевозки' }, Icon: Truck, iconColor: 'text-cyan-600 dark:text-cyan-400' },
    ],
  },
];

const CATEGORY_META: Record<
  CategoryKey,
  {
    Icon: React.ComponentType<{ className?: string }>;
    iconColor: string;
    activeClass: string;
    softBadge: string;
  }
> = {
  all: {
    Icon: LayoutGrid,
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    activeClass: 'bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-sm',
    softBadge: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
  },
  ...(Object.fromEntries(
    CATEGORY_TREE.map((c) => [
      c.id,
      {
        Icon: c.Icon,
        iconColor: c.iconColor,
        activeClass: c.activeClass,
        softBadge: c.softBadge,
      },
    ]),
  ) as Record<
    MainCategoryKey,
    {
      Icon: React.ComponentType<{ className?: string }>;
      iconColor: string;
      activeClass: string;
      softBadge: string;
    }
  >),
};

function getSubCategoryMeta(categoryId: MainCategoryKey, subId?: string): SubCategoryMeta | undefined {
  const cat = CATEGORY_TREE.find((c) => c.id === categoryId);
  if (!cat || !subId) return undefined;
  return cat.subcategories.find((s) => s.id === subId);
}

function normalizeCategoryKey(raw: unknown): MainCategoryKey {
  if (typeof raw !== 'string') return 'build';
  if (
    raw === 'build' ||
    raw === 'doors_furniture' ||
    raw === 'masters_services' ||
    raw === 'electronics' ||
    raw === 'auto' ||
    raw === 'fashion' ||
    raw === 'food_agro' ||
    raw === 'home_garden' ||
    raw === 'health_sport' ||
    raw === 'b2b_logistics'
  ) {
    return raw;
  }
  if (raw === 'craft') return 'doors_furniture';
  if (raw === 'shop') return 'home_garden';
  if (raw === 'food') return 'food_agro';
  if (raw === 'textile') return 'fashion';
  return 'build';
}

function normalizeActivityRole(raw: unknown): ActivityRole {
  if (typeof raw !== 'string') return 'retail';
  if (raw === 'supplier') return 'importer';
  if (
    raw === 'manufacturer' ||
    raw === 'wholesale' ||
    raw === 'retail' ||
    raw === 'dealer' ||
    raw === 'importer' ||
    raw === 'craftsman' ||
    raw === 'artisan' ||
    raw === 'brand_network' ||
    raw === 'logistics' ||
    raw === 'opendata'
  ) {
    return raw;
  }
  return 'retail';
}

const ROLE_META: Record<
  ActivityRole,
  {
    Icon: React.ComponentType<{ className?: string }>;
    iconColor: string;
    activeClass: string;
    softBadge: string;
  }
> = {
  manufacturer: {
    Icon: Factory,
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    activeClass: 'bg-indigo-600 text-white border-indigo-600 shadow-sm',
    softBadge: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
  },
  wholesale: {
    Icon: Layers,
    iconColor: 'text-sky-600 dark:text-sky-400',
    activeClass: 'bg-sky-600 text-white border-sky-600 shadow-sm',
    softBadge: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
  },
  retail: {
    Icon: Store,
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    activeClass: 'bg-emerald-600 text-white border-emerald-600 shadow-sm',
    softBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  },
  dealer: {
    Icon: Award,
    iconColor: 'text-amber-600 dark:text-amber-400',
    activeClass: 'bg-amber-600 text-white border-amber-600 shadow-sm',
    softBadge: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  },
  importer: {
    Icon: Globe,
    iconColor: 'text-cyan-600 dark:text-cyan-400',
    activeClass: 'bg-cyan-600 text-white border-cyan-600 shadow-sm',
    softBadge: 'bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800',
  },
  craftsman: {
    Icon: Wrench,
    iconColor: 'text-rose-600 dark:text-rose-400',
    activeClass: 'bg-rose-600 text-white border-rose-600 shadow-sm',
    softBadge: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
  },
  artisan: {
    Icon: Hammer,
    iconColor: 'text-orange-600 dark:text-orange-400',
    activeClass: 'bg-orange-600 text-white border-orange-600 shadow-sm',
    softBadge: 'bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800',
  },
  brand_network: {
    Icon: Crown,
    iconColor: 'text-violet-600 dark:text-violet-400',
    activeClass: 'bg-violet-600 text-white border-violet-600 shadow-sm',
    softBadge: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800',
  },
  logistics: {
    Icon: Truck,
    iconColor: 'text-teal-600 dark:text-teal-400',
    activeClass: 'bg-teal-600 text-white border-teal-600 shadow-sm',
    softBadge: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800',
  },
  opendata: {
    Icon: Building2,
    iconColor: 'text-slate-600 dark:text-slate-400',
    activeClass: 'bg-slate-700 text-white border-slate-700 shadow-sm',
    softBadge: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  },
};

function getDataUrlSizeKb(src: string): number | null {
  if (!src || !src.startsWith('data:image/')) return null;
  const commaIdx = src.indexOf(',');
  if (commaIdx === -1) return null;
  const base64 = src.slice(commaIdx + 1);
  if (!base64) return null;
  const padding = base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0;
  const bytes = Math.max(0, Math.floor((base64.length * 3) / 4) - padding);
  return Math.max(1, Math.round(bytes / 1024));
}

function getOptimizedImageBadge(src: string): string | null {
  const kb = getDataUrlSizeKb(src);
  if (kb === null) return null;
  const fmt = src.startsWith('data:image/webp')
    ? 'WebP'
    : src.startsWith('data:image/jpeg')
      ? 'JPG'
      : 'IMG';
  return `${fmt} · ${kb} KB`;
}

function compressImageToWebp(
  file: File,
  options: { maxWidth: number; maxHeight: number; quality?: number; targetBytes: number },
): Promise<{ url: string; sizeKb: number; formatLabel: string }> {
  const { maxWidth, maxHeight, quality = 0.8, targetBytes } = options;

  const fallbackRead = (): Promise<{ url: string; sizeKb: number; formatLabel: string }> =>
    new Promise((resolve) => {
      if (typeof FileReader !== 'undefined') {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            resolve({
              url: reader.result,
              sizeKb: getDataUrlSizeKb(reader.result) || Math.max(1, Math.round(file.size / 1024)),
              formatLabel: 'IMG',
            });
            return;
          }
          resolve({
            url: URL.createObjectURL(file),
            sizeKb: Math.max(1, Math.round(file.size / 1024)),
            formatLabel: 'IMG',
          });
        };
        reader.onerror = () =>
          resolve({
            url: URL.createObjectURL(file),
            sizeKb: Math.max(1, Math.round(file.size / 1024)),
            formatLabel: 'IMG',
          });
        reader.readAsDataURL(file);
        return;
      }
      resolve({
        url: URL.createObjectURL(file),
        sizeKb: Math.max(1, Math.round(file.size / 1024)),
        formatLabel: 'IMG',
      });
    });

  return new Promise((resolve) => {
    if (typeof document === 'undefined' || typeof Image === 'undefined') {
      void fallbackRead().then(resolve);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        URL.revokeObjectURL(objectUrl);
        const srcW = img.naturalWidth || img.width || maxWidth;
        const srcH = img.naturalHeight || img.height || maxHeight;
        const ratio = Math.min(1, maxWidth / srcW, maxHeight / srcH);
        const destW = Math.max(1, Math.round(srcW * ratio));
        const destH = Math.max(1, Math.round(srcH * ratio));
        const canvas = document.createElement('canvas');
        canvas.width = destW;
        canvas.height = destH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          void fallbackRead().then(resolve);
          return;
        }
        ctx.drawImage(img, 0, 0, destW, destH);

        const mimeCandidates = ['image/webp', 'image/jpeg'];
        let chosenUrl = '';
        let chosenFmt = 'WebP';

        for (const mime of mimeCandidates) {
          let currentQ = quality;
          let candidate = canvas.toDataURL(mime, currentQ);
          if (!candidate.startsWith(`data:${mime}`)) continue;
          const base64Bytes = () => {
            const idx = candidate.indexOf(',');
            if (idx === -1) return Number.MAX_SAFE_INTEGER;
            return Math.floor(((candidate.length - idx - 1) * 3) / 4);
          };
          while (base64Bytes() > targetBytes && currentQ > 0.5) {
            currentQ = Number((currentQ - 0.1).toFixed(2));
            candidate = canvas.toDataURL(mime, currentQ);
          }
          chosenUrl = candidate;
          chosenFmt = mime === 'image/webp' ? 'WebP' : 'JPG';
          break;
        }

        if (!chosenUrl) {
          chosenUrl = canvas.toDataURL('image/jpeg', quality);
          chosenFmt = 'JPG';
        }
        const kb = getDataUrlSizeKb(chosenUrl) || Math.max(1, Math.round(file.size / 1024));
        resolve({ url: chosenUrl, sizeKb: kb, formatLabel: chosenFmt });
      } catch {
        URL.revokeObjectURL(objectUrl);
        void fallbackRead().then(resolve);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      void fallbackRead().then(resolve);
    };
    img.src = objectUrl;
  });
}

const ORDER_STATUS_LABELS: Record<OrderStatus, LocalizedText> = {
  pending: { uz_lat: 'Kutilmoqda', uz_cyr: 'Кутилмоқда', ru: 'Ожидает' },
  agreed: { uz_lat: 'Kelishildi', uz_cyr: 'Келишилди', ru: 'Согласовано' },
  on_the_way: { uz_lat: 'Tayyorlanmoqda / Yo‘lda', uz_cyr: 'Тайёрланмоқда / Йўлда', ru: 'Готовится / В пути' },
};

const UI_TEXT = {
  brand: {
    uz_lat: 'Mahalla Katalogi',
    uz_cyr: 'Маҳалла Каталоги',
    ru: 'Mahalla Katalogi',
  },
  langScreenTitle: {
    uz_lat: 'Tilni tanlang · Тилни танланг · Выберите язык',
    uz_cyr: 'Тилни танланг · Tilni tanlang · Выберите язык',
    ru: 'Выберите язык · Tilni tanlang · Тилни танланг',
  },
  langScreenSubtitle: {
    uz_lat: 'Andijon va Buloqboshi mahallalaridagi halol ustalar, mahalliy do‘konlar va xizmatlar katalogi. Ro‘yxatdan o‘tmasdan bemalol ko‘rishingiz mumkin.',
    uz_cyr: 'Андижон ва Булоқбоши маҳаллаларидаги ҳалол усталар, маҳаллий дўконлар ва хизматлар каталоги. Рўйхатдан ўтмасдан бемалол кўришингиз мумкин.',
    ru: 'Каталог проверенных мастеров, местных магазинов и услуг в Андижане и Булокбоши. Свободный просмотр без обязательной регистрации.',
  },
  guestBadge: {
    uz_lat: 'Mehmon rejimi ochiq — ro‘yxatdan o‘tish shart emas',
    uz_cyr: 'Меҳмон режими очиқ — рўйхатдан ўтиш шарт эмас',
    ru: 'Гостевой доступ открыт — регистрация не требуется',
  },
  tabs: {
    home: { uz_lat: 'Asosiy', uz_cyr: 'Асосий', ru: 'Главная' },
    search: { uz_lat: 'Qidiruv', uz_cyr: 'Қидирув', ru: 'Поиск' },
    add: { uz_lat: 'Joylashtirish', uz_cyr: 'Жойлаштириш', ru: 'Разместить' },
    chat: { uz_lat: 'Chat', uz_cyr: 'Чат', ru: 'Чат' },
    profile: { uz_lat: 'Profil', uz_cyr: 'Профил', ru: 'Профиль' },
  },
  ratingTitle: { uz_lat: 'Reyting', uz_cyr: 'Рейтинг', ru: 'Рейтинг' },
  screenModes: {
    label: { uz_lat: 'Ekran rejimi', uz_cyr: 'Экран режими', ru: 'Режим экрана' },
    light: { uz_lat: 'Yorug‘', uz_cyr: 'Ёруғ', ru: 'Светлый' },
    solar: { uz_lat: 'Quyosh', uz_cyr: 'Қуёш', ru: 'Солнечный' },
    dark: { uz_lat: 'Tungi', uz_cyr: 'Тунги', ru: 'Тёмный' },
  },
  infoBtn: { uz_lat: 'Batafsil ma’lumot', uz_cyr: 'Батафсил маълумот', ru: 'Подробнее' },
  aiBtn: { uz_lat: 'AI Yordamchi', uz_cyr: 'AI Ёрдамчи', ru: 'AI Помощник' },
  externalWarning: {
    uz_lat: 'Ma’lumot uchun: Bu taklif tashqi bozordan olindi va platformamizga tegishli emas',
    uz_cyr: 'Маълумот учун: Бу таклиф ташқи бозордан олинди ва платформамизга тегишли эмас',
    ru: 'К сведению: Это предложение с внешней площадки и не относится к нашей платформе',
  },
  vip: {
    kicker: {
      uz_lat: '24/7 VIP · Halol reklama lentasi',
      uz_cyr: '24/7 VIP · Ҳалол реклама лентаси',
      ru: '24/7 VIP · Прозрачная реклама',
    },
    availability: {
      uz_lat: 'Keyingi bo‘sh vaqt: Ertaga 08:00',
      uz_cyr: 'Кейинги бўш вақт: Эртага 08:00',
      ru: 'Следующее окно: Завтра с 08:00',
    },
    durations: {
      '1d': { label: { uz_lat: '1 kun', uz_cyr: '1 кун', ru: '1 день' }, price: '25 000 so‘m' },
      '3d': { label: { uz_lat: '3 kun', uz_cyr: '3 кун', ru: '3 дня' }, price: '65 000 so‘m' },
      '1m': { label: { uz_lat: 'Oylik', uz_cyr: 'Ойлик', ru: 'Месяц' }, price: '390 000 so‘m' },
    },
    bookBtn: {
      uz_lat: 'Joy band qilish',
      uz_cyr: 'Жой банд қилиш',
      ru: 'Занять слот',
    },
    visitBtn: {
      uz_lat: 'Aloqa',
      uz_cyr: 'Алоқа',
      ru: 'Контакт',
    },
  },
  leaders: {
    title: {
      uz_lat: 'Halol yetakchilar',
      uz_cyr: 'Ҳалол етакчилар',
      ru: 'Честные лидеры недели и месяца',
    },
    subtitle: {
      uz_lat: 'Soxta raqamlarsiz — faqat haqiqiy reyting, tajriba va bajarilgan ishlar asosida',
      uz_cyr: 'Сохта рақамларсиз — фақат ҳақиқий рейтинг, тажриба ва бажарилган ишлар асосида',
      ru: 'Без накруток — только реальный рейтинг, стаж и подтвержденные работы',
    },
    weekBadge: {
      uz_lat: 'Haftaning eng yaxshi ustasi',
      uz_cyr: 'Ҳафтанинг энг яхши устаси',
      ru: 'Лучший мастер недели',
    },
    monthBadge: {
      uz_lat: 'Oyning eng yaxshi do‘koni',
      uz_cyr: 'Ойнинг энг яхши дўкони',
      ru: 'Лучший магазин месяца',
    },
  },
  categories: {
    all: { uz_lat: 'Hammasi', uz_cyr: 'Ҳаммаси', ru: 'Все' },
    build: { uz_lat: 'Qurilish va Ta’mirlash', uz_cyr: 'Қурилиш ва Таъмирлаш', ru: 'Строительство и ремонт' },
    doors_furniture: { uz_lat: 'Eshik, Rom va Mebel', uz_cyr: 'Эшик, Ром ва Мебел', ru: 'Двери, окна и мебель' },
    masters_services: { uz_lat: 'Ustalar va Xizmatlar', uz_cyr: 'Усталар ва Хизматлар', ru: 'Мастера и услуги' },
    electronics: { uz_lat: 'Elektronika va Texnika', uz_cyr: 'Электроника ва Техника', ru: 'Электроника и техника' },
    auto: { uz_lat: 'Avto va Ehtiyot qismlar', uz_cyr: 'Авто ва Эҳтиёт қисмлар', ru: 'Авто и автозапчасти' },
    fashion: { uz_lat: 'Kiyim va Poyabzal', uz_cyr: 'Кийим ва Поябзал', ru: 'Одежда и обувь' },
    food_agro: { uz_lat: 'Oziq-ovqat va Qishloq xo‘jaligi', uz_cyr: 'Озиқ-овқат ва Қишлоқ хўжалиги', ru: 'Продукты и сельхоз' },
    home_garden: { uz_lat: 'Uy-ro‘zg‘or va Bog‘', uz_cyr: 'Уй-рўзғор ва Боғ', ru: 'Дом, быт и сад' },
    health_sport: { uz_lat: 'Salomatlik va Sport', uz_cyr: 'Саломатлик ва Спорт', ru: 'Здоровье и спорт' },
    b2b_logistics: { uz_lat: 'B2B, Uskunalar va Logistika', uz_cyr: 'B2B, Ускуналар ва Логистика', ru: 'B2B, станки и логистика' },
  } as Record<CategoryKey, LocalizedText>,
  catalogTitle: {
    uz_lat: 'Mahalla ustalari va do‘konlari',
    uz_cyr: 'Маҳалла усталари ва дўконлари',
    ru: 'Мастера и магазины махалли',
  },
  gestureHint: {
    uz_lat: '2 marta — saqlash · O‘ngga — Chat · Chapga — Saqlash · Bosib turing — Aloqa',
    uz_cyr: '2 марта — сақлаш · Ўнгга — Чат · Чапга — Сақлаш · Босиб туринг — Алоқа',
    ru: 'Двойной тап — сохранить · Вправо — Чат · Влево — Сохранить · Удержание — Контакт',
  },
  cardActions: {
    contact: { uz_lat: 'Aloqa', uz_cyr: 'Алоқа', ru: 'Контакт' },
    order: { uz_lat: 'Savatga', uz_cyr: 'Саватга', ru: 'В заказ' },
    compare: { uz_lat: 'Taqqoslash', uz_cyr: 'Таққослаш', ru: 'Сравнить' },
    savedToast: {
      uz_lat: 'Saqlanganlarga qo‘shildi',
      uz_cyr: 'Сақланганларга қўшилди',
      ru: 'Добавлено в сохраненные',
    },
    removedToast: {
      uz_lat: 'Saqlanganlardan o‘chirildi',
      uz_cyr: 'Сақланганлардан ўчирилди',
      ru: 'Удалено из сохраненных',
    },
    yearsExp: { uz_lat: 'yil tajriba', uz_cyr: 'йил тажриба', ru: 'лет опыта' },
    jobsDone: { uz_lat: 'bajarilgan ish', uz_cyr: 'бажарилган иш', ru: 'выполненных работ' },
  },
  searchStage2: {
    filtersBtn: { uz_lat: 'Filtrlar', uz_cyr: 'Филтрлар', ru: 'Фильтры' },
    priceRange: { uz_lat: 'Narx oralig‘i', uz_cyr: 'Нарх оралиғи', ru: 'Диапазон цен' },
    from: { uz_lat: 'Dan', uz_cyr: 'Дан', ru: 'От' },
    to: { uz_lat: 'Gacha', uz_cyr: 'Гача', ru: 'До' },
    currency: { uz_lat: 'Valyuta', uz_cyr: 'Валюта', ru: 'Валюта' },
    roles: { uz_lat: 'Faoliyat turi', uz_cyr: 'Фаолият тури', ru: 'Тип деятельности' },
    minRating: { uz_lat: 'Eng kam reyting', uz_cyr: 'Энг кам рейтинг', ru: 'Мин. рейтинг' },
    verifiedOnly: { uz_lat: 'Faqat ✓ Tasdiqlangan', uz_cyr: 'Фақат ✓ Тасдиқланган', ru: 'Только ✓ Проверенные' },
    resetFilters: { uz_lat: 'Tozalash', uz_cyr: 'Тозалаш', ru: 'Сбросить' },
    modeA: {
      uz_lat: 'Profil + Ishlar / Tovarlar',
      uz_cyr: 'Профил + Ишлар / Товарлар',
      ru: 'Профиль + Работы / Товары',
    },
    modeB: {
      uz_lat: 'Faqat Tovar / Ish / E’lon',
      uz_cyr: 'Фақат Товар / Иш / Эълон',
      ru: 'Только Товары / Услуги',
    },
    externalToggle: {
      uz_lat: 'Tashqi qidiruv',
      uz_cyr: 'Ташқи қидирув',
      ru: 'Внешний поиск',
    },
    searchExternalBtn: {
      uz_lat: 'Tashqardan qidirish / 5 ta variant',
      uz_cyr: 'Ташқаридан қидириш / 5 та вариант',
      ru: 'Искать вовне / 5 вариантов',
    },
    showMore5: {
      uz_lat: 'Yana 5 ta ko‘rsatish',
      uz_cyr: 'Яна 5 та кўрсатиш',
      ru: 'Показать ещё 5',
    },
    compareTitle: {
      uz_lat: 'Taqqoslash jadvali',
      uz_cyr: 'Таққослаш жадвали',
      ru: 'Таблица сравнения',
    },
  },
  openData: {
    title: {
      uz_lat: 'Ochiq ma’lumotlar katalogi',
      uz_cyr: 'Очиқ маълумотлар каталоги',
      ru: 'Справочник открытых данных',
    },
    disclaimer: {
      uz_lat: 'Ma’lumot uchun: Ushbu korxonalar ochiq xarita va davlat reyestridan kiritilgan. Biznes egasi profilni tasdiqlab o‘zi boshqarishi mumkin.',
      uz_cyr: 'Маълумот учун: Ушбу корхоналар очиқ харита ва давлат реестридан киритилган. Бизнес эгаси профилни тасдиқлаб ўзи бошқариши мумкин.',
      ru: 'Справка: Эти организации добавлены из открытых карт и реестра. Владелец может оформить профиль и управлять страницей.',
    },
    claimBtn: {
      uz_lat: 'Rasmiylashtirish',
      uz_cyr: 'Расмийлаштириш',
      ru: 'Оформить профиль',
    },
    claimPending: {
      uz_lat: 'Rasmiylashtirish tekshiruvda (24 soat)',
      uz_cyr: 'Расмийлаштириш текширувда (24 соат)',
      ru: 'Заявка на оформлении (24 ч)',
    },
  },
  contactModal: {
    phone: { uz_lat: 'Telefon raqam', uz_cyr: 'Телефон рақам', ru: 'Телефон' },
    copy: { uz_lat: 'Nusxalash', uz_cyr: 'Нусхалаш', ru: 'Копировать' },
    copied: { uz_lat: 'Raqam nusxalandi', uz_cyr: 'Рақам нусхаланди', ru: 'Номер скопирован' },
    call: { uz_lat: 'Qo‘ng‘iroq', uz_cyr: 'Қўнғироқ', ru: 'Позвонить' },
    whatsappHint: {
      uz_lat: 'WhatsApp (Rossiya va xorijdan buyurtmalar uchun)',
      uz_cyr: 'WhatsApp (Россия ва хориждан буюртмалар учун)',
      ru: 'WhatsApp (для заказов из России и зарубежья)',
    },
    landmark: { uz_lat: 'Manzil va mo‘ljal', uz_cyr: 'Манзил ва мўлжал', ru: 'Адрес и ориентир' },
    goToChat: { uz_lat: 'Chatga o‘tish', uz_cyr: 'Чатга ўтиш', ru: 'Перейти в чат' },
  },
  claimModal: {
    title: {
      uz_lat: 'Biznes egasi ekanligingizni tasdiqlang',
      uz_cyr: 'Бизнес эгаси эканлигингизни тасдиқланг',
      ru: 'Подтверждение прав на бизнес',
    },
    subtitle: {
      uz_lat: 'Bir bosishda egalik berilmaydi. Mahalla va biznes xavfsizligi uchun tasdiqlovchi ma’lumot kiriting.',
      uz_cyr: 'Бир босишда эгалик берилмайди. Маҳалла ва бизнес хавфсизлиги учун тасдиқловчи маълумот киритинг.',
      ru: 'Мгновенного захвата нет. Для защиты владельцев укажите данные для проверки.',
    },
    ownerName: { uz_lat: 'F.I.Sh. (To‘liq ism)', uz_cyr: 'Ф.И.Ш. (Тўлиқ исм)', ru: 'Ф.И.О. полностью' },
    phone: { uz_lat: 'Bog‘lanish telefoni', uz_cyr: 'Боғланиш телефони', ru: 'Контактный телефон' },
    proofType: { uz_lat: 'Tasdiqlash usuli', uz_cyr: 'Тасдиқлаш усули', ru: 'Способ подтверждения' },
    proofOptions: {
      inn: { uz_lat: 'STIR / INN raqami (9 ta raqam)', uz_cyr: 'СТИР / ИНН рақами (9 та рақам)', ru: 'ИНН организации / ИП (9 цифр)' },
      cert: { uz_lat: 'YATT / MChJ Guvohnoma raqami', uz_cyr: 'ЯТТ / МЧЖ Гувоҳнома рақами', ru: 'Номер свидетельства регистрации' },
      photo: { uz_lat: 'Do‘kon peshtaxtasi + qo‘ng‘iroq orqali tekshiruv', uz_cyr: 'Дўкон пештахтаси + қўнғироқ орқали текширув', ru: 'Фото вывески + проверка по звонку' },
    },
    proofDetail: {
      uz_lat: 'Hujjat raqami yoki qo‘shimcha izoh',
      uz_cyr: 'Ҳужжат рақами ёки қўшимча изоҳ',
      ru: 'Номер документа или комментарий',
    },
    submit: {
      uz_lat: 'Tekshiruvga yuborish',
      uz_cyr: 'Текширувга юбориш',
      ru: 'Отправить на проверку',
    },
    submittedToast: {
      uz_lat: 'Tasdiqlash arizasi qabul qilindi',
      uz_cyr: 'Тасдиқлаш аризаси қабул қилинди',
      ru: 'Заявка на подтверждение принята',
    },
  },
  infoModals: {
    gestures: {
      title: {
        uz_lat: 'Tezkor barmoq ishoralari',
        uz_cyr: 'Тезкор бармоқ ишоралари',
        ru: 'Удобные жесты управления',
      },
      body: {
        uz_lat: 'Kartochkani 2 marta bossangiz saqlanadi, o‘ngga sursangiz chat ochiladi, chapga sursangiz saqlanadi. Yarim soniya bosib tursangiz barcha aloqa tugmalari chiqadi.',
        uz_cyr: 'Карточкани 2 марта боссангиз сақланади, ўнгга сурсангиз чат очилади, чапга сурсангиз сақланади. Ярим сония босиб турсангиз барча алоқа тугмалари чиқади.',
        ru: 'Двойной тап сохраняет карточку, свайп вправо открывает чат, свайп влево добавляет в закладки. Удержание на полсекунды открывает все контакты.',
      },
    },
    leaders: {
      title: {
        uz_lat: 'Halol yetakchilar tizimi',
        uz_cyr: 'Ҳалол етакчилар тизими',
        ru: 'Система честных лидеров',
      },
      body: {
        uz_lat: 'Yetakchilar faqat haqiqiy mijoz bahosi, ish tajribasi va bajarilgan buyurtmalar soniga qarab avtomatik saralanadi. Reyting o‘rnini pulga sotib olib bo‘lmaydi.',
        uz_cyr: 'Етакчилар фақат ҳақиқий мижоз баҳоси, иш тажрибаси ва бажарилган буюртмалар сонига қараб автоматик сараланади. Рейтинг ўрнини пулга сотиб олиб бўлмайди.',
        ru: 'Лидеры определяются только по реальным оценкам, опыту в годах и выполненным заказам. Место в рейтинге нельзя купить.',
      },
    },
    vip: {
      title: {
        uz_lat: '24/7 VIP Reklama lentasi',
        uz_cyr: '24/7 VIP Реклама лентаси',
        ru: 'Лента рекламы 24/7 VIP',
      },
      body: {
        uz_lat: 'Eng yuqoridagi ixcham lenta biznesingizni 1 kun, 3 kun yoki 1 oy davomida ko‘rsatib turadi. Bo‘sh o‘rinlar va narxlar barcha uchun ochiq ko‘rinadi.',
        uz_cyr: 'Энг юқоридаги ихчам лента бизнесингизни 1 кун, 3 кун ёки 1 ой давомида кўрсатиб туради. Бўш ўринлар ва нархлар барча учун очиқ кўринади.',
        ru: 'Компактная верхняя лента показывает ваш бизнес 1 день, 3 дня или месяц. Свободные окна и цены прозрачны для всех.',
      },
    },
    opendata: {
      title: {
        uz_lat: 'Ochiq ma’lumotlar va rasmiylashtirish',
        uz_cyr: 'Очиқ маълумотлар ва расмийлаштириш',
        ru: 'Открытые данные и оформление',
      },
      body: {
        uz_lat: 'Dorixona, servis va bazalarni tez topishingiz uchun ochiq xaritalardan kiritdik. Haqiqiy egasi hujjat yoki telefon orqali profilni bemalol rasmiylashtirib oladi.',
        uz_cyr: 'Дорихона, сервис ва базаларни тез топишингиз учун очиқ хариталардан киритдик. Ҳақиқий эгаси ҳужжат ёки телефон орқали профилни бемалол расмийлаштириб олади.',
        ru: 'Аптеки и базы добавлены из открытых карт для быстрого поиска. Настоящий владелец может спокойно подтвердить права и управлять карточкой.',
      },
    },
    screenmodes: {
      title: {
        uz_lat: '3 xil ekran rejimi',
        uz_cyr: '3 хил экран режими',
        ru: '3 режима экрана',
      },
      body: {
        uz_lat: 'Yorug‘ rejim uyda, Quyosh rejimi ko‘cha va bozorda yorug‘ quyoshda tiniq o‘qish uchun, Tungi rejim esa kechqurun ko‘z dam olishi uchun mo‘ljallangan.',
        uz_cyr: 'Ёруғ режим уйда, Қуёш режими кўча ва бозорда ёруғ қуёшда тиниқ ўқиш учун, Тунги режим эса кечқурун кўз дам олиши учун мўлжалланган.',
        ru: 'Светлый режим — для помещения, Солнечный — для высокой четкости на ярком солнце, Тёмный — для комфорта вечером.',
      },
    },
    filters: {
      title: {
        uz_lat: 'Ixcham ichki filtrlar',
        uz_cyr: 'Ихчам ички филтрлар',
        ru: 'Удобные вложенные фильтры',
      },
      body: {
        uz_lat: 'Barcha filtrlar bitta «Filtrlar» tugmasi ichiga joylangan. U yerdan narx oralig‘ini (UZS/USD), faoliyat turini va reytingni bir tegishda tanlaysiz.',
        uz_cyr: 'Барча филтрлар битта «Филтрлар» тугмаси ичига жойланган. У ердан нарх оралиғини (UZS/USD), фаолият турини ва рейтингни бир тегишда танлайсиз.',
        ru: 'Все фильтры собраны в одной раскрывающейся панели: задайте цену в UZS или USD, тип продавца и минимальный рейтинг.',
      },
    },
    external: {
      title: {
        uz_lat: 'Tashqi bozordan qidirish',
        uz_cyr: 'Ташқи бозордан қидириш',
        ru: 'Внешний поиск вариантов',
      },
      body: {
        uz_lat: 'Agar kerakli tovar mahallada topilmasa, tizim tashqi bozorlardan 5 ta mos variantni ko‘rsatadi. Har bir tashqi taklifda uning manbasi aniq yozib qo‘yiladi.',
        uz_cyr: 'Агар керакли товар маҳаллада топилмаса, тизим ташқи бозорлардан 5 та мос вариантни кўрсатади. Ҳар бир ташқи таклифда унинг манбаси аниқ ёзиб қўйилади.',
        ru: 'Если товара нет в локальном каталоге, система покажет 5 подходящих вариантов с внешних площадок с честной пометкой об источнике.',
      },
    },
    ai: {
      title: {
        uz_lat: 'AI Yordamchi imkoniyatlari',
        uz_cyr: 'AI Ёрдамчи имкониятлари',
        ru: 'Возможности AI Помощника',
      },
      body: {
        uz_lat: 'Byudjetingiz va tumaningizni yozing — yordamchi eng mos usta yoki do‘konni darhol topib beradi va taqqoslashga tayyorlaydi.',
        uz_cyr: 'Бюджетингиз ва туманингизни ёзинг — ёрдамчи энг мос уста ёки дўконни дарҳол топиб беради ва таққослашга тайёрлайди.',
        ru: 'Напишите ваш бюджет и район — помощник сразу подберет подходящих мастеров или магазины и предложит сравнение.',
      },
    },
    preorder: {
      title: {
        uz_lat: 'Suhbatlar va Savat bo‘limi',
        uz_cyr: 'Суҳбатлар ва Сават бўлими',
        ru: 'Чаты и Корзина предзаказа',
      },
      body: {
        uz_lat: 'Savatga tovar yoki xizmat qo‘shib, bir bosishda usta chatiga yuboring. Keyin «Suhbatlar» bo‘limida narx va manzilni bemalol kelishib olasiz.',
        uz_cyr: 'Саватга товар ёки хизмат қўшиб, бир босишда уста чатига юборинг. Кейин «Суҳбатлар» бўлимида нарх ва манзилни бемалол келишиб оласиз.',
        ru: 'Добавьте товары в корзину и отправьте предзаказ в чат в одно касание. В разделе «Чаты» можно спокойно согласовать цену и адрес.',
      },
    },
    auth: {
      title: {
        uz_lat: 'Tez va yengil tasdiqlash',
        uz_cyr: 'Тез ва енгил тасдиқлаш',
        ru: 'Быстрая проверка профиля',
      },
      body: {
        uz_lat: 'Katalogni ko‘rish uchun ro‘yxatdan o‘tish shart emas. Faqat e’lon joylash yoki buyurtma yuborishdan oldin SMS yoki Telegram orqali bir marta tasdiqlanadi.',
        uz_cyr: 'Каталогни кўриш учун рўйхатдан ўтиш шарт эмас. Фақат эълон жойлаш ёки буюртма юборишдан олдин SMS ёки Telegram орқали бир марта тасдиқланади.',
        ru: 'Каталог открыт без входа. Проверка по SMS или Telegram нужна только один раз перед публикацией или отправкой предзаказа.',
      },
    },
    addrole: {
      title: {
        uz_lat: '3 ta qulay rol',
        uz_cyr: '3 та қулай рол',
        ru: '3 удобные роли',
      },
      body: {
        uz_lat: 'Oddiy foydalanuvchi 2 ta bepul e’lon joylaydi va reklama ko‘rib yana ochadi. Sotuvchi va Brendlar esa teglar hamda filiallarni tugma bosish orqali qo‘shadi.',
        uz_cyr: 'Оддий фойдаланувчи 2 та бепул эълон жойлайди ва реклама кўриб яна очади. Сотувчи ва Брендлар эса теглар ҳамда филиалларни тугма босиш орқали қўшади.',
        ru: 'Обычный пользователь получает 2 бесплатных поста и бонус за рекламу, а Продавцы и Бренды добавляют теги услуг и филиалы в пару нажатий.',
      },
    },
    plans: {
      title: {
        uz_lat: 'Tariflar, sovg‘a va promokod',
        uz_cyr: 'Тарифлар, совға ва промокод',
        ru: 'Тарифы, подарки и промокод',
      },
      body: {
        uz_lat: 'Oddiy foydalanuvchilar uchun 1 kunlik, sotuvchilar uchun 3 kunlik hamda oylik/yillik tariflar bor. MAHALLA24 promokodi bilan 24% chegirma oling va do‘stlarga ham sovg‘a qiling.',
        uz_cyr: 'Оддий фойдаланувчилар учун 1 кунлик, сотувчилар учун 3 кунлик ҳамда ойлик/йиллик тарифлар бор. MAHALLA24 промокоди билан 24% чегирма олинг.',
        ru: 'Доступны тарифы на 1 день, 3 дня, месяц, 3 месяца и год. Промокод MAHALLA24 дает скидку 24%, а любой тариф можно подарить другу.',
      },
    },
    adslots: {
      title: {
        uz_lat: '24/7 Reklama joylari',
        uz_cyr: '24/7 Реклама жойлари',
        ru: 'Рекламные места 24/7',
      },
      body: {
        uz_lat: 'Top Banner, Feed Slot va Search Spotlight joylarida bo‘sh o‘rinlar soni jonli ko‘rsatiladi. Band qilingach, qolgan vaqt daqiqagacha hisoblab boriladi.',
        uz_cyr: 'Top Banner, Feed Slot ва Search Spotlight жойларида бўш ўринлар сони жонли кўрсатилади. Банд қилингач, қолган вақт дақиқагача ҳисоблаб борилади.',
        ru: 'В слотах Топ-баннер, Лента и Поиск всегда видно реальное число свободных мест и точный обратный отсчет.',
      },
    },
    recovery: {
      title: {
        uz_lat: 'Telegram bog‘lash va himoya',
        uz_cyr: 'Telegram боғлаш ва ҳимоя',
        ru: 'Привязка Telegram и защита',
      },
      body: {
        uz_lat: 'Telegram hisobingiz bog‘lansa, telefon yo‘qolganda ham profil va reytingingizni oson qaytarib olasiz. Qo‘shimcha ilovalar o‘rnatish talab qilinmaydi.',
        uz_cyr: 'Telegram ҳисобингиз боғланса, телефон йўқолганда ҳам профил ва рейтингингизни осон қайтариб оласиз. Қўшимча иловалар ўрнатиш талаб қилинмайди.',
        ru: 'Привязка Telegram помогает легко вернуть профиль и рейтинг при смене телефона без сторонних приложений.',
      },
    },
    trustedcontact: {
      title: {
        uz_lat: 'Ishonchli kontakt',
        uz_cyr: 'Ишончли контакт',
        ru: 'Доверенный контакт',
      },
      body: {
        uz_lat: 'Yaqin qarindosh yoki sherigingiz raqamini saqlab qo‘ying. Zarur bo‘lganda profil sizga tegishli ekanini tasdiqlashda yordam beradi.',
        uz_cyr: 'Яқин қариндош ёки шеригингиз рақамини сақлаб қўйинг. Зарур бўлганда профил сизга тегишли эканини тасдиқлашда ёрдам беради.',
        ru: 'Укажите номер близкого человека. При необходимости он поможет подтвердить, что профиль принадлежит именно вам.',
      },
    },
    identityproof: {
      title: {
        uz_lat: 'SIM yo‘qolganda tiklash',
        uz_cyr: 'SIM йўқолганда тиклаш',
        ru: 'Восстановление при утере SIM',
      },
      body: {
        uz_lat: 'Eski va yangi raqamni hamda oxirgi buyurtma haqida qisqa ma’lumotni yuborsangiz, qo‘llab-quvvatlash xizmati reytingingizni yangi raqamga o‘tkazadi.',
        uz_cyr: 'Эски ва янги рақамни ҳамда охирги буюртма ҳақида қисқа маълумотни юборсангиз, қўллаб-қувватлаш хизмати рейтингингизни янги рақамга ўтказади.',
        ru: 'Укажите старый и новый номер и детали последнего заказа — служба поддержки перенесет ваш рейтинг на новый номер.',
      },
    },
    vault: {
      title: {
        uz_lat: 'Akkaunt xavfsizligi',
        uz_cyr: 'Аккаунт хавфсизлиги',
        ru: 'Безопасность аккаунта',
      },
      body: {
        uz_lat: 'PIN qulf, 2-bosqichli himoya, Muzlatish rejimi va ishonchli kontakt sahifangizni begona kirishlardan sodda va ishonchli himoya qiladi.',
        uz_cyr: 'PIN қулф, 2-босқичли ҳимоя, Музлатиш режими ва ишончли контакт саҳифангизни бегона киришлардан содда ва ishonchli himoya qiladi.',
        ru: 'PIN-замок, 2FA, режим заморозки и доверенный контакт надёжно и просто защищают ваш аккаунт без сложных ключей.',
      },
    },
    support: {
      title: {
        uz_lat: '24/7 Qo‘llab-quvvatlash',
        uz_cyr: '24/7 Қўллаб-қувватлаш',
        ru: 'Поддержка 24/7',
      },
      body: {
        uz_lat: 'Har qanday savol yoki murojaatingizni yozib qoldiring. Mutaxassislarimiz siz bilan tezda bog‘lanib, amaliy yordam berishadi.',
        uz_cyr: 'Ҳар қандай савол ёки мурожаатингизни ёзиб қолдиринг. Мутахассисларимиз сиз билан тезда боғланиб, амалий ёрдам беришади.',
        ru: 'Напишите любой вопрос по работе сервиса — специалисты быстро свяжутся и помогут.',
      },
    },
    history: {
      title: {
        uz_lat: 'Oxirgi ko‘rilganlar (Tarix)',
        uz_cyr: 'Охирги кўрилганлар (Тарих)',
        ru: 'Недавно просмотренные (История)',
      },
      body: {
        uz_lat: 'Siz ochgan yoki suhbat boshlagan usta va do‘konlar shu yerda saqlanib turadi. Qiziqqan joyingizni qayta qidirmasdan bir tegishda topasiz.',
        uz_cyr: 'Сиз очган ёки суҳбат бошлаган уста ва дўконлар шу ерда сақланиб туради. Қизиққан жойингизни қайта қидирмасдан бир тегишда топасиз.',
        ru: 'Мастера и магазины, карточки или чаты которых вы открывали, сохраняются здесь для быстрого возврата в одно касание.',
      },
    },
    brandprotect: {
      title: {
        uz_lat: 'Brend va nom himoyasi',
        uz_cyr: 'Бренд ва ном ҳимояси',
        ru: 'Защита брендов и имён',
      },
      body: {
        uz_lat: 'Mashhur brendlar va ochiq ro‘yxatdagi do‘kon nomlarini STIR yoki hujjat tekshiruvisiz egallab bo‘lmaydi. Har bir @username yagona bo‘ladi va soxta profil ustidan darhol ariza berish mumkin.',
        uz_cyr: 'Машҳур брендлар ва очиқ рўйхатдаги дўкон номларини СТИР ёки ҳужжат текширувисиз эгаллаб бўлмайди. Ҳар бир @username ягона бўлади ва сохта профил устидан дарҳол ариза бериш мумкин.',
        ru: 'Известные бренды и компании из открытого реестра нельзя занять без ИНН или подтверждения. Каждый @username уникален, а на клон можно сразу подать жалобу.',
      },
    },
    officialpay: {
      title: {
        uz_lat: 'Rasmiy to‘lov, Click va Donat',
        uz_cyr: 'Расмий тўлов, Click ва Донат',
        ru: 'Официальная оплата, Click и Донат',
      },
      body: {
        uz_lat: 'Firibgarlikdan himoya uchun tariflar va donat to‘lovlari faqat platforma egasining rasmiy Humo/Uzcard kartasi, Click havolasi va QR kodi orqali amalga oshiriladi. Begona karta yoki tashqi havola qo‘yish taqiqlangan.',
        uz_cyr: 'Фирибгарликдан ҳимоя учун тарифлар ва донат тўловлари фақат платформа эгасининг расмий Humo/Uzcard картаси, Click ҳаволаси ва QR коди орқали амалга оширилади.',
        ru: 'Для защиты от мошенников оплата тарифов и донаты проходят только через официальную карту, QR-код и Click-ссылку владельца платформы. Сторонние реквизиты заблокированы.',
      },
    },
    areazone: {
      title: {
        uz_lat: 'Taxminiy hudud xaritasi (Maxfiylik)',
        uz_cyr: 'Тахминий ҳудуд харитаси (Махфийлик)',
        ru: 'Приблизительная карта зоны',
      },
      body: {
        uz_lat: 'Xarita xavfsizlik uchun aniq uy manzili yoki yetkazib berish nuqtasini emas, faqat 3–6 km radiusdagi umumiy mahalla va tuman hududini ko‘rsatadi. Geolokatsiya yoki qo‘lda hudud tanlash orqali yaqin ustalarni tez topasiz.',
        uz_cyr: 'Харита хавфсизлик учун аниқ уй манзилини эмас, фақат 3–6 км радиусдаги умумий маҳалла ва туман ҳудудини кўрсатади. Геолокация ёки қўлда танлаш орқали яқин усталарни тез топасиз.',
        ru: 'Для вашей приватности карта показывает только общий радиус района (3–6 км), без точного адреса дома или точки доставки. Можно определить зону автоматически или ввести вручную.',
      },
    },
    hybridstorage: {
      title: {
        uz_lat: 'Gibrid xotira va Oflayn kesh',
        uz_cyr: 'Гибрид хотира ва Офлайн кеш',
        ru: 'Гибридное хранение и офлайн-кэш',
      },
      body: {
        uz_lat: 'Ko‘rish tarixi, saqlanganlar, savat, qoralama e’lonlar, qidiruv filtrlari va siqilgan .webp rasmlar faqat telefoningizdagi IndexedDB va mahalliy xotirada saqlanadi — bu ilovani tezlashtiradi va internet o‘chganda ham ishlashiga yordam beradi. Server (Supabase) bilan faqat akkaunt, joylangan e’lonlar, faol tarif va suhbatlar sinxronlanadi.',
        uz_cyr: 'Кўриш тарихи, сақланганлар, сават, қоралама эълонлар, қидирув филтрлари ва сиқилган .webp расмлар фақат телефонингиздаги IndexedDB ва маҳаллий хотирада сақланади. Сервер (Supabase) билан фақат аккаунт, эълонлар, фаол тариф ва суҳбатлар синхронланади.',
        ru: 'История просмотров, избранное, корзина, черновики постов, фильтры поиска и сжатые .webp-фото хранятся локально в IndexedDB вашего устройства — это экономит трафик и ускоряет работу даже офлайн. Для облака (Supabase) готовятся только аккаунт, опубликованные посты, тариф и чаты.',
      },
    },
  },
};

const RESERVED_BRAND_NAMES: string[] = [
  'artel',
  'uzum',
  'uzum market',
  'korzinka',
  'havas',
  'akfa',
  'imzo',
  'shivaki',
  'knauf',
  'basalt',
  'buloqboshi mebel',
  'andijon atlas',
  'mahalla katalogi',
  'samsung',
  'xiaomi',
];

const RESERVED_USERNAMES: string[] = [
  'admin',
  'support',
  'mahalla',
  'mahalla_katalogi',
  'artel',
  'uzum',
  'korzinka',
  'akfa',
  'imzo',
  'havas',
  'usta_bahromjon',
  'vodiy_bog',
  'buloqboshi_tandir',
  'andijon_atlas',
];

const PROFILE_TIER_META: Record<
  ProfileTier,
  { label: LocalizedText; short: LocalizedText; desc: LocalizedText; colorClass: string }
> = {
  ordinary: {
    label: { uz_lat: 'Oddiy foydalanuvchi', uz_cyr: 'Оддий фойдаланувчи', ru: 'Обычный пользователь' },
    short: { uz_lat: 'Oddiy', uz_cyr: 'Оддий', ru: 'Обычный' },
    desc: {
      uz_lat: '2 ta bepul e’lon + reklama orqali qo‘shimcha ochish',
      uz_cyr: '2 та бепул эълон + реклама орқали қўшимча очиш',
      ru: '2 бесплатных поста + открытие бонусов за просмотр рекламы',
    },
    colorClass: 'bg-stone-100 text-stone-800 border border-stone-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
  },
  seller: {
    label: { uz_lat: 'Sotuvchi (Do‘kon / Usta)', uz_cyr: 'Сотувчи (Дўкон / Уста)', ru: 'Продавец (Магазин / Мастер)' },
    short: { uz_lat: 'Sotuvchi', uz_cyr: 'Сотувчи', ru: 'Продавец' },
    desc: {
      uz_lat: 'Do‘kon yoki ustaxona rasmi + faol telefon/Telegram + ko‘p toifa tanlash',
      uz_cyr: 'Дўкон ёки устахона расми + фаол телефон/Telegram + кўп тоифа танлаш',
      ru: 'Фото витрины/мастерской + телефон/Telegram + выбор видов деятельности',
    },
    colorClass: 'bg-blue-50 text-[#1D4ED8] border border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
  },
  dealer: {
    label: { uz_lat: 'Rasmiy Diler', uz_cyr: 'Расмий Дилер', ru: 'Официальный дилер' },
    short: { uz_lat: 'Diler', uz_cyr: 'Дилер', ru: 'Дилер' },
    desc: {
      uz_lat: 'Asosiy brend nomi + dilerlik kodi yoki tasdiq hujjati',
      uz_cyr: 'Асосий бренд номи + дилерлик коди ёки тасдиқ ҳужжати',
      ru: 'Имя родительского бренда + код авторизации дилера или документ',
    },
    colorClass: 'bg-amber-50 text-[#B45309] border border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  },
  brand: {
    label: { uz_lat: 'Asosiy Brend / Jamoa', uz_cyr: 'Асосий Бренд / Жамоа', ru: 'Основной бренд / Команда' },
    short: { uz_lat: 'Asosiy Brend', uz_cyr: 'Асосий Бренд', ru: 'Бренд' },
    desc: {
      uz_lat: '9 xonali STIR/guvohnoma + filiallar tarmog‘i + Biznes Seyfi himoyasi',
      uz_cyr: '9 хонали СТИР/гувоҳнома + филиаллар тармоғи + Бизнес Сейфи ҳимояси',
      ru: 'ИНН (9 цифр) или свидетельство + филиалы + защита «Бизнес-сейф»',
    },
    colorClass: 'bg-emerald-50 text-[#059669] border border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  },
};

const STORY_HIGHLIGHTS_META: {
  id: HighlightId;
  label: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  bullets: LocalizedText[];
  gradient: string;
}[] = [
  {
    id: 'prices',
    label: { uz_lat: 'Narxlar', uz_cyr: 'Нархлар', ru: 'Цены' },
    title: { uz_lat: 'Ochiq va halol narxlar ro‘yxati', uz_cyr: 'Очиқ ва ҳалол нархлар рўйхати', ru: 'Честный прайс-лист' },
    summary: {
      uz_lat: 'Boshlang‘ich narxlar UZS va USD ko‘rinishida aniq ko‘rsatiladi. Narx tushsa yashil «Narx tushdi» belgisi yonadi.',
      uz_cyr: 'Бошланғич нархлар UZS ва USD кўринишида аниқ кўрсатилади. Нарх тушса яшил «Нарх тушди» белгиси ёнади.',
      ru: 'Стартовые цены показаны в UZS и USD. При снижении цены появляется зелёный бейдж «Цена снижена».',
    },
    bullets: [
      { uz_lat: 'Bepul o‘lchov va dastlabki maslahat', uz_cyr: 'Бепул ўлчов ва дастлабки маслаҳат', ru: 'Бесплатный замер и консультация' },
      { uz_lat: 'Mahalla ahli uchun 5% gacha chegirma', uz_cyr: 'Маҳалла аҳли учун 5% гача чегирма', ru: 'Скидка до 5% для жителей махалли' },
      { uz_lat: 'Yashirin to‘lovlarsiz kelishuv', uz_cyr: 'Яширин тўловларсиз келишув', ru: 'Прозрачный расчёт без доплат' },
    ],
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 'works',
    label: { uz_lat: 'Bitgan ishlar', uz_cyr: 'Битган ишлар', ru: 'Работы' },
    title: { uz_lat: 'Oxirgi bajarilgan loyihalar', uz_cyr: 'Охирги бажарилган лойиҳалар', ru: 'Выполненные работы' },
    summary: {
      uz_lat: 'Andijon va Buloqboshi mahallalarida bajarilgan sifatli buyurtmalar va mijoz baholari.',
      uz_cyr: 'Андижон ва Булоқбоши маҳаллаларида бажарилган сифатли буюртмалар ва мижоз баҳолари.',
      ru: 'Реальные заказы в Булокбоши и Андижане с оценками от соседей и заказчиков.',
    },
    bullets: [
      { uz_lat: 'Yong‘oq va qayrag‘och eshiklar o‘rnatish', uz_cyr: 'Ёнғоқ ва қайрағоч эшиклар ўрнатиш', ru: 'Установка дверей из ореха и карагача' },
      { uz_lat: 'Bog‘ tomchilatib sug‘orish tizimlari', uz_cyr: 'Боғ томчилатиб суғориш тизимлари', ru: 'Системы капельного полива садов' },
      { uz_lat: 'To‘liq kafolatlangan montaj ishlari', uz_cyr: 'Тўлиқ кафолатланган монтаж ишлари', ru: 'Монтаж под ключ с фотоотчётом' },
    ],
    gradient: 'from-blue-600 to-indigo-700',
  },
  {
    id: 'address',
    label: { uz_lat: 'Manzil', uz_cyr: 'Манзил', ru: 'Адрес' },
    title: { uz_lat: 'Aniq manzil va mo‘ljal', uz_cyr: 'Аниқ манзил ва мўлжал', ru: 'Точный адрес и ориентир' },
    summary: {
      uz_lat: 'Har bir do‘kon va usta kartochkasida mahalla hamda mo‘ljal bir bosishda nusxalanadi.',
      uz_cyr: 'Ҳар бир дўкон ва уста карточкасида маҳалла ҳамда мўлжал бир босишда нусхаланади.',
      ru: 'У каждого мастера и магазина указаны махалля и точный ориентир для быстрого визита.',
    },
    bullets: [
      { uz_lat: 'Buloqboshi · Bog‘ishamol va Shirmonbuloq MFY', uz_cyr: 'Булоқбоши · Боғишамол ва Ширмонбулоқ МФЙ', ru: 'Булокбоши · МСГ Богишамол и Ширмонбулок' },
      { uz_lat: 'Andijon shahri bo‘ylab kunlik yetkazish', uz_cyr: 'Андижон шаҳри бўйлаб кунлик етказиш', ru: 'Доставка по Андижану в день заказа' },
      { uz_lat: 'Ish vaqti: 08:30 – 20:00 (har kuni)', uz_cyr: 'Иш вақти: 08:30 – 20:00 (ҳар куни)', ru: 'График: 08:30 – 20:00 ежедневно' },
    ],
    gradient: 'from-emerald-600 to-teal-700',
  },
  {
    id: 'warranty',
    label: { uz_lat: 'Kafolat', uz_cyr: 'Кафолат', ru: 'Гарантия' },
    title: { uz_lat: 'Sifat va xavfsizlik kafolati', uz_cyr: 'Сифат ва хавфсизлик кафолати', ru: 'Гарантия качества и защиты' },
    summary: {
      uz_lat: 'Tasdiqlangan sotuvchilar va brendlar haqiqiy hujjat, STIR hamda halol reyting bilan himoyalangan.',
      uz_cyr: 'Тасдиқланган сотувчилар ва брендлар ҳақиқий ҳужжат, СТИР ҳамда ҳалол рейтинг билан ҳимояланган.',
      ru: 'Проверенные продавцы и бренды защищены документами, ИНН и честным рейтингом.',
    },
    bullets: [
      { uz_lat: 'Ish sifatiga 6 oydan 2 yilgacha kafolat', uz_cyr: 'Иш сифатига 6 ойдан 2 йилгача кафолат', ru: 'Гарантия на работы от 6 мес. до 2 лет' },
      { uz_lat: 'Biznes Seyfi va soxta profillardan himoya', uz_cyr: 'Бизнес Сейфи ва сохта профиллардан ҳимоя', ru: 'Бизнес-сейф и защита от поддельных страниц' },
      { uz_lat: '24/7 qo‘llab-quvvatlash markazi nazorati', uz_cyr: '24/7 қўллаб-қувватлаш маркази назорати', ru: 'Поддержка 24/7 при любых вопросах' },
    ],
    gradient: 'from-violet-600 to-purple-700',
  },
];

function findProtectedBrandMatch(nameInput: string): string | null {
  const norm = nameInput.trim().toLowerCase().replace(/\s+/g, ' ');
  if (norm.length < 3) return null;

  for (const reserved of RESERVED_BRAND_NAMES) {
    if (norm === reserved || (reserved.length >= 4 && (norm.includes(reserved) || reserved.includes(norm)))) {
      return reserved.replace(/\b\w/g, (c) => c.toUpperCase());
    }
  }

  for (const l of INITIAL_LISTINGS) {
    const names = [l.name.uz_lat, l.name.uz_cyr, l.name.ru];
    for (const candidate of names) {
      const cNorm = candidate.toLowerCase();
      if (norm === cNorm || (norm.length >= 5 && cNorm.includes(norm)) || (cNorm.length >= 5 && norm.includes(cNorm))) {
        return l.name.uz_lat;
      }
    }
  }

  for (const b of OPEN_DATA_BUSINESSES) {
    const names = [b.name.uz_lat, b.name.uz_cyr, b.name.ru];
    for (const candidate of names) {
      const cNorm = candidate.toLowerCase();
      if (norm === cNorm || (norm.length >= 5 && cNorm.includes(norm)) || (cNorm.length >= 5 && norm.includes(cNorm))) {
        return b.name.uz_lat;
      }
    }
  }

  return null;
}

function isUsernameTaken(handleInput: string, currentOwnHandle: string): boolean {
  const clean = handleInput.trim().replace(/^@+/, '').toLowerCase();
  const currentClean = currentOwnHandle.trim().replace(/^@+/, '').toLowerCase();
  if (!clean) return false;
  if (clean === currentClean) return false;
  if (RESERVED_USERNAMES.includes(clean)) return true;
  return INITIAL_LISTINGS.some((l) => l.telegram.replace(/^@+/, '').toLowerCase() === clean);
}

interface AreaZonePreset {
  id: string;
  label: LocalizedText;
  shortLabel: LocalizedText;
  radiusKm: number;
  cx: number;
  cy: number;
  latApprox: number;
  lngApprox: number;
  matchTokens: string[];
}

const AREA_ZONES: AreaZonePreset[] = [
  {
    id: 'buloqboshi-center',
    label: {
      uz_lat: 'Buloqboshi tumani · Markaziy hudud',
      uz_cyr: 'Булоқбоши тумани · Марказий ҳудуд',
      ru: 'Булокбошинский район · Центр',
    },
    shortLabel: { uz_lat: 'Buloqboshi', uz_cyr: 'Булоқбоши', ru: 'Булокбоши' },
    radiusKm: 4,
    cx: 108,
    cy: 112,
    latApprox: 40.63,
    lngApprox: 72.5,
    matchTokens: ['buloqboshi', 'bog‘ishamol', 'shaxrixonsoy', 'shirmonbuloq'],
  },
  {
    id: 'andijon-city',
    label: {
      uz_lat: 'Andijon shahri · Umumiy zona',
      uz_cyr: 'Андижон шаҳри · Умумий зона',
      ru: 'г. Андижан · Общая зона',
    },
    shortLabel: { uz_lat: 'Andijon sh.', uz_cyr: 'Андижон ш.', ru: 'г. Андижан' },
    radiusKm: 6,
    cx: 175,
    cy: 68,
    latApprox: 40.78,
    lngApprox: 72.34,
    matchTokens: ['andijon', 'eski shahar', 'bobur', 'bog‘ishamol'],
  },
  {
    id: 'xojaobod-zone',
    label: {
      uz_lat: 'Xo‘jaobod · Qirg‘izobod yo‘nalishi',
      uz_cyr: 'Хўжаобод · Қирғизобод йўналиши',
      ru: 'Ходжаабад · Общая зона',
    },
    shortLabel: { uz_lat: 'Xo‘jaobod', uz_cyr: 'Хўжаобод', ru: 'Ходжаабад' },
    radiusKm: 5,
    cx: 248,
    cy: 96,
    latApprox: 40.67,
    lngApprox: 72.56,
    matchTokens: ['xo‘jaobod', 'qirg‘izobod', 'buloqboshi'],
  },
  {
    id: 'asaka-zone',
    label: {
      uz_lat: 'Asaka · Savdo va ustalar hududi',
      uz_cyr: 'Асака · Савдо ва усталар ҳудуди',
      ru: 'Асака · Общая зона',
    },
    shortLabel: { uz_lat: 'Asaka', uz_cyr: 'Асака', ru: 'Асака' },
    radiusKm: 5,
    cx: 74,
    cy: 62,
    latApprox: 40.64,
    lngApprox: 72.24,
    matchTokens: ['asaka', 'andijon', 'buloqboshi'],
  },
];

const TAB_ORDER: TabId[] = ['home', 'search', 'add', 'chat', 'profile'];

function formatMoney(amountUzs: number, currency: Currency, lang: Lang): string {
  if (currency === 'USD') {
    const usd = amountUzs / USD_RATE;
    return `$${usd >= 10 ? Math.round(usd).toLocaleString('en-US') : usd.toFixed(1)}`;
  }
  const formatted = Math.round(amountUzs)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  if (lang === 'uz_cyr') return `${formatted} сўм`;
  if (lang === 'ru') return `${formatted} сум`;
  return `${formatted} so‘m`;
}

function formatRemainingCountdown(expiresAt: number, nowMs: number, lang: Lang): string {
  const diff = Math.max(0, expiresAt - nowMs);
  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  if (lang === 'uz_cyr') return `${days} кун · ${hours} соат · ${minutes} дақ`;
  if (lang === 'ru') return `${days} д · ${hours} ч · ${minutes} мин`;
  return `${days} kun · ${hours} soat · ${minutes} daq`;
}

type StoredStage3State = {
  isVerified?: boolean;
  verifiedMethod?: 'phone' | 'google' | 'sms' | 'telegram';
  verifiedPhone?: string;
  verifiedTelegram?: string;
  authEmail?: string;
  userBusinessRoles?: BusinessActivityRole[];
  twoFactorEnabled?: boolean;
  freePostsRemaining?: number;
  adRewardsUsedThisWeek?: number;
  activeSubscription?: ActiveSubscription | null;
  bookedAdSlots?: BookedAdSlot[];
  giftedHistory?: GiftRecord[];
  vaultFreezeMode?: boolean;
  promoApplied?: boolean;
  profileTier?: ProfileTier;
  profileDisplayName?: string;
  profileUsername?: string;
  profileDistrict?: string;
  profileBio?: string;
  profileAvatarUrl?: string | null;
  profileCoverUrl?: string | null;
  profileCoverPreset?: string | null;
  profileRegion?: string;
  profileWorkingStatus?: 'available' | 'busy';
  profileContactPhone?: string;
  profileContactTelegram?: string;
  upgradeBrandName?: string;
  upgradeTinNumber?: string;
  notifications?: ActivityNotification[];
  currency?: Currency;
  cart?: CartItem[];
  cartSelectedIds?: string[];
  chatThreads?: Record<string, ChatMessage[]>;
  pinnedChatIds?: string[];
  unreadChatCounts?: Record<string, number>;
  claimedIds?: string[];
  telegramLinked?: boolean;
  linkedTelegramHandle?: string;
  trustedContactName?: string;
  trustedContactPhone?: string;
  vaultCoOwnerName?: string;
  vaultCoOwnerPhone?: string;
  vaultTinInput?: string;
  supportTickets?: SupportTicket[];
  secretPinEnabled?: boolean;
  secretPinCode?: string;
  soundEnabled?: boolean;
  donationHistoryCount?: number;
  areaZoneId?: string;
  areaCustomText?: string;
  areaRadiusKm?: number;
  areaGeoSource?: 'preset' | 'manual' | 'geo';
  compareList?: CompareEntry[];
  likedIds?: string[];
  followedSellerIds?: string[];
  listingViewsMap?: Record<string, number>;
  listingInquiriesMap?: Record<string, number>;
  profileBonusViews?: number;
  videoPostHistory?: number[];
};

const DEFAULT_NOTIFICATIONS: ActivityNotification[] = [
  {
    id: 'notif-price-1',
    kind: 'price_drop',
    title: {
      uz_lat: 'Saqlangan ustadan chegirma',
      uz_cyr: 'Сақланган устадан чегирма',
      ru: 'Снижение цены у мастера',
    },
    body: {
      uz_lat: 'Usta Bahromjon eshik o‘rnatish xizmatida mavsumiy 5% mahalla chegirmasini yoqdi.',
      uz_cyr: 'Уста Баҳромжон эшик ўрнатиш хизматида мавсумий 5% маҳалла чегирмасини ёқди.',
      ru: 'Уста Бахромжон включил сезонную скидку 5% для жителей махалли.',
    },
    time: '10:20',
    read: false,
  },
  {
    id: 'notif-plan-2',
    kind: 'plan',
    title: {
      uz_lat: 'Bepul e’lon va MAHALLA24',
      uz_cyr: 'Бепул эълон ва MAHALLA24',
      ru: 'Бесплатные посты и MAHALLA24',
    },
    body: {
      uz_lat: 'Profilingizda bepul e’lon imkoniyati va barcha tariflarga 24% chegirma kodi faol.',
      uz_cyr: 'Профилингизда бепул эълон имконияти ва барча тарифларга 24% чегирма коди фаол.',
      ru: 'У вас доступны бесплатные публикации и промокод MAHALLA24 на скидку 24%.',
    },
    time: '09:15',
    read: false,
  },
  {
    id: 'notif-brand-3',
    kind: 'brand',
    title: {
      uz_lat: 'Brend va do‘kon nomini himoyalang',
      uz_cyr: 'Бренд ва дўкон номини ҳимояланг',
      ru: 'Защитите название магазина',
    },
    body: {
      uz_lat: 'Profildan Sotuvchi, Diler yoki Asosiy Brend maqomini rasmiylashtirib, nomingizni biriktiring.',
      uz_cyr: 'Профилдан Сотувчи, Дилер ёки Асосий Бренд мақомини расмийлаштириб, номингизни бириктиринг.',
      ru: 'Оформите статус Продавца, Дилера или Бренда в профиле, чтобы защитить название.',
    },
    time: 'Kecha',
    read: true,
  },
];

function readStoredStage3State(): StoredStage3State {
  try {
    const raw = safeStorageGet('mk_stage3_state');
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredStage3State;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const validTier: ProfileTier =
      parsed.profileTier === 'seller' || parsed.profileTier === 'dealer' || parsed.profileTier === 'brand'
        ? parsed.profileTier
        : 'ordinary';
    return {
      ...parsed,
      profileTier: validTier,
      profileAvatarUrl: sanitizePersistedUrl(parsed.profileAvatarUrl),
      profileCoverUrl: sanitizePersistedUrl(parsed.profileCoverUrl),
      bookedAdSlots: Array.isArray(parsed.bookedAdSlots)
        ? parsed.bookedAdSlots
            .filter((s) => s && typeof s.id === 'string' && typeof s.slotType === 'string')
            .map((s) => ({
              ...s,
              bannerImageUrl: sanitizePersistedUrl(s.bannerImageUrl) || undefined,
              videoUrl: sanitizePersistedUrl(s.videoUrl) || undefined,
              mediaType: s.videoUrl && !String(s.videoUrl).startsWith('blob:') ? s.mediaType : 'image',
            }))
        : undefined,
      cart: Array.isArray(parsed.cart)
        ? parsed.cart.filter(
            (c) =>
              c &&
              typeof c.itemId === 'string' &&
              typeof c.listingId === 'string' &&
              typeof c.priceUzs === 'number' &&
              Number.isFinite(c.priceUzs) &&
              typeof c.quantity === 'number' &&
              c.quantity > 0,
          )
        : undefined,
      freePostsRemaining:
        typeof parsed.freePostsRemaining === 'number' && Number.isFinite(parsed.freePostsRemaining)
          ? Math.max(0, parsed.freePostsRemaining)
          : undefined,
    };
  } catch {
    return {};
  }
}

export default function App() {
  const [initialStage3] = useState<StoredStage3State>(() => readStoredStage3State());
  const [lang, setLang] = useState<Lang>(() => {
    const saved = safeStorageGet('mk_lang') as Lang | null;
    return saved === 'uz_lat' || saved === 'uz_cyr' || saved === 'ru' ? saved : 'uz_lat';
  });
  const [hasPickedLang, setHasPickedLang] = useState<boolean>(() => {
    return safeStorageGet('mk_lang_selected') === '1';
  });
  const [screenMode, setScreenMode] = useState<ScreenMode>(() => {
    const saved = safeStorageGet('mk_screen_mode') as ScreenMode | null;
    return saved === 'light' || saved === 'solar' || saved === 'dark' ? saved : 'light';
  });

  const [listings, setListings] = useState<ListingItem[]>(() => {
    try {
      const raw = safeStorageGet('mk_user_listings');
      const customRaw = raw ? (JSON.parse(raw) as ListingItem[]) : [];
      const custom: ListingItem[] = Array.isArray(customRaw)
        ? customRaw
            .filter((item) => item && typeof item.id === 'string' && item.name && typeof item.name.uz_lat === 'string')
            .map((item): ListingItem => {
              const cat = normalizeCategoryKey(item.category);
              const fallbackImg =
                INITIAL_LISTINGS.find((l) => l.category === cat)?.image || INITIAL_LISTINGS[0].image;
              const cleanPhotos = Array.isArray(item.photos)
                ? item.photos.filter((p): p is string => typeof p === 'string' && !p.startsWith('blob:'))
                : [];
              const cleanMainImg =
                sanitizePersistedUrl(item.image) || cleanPhotos[0] || fallbackImg;
              return {
                ...item,
                category: cat,
                image: cleanMainImg,
                photos: cleanPhotos.length > 0 ? cleanPhotos : [cleanMainImg],
                videoUrl: sanitizePersistedUrl(item.videoUrl) || undefined,
                startingPrice:
                  typeof item.startingPrice === 'number' && Number.isFinite(item.startingPrice) && item.startingPrice > 0
                    ? item.startingPrice
                    : 100000,
                rating:
                  typeof item.rating === 'number' && Number.isFinite(item.rating)
                    ? Math.max(1, Math.min(5, item.rating))
                    : 5.0,
                activityRoles: (Array.isArray(item.activityRoles)
                  ? item.activityRoles.map((r) => normalizeActivityRole(r))
                  : ['retail']) as ActivityRole[],
                works:
                  Array.isArray(item.works) && item.works.length > 0
                    ? item.works
                    : [
                        {
                          id: `w-${item.id}-1`,
                          listingId: item.id,
                          title: item.name,
                          spec: item.specialty || item.name,
                          priceUzs: Number(item.startingPrice) || 100000,
                          unit: item.priceUnit || { uz_lat: 'xizmat', uz_cyr: 'хизмат', ru: 'услуга' },
                        },
                      ],
              };
            })
        : [];
      return [...custom, ...INITIAL_LISTINGS];
    } catch {
      return INITIAL_LISTINGS;
    }
  });
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('all');
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = safeStorageGet('mk_saved_ids');
      const parsed = raw ? (JSON.parse(raw) as unknown[]) : null;
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string')
        : ['usta-bahromjon'];
    } catch {
      return ['usta-bahromjon'];
    }
  });
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    try {
      const raw = safeStorageGet('mk_recent_ids');
      const parsed = raw ? (JSON.parse(raw) as unknown[]) : [];
      const clean = Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string')
        : [];
      return clean.length > 0
        ? clean
        : ['usta-bahromjon', 'vodiy-bog-dokon', 'buloqboshi-tandir'];
    } catch {
      return ['usta-bahromjon', 'vodiy-bog-dokon', 'buloqboshi-tandir'];
    }
  });
  const [profileAvatarUrl, setProfileAvatarUrl] = useState<string | null>(
    sanitizePersistedUrl(initialStage3.profileAvatarUrl),
  );
  const [profileCoverUrl, setProfileCoverUrl] = useState<string | null>(
    sanitizePersistedUrl(initialStage3.profileCoverUrl),
  );
  const [profileCoverPreset, setProfileCoverPreset] = useState<string>(
    typeof initialStage3.profileCoverPreset === 'string' &&
      COVER_BANNERS.some((b) => b.id === initialStage3.profileCoverPreset)
      ? initialStage3.profileCoverPreset
      : 'indigo_warm',
  );
  const [profileRegion, setProfileRegion] = useState<string>(
    typeof initialStage3.profileRegion === 'string' ? initialStage3.profileRegion : 'andijon',
  );
  const [profileBio, setProfileBio] = useState<string>(
    initialStage3.profileBio || 'Andijon · Buloqboshi MFY · Sifatli mahalla xizmatlari va halol savdo',
  );
  const [profileDisplayName, setProfileDisplayName] = useState<string>(
    initialStage3.profileDisplayName || 'Buloqboshi Hamkori',
  );
  const [profileUsername, setProfileUsername] = useState<string>(
    initialStage3.profileUsername || '@mahalla_mehmoni',
  );
  const [profileDistrict, setProfileDistrict] = useState<string>(
    initialStage3.profileDistrict || 'Buloqboshi · Bog‘ishamol MFY',
  );
  const [profileWorkingStatus, setProfileWorkingStatus] = useState<'available' | 'busy'>(
    initialStage3.profileWorkingStatus || 'available',
  );
  const [profileContactPhone, setProfileContactPhone] = useState<string>(
    initialStage3.profileContactPhone || '+998 90 330 11 22',
  );
  const [profileContactTelegram, setProfileContactTelegram] = useState<string>(
    initialStage3.profileContactTelegram || '@mahalla_mehmoni',
  );
  const [profileTier, setProfileTier] = useState<ProfileTier>(initialStage3.profileTier || 'ordinary');
  const [profileSubTab, setProfileSubTab] = useState<'posts' | 'videos' | 'saved'>('posts');
  const [savedFilterTab, setSavedFilterTab] = useState<'all' | 'goods' | 'masters' | 'dropped'>('all');
  const [profilePreviewMode, setProfilePreviewMode] = useState<'owner' | 'customer'>('owner');
  const [homeViewMode, setHomeViewMode] = useState<FeedViewMode>(() => {
    const saved = safeStorageGet('mk_home_view_mode');
    return saved === 'compact' || saved === 'medium' || saved === 'full' ? saved : 'full';
  });
  const [profileViewMode, setProfileViewMode] = useState<FeedViewMode>(() => {
    const saved = safeStorageGet('mk_profile_view_mode');
    return saved === 'compact' || saved === 'medium' || saved === 'full' ? saved : 'compact';
  });
  const [catalogEdgeExpanded, setCatalogEdgeExpanded] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(
    typeof initialStage3.soundEnabled === 'boolean' ? initialStage3.soundEnabled : true,
  );
  const [securityExpanded, setSecurityExpanded] = useState<boolean>(false);
  const [supportExpanded, setSupportExpanded] = useState<boolean>(false);
  const [interestWeights, setInterestWeights] = useState<Record<string, number>>(() => {
    try {
      const raw = safeStorageGet('mk_interest_weights');
      const parsed = raw ? (JSON.parse(raw) as Record<string, number>) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  });
  const [videoPostHistory, setVideoPostHistory] = useState<number[]>(() => {
    if (Array.isArray(initialStage3.videoPostHistory)) {
      return initialStage3.videoPostHistory.filter((n) => typeof n === 'number' && n > 0);
    }
    try {
      const raw = safeStorageGet('mk_video_history');
      const parsed = raw ? (JSON.parse(raw) as number[]) : [];
      return Array.isArray(parsed) ? parsed.filter((n) => typeof n === 'number') : [];
    } catch {
      return [];
    }
  });
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [claimedIds, setClaimedIds] = useState<string[]>(
    Array.isArray(initialStage3.claimedIds) ? initialStage3.claimedIds : [],
  );

  // Role Upgrade & Anti-Squatting Modals
  const [roleUpgradeOpen, setRoleUpgradeOpen] = useState<boolean>(false);
  const [roleUpgradeStep, setRoleUpgradeStep] = useState<1 | 2>(1);
  const [roleUpgradeTarget, setRoleUpgradeTarget] = useState<ProfileTier>('seller');
  const [upgradeShopPhotoUrl, setUpgradeShopPhotoUrl] = useState<string | null>(null);
  const [upgradeBrandName, setUpgradeBrandName] = useState<string>(initialStage3.upgradeBrandName || '');
  const [upgradeDealerCode, setUpgradeDealerCode] = useState<string>('');
  const [upgradeTinNumber, setUpgradeTinNumber] = useState<string>(initialStage3.upgradeTinNumber || '');

  // Edit Profile Modal
  const [editProfileOpen, setEditProfileOpen] = useState<boolean>(false);
  const [editNameInput, setEditNameInput] = useState<string>('');
  const [editUsernameInput, setEditUsernameInput] = useState<string>('');
  const [editBioInput, setEditBioInput] = useState<string>('');
  const [editRegionInput, setEditRegionInput] = useState<string>('andijon');
  const [editDistrictInput, setEditDistrictInput] = useState<string>('');
  const [editPhoneInput, setEditPhoneInput] = useState<string>('');
  const [editTelegramInput, setEditTelegramInput] = useState<string>('');
  const [editStatusInput, setEditStatusInput] = useState<'available' | 'busy'>('available');

  // Edit / Manage Own Listing & Analytics Modal
  const [editingListing, setEditingListing] = useState<ListingItem | null>(null);
  const [manageModalTab, setManageModalTab] = useState<'edit' | 'analytics'>('edit');
  const [editListingTitle, setEditListingTitle] = useState<string>('');
  const [editListingSpecialty, setEditListingSpecialty] = useState<string>('');
  const [editListingPrice, setEditListingPrice] = useState<string>('');
  const [editListingSoldOut, setEditListingSoldOut] = useState<boolean>(false);
  const [editListingPhotos, setEditListingPhotos] = useState<string[]>([]);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Live Views, Likes, Followers & Leaderboard Toggle
  const [likedIds, setLikedIds] = useState<string[]>(() =>
    Array.isArray(initialStage3.likedIds) ? initialStage3.likedIds : ['usta-bahromjon'],
  );
  const [followedSellerIds, setFollowedSellerIds] = useState<string[]>(() =>
    Array.isArray(initialStage3.followedSellerIds) ? initialStage3.followedSellerIds : ['usta-bahromjon'],
  );
  const [listingViewsMap, setListingViewsMap] = useState<Record<string, number>>(() =>
    initialStage3.listingViewsMap && typeof initialStage3.listingViewsMap === 'object'
      ? initialStage3.listingViewsMap
      : {},
  );
  const [listingInquiriesMap, setListingInquiriesMap] = useState<Record<string, number>>(() =>
    initialStage3.listingInquiriesMap && typeof initialStage3.listingInquiriesMap === 'object'
      ? initialStage3.listingInquiriesMap
      : {},
  );
  const [profileBonusViews, setProfileBonusViews] = useState<number>(
    typeof initialStage3.profileBonusViews === 'number' ? initialStage3.profileBonusViews : 184,
  );
  const [leaderboardOpen, setLeaderboardOpen] = useState<boolean>(false);

  // Impersonation / Brand Squatting Report Modal
  const [reportTarget, setReportTarget] = useState<{ id: string; name: string; handle?: string } | null>(null);
  const [reportReason, setReportReason] = useState<'brand_squat' | 'impersonation' | 'fake_price'>('brand_squat');
  const [reportDetail, setReportDetail] = useState<string>('');

  // Official Anti-Fraud Payment, Click Redirect & Donation QR Modal + Secret PIN Lock
  const [paymentDrawerOpen, setPaymentDrawerOpen] = useState<boolean>(false);
  const [paymentMode, setPaymentMode] = useState<'plan' | 'donate'>('plan');
  const [donationAmountUzs, setDonationAmountUzs] = useState<number>(25000);
  const [donationHistoryCount, setDonationHistoryCount] = useState<number>(
    typeof initialStage3.donationHistoryCount === 'number' ? initialStage3.donationHistoryCount : 0,
  );
  const [secretPinEnabled, setSecretPinEnabled] = useState<boolean>(
    Boolean(initialStage3.secretPinEnabled),
  );
  const [secretPinCode, setSecretPinCode] = useState<string>(
    typeof initialStage3.secretPinCode === 'string' && initialStage3.secretPinCode.length >= 4
      ? initialStage3.secretPinCode
      : '2407',
  );
  const [pinSessionUnlocked, setPinSessionUnlocked] = useState<boolean>(
    !Boolean(initialStage3.secretPinEnabled),
  );
  const [pinEntryInput, setPinEntryInput] = useState<string>('');
  const [newPinInput, setNewPinInput] = useState<string>('');

  // Profile Story Highlights + Activity Notifications Bell
  const [activeHighlight, setActiveHighlight] = useState<HighlightId | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<ActivityNotification[]>(
    Array.isArray(initialStage3.notifications) && initialStage3.notifications.length > 0
      ? initialStage3.notifications
      : DEFAULT_NOTIFICATIONS,
  );

  // Stage 2 Cart & Currency
  const [currency, setCurrency] = useState<Currency>(
    initialStage3.currency === 'USD' ? 'USD' : 'UZS',
  );
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (Array.isArray(initialStage3.cart)) return initialStage3.cart;
    const tandirSeed = INITIAL_LISTINGS.find((l) => l.id === 'buloqboshi-tandir') || INITIAL_LISTINGS[0];
    const basePrice = tandirSeed.works[0]?.priceUzs || tandirSeed.startingPrice;
    return [
      {
        itemId: tandirSeed.works[0]?.id || 'w-tandir-1',
        listingId: tandirSeed.id,
        title: tandirSeed.works[0]?.title || tandirSeed.name,
        providerName: tandirSeed.name,
        priceUzs: basePrice,
        originalPriceUzs: Math.round(basePrice * 1.1),
        unit: tandirSeed.works[0]?.unit || tandirSeed.priceUnit,
        quantity: 1,
      },
    ];
  });
  const [cartSelectedIds, setCartSelectedIds] = useState<string[]>(() => {
    if (Array.isArray(initialStage3.cartSelectedIds)) return initialStage3.cartSelectedIds;
    if (Array.isArray(initialStage3.cart)) return initialStage3.cart.map((c) => c.itemId);
    const tandirSeed = INITIAL_LISTINGS.find((l) => l.id === 'buloqboshi-tandir') || INITIAL_LISTINGS[0];
    return [tandirSeed.works[0]?.id || 'w-tandir-1'];
  });

  // Modals
  const [contactListing, setContactListing] = useState<ListingItem | null>(null);
  const [claimBusiness, setClaimBusiness] = useState<OpenDataBusiness | null>(null);
  const [infoTopic, setInfoTopic] = useState<InfoTopic | null>(null);
  const [aiOpen, setAiOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);

  // Claim form state
  const [claimOwnerName, setClaimOwnerName] = useState('');
  const [claimPhone, setClaimPhone] = useState('+998 ');
  const [claimProofType, setClaimProofType] = useState<'inn' | 'cert' | 'photo'>('inn');
  const [claimProofDetail, setClaimProofDetail] = useState('');

  // Stage 2 Search + Uzum Collapsible Filters + Quick Filters + 150ms Debounced Search
  const [initialSearchFilters] = useState<StoredSearchFilters | null>(() => readInitialSearchFilters());
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchFilters?.query || '');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState<string>(initialSearchFilters?.query || '');
  const [searchCategoryFilter, setSearchCategoryFilter] = useState<CategoryKey>(
    initialSearchFilters?.category || 'all',
  );
  const [searchSubCategoryFilter, setSearchSubCategoryFilter] = useState<string>(
    initialSearchFilters?.subCategory || 'all',
  );
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);
  const [searchViewMode, setSearchViewMode] = useState<SearchViewMode>('profile');
  const [minPriceInput, setMinPriceInput] = useState<string>(initialSearchFilters?.minPrice || '');
  const [maxPriceInput, setMaxPriceInput] = useState<string>(initialSearchFilters?.maxPrice || '');
  const [selectedRoles, setSelectedRoles] = useState<ActivityRole[]>(
    Array.isArray(initialSearchFilters?.roles) ? initialSearchFilters.roles : [],
  );
  const [minRatingFilter, setMinRatingFilter] = useState<number>(
    typeof initialSearchFilters?.minRating === 'number' ? initialSearchFilters.minRating : 0,
  );
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(Boolean(initialSearchFilters?.verifiedOnly));
  const [areaFilterOnly, setAreaFilterOnly] = useState<boolean>(false);
  const [videoOnlyFilter, setVideoOnlyFilter] = useState<boolean>(false);
  const [discountOnlyFilter, setDiscountOnlyFilter] = useState<boolean>(false);
  const [externalEnabled, setExternalEnabled] = useState<boolean>(true);
  const [externalRequested, setExternalRequested] = useState<boolean>(false);
  const [externalBatchCount, setExternalBatchCount] = useState<number>(5);
  const [compareList, setCompareList] = useState<CompareEntry[]>(() => {
    if (Array.isArray(initialStage3.compareList)) {
      return initialStage3.compareList.filter((c) => c && typeof c.id === 'string' && c.title).slice(0, 5);
    }
    return [];
  });
  const [compareOpen, setCompareOpen] = useState<boolean>(false);
  const [searchSort, setSearchSort] = useState<SearchSort>(initialSearchFilters?.sort || 'recommended');
  const [draggingPriceThumb, setDraggingPriceThumb] = useState<'min' | 'max' | null>(null);
  const priceTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  // Partial Area Zone Map, Geolocation & Manual Area Input (No exact pin/home address)
  const [areaZoneId, setAreaZoneId] = useState<string>(
    initialStage3.areaZoneId && AREA_ZONES.some((z) => z.id === initialStage3.areaZoneId)
      ? initialStage3.areaZoneId
      : AREA_ZONES[0].id,
  );
  const [areaCustomText, setAreaCustomText] = useState<string>(
    initialStage3.areaCustomText || AREA_ZONES[0].label.uz_lat,
  );
  const [areaRadiusKm, setAreaRadiusKm] = useState<number>(
    typeof initialStage3.areaRadiusKm === 'number' ? initialStage3.areaRadiusKm : AREA_ZONES[0].radiusKm,
  );
  const [areaGeoSource, setAreaGeoSource] = useState<'preset' | 'manual' | 'geo'>(
    initialStage3.areaGeoSource || 'preset',
  );
  const [areaMapOpen, setAreaMapOpen] = useState<boolean>(false);
  const [geoLoading, setGeoLoading] = useState<boolean>(false);
  const [geoStatusNote, setGeoStatusNote] = useState<string | null>(null);
  const activeAreaZone = useMemo(
    () => AREA_ZONES.find((z) => z.id === areaZoneId) || AREA_ZONES[0],
    [areaZoneId],
  );

  // Rating state
  const [ratingFilter, setRatingFilter] = useState<'all' | 'craft' | 'shop'>('all');
  const [ratingSort, setRatingSort] = useState<'rating' | 'experience' | 'jobs'>('rating');

  // Instagram Direct-Style Chat + Pre-Order state
  const [activeChatId, setActiveChatId] = useState<string>('usta-bahromjon');
  const [pinnedChatIds, setPinnedChatIds] = useState<string[]>(() =>
    Array.isArray(initialStage3.pinnedChatIds) ? initialStage3.pinnedChatIds : ['usta-bahromjon'],
  );
  const [unreadChatCounts, setUnreadChatCounts] = useState<Record<string, number>>(() =>
    initialStage3.unreadChatCounts && typeof initialStage3.unreadChatCounts === 'object'
      ? initialStage3.unreadChatCounts
      : { 'buloqboshi-tandir': 1 },
  );
  const [chatFilterTab, setChatFilterTab] = useState<ChatFilterTab>('all');
  const [mobileChatView, setMobileChatView] = useState<'list' | 'thread'>('list');
  const [chatThreads, setChatThreads] = useState<Record<string, ChatMessage[]>>(() => {
    if (initialStage3.chatThreads && typeof initialStage3.chatThreads === 'object') {
      return initialStage3.chatThreads;
    }
    return {
      'usta-bahromjon': [
        {
          id: 'm1',
          sender: 'provider',
          text: 'Assalomu alaykum! Buloqboshidan Usta Bahromjon. Eshik yoki yog‘och o‘ymakorligi bo‘yicha o‘lcham va narx kerak bo‘lsa yozing.',
          time: '10:15',
        },
      ],
      'buloqboshi-tandir': [
        {
          id: 'm2',
          sender: 'provider',
          text: 'Assalomu alaykum! Soat 12:00 da yangi tandir somsa uziladi. Savatdan buyurtma yuborsangiz darhol tayyorlaymiz.',
          time: '11:05',
        },
      ],
    };
  });
  const [chatInput, setChatInput] = useState('');
  const rafDragRef = useRef<number | null>(null);

  // Stage 2 AI Assistant state
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState<AiMessage[]>([
    {
      id: 'ai-welcome',
      sender: 'ai',
      text: 'Assalomu alaykum! Men Mahalla Katalogi AI yordamchisiman. Byudjetingiz, tumaningiz yoki kerakli usta/mahsulotni yozing — darhol mos variantlarni topib beraman.',
      matchedListingIds: ['usta-bahromjon', 'vodiy-bog-dokon'],
    },
  ]);

  // Stage 3: Simple Regular Auth (Name + Phone/Google) & 9-Role Business Profile
  const [isVerified, setIsVerified] = useState<boolean>(initialStage3.isVerified ?? false);
  const [verifiedMethod, setVerifiedMethod] = useState<'phone' | 'google'>(
    initialStage3.verifiedMethod === 'google' ? 'google' : 'phone',
  );
  const [verifiedPhone, setVerifiedPhone] = useState<string>(initialStage3.verifiedPhone ?? '');
  const [verifiedTelegram, setVerifiedTelegram] = useState<string>(
    initialStage3.verifiedTelegram ?? '',
  );
  const [twoFactorEnabled, setTwoFactorEnabled] = useState<boolean>(
    initialStage3.twoFactorEnabled ?? false,
  );
  const [authGateOpen, setAuthGateOpen] = useState<boolean>(false);
  const [authMethodTab, setAuthMethodTab] = useState<'phone' | 'google'>('phone');
  const [authNameInput, setAuthNameInput] = useState<string>(
    initialStage3.profileDisplayName && initialStage3.profileDisplayName !== 'Buloqboshi Hamkori'
      ? initialStage3.profileDisplayName
      : '',
  );
  const [authPhoneInput, setAuthPhoneInput] = useState<string>('+998 90 ');
  const [authGoogleEmail, setAuthGoogleEmail] = useState<string>(
    initialStage3.authEmail || 'mahalla.foydalanuvchi@gmail.com',
  );
  const [authCodeSent, setAuthCodeSent] = useState<boolean>(false);
  const [authCodeInput, setAuthCodeInput] = useState<string>('');
  const [userBusinessRoles, setUserBusinessRoles] = useState<BusinessActivityRole[]>(() => {
    if (Array.isArray(initialStage3.userBusinessRoles) && initialStage3.userBusinessRoles.length > 0) {
      return initialStage3.userBusinessRoles.map((r) =>
        normalizeActivityRole(r as ActivityRole) === 'opendata'
          ? 'retail'
          : (normalizeActivityRole(r as ActivityRole) as BusinessActivityRole),
      );
    }
    return ['retail'];
  });
  const pendingActionRef = useRef<(() => void) | null>(null);

  // Stage 3: Add Tab (3 Roles + 10 Categories + Sub-Categories + 9 Business Roles + Device Draft Auto-Save)
  const [initialDraftPost] = useState<DraftPostState | null>(() => readInitialDraftPost());
  const [addRole, setAddRole] = useState<AddRole>(initialDraftPost?.addRole || 'ordinary');
  const [addHubMode, setAddHubMode] = useState<AddRole | 'ad'>(initialDraftPost?.addRole || 'ordinary');
  const [freePostsRemaining, setFreePostsRemaining] = useState<number>(
    typeof initialStage3.freePostsRemaining === 'number' ? initialStage3.freePostsRemaining : 2,
  );
  const [adRewardsUsedThisWeek, setAdRewardsUsedThisWeek] = useState<number>(
    typeof initialStage3.adRewardsUsedThisWeek === 'number'
      ? initialStage3.adRewardsUsedThisWeek
      : 0,
  );
  const [adRewardModalOpen, setAdRewardModalOpen] = useState<boolean>(false);
  const [adRewardSecondsLeft, setAdRewardSecondsLeft] = useState<number>(0);

  const [newTitle, setNewTitle] = useState<string>(initialDraftPost?.title || '');
  const [newSpecialty, setNewSpecialty] = useState<string>(initialDraftPost?.specialty || '');
  const [newPhotos, setNewPhotos] = useState<string[]>(
    Array.isArray(initialDraftPost?.photos) ? initialDraftPost.photos : [],
  );
  const [newVideoUrl, setNewVideoUrl] = useState<string | null>(null);
  const [newVideoName, setNewVideoName] = useState<string>(initialDraftPost?.videoName || '');
  const [newVideoDurationSec, setNewVideoDurationSec] = useState<number>(0);
  const [newCategory, setNewCategory] = useState<MainCategoryKey>(initialDraftPost?.category || 'build');
  const [newSubCategory, setNewSubCategory] = useState<string>(initialDraftPost?.subCategory || 'cement_brick');
  const [newRegion, setNewRegion] = useState<string>(initialDraftPost?.region || 'andijon');
  const [newDistrict, setNewDistrict] = useState<string>(initialDraftPost?.district || 'Buloqboshi');
  const [newMahalla, setNewMahalla] = useState<string>(initialDraftPost?.mahalla || 'Bog‘ishamol MFY');
  const [newLandmark, setNewLandmark] = useState<string>(initialDraftPost?.landmark || '');
  const [newPriceInput, setNewPriceInput] = useState<string>(initialDraftPost?.priceInput || '150000');
  const [newActivityRoles, setNewActivityRoles] = useState<ActivityRole[]>(['craftsman']);

  // PWA Installability, Offline Resilience & Device Storage Manager State
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandaloneApp, setIsStandaloneApp] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true
    );
  });
  const [isIOSDevice, setIsIOSDevice] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase());
  });
  const [installGuideOpen, setInstallGuideOpen] = useState<boolean>(false);
  const [installGuideTab, setInstallGuideTab] = useState<'android' | 'ios' | 'desktop'>('android');
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  const [storageMetrics, setStorageMetrics] = useState<{
    localBytes: number;
    idbBytes: number;
    browserEstimateBytes: number | null;
    browserQuotaBytes: number | null;
    mediaCount: number;
  }>({
    localBytes: 0,
    idbBytes: 0,
    browserEstimateBytes: null,
    browserQuotaBytes: null,
    mediaCount: 0,
  });
  const [newFeaturePerks, setNewFeaturePerks] = useState<FeaturePerk[]>(['warranty']);
  const [newExperienceYears, setNewExperienceYears] = useState<number>(3);
  const [newCompletedJobs, setNewCompletedJobs] = useState<number>(12);
  const [newPortfolioInput, setNewPortfolioInput] = useState<string>('');
  const [newPortfolioTags, setNewPortfolioTags] = useState<string[]>([
    'Eshik o‘rnatish',
    'Mahalla bo‘ylab tezkor xizmat',
  ]);
  const [newBranches, setNewBranches] = useState<BranchItem[]>([
    {
      id: 'br-init-1',
      name: 'Asosiy ustaxona',
      district: 'Buloqboshi',
      landmark: 'Markaziy bozor yonida',
      phone: '+998 90 123 45 67',
    },
  ]);
  const [branchNameInput, setBranchNameInput] = useState<string>('');
  const [branchDistrictInput, setBranchDistrictInput] = useState<string>('Andijon shahri');
  const [branchLandmarkInput, setBranchLandmarkInput] = useState<string>('');
  const [branchPhoneInput, setBranchPhoneInput] = useState<string>('+998 91 ');

  // Stage 3: Subscriptions, Gifting & 24/7 Ad Slots
  const [nowTick, setNowTick] = useState<number>(() => Date.now());
  const [plansModalOpen, setPlansModalOpen] = useState<boolean>(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanTier>('1m');
  const [planBuyMode, setPlanBuyMode] = useState<'self' | 'gift'>('self');
  const [giftRecipient, setGiftRecipient] = useState<string>('+998 93 210 11 22');
  const [giftNote, setGiftNote] = useState<string>('');
  const [activeSubscription, setActiveSubscription] = useState<ActiveSubscription | null>(
    initialStage3.activeSubscription ?? null,
  );
  const [giftedHistory, setGiftedHistory] = useState<GiftRecord[]>(
    Array.isArray(initialStage3.giftedHistory) ? initialStage3.giftedHistory : [],
  );
  const [selectedAdSlotType, setSelectedAdSlotType] = useState<AdSlotType>('top_banner');
  const [selectedAdSlotDuration, setSelectedAdSlotDuration] = useState<VipDuration>('1d');
  const [adSlotBusinessName, setAdSlotBusinessName] = useState<string>('');
  const [adSlotAdvertiserName, setAdSlotAdvertiserName] = useState<string>('');
  const [adSlotUsername, setAdSlotUsername] = useState<string>('');
  const [adSlotMediaType, setAdSlotMediaType] = useState<'image' | 'video'>('image');
  const [adSlotBannerUrl, setAdSlotBannerUrl] = useState<string | null>(null);
  const [adSlotVideoUrl, setAdSlotVideoUrl] = useState<string | null>(null);
  const [adSlotVideoName, setAdSlotVideoName] = useState<string>('');
  const [adSlotVideoDurationSec, setAdSlotVideoDurationSec] = useState<number>(0);
  const [adSlotVideoError, setAdSlotVideoError] = useState<string | null>(null);
  const [bookedAdSlots, setBookedAdSlots] = useState<BookedAdSlot[]>(
    Array.isArray(initialStage3.bookedAdSlots) ? initialStage3.bookedAdSlots : [],
  );
  const [adTickerIdx, setAdTickerIdx] = useState<number>(0);
  const [brokenAdMediaIds, setBrokenAdMediaIds] = useState<Record<string, boolean>>({});
  const [promoCodeInput, setPromoCodeInput] = useState<string>('');
  const [promoApplied, setPromoApplied] = useState<boolean>(initialStage3.promoApplied ?? false);
  const [chatSubTab, setChatSubTab] = useState<'chats' | 'cart'>('chats');
  const [doubleTapBurstId, setDoubleTapBurstId] = useState<string | null>(null);
  const [brokenImgIds, setBrokenImgIds] = useState<Record<string, boolean>>({});
  const [loadedImgIds, setLoadedImgIds] = useState<Record<string, boolean>>({});
  const [cardSwipeDrag, setCardSwipeDrag] = useState<{ id: string; dx: number } | null>(null);
  const cardTouchRef = useRef<{ id: string; startX: number; startY: number; active: boolean } | null>(null);

  // Stage 3: Profile Security, Recovery, Biznes Seyfi & 24/7 Support
  const [telegramLinked, setTelegramLinked] = useState<boolean>(
    typeof initialStage3.telegramLinked === 'boolean' ? initialStage3.telegramLinked : true,
  );
  const [linkedTelegramHandle, setLinkedTelegramHandle] = useState<string>(
    initialStage3.linkedTelegramHandle || '@buloqboshi_usta',
  );
  const [trustedContactName, setTrustedContactName] = useState<string>(
    initialStage3.trustedContactName || 'Akbarjon (Akam)',
  );
  const [trustedContactPhone, setTrustedContactPhone] = useState<string>(
    initialStage3.trustedContactPhone || '+998 90 555 22 11',
  );
  const [identityModalOpen, setIdentityModalOpen] = useState<boolean>(false);
  const [recoveryOldPhone, setRecoveryOldPhone] = useState<string>('+998 90 ');
  const [recoveryNewPhone, setRecoveryNewPhone] = useState<string>('+998 99 ');
  const [recoveryClue, setRecoveryClue] = useState<string>('');
  const [recoveryProofType, setRecoveryProofType] = useState<'passport_selfie' | 'shop_photo' | 'receipt'>('passport_selfie');
  const [identityRequests, setIdentityRequests] = useState<IdentityRecoveryRequest[]>([]);

  const [vaultCoOwnerName, setVaultCoOwnerName] = useState<string>(
    initialStage3.vaultCoOwnerName || 'Dilshodbek (2-boshqaruvchi)',
  );
  const [vaultCoOwnerPhone, setVaultCoOwnerPhone] = useState<string>(
    initialStage3.vaultCoOwnerPhone || '+998 91 404 88 00',
  );
  const [vaultFreezeMode, setVaultFreezeMode] = useState<boolean>(
    initialStage3.vaultFreezeMode ?? false,
  );
  const [vaultTinInput, setVaultTinInput] = useState<string>(
    initialStage3.vaultTinInput || '305412899',
  );

  const [supportCategory, setSupportCategory] = useState<SupportTicket['category']>('recovery');
  const [supportSubject, setSupportSubject] = useState<string>('');
  const [supportMessage, setSupportMessage] = useState<string>('');
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(() => {
    if (Array.isArray(initialStage3.supportTickets) && initialStage3.supportTickets.length > 0) {
      return initialStage3.supportTickets;
    }
    return [
      {
        id: 'SUP-4091',
        category: 'tech',
        subject: 'Do‘kon manzili tekshiruvi',
        message: 'Buloqboshi markazidagi yangi filialimiz xaritada ko‘rinishi bo‘yicha yordam kerak.',
        createdAt: 'Bugun, 09:40',
        status: 'answered',
        reply: 'Moderator: Filial manzilingiz tekshirildi va katalogga qo‘shildi.',
      },
    ];
  });

  // Gesture & swipe refs
  const toastTimerRef = useRef<number | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number; ignore: boolean } | null>(null);
  const lastTapRef = useRef<{ id: string; time: number } | null>(null);
  const longPressTimerRef = useRef<number | null>(null);
  const longPressOriginRef = useRef<{ x: number; y: number } | null>(null);
  const suppressNextClickRef = useRef<boolean>(false);

  useEffect(() => {
    safeStorageSet('mk_lang', lang);
  }, [lang]);

  useEffect(() => {
    safeStorageSet('mk_screen_mode', screenMode);
    document.documentElement.classList.toggle('dark', screenMode === 'dark');
  }, [screenMode]);

  useEffect(() => {
    safeStorageSet('mk_saved_ids', JSON.stringify(savedIds));
    void idbPut('ephemeral_state', 'saved_ids', savedIds);
  }, [savedIds]);

  useEffect(() => {
    safeStorageSet('mk_recent_ids', JSON.stringify(recentlyViewedIds));
    void idbPut('ephemeral_state', 'recent_ids', recentlyViewedIds);
  }, [recentlyViewedIds]);

  useEffect(() => {
    void idbPut('ephemeral_state', 'cart', cart);
  }, [cart]);

  useEffect(() => {
    const filterPayload: StoredSearchFilters = {
      query: searchQuery,
      category: searchCategoryFilter,
      subCategory: searchSubCategoryFilter,
      minPrice: minPriceInput,
      maxPrice: maxPriceInput,
      roles: selectedRoles,
      minRating: minRatingFilter,
      verifiedOnly,
      sort: searchSort,
    };
    safeStorageSet('mk_search_filters', JSON.stringify(filterPayload));
    void idbPut('ephemeral_state', 'search_filters', filterPayload);
  }, [
    searchQuery,
    searchCategoryFilter,
    searchSubCategoryFilter,
    minPriceInput,
    maxPriceInput,
    selectedRoles,
    minRatingFilter,
    verifiedOnly,
    searchSort,
  ]);

  useEffect(() => {
    safeStorageSet('mk_home_view_mode', homeViewMode);
  }, [homeViewMode]);

  useEffect(() => {
    safeStorageSet('mk_profile_view_mode', profileViewMode);
  }, [profileViewMode]);

  useEffect(() => {
    safeStorageSet('mk_interest_weights', JSON.stringify(interestWeights));
    void idbPut('ephemeral_state', 'interest_weights', interestWeights);
  }, [interestWeights]);

  useEffect(() => {
    safeStorageSet('mk_video_history', JSON.stringify(videoPostHistory));
  }, [videoPostHistory]);

  useEffect(() => {
    const hasDraftContent =
      newTitle.trim().length > 0 ||
      newSpecialty.trim().length > 0 ||
      newLandmark.trim().length > 0 ||
      newPhotos.length > 0 ||
      Boolean(newVideoUrl);
    if (!hasDraftContent) {
      safeStorageRemove('mk_draft_post');
      void idbPut('ephemeral_state', 'draft_post', null);
      return;
    }
    const draftPayload: DraftPostState = {
      addRole,
      title: newTitle,
      specialty: newSpecialty,
      category: newCategory,
      subCategory: newSubCategory,
      region: newRegion,
      district: newDistrict,
      mahalla: newMahalla,
      landmark: newLandmark,
      priceInput: newPriceInput,
      photos: newPhotos,
      videoName: newVideoName || undefined,
      updatedAt: Date.now(),
    };
    safeStorageSet('mk_draft_post', JSON.stringify(draftPayload));
    void idbPut('ephemeral_state', 'draft_post', draftPayload);
    if (newPhotos.length > 0) {
      void idbPut('media_cache', 'draft_photos', { photos: newPhotos, updatedAt: Date.now() });
    }
  }, [
    addRole,
    newTitle,
    newSpecialty,
    newCategory,
    newSubCategory,
    newRegion,
    newDistrict,
    newMahalla,
    newLandmark,
    newPriceInput,
    newPhotos,
    newVideoUrl,
    newVideoName,
  ]);

  useEffect(() => {
    if (profileAvatarUrl && profileAvatarUrl.startsWith('data:image/')) {
      void idbPut('media_cache', 'profile_avatar', { url: profileAvatarUrl, updatedAt: Date.now() });
    }
  }, [profileAvatarUrl]);

  useEffect(() => {
    const customOnly = listings.filter((l) => !INITIAL_LISTINGS.some((init) => init.id === l.id));
    safeStorageSet('mk_user_listings', JSON.stringify(customOnly));
  }, [listings]);

  useEffect(() => {
    const ua = window.navigator.userAgent.toLowerCase();
    const ios = /iphone|ipad|ipod/.test(ua);
    setIsIOSDevice(ios);
    if (ios) setInstallGuideTab('ios');
    else if (/android/.test(ua)) setInstallGuideTab('android');
    else setInstallGuideTab('desktop');

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const handleAppInstalled = () => {
      setIsStandaloneApp(true);
      setDeferredInstallPrompt(null);
      setInstallGuideOpen(false);
    };
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const refreshStorageMetrics = async () => {
    const localBytes = measureLocalStorageBytes();
    const idbRes = await idbMeasureUsage();
    let browserEstimateBytes: number | null = null;
    let browserQuotaBytes: number | null = null;
    try {
      if (navigator.storage?.estimate) {
        const est = await navigator.storage.estimate();
        if (typeof est.usage === 'number') browserEstimateBytes = est.usage;
        if (typeof est.quota === 'number') browserQuotaBytes = est.quota;
      }
    } catch {
      // Ignore storage estimate failure
    }
    setStorageMetrics({
      localBytes,
      idbBytes: idbRes.bytes,
      browserEstimateBytes,
      browserQuotaBytes,
      mediaCount: idbRes.mediaCount,
    });
  };

  useEffect(() => {
    void refreshStorageMetrics();
  }, [settingsOpen, recentlyViewedIds.length, savedIds.length, cart.length, newPhotos.length, listings.length]);

  useEffect(() => {
    safeStorageSet(
      'mk_stage3_state',
      JSON.stringify({
        isVerified,
        verifiedMethod,
        verifiedPhone,
        verifiedTelegram,
        authEmail: authGoogleEmail,
        userBusinessRoles,
        twoFactorEnabled,
        freePostsRemaining,
        adRewardsUsedThisWeek,
        activeSubscription,
        bookedAdSlots,
        giftedHistory,
        vaultFreezeMode,
        promoApplied,
        profileTier,
        profileDisplayName,
        profileUsername,
        profileDistrict,
        profileBio,
        profileAvatarUrl: profileAvatarUrl && profileAvatarUrl.startsWith('data:image/') ? profileAvatarUrl : null,
        profileCoverUrl: profileCoverUrl && profileCoverUrl.startsWith('data:image/') ? profileCoverUrl : null,
        profileCoverPreset,
        profileRegion,
        profileWorkingStatus,
        profileContactPhone,
        profileContactTelegram,
        upgradeBrandName,
        upgradeTinNumber,
        notifications,
        currency,
        cart,
        cartSelectedIds,
        chatThreads,
        pinnedChatIds,
        unreadChatCounts,
        claimedIds,
        telegramLinked,
        linkedTelegramHandle,
        trustedContactName,
        trustedContactPhone,
        vaultCoOwnerName,
        vaultCoOwnerPhone,
        vaultTinInput,
        supportTickets,
        secretPinEnabled,
        secretPinCode,
        soundEnabled,
        donationHistoryCount,
        areaZoneId,
        areaCustomText,
        areaRadiusKm,
        areaGeoSource,
        compareList,
        likedIds,
        followedSellerIds,
        listingViewsMap,
        listingInquiriesMap,
        profileBonusViews,
        videoPostHistory,
      }),
    );
  }, [
    isVerified,
    verifiedMethod,
    verifiedPhone,
    verifiedTelegram,
    authGoogleEmail,
    userBusinessRoles,
    twoFactorEnabled,
    freePostsRemaining,
    adRewardsUsedThisWeek,
    activeSubscription,
    bookedAdSlots,
    giftedHistory,
    vaultFreezeMode,
    promoApplied,
    profileTier,
    profileDisplayName,
    profileUsername,
    profileDistrict,
    profileBio,
    profileAvatarUrl,
    profileCoverUrl,
    profileCoverPreset,
    profileRegion,
    profileWorkingStatus,
    profileContactPhone,
    profileContactTelegram,
    upgradeBrandName,
    upgradeTinNumber,
    notifications,
    currency,
    cart,
    cartSelectedIds,
    chatThreads,
    pinnedChatIds,
    unreadChatCounts,
    claimedIds,
    telegramLinked,
    linkedTelegramHandle,
    trustedContactName,
    trustedContactPhone,
    vaultCoOwnerName,
    vaultCoOwnerPhone,
    vaultTinInput,
    supportTickets,
    secretPinEnabled,
    secretPinCode,
    soundEnabled,
    donationHistoryCount,
    areaZoneId,
    areaCustomText,
    areaRadiusKm,
    areaGeoSource,
    compareList,
    likedIds,
    followedSellerIds,
    listingViewsMap,
    listingInquiriesMap,
    profileBonusViews,
    videoPostHistory,
  ]);

  useEffect(() => {
    const id = window.setInterval(() => setNowTick(Date.now()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setAdTickerIdx((prev) => (prev + 1) % 3);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!adRewardModalOpen || adRewardSecondsLeft <= 0) return;
    const t = window.setTimeout(() => {
      setAdRewardSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearTimeout(t);
  }, [adRewardModalOpen, adRewardSecondsLeft]);

  const audioCtxRef = useRef<AudioContext | null>(null);

  const playSound = useCallback(
    (type: 'follow' | 'pop' | 'message' | 'toggle', forcePlay = false) => {
      if (!soundEnabled && !forcePlay) return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          void ctx.resume();
        }
        const now = ctx.currentTime;

        if (type === 'follow') {
          // Gentle two-note warm chime (C5 -> E5)
          [523.25, 659.25].forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + idx * 0.085);
            gain.gain.setValueAtTime(0.0001, now + idx * 0.085);
            gain.gain.exponentialRampToValueAtTime(0.065, now + idx * 0.085 + 0.018);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.22);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + idx * 0.085);
            osc.stop(now + idx * 0.085 + 0.24);
          });
        } else if (type === 'pop') {
          // Crisp light bubble pop for like / save / cart add
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(840, now + 0.065);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.055, now + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.095);
        } else if (type === 'message') {
          // Soft gentle notification bell (E5 + A5)
          [659.25, 880].forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + idx * 0.06);
            gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
            gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.06 + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.19);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + idx * 0.06);
            osc.stop(now + idx * 0.06 + 0.2);
          });
        } else {
          // Subtle confirmation click when enabling sounds
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(600, now);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.04, now + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.075);
        }
      } catch {
        // Ignore Web Audio restriction in restricted environments
      }
    },
    [soundEnabled],
  );

  const toggleSoundEnabled = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playSound('toggle', true);
      }
      return next;
    });
  }, [playSound]);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  const getBaselineViews = (item: ListingItem) =>
    item.isOwn ? 1 : Math.max(48, Math.round(item.completedJobs * 3.4 + item.experienceYears * 14));

  const getListingViews = (item: ListingItem) =>
    listingViewsMap[item.id] ?? item.viewsCount ?? getBaselineViews(item);

  const getBaselineLikes = (item: ListingItem) =>
    item.isOwn ? 0 : Math.max(6, Math.round(item.completedJobs * 0.42 + item.rating * 3));

  const getListingLikes = (item: ListingItem) =>
    (item.likesCount ?? getBaselineLikes(item)) + (likedIds.includes(item.id) ? 1 : 0);

  const getBaselineInquiries = (item: ListingItem) =>
    item.isOwn ? 0 : Math.max(3, Math.round(item.completedJobs * 0.18));

  const getListingInquiries = (item: ListingItem) =>
    listingInquiriesMap[item.id] ?? item.inquiriesCount ?? getBaselineInquiries(item);

  const getListingSavesCount = (item: ListingItem) =>
    (item.isOwn ? 0 : Math.max(4, Math.round(item.completedJobs * 0.22))) +
    (savedIds.includes(item.id) ? 1 : 0);

  const getSellerFollowersCount = (item: ListingItem) =>
    (item.isOwn ? 18 : Math.max(12, Math.round(item.completedJobs * 0.55 + item.experienceYears * 4))) +
    (followedSellerIds.includes(item.id) ? 1 : 0);

  const incrementListingView = (id: string) => {
    const found = listings.find((l) => l.id === id);
    if (!found) return;
    setListingViewsMap((prev) => ({
      ...prev,
      [id]: (prev[id] ?? found.viewsCount ?? getBaselineViews(found)) + 1,
    }));
    if (found.isOwn || !INITIAL_LISTINGS.some((init) => init.id === found.id)) {
      setProfileBonusViews((v) => v + 1);
    }
  };

  const incrementListingInquiry = (id: string) => {
    const found = listings.find((l) => l.id === id);
    if (!found) return;
    setListingInquiriesMap((prev) => ({
      ...prev,
      [id]: (prev[id] ?? found.inquiriesCount ?? getBaselineInquiries(found)) + 1,
    }));
  };

  const recordInterest = (category: MainCategoryKey, weight: number, subCategory?: string) => {
    setInterestWeights((prev) => {
      const next: Record<string, number> = { ...prev };
      next[category] = Math.min(200, (next[category] || 0) + weight);
      if (subCategory) {
        const subKey = `sub:${subCategory}`;
        next[subKey] = Math.min(200, (next[subKey] || 0) + Math.max(1, Math.round(weight * 0.5)));
      }
      return next;
    });
  };

  const resetInterestWeights = () => {
    setInterestWeights({});
    safeStorageRemove('mk_interest_weights');
    void idbPut('ephemeral_state', 'interest_weights', {});
    showToast(
      lang === 'ru'
        ? 'Персональные интересы сброшены'
        : lang === 'uz_cyr'
          ? 'Тавсия қизиқишлари тозаланди'
          : 'Tavsiya qiziqishlari yangilandi',
    );
  };

  const getVideoQuotaStatus = () => {
    const isBrandOrDealer =
      profileTier === 'brand' || profileTier === 'dealer' || addRole === 'brand';
    const cooldownMs = isBrandOrDealer ? 2 * 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000;
    const lastPostedAt = videoPostHistory.length > 0 ? Math.max(...videoPostHistory) : 0;
    const elapsed = nowTick - lastPostedAt;
    const remainingMs = lastPostedAt > 0 ? Math.max(0, cooldownMs - elapsed) : 0;
    return {
      isBrandOrDealer,
      cooldownDays: isBrandOrDealer ? 2 : 7,
      cooldownMs,
      lastPostedAt,
      isReady: remainingMs <= 0,
      remainingMs,
    };
  };

  const toggleLike = (id: string) => {
    const target = listings.find((l) => l.id === id);
    const alreadyLiked = likedIds.includes(id);
    if (!alreadyLiked) {
      playSound('pop');
      if (target) recordInterest(target.category, 5, target.subCategory);
    }
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleFollowSeller = (item: ListingItem) => {
    const exists = followedSellerIds.includes(item.id);
    if (!exists) {
      playSound('follow');
    } else {
      playSound('pop');
    }
    setFollowedSellerIds((prev) => {
      const wasFollowed = prev.includes(item.id);
      const next = wasFollowed ? prev.filter((x) => x !== item.id) : [...prev, item.id];
      showToast(
        wasFollowed
          ? lang === 'ru'
            ? `Вы отписались от ${item.name[lang]}`
            : `${item.name[lang]} kuzatishdan olindi`
          : lang === 'ru'
            ? `Вы подписались на ${item.name[lang]}`
            : `${item.name[lang]} ga obuna bo‘ldingiz!`,
      );
      return next;
    });
  };

  const readImageFileToUrl = async (file: File): Promise<{ url: string; sizeKb: number; formatLabel: string }> =>
    compressImageToWebp(file, {
      maxWidth: 1080,
      maxHeight: 1080,
      quality: 0.8,
      targetBytes: 180 * 1024,
    });

  const handleNewPhotosUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    e.target.value = '';
    if (files.length === 0) return;
    const slotsLeft = Math.max(0, 6 - newPhotos.length);
    const selected = files.slice(0, slotsLeft);
    if (selected.length === 0) {
      showToast(lang === 'ru' ? 'Максимум 6 фото' : 'Ko‘pi bilan 6 ta rasm yuklash mumkin');
      return;
    }
    const results = await Promise.all(selected.map(readImageFileToUrl));
    setNewPhotos((prev) => [...prev, ...results.map((r) => r.url)]);
    const last = results[results.length - 1];
    if (last) {
      showToast(
        lang === 'ru'
          ? `Фото оптимизировано: ${last.formatLabel} · ${last.sizeKb} KB`
          : lang === 'uz_cyr'
            ? `Расм сиқилди: ${last.formatLabel} · ${last.sizeKb} KB`
            : `Rasm siqildi: ${last.formatLabel} · ${last.sizeKb} KB`,
      );
    }
  };

  const handleReplaceNewPhoto = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const res = await readImageFileToUrl(file);
    setNewPhotos((prev) =>
      prev.map((old, idx) => {
        if (idx !== index) return old;
        if (old.startsWith('blob:')) URL.revokeObjectURL(old);
        return res.url;
      }),
    );
    showToast(`${res.formatLabel} · ${res.sizeKb} KB`);
  };

  const handleDeleteNewPhoto = (index: number) => {
    setNewPhotos((prev) => {
      const target = prev[index];
      if (target && target.startsWith('blob:')) URL.revokeObjectURL(target);
      return prev.filter((_, idx) => idx !== index);
    });
  };

  const handleSetMainNewPhoto = (index: number) => {
    if (index <= 0) return;
    setNewPhotos((prev) => {
      const chosen = prev[index];
      if (!chosen) return prev;
      return [chosen, ...prev.filter((_, idx) => idx !== index)];
    });
    showToast(lang === 'ru' ? 'Выбрано главным фото' : 'Asosiy rasm sifatida belgilandi');
  };

  const handleEditPhotosUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    e.target.value = '';
    if (files.length === 0) return;
    const slotsLeft = Math.max(0, 6 - editListingPhotos.length);
    const selected = files.slice(0, slotsLeft);
    if (selected.length === 0) {
      showToast(lang === 'ru' ? 'Максимум 6 фото' : 'Ko‘pi bilan 6 ta rasm mumkin');
      return;
    }
    const results = await Promise.all(selected.map(readImageFileToUrl));
    setEditListingPhotos((prev) => [...prev, ...results.map((r) => r.url)]);
    const last = results[results.length - 1];
    if (last) {
      showToast(`${last.formatLabel} · ${last.sizeKb} KB`);
    }
  };

  const handleReplaceEditPhoto = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const res = await readImageFileToUrl(file);
    setEditListingPhotos((prev) =>
      prev.map((old, idx) => {
        if (idx !== index) return old;
        if (old.startsWith('blob:')) URL.revokeObjectURL(old);
        return res.url;
      }),
    );
    showToast(`${res.formatLabel} · ${res.sizeKb} KB`);
  };

  const handleDeleteEditPhoto = (index: number) => {
    setEditListingPhotos((prev) => {
      if (prev.length <= 1) {
        showToast(lang === 'ru' ? 'Должно остаться минимум 1 фото' : 'Kamida 1 ta rasm qolishi kerak');
        return prev;
      }
      const target = prev[index];
      if (target && target.startsWith('blob:')) URL.revokeObjectURL(target);
      return prev.filter((_, idx) => idx !== index);
    });
  };

  const handleSetMainEditPhoto = (index: number) => {
    if (index <= 0) return;
    setEditListingPhotos((prev) => {
      const chosen = prev[index];
      if (!chosen) return prev;
      return [chosen, ...prev.filter((_, idx) => idx !== index)];
    });
    showToast(lang === 'ru' ? 'Главное фото обновлено' : 'Asosiy rasm belgilandi');
  };

  const recordViewed = (id: string) => {
    setRecentlyViewedIds((prev) => [id, ...prev.filter((item) => item !== id)].slice(0, 8));
  };

  const openContactModal = (listing: ListingItem) => {
    recordViewed(listing.id);
    incrementListingView(listing.id);
    recordInterest(listing.category, 3, listing.subCategory);
    setContactListing(listing);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const res = await compressImageToWebp(file, {
      maxWidth: 400,
      maxHeight: 400,
      quality: 0.8,
      targetBytes: 80 * 1024,
    });
    setProfileAvatarUrl((prev) => {
      if (prev && prev.startsWith('blob:')) URL.revokeObjectURL(prev);
      return res.url;
    });
    showToast(
      lang === 'ru'
        ? `Фото профиля обновлено (${res.formatLabel} · ${res.sizeKb} KB)`
        : lang === 'uz_cyr'
          ? `Профил расми янгиланди (${res.formatLabel} · ${res.sizeKb} KB)`
          : `Profil rasmi yangilandi (${res.formatLabel} · ${res.sizeKb} KB)`,
    );
  };

  const pushNotification = (
    kind: ActivityNotification['kind'],
    title: LocalizedText,
    body: LocalizedText,
  ) => {
    playSound('message');
    const item: ActivityNotification = {
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      kind,
      title,
      body,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
    };
    setNotifications((prev) => [item, ...prev].slice(0, 20));
  };

  const openRoleUpgrade = (presetTier?: ProfileTier) => {
    const chosen = presetTier || (profileTier === 'ordinary' ? 'seller' : profileTier);
    setRoleUpgradeTarget(chosen);
    setRoleUpgradeStep(presetTier ? 2 : 1);
    setRoleUpgradeOpen(true);
  };

  const handleUpgradeShopPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const res = await compressImageToWebp(file, {
      maxWidth: 1080,
      maxHeight: 1080,
      quality: 0.8,
      targetBytes: 180 * 1024,
    });
    setUpgradeShopPhotoUrl((prev) => {
      if (prev && prev.startsWith('blob:')) URL.revokeObjectURL(prev);
      return res.url;
    });
    showToast(`${res.formatLabel} · ${res.sizeKb} KB`);
  };

  const handleSubmitRoleUpgrade = () => {
    if (roleUpgradeTarget === 'ordinary') {
      setProfileTier('ordinary');
      setAddRole('ordinary');
      setAddHubMode('ordinary');
      setRoleUpgradeOpen(false);
      showToast(
        lang === 'ru'
          ? 'Выбран статус: Обычный пользователь'
          : lang === 'uz_cyr'
            ? 'Мақом янгиланди: Оддий фойдаланувчи'
            : 'Maqom yangilandi: Oddiy foydalanuvchi',
      );
      return;
    }

    if (userBusinessRoles.length === 0) {
      showToast(
        lang === 'ru'
          ? 'Выберите хотя бы одно направление деятельности'
          : lang === 'uz_cyr'
            ? 'Камида битта фаолият йўналишини танланг'
            : 'Kamida bitta faoliyat yo‘nalishingizni tanlang',
      );
      return;
    }

    if (roleUpgradeTarget === 'seller') {
      if (!upgradeShopPhotoUrl) {
        showToast(
          lang === 'ru'
            ? 'Загрузите фото витрины или мастерской для проверки'
            : lang === 'uz_cyr'
              ? 'Тасдиқлаш учун дўкон ёки устахона расмини юкланг'
              : 'Tasdiqlash uchun do‘kon yoki ustaxona rasmini yuklang',
        );
        return;
      }
      if (profileContactPhone.replace(/\D/g, '').length < 9 && profileContactTelegram.trim().length < 3) {
        showToast(
          lang === 'ru'
            ? 'Укажите активный телефон или Telegram'
            : lang === 'uz_cyr'
              ? 'Фаол телефон ёки Telegram киритинг'
              : 'Faol telefon yoki Telegram kiriting',
        );
        return;
      }
      setAddRole('seller');
      setAddHubMode('seller');
    }

    if (roleUpgradeTarget === 'dealer') {
      if (upgradeBrandName.trim().length < 2 || (!upgradeDealerCode.trim() && !upgradeShopPhotoUrl)) {
        showToast(
          lang === 'ru'
            ? 'Укажите название бренда и код/фото авторизации дилера'
            : lang === 'uz_cyr'
              ? 'Бренд номи ва дилерлик коди ёки расмини киритинг'
              : 'Asosiy brend nomi va dilerlik kodi yoki rasm tasdig‘ini kiriting',
        );
        return;
      }
      setAddRole('seller');
      setAddHubMode('seller');
    }

    if (roleUpgradeTarget === 'brand') {
      const digits = upgradeTinNumber.replace(/\D/g, '');
      if (digits.length < 9) {
        showToast(
          lang === 'ru'
            ? 'Введите 9-значный ИНН (STIR) или номер свидетельства'
            : lang === 'uz_cyr'
              ? '9 хонали СТИР ёки гувоҳнома рақамини киритинг'
              : '9 xonali STIR (INN) yoki biznes guvohnoma raqamini kiriting',
        );
        return;
      }
      setVaultTinInput(digits.slice(0, 9));
      setAddRole('brand');
      setAddHubMode('brand');
    }

    setNewActivityRoles(userBusinessRoles);
    setProfileTier(roleUpgradeTarget);
    setIsVerified(true);
    setRoleUpgradeOpen(false);
    const tierLabel = PROFILE_TIER_META[roleUpgradeTarget].label;
    pushNotification(
      'role',
      {
        uz_lat: `Maqom tasdiqlandi: ${tierLabel.uz_lat}`,
        uz_cyr: `Мақом тасдиқланди: ${tierLabel.uz_cyr}`,
        ru: `Статус подтверждён: ${tierLabel.ru}`,
      },
      {
        uz_lat: 'Endi katalogda kengaytirilgan imkoniyatlar va nom himoyasi faol.',
        uz_cyr: 'Энди каталогда кенгайтирилган имкониятлар ва ном ҳимояси фаол.',
        ru: 'Теперь в каталоге активны расширенные права и защита вашего имени.',
      },
    );
    showToast(
      lang === 'ru'
        ? `Статус обновлён: ${tierLabel.ru}`
        : lang === 'uz_cyr'
          ? `Мақомингиз: ${tierLabel.uz_cyr}`
          : `Maqomingiz tasdiqlandi: ${tierLabel.uz_lat}`,
    );
  };

  const openEditProfileModal = () => {
    setEditNameInput(profileDisplayName);
    setEditUsernameInput(profileUsername.replace(/^@+/, ''));
    setEditBioInput(profileBio);
    setEditRegionInput(profileRegion);
    setEditDistrictInput(profileDistrict);
    setEditPhoneInput(profileContactPhone);
    setEditTelegramInput(profileContactTelegram);
    setEditStatusInput(profileWorkingStatus);
    setEditProfileOpen(true);
  };

  const handleSaveProfileEdit = () => {
    const cleanName = editNameInput.trim();
    if (cleanName.length < 2) {
      showToast(
        lang === 'ru'
          ? 'Введите имя или название профиля'
          : lang === 'uz_cyr'
            ? 'Исм ёки профил номини киритинг'
            : 'Ism yoki profil nomini kiriting',
      );
      return;
    }

    if (hasUnauthorizedPaymentInjection(`${cleanName} ${editBioInput}`)) {
      showToast(
        lang === 'ru'
          ? 'Внешние ссылки оплаты и номера карт в профиле запрещены — оплата только через официальный канал.'
          : lang === 'uz_cyr'
            ? 'Профилга ташқи тўлов ҳаволаси ёки карта рақами киритиш мумкин эмас — фақат расмий канал орқали.'
            : 'Profilga tashqi to‘lov havolasi yoki karta raqami kiritish taqiqlangan — faqat rasmiy kanal ishlaydi.',
      );
      return;
    }

    const brandMatch = findProtectedBrandMatch(cleanName);
    if (brandMatch && profileTier !== 'brand') {
      showToast(
        lang === 'ru'
          ? `«${brandMatch}» — защищённый бренд! Пройдите проверку бренда.`
          : lang === 'uz_cyr'
            ? `«${brandMatch}» ҳимояланган бренд! Аввал бренд текширувидан ўтинг.`
            : `«${brandMatch}» — himoyalangan brend! Avval Asosiy Brend tasdig‘idan o‘ting.`,
      );
      setUpgradeBrandName(brandMatch);
      setEditProfileOpen(false);
      openRoleUpgrade('brand');
      return;
    }

    const rawHandle = editUsernameInput
      .trim()
      .replace(/^@+/, '')
      .replace(/\s+/g, '_')
      .replace(/[^a-zA-Z0-9_]/g, '')
      .toLowerCase();
    if (rawHandle.length < 3) {
      showToast(
        lang === 'ru'
          ? '@username должен содержать минимум 3 латинских символа'
          : lang === 'uz_cyr'
            ? '@username камида 3 та лотин белгисидан иборат бўлсин'
            : '@username kamida 3 ta lotin harf/raqamdan iborat bo‘lsin',
      );
      return;
    }
    if (isUsernameTaken(rawHandle, profileUsername)) {
      showToast(
        lang === 'ru'
          ? `Имя @${rawHandle} уже занято или зарезервировано`
          : lang === 'uz_cyr'
            ? `@${rawHandle} номи банд ёки ҳимояланган`
            : `@${rawHandle} nomi band qilingan yoki himoyalangan`,
      );
      return;
    }

    setProfileDisplayName(cleanName);
    setProfileUsername(`@${rawHandle}`);
    setProfileBio(editBioInput.trim() || profileBio);
    setProfileRegion(editRegionInput);
    setProfileDistrict(editDistrictInput.trim() || profileDistrict);
    setProfileContactPhone(editPhoneInput.trim() || profileContactPhone);
    setProfileContactTelegram(editTelegramInput.trim() || `@${rawHandle}`);
    setProfileWorkingStatus(editStatusInput);
    setEditProfileOpen(false);
    showToast(
      lang === 'ru'
        ? 'Профиль обновлён'
        : lang === 'uz_cyr'
          ? 'Профил маълумотлари сақланди'
          : 'Profil ma’lumotlari saqlandi',
    );
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const res = await compressImageToWebp(file, {
      maxWidth: 1200,
      maxHeight: 480,
      quality: 0.82,
      targetBytes: 180 * 1024,
    });
    setProfileCoverUrl((prev) => {
      if (prev && prev.startsWith('blob:')) URL.revokeObjectURL(prev);
      return res.url;
    });
    showToast(
      lang === 'ru'
        ? `Обложка обновлена (${res.formatLabel} · ${res.sizeKb} KB)`
        : lang === 'uz_cyr'
          ? `Муқова расми янгиланди (${res.formatLabel} · ${res.sizeKb} KB)`
          : `Muqova rasmi yangilandi (${res.formatLabel} · ${res.sizeKb} KB)`,
    );
  };

  const handleNewVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const quota = getVideoQuotaStatus();
    if (!quota.isReady) {
      showToast(
        lang === 'ru'
          ? `Лимит видео: подождите ${formatRemainingCountdown(quota.lastPostedAt + quota.cooldownMs, nowTick, lang)}`
          : `Video limiti: yana ${formatRemainingCountdown(quota.lastPostedAt + quota.cooldownMs, nowTick, lang)} kuting`,
      );
      return;
    }
    if (file.size > 35 * 1024 * 1024) {
      showToast(
        lang === 'ru'
          ? 'Размер видео не должен превышать 35 МБ'
          : 'Video hajmi 35 MB dan oshmasligi kerak',
      );
      return;
    }
    const objUrl = URL.createObjectURL(file);
    setNewVideoUrl((prev) => {
      if (prev && prev.startsWith('blob:')) URL.revokeObjectURL(prev);
      return objUrl;
    });
    setNewVideoName(file.name);
    const probe = document.createElement('video');
    probe.preload = 'metadata';
    probe.onloadedmetadata = () => {
      setNewVideoDurationSec(Math.max(1, Math.round(probe.duration || 12)));
    };
    probe.src = objUrl;
    showToast(
      lang === 'ru'
        ? `Видео прикреплено: ${file.name}`
        : lang === 'uz_cyr'
          ? `Видео бириктирилди: ${file.name}`
          : `Video biriktirildi: ${file.name}`,
    );
  };

  const handleClearNewVideo = () => {
    if (newVideoUrl && newVideoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(newVideoUrl);
    }
    setNewVideoUrl(null);
    setNewVideoName('');
    setNewVideoDurationSec(0);
  };

  const openEditListingModal = (item: ListingItem, initialTab: 'edit' | 'analytics' = 'edit') => {
    setEditingListing(item);
    setManageModalTab(initialTab);
    setConfirmDeleteId(null);
    setEditListingTitle(item.name.uz_lat);
    setEditListingSpecialty(item.description || item.specialty.uz_lat);
    const displayPrice =
      currency === 'USD'
        ? (item.startingPrice / USD_RATE).toFixed(1).replace(/\.0$/, '')
        : String(item.startingPrice);
    setEditListingPrice(displayPrice);
    setEditListingSoldOut(Boolean(item.isSoldOut));
    setEditListingPhotos(
      item.photos && item.photos.length > 0 ? item.photos : item.image ? [item.image] : [],
    );
  };

  const handleSaveListingEdit = () => {
    if (!editingListing) return;
    const titleTrim = editListingTitle.trim();
    if (titleTrim.length < 2) {
      showToast(
        lang === 'ru'
          ? 'Введите название объявления'
          : lang === 'uz_cyr'
            ? 'Эълон номини киритинг'
            : 'E’lon nomini kiriting',
      );
      return;
    }

    if (hasUnauthorizedPaymentInjection(`${titleTrim} ${editListingSpecialty}`)) {
      showToast(
        lang === 'ru'
          ? 'Запрещено указывать внешние ссылки оплаты или номера карт в объявлении.'
          : lang === 'uz_cyr'
            ? 'Эълонда ташқи тўлов ҳаволаси ёки карта рақамини ёзиш мумкин эмас.'
            : 'E’londa tashqi to‘lov havolasi yoki karta raqamini ko‘rsatish taqiqlangan.',
      );
      return;
    }

    const brandMatch = findProtectedBrandMatch(titleTrim);
    if (brandMatch && profileTier !== 'brand') {
      showToast(
        lang === 'ru'
          ? `«${brandMatch}» — защищённый бренд! Нужен статус «Основной бренд».`
          : lang === 'uz_cyr'
            ? `«${brandMatch}» ҳимояланган бренд! «Асосий бренд» мақомини тасдиқланг.`
            : `«${brandMatch}» himoyalangan brend! Avval «Asosiy Brend» maqomini tasdiqlang.`,
      );
      setUpgradeBrandName(brandMatch);
      setEditingListing(null);
      openRoleUpgrade('brand');
      return;
    }

    const rawPrice = parseFloat(editListingPrice) || editingListing.startingPrice;
    const newPriceUzs = currency === 'USD' ? Math.round(rawPrice * USD_RATE) : Math.round(rawPrice);
    const didDropPrice = newPriceUzs > 0 && newPriceUzs < editingListing.startingPrice;
    const specTrim = editListingSpecialty.trim() || editingListing.specialty.uz_lat;
    const finalPhotos =
      editListingPhotos.length > 0
        ? editListingPhotos
        : editingListing.photos && editingListing.photos.length > 0
          ? editingListing.photos
          : [editingListing.image];

    setListings((prev) =>
      prev.map((l) =>
        l.id === editingListing.id
          ? {
              ...l,
              name: { uz_lat: titleTrim, uz_cyr: titleTrim, ru: titleTrim },
              specialty: { uz_lat: specTrim, uz_cyr: specTrim, ru: specTrim },
              description: specTrim,
              image: finalPhotos[0] || l.image,
              photos: finalPhotos,
              startingPrice: newPriceUzs,
              previousPriceUzs: didDropPrice ? editingListing.startingPrice : l.previousPriceUzs,
              priceDropped: didDropPrice ? true : l.priceDropped && newPriceUzs < (l.previousPriceUzs || newPriceUzs),
              isSoldOut: editListingSoldOut,
              works: l.works.map((w, idx) =>
                idx === 0
                  ? {
                      ...w,
                      title: { uz_lat: titleTrim, uz_cyr: titleTrim, ru: titleTrim },
                      spec: { uz_lat: specTrim, uz_cyr: specTrim, ru: specTrim },
                      priceUzs: newPriceUzs,
                    }
                  : w,
              ),
            }
          : l,
      ),
    );

    if (didDropPrice) {
      pushNotification(
        'price_drop',
        {
          uz_lat: `Narx tushdi: ${titleTrim}`,
          uz_cyr: `Нарх тушди: ${titleTrim}`,
          ru: `Цена снижена: ${titleTrim}`,
        },
        {
          uz_lat: `${formatMoney(editingListing.startingPrice, currency, 'uz_lat')} dan ${formatMoney(newPriceUzs, currency, 'uz_lat')} ga tushirildi.`,
          uz_cyr: `${formatMoney(editingListing.startingPrice, currency, 'uz_cyr')} дан ${formatMoney(newPriceUzs, currency, 'uz_cyr')} га туширилди.`,
          ru: `Цена снижена с ${formatMoney(editingListing.startingPrice, currency, 'ru')} до ${formatMoney(newPriceUzs, currency, 'ru')}.`,
        },
      );
    }

    setEditingListing(null);
    showToast(
      didDropPrice
        ? lang === 'ru'
          ? 'Цена снижена! Появился значок «Цена снижена».'
          : lang === 'uz_cyr'
            ? 'Нарх туширилди! «Нарх тушди» белгиси қўшилди.'
            : 'Narx tushirildi! «Narx tushdi» belgisi yoqildi.'
        : lang === 'ru'
          ? 'Объявление обновлено'
          : lang === 'uz_cyr'
            ? 'Эълон янгиланди'
            : 'E’lon yangilandi',
    );
  };

  const handleDeleteOwnListing = (listingId: string) => {
    setListings((prev) => prev.filter((l) => l.id !== listingId));
    setSavedIds((prev) => prev.filter((id) => id !== listingId));
    setLikedIds((prev) => prev.filter((id) => id !== listingId));
    setConfirmDeleteId(null);
    setEditingListing(null);
    showToast(
      lang === 'ru'
        ? 'Объявление удалено'
        : lang === 'uz_cyr'
          ? 'Эълон ўчирилди'
          : 'E’lon o‘chirildi',
    );
  };

  const openReportModal = (target: { id: string; name: string; handle?: string }) => {
    setReportTarget(target);
    setReportReason('brand_squat');
    setReportDetail('');
  };

  const handleSubmitImpersonationReport = () => {
    if (!reportTarget) return;
    if (reportDetail.trim().length < 6) {
      showToast(
        lang === 'ru'
          ? 'Кратко опишите, почему профиль похож на подделку'
          : lang === 'uz_cyr'
            ? 'Нима учун сохта эканини қисқача ёзинг'
            : 'Nima uchun nomingiz egallanganini qisqacha yozing',
      );
      return;
    }
    const id = `RPT-${Math.floor(1000 + Math.random() * 9000)}`;
    const reasonText =
      reportReason === 'brand_squat'
        ? 'Brend / Do‘kon nomini egallash'
        : reportReason === 'impersonation'
          ? 'Shaxsiy profil / @username o‘g‘irligi'
          : 'Noto‘g‘ri narx / shubhali e’lon';
    const ticket: SupportTicket = {
      id,
      category: 'complaint',
      subject: `${reasonText}: ${reportTarget.name}`,
      message: `${reportTarget.handle ? `(${reportTarget.handle}) ` : ''}${reportDetail.trim()}`,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'answered',
      reply:
        lang === 'ru'
          ? 'Модерация брендов: жалоба принята, профиль проверим в течение 2 часов.'
          : lang === 'uz_cyr'
            ? 'Бренд ҳимояси: ариза қабул қилинди, 2 соат ичида текширамиз.'
            : 'Brend himoyasi bo‘limi: murojaat qabul qilindi, 2 soat ichida tekshiramiz.',
    };
    setSupportTickets((prev) => [ticket, ...prev]);
    pushNotification(
      'brand',
      {
        uz_lat: `Shikoyat qabul qilindi #${id}`,
        uz_cyr: `Шикоят қабул қилинди #${id}`,
        ru: `Жалоба принята #${id}`,
      },
      {
        uz_lat: `«${reportTarget.name}» bo‘yicha tekshiruv boshlandi.`,
        uz_cyr: `«${reportTarget.name}» бўйича текширув бошланди.`,
        ru: `Проверка профиля «${reportTarget.name}» уже запущена.`,
      },
    );
    setReportTarget(null);
    showToast(
      lang === 'ru'
        ? `Жалоба #${id} отправлена в защиту брендов`
        : lang === 'uz_cyr'
          ? `#${id} шикоят юборилди`
          : `#${id} himoya arizasi qabul qilindi`,
    );
  };

  // Stage 3 Progressive Auth Gate helper
  const requireAuth = (action: () => void) => {
    if (isVerified) {
      action();
      return;
    }
    pendingActionRef.current = action;
    setAuthCodeSent(false);
    setAuthCodeInput('');
    setAuthGateOpen(true);
  };

  const handleCompleteAuth = () => {
    const cleanName = authNameInput.trim();
    if (cleanName.length < 2) {
      showToast(
        lang === 'ru'
          ? 'Введите ваше имя (минимум 2 символа)'
          : lang === 'uz_cyr'
            ? 'Исмингизни киритинг (камида 2 та ҳарф)'
            : 'Ismingizni kiriting (kamida 2 ta harf)',
      );
      return;
    }

    if (authMethodTab === 'phone') {
      if (authPhoneInput.replace(/\D/g, '').length < 9) {
        showToast(
          lang === 'ru'
            ? 'Введите корректный номер телефона'
            : lang === 'uz_cyr'
              ? 'Тўғри телефон рақамини киритинг'
              : 'To‘g‘ri telefon raqamini kiriting',
        );
        return;
      }
      if (!authCodeSent) {
        setAuthCodeSent(true);
        setAuthCodeInput('4829');
        showToast(
          lang === 'ru'
            ? 'SMS-код отправлен: 4829'
            : lang === 'uz_cyr'
              ? 'SMS код юборилди: 4829'
              : 'SMS kod yuborildi: 4829',
        );
        return;
      }
      if (authCodeInput.trim().length < 4) return;
      setVerifiedMethod('phone');
      setVerifiedPhone(authPhoneInput.trim());
      setProfileContactPhone(authPhoneInput.trim());
    } else {
      const emailClean = authGoogleEmail.trim();
      if (!emailClean.includes('@') || emailClean.length < 5) {
        showToast(
          lang === 'ru'
            ? 'Укажите корректный Google Gmail'
            : lang === 'uz_cyr'
              ? 'Тўғри Google Gmail киритинг'
              : 'To‘g‘ri Google Gmail kiriting',
        );
        return;
      }
      setVerifiedMethod('google');
      setAuthGoogleEmail(emailClean);
    }

    setProfileDisplayName(cleanName);
    const slugHandle = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');
    if (slugHandle.length >= 3 && profileUsername === '@mahalla_mehmoni') {
      setProfileUsername(`@${slugHandle}`);
    }

    setIsVerified(true);
    setAuthGateOpen(false);
    showToast(
      lang === 'ru'
        ? `Добро пожаловать, ${cleanName}!`
        : lang === 'uz_cyr'
          ? `Хуш келибсиз, ${cleanName}!`
          : `Xush kelibsiz, ${cleanName}!`,
    );

    const pending = pendingActionRef.current;
    pendingActionRef.current = null;
    if (pending) {
      window.setTimeout(() => pending(), 120);
    }
  };

  const handleStartAdReward = () => {
    if (adRewardsUsedThisWeek >= 2) {
      showToast(
        lang === 'ru'
          ? 'Недельный лимит рекламы (2/2) исчерпан'
          : lang === 'uz_cyr'
            ? 'Ҳафталик реклама лимити (2/2) тугади'
            : 'Haftalik reklama limiti (2/2) tugadi',
      );
      return;
    }
    setAdRewardSecondsLeft(3);
    setAdRewardModalOpen(true);
  };

  const handleClaimAdReward = () => {
    if (adRewardSecondsLeft > 0 || adRewardsUsedThisWeek >= 2) return;
    setAdRewardsUsedThisWeek((prev) => prev + 1);
    setFreePostsRemaining((prev) => prev + 1);
    setAdRewardModalOpen(false);
    showToast(
      lang === 'ru'
        ? '+1 бесплатное объявление открыто!'
        : lang === 'uz_cyr'
          ? '+1 та бепул эълон очилди!'
          : '+1 ta bepul e’lon ochildi!',
    );
  };

  const handleAddBranch = () => {
    if (!branchNameInput.trim() || !branchLandmarkInput.trim()) {
      showToast(
        lang === 'ru'
          ? 'Укажите название филиала и ориентир'
          : lang === 'uz_cyr'
            ? 'Филиал номи ва мўлжални киритинг'
            : 'Filial nomi va mo‘ljalni kiriting',
      );
      return;
    }
    const created: BranchItem = {
      id: `br-${Date.now()}`,
      name: branchNameInput.trim(),
      district: branchDistrictInput,
      landmark: branchLandmarkInput.trim(),
      phone: branchPhoneInput.trim() || '+998 90 100 00 00',
    };
    setNewBranches((prev) => [...prev, created]);
    setBranchNameInput('');
    setBranchLandmarkInput('');
  };

  const handleAddPortfolioTag = () => {
    const trimmed = newPortfolioInput.trim();
    if (!trimmed) return;
    setNewPortfolioTags((prev) => (prev.includes(trimmed) ? prev : [...prev, trimmed]));
    setNewPortfolioInput('');
  };

  const handlePublishListing = () => {
    if (vaultFreezeMode) {
      showToast(
        lang === 'ru'
          ? 'Профиль в режиме заморозки (Бизнес-сейф). Снимите блокировку в настройках.'
          : lang === 'uz_cyr'
            ? 'Профил музлатилган (Бизнес-сейф). Созламалардан очинг.'
            : 'Profil muzlatilgan (Biznes-seyf). Sozlamalardan oching.',
      );
      return;
    }

    const titleText = newTitle.trim();
    if (!titleText) {
      showToast(
        lang === 'ru'
          ? 'Введите название услуги, товара или бренда'
          : lang === 'uz_cyr'
            ? 'Хизмат, товар ёки бренд номини киритинг'
            : 'Xizmat, tovar yoki brend nomini kiriting',
      );
      return;
    }

    if (hasUnauthorizedPaymentInjection(`${titleText} ${newSpecialty}`)) {
      showToast(
        lang === 'ru'
          ? 'Безопасность: платежные ссылки и номера карт в объявлении блокируются. Используйте официальный канал.'
          : lang === 'uz_cyr'
            ? 'Хавфсизлик: эълонда бегона тўлов ҳаволаси ва карта рақамлари блокланади.'
            : 'Xavfsizlik: e’londa begona to‘lov havolalari va karta raqamlari bloklanadi.',
      );
      return;
    }

    const matchedBrand = findProtectedBrandMatch(titleText);
    if (matchedBrand && profileTier !== 'brand') {
      showToast(
        lang === 'ru'
          ? `«${matchedBrand}» — защищённый бренд! Пройдите подтверждение бренда.`
          : lang === 'uz_cyr'
            ? `«${matchedBrand}» ҳимояланган бренд! Аввал расмий бренд мақомини тасдиқланг.`
            : `«${matchedBrand}» himoyalangan brend nomi! Avval Asosiy Brend tekshiruvidan o‘ting.`,
      );
      setUpgradeBrandName(matchedBrand);
      openRoleUpgrade('brand');
      return;
    }

    const executePublish = () => {
      if (newVideoUrl) {
        const quota = getVideoQuotaStatus();
        if (!quota.isReady) {
          showToast(
            lang === 'ru'
              ? `Квота видео: ${formatRemainingCountdown(quota.lastPostedAt + quota.cooldownMs, nowTick, lang)}`
              : `Video limiti tugamagan: ${formatRemainingCountdown(quota.lastPostedAt + quota.cooldownMs, nowTick, lang)}`,
          );
          return;
        }
      }
      const hasValidSub =
        activeSubscription &&
        activeSubscription.expiresAt > Date.now() &&
        activeSubscription.postsUsed < activeSubscription.postsAllowance;

      if (addRole === 'ordinary' && !hasValidSub) {
        if (freePostsRemaining <= 0) {
          showToast(
            lang === 'ru'
              ? 'Бесплатные посты закончились. Посмотрите рекламу или выберите тариф.'
              : lang === 'uz_cyr'
                ? 'Бепул эълонлар тугади. Реклама кўринг ёки тариф танланг.'
                : 'Bepul e’lonlar tugadi. Reklama ko‘ring yoki tarif tanlang.',
          );
          return;
        }
        setFreePostsRemaining((prev) => Math.max(0, prev - 1));
      } else if (hasValidSub && activeSubscription) {
        setActiveSubscription((prev) => (prev ? { ...prev, postsUsed: prev.postsUsed + 1 } : null));
      }

      const rawPrice = parseFloat(newPriceInput) || 120000;
      const priceUzs = currency === 'USD' ? Math.round(rawPrice * USD_RATE) : Math.round(rawPrice);
      const id = `user-listing-${Date.now()}`;
      const specText =
        newSpecialty.trim() ||
        (addRole === 'ordinary'
          ? 'Mahalla ichidagi tezkor e’lon va xizmat'
          : addRole === 'seller'
            ? 'Tasdiqlangan mahalliy do‘kon va sotuvchi'
            : 'Ko‘p filialli jamoa va kafolatlangan xizmat');

      const roleList: ActivityRole[] =
        addRole === 'ordinary'
          ? ['retail']
          : newActivityRoles.length > 0
            ? newActivityRoles
            : ['craftsman'];

      const imageByCategory: Record<MainCategoryKey, string> = {
        build: INITIAL_LISTINGS.find((l) => l.category === 'build')?.image || INITIAL_LISTINGS[0].image,
        doors_furniture: INITIAL_LISTINGS.find((l) => l.category === 'doors_furniture')?.image || INITIAL_LISTINGS[0].image,
        masters_services: INITIAL_LISTINGS.find((l) => l.category === 'masters_services')?.image || INITIAL_LISTINGS[0].image,
        electronics: INITIAL_LISTINGS.find((l) => l.category === 'electronics')?.image || 'svg:elektronika',
        auto: INITIAL_LISTINGS.find((l) => l.category === 'auto')?.image || 'svg:avto',
        fashion: INITIAL_LISTINGS.find((l) => l.category === 'fashion')?.image || INITIAL_LISTINGS[0].image,
        food_agro: INITIAL_LISTINGS.find((l) => l.category === 'food_agro')?.image || INITIAL_LISTINGS[0].image,
        home_garden: INITIAL_LISTINGS.find((l) => l.category === 'home_garden')?.image || INITIAL_LISTINGS[0].image,
        health_sport: INITIAL_LISTINGS.find((l) => l.category === 'health_sport')?.image || 'svg:sport',
        b2b_logistics: INITIAL_LISTINGS.find((l) => l.category === 'b2b_logistics')?.image || 'svg:logistika',
      };

      const resolvedPhotos =
        newPhotos.length > 0 ? newPhotos : [imageByCategory[newCategory]];
      const regionLabel =
        UZBEKISTAN_REGIONS.find((r) => r.id === newRegion)?.label.uz_lat || 'Andijon viloyati';

      const newItem: ListingItem = {
        id,
        type: newCategory === 'masters_services' || newCategory === 'doors_furniture' ? 'craft' : 'shop',
        category: newCategory,
        subCategory: newSubCategory,
        activityRoles: roleList,
        featurePerks: addRole === 'ordinary' ? [] : newFeaturePerks,
        branches: addRole === 'brand' ? newBranches : undefined,
        portfolioTags: addRole === 'brand' ? newPortfolioTags : undefined,
        ownerRole: addRole,
        ownerUsername: profileUsername,
        isOwn: true,
        verified: addRole !== 'ordinary' || isVerified,
        name: { uz_lat: titleText, uz_cyr: titleText, ru: titleText },
        specialty: { uz_lat: specText, uz_cyr: specText, ru: specText },
        description: specText,
        region: regionLabel,
        district: { uz_lat: newDistrict, uz_cyr: newDistrict, ru: newDistrict },
        mahalla: {
          uz_lat: newMahalla.trim() || 'Markaz MFY',
          uz_cyr: newMahalla.trim() || 'Марказ МФЙ',
          ru: newMahalla.trim() || 'Центр',
        },
        landmark: {
          uz_lat: newLandmark.trim() || `${newDistrict} markazi`,
          uz_cyr: newLandmark.trim() || `${newDistrict} маркази`,
          ru: newLandmark.trim() || `Центр (${newDistrict})`,
        },
        image: resolvedPhotos[0],
        photos: resolvedPhotos,
        videoUrl: newVideoUrl || undefined,
        videoName: newVideoName || undefined,
        videoDurationSec: newVideoDurationSec || undefined,
        viewsCount: 1,
        likesCount: 0,
        inquiriesCount: 0,
        rating: 5.0,
        experienceYears: addRole === 'ordinary' ? 1 : Math.max(1, newExperienceYears),
        completedJobs: addRole === 'ordinary' ? 1 : Math.max(1, newCompletedJobs),
        startingPrice: priceUzs,
        priceUnit: { uz_lat: 'kelishilgan narxda', uz_cyr: 'келишилган нархда', ru: 'договорная' },
        phone: profileContactPhone || verifiedPhone || '+998 90 330 11 22',
        telegram: (profileContactTelegram || verifiedTelegram || linkedTelegramHandle || 'mahalla_katalogi').replace(/^@+/, ''),
        whatsapp: profileContactPhone || verifiedPhone || '+998 90 330 11 22',
        instagram: 'mahalla_katalogi_uz',
        responseTime:
          profileWorkingStatus === 'available'
            ? { uz_lat: 'Hozir buyurtma oladi', uz_cyr: 'Ҳозир буюртма олади', ru: 'Принимает заказы сейчас' }
            : { uz_lat: 'Hozir band · yozib qoldiring', uz_cyr: 'Ҳозир банд · ёзиб қолдиринг', ru: 'Занят · оставьте сообщение' },
        sampleService: { uz_lat: titleText, uz_cyr: titleText, ru: titleText },
        works: [
          {
            id: `w-${id}-1`,
            listingId: id,
            title: { uz_lat: titleText, uz_cyr: titleText, ru: titleText },
            spec: { uz_lat: specText, uz_cyr: specText, ru: specText },
            priceUzs,
            unit: { uz_lat: 'xizmat / dona', uz_cyr: 'хизмат / дона', ru: 'услуга / шт' },
          },
        ],
      };

      if (newVideoUrl) {
        setVideoPostHistory((prev) => [...prev, Date.now()]);
      }
      setListings((prev) => [newItem, ...prev]);
      setListingViewsMap((prev) => ({ ...prev, [id]: 1 }));
      setNewTitle('');
      setNewSpecialty('');
      setNewLandmark('');
      setNewPhotos([]);
      setNewVideoUrl(null);
      setNewVideoName('');
      setNewVideoDurationSec(0);
      safeStorageRemove('mk_draft_post');
      void idbPut('ephemeral_state', 'draft_post', null);
      setActiveTab('home');
      showToast(
        lang === 'ru'
          ? `Опубликовано в каталоге: ${titleText}`
          : lang === 'uz_cyr'
            ? `Каталогга жойланди: ${titleText}`
            : `Katalogga joylandi: ${titleText}`,
      );
    };

    requireAuth(executePublish);
  };

  const handleClearDeviceCache = async () => {
    setRecentlyViewedIds([]);
    safeStorageRemove('mk_recent_ids');
    setInterestWeights({});
    safeStorageRemove('mk_interest_weights');
    setNewTitle('');
    setNewSpecialty('');
    setNewLandmark('');
    setNewPhotos([]);
    handleClearNewVideo();
    safeStorageRemove('mk_draft_post');
    setSearchQuery('');
    setSearchCategoryFilter('all');
    setSearchSubCategoryFilter('all');
    setMinPriceInput('');
    setMaxPriceInput('');
    setSelectedRoles([]);
    setMinRatingFilter(0);
    setVerifiedOnly(false);
    setAreaFilterOnly(false);
    setVideoOnlyFilter(false);
    setDiscountOnlyFilter(false);
    setSearchSort('recommended');
    safeStorageRemove('mk_search_filters');
    await idbClearStores(['ephemeral_state', 'media_cache']);
    await refreshStorageMetrics();
    showToast(
      lang === 'ru'
        ? 'Локальный кэш и история очищены. Опубликованные посты и профиль сохранены.'
        : lang === 'uz_cyr'
          ? 'Қурилма кеши ва тарих тозаланди. Жойланган эълонлар ва профил сақланиб қолди.'
          : 'Qurilma keshi va tarix tozalandi. Joylangan e’lonlar va profilingiz saqlanib qoldi.',
    );
  };

  const handleTriggerPwaInstall = async () => {
    if (isStandaloneApp) return;
    if (deferredInstallPrompt) {
      try {
        await deferredInstallPrompt.prompt();
        const { outcome } = await deferredInstallPrompt.userChoice;
        if (outcome === 'accepted') {
          setIsStandaloneApp(true);
          setDeferredInstallPrompt(null);
          showToast(
            lang === 'ru'
              ? 'Приложение установлено на устройство!'
              : lang === 'uz_cyr'
                ? 'Илова қурилмангизга ўрнатилди!'
                : 'Ilova qurilmangizga o‘rnatildi!',
          );
          return;
        }
      } catch {
        // Fallback to guided instructions modal
      }
    }
    setInstallGuideTab(isIOSDevice ? 'ios' : /android/i.test(navigator.userAgent) ? 'android' : 'desktop');
    setInstallGuideOpen(true);
  };

  const getDiscountedPlanPrice = (tier: PlanTier) => {
    const base = PLAN_CATALOG[tier].priceUzs;
    return promoApplied ? Math.round(base * 0.76) : base;
  };

  const handleApplyPromoCode = (codeOverride?: string) => {
    const code = (codeOverride ?? promoCodeInput).trim().toUpperCase();
    if (!code) return;
    if (code === 'MAHALLA24') {
      if (!promoApplied) {
        setFreePostsRemaining((n) => n + 1);
      }
      setPromoApplied(true);
      setPromoCodeInput('MAHALLA24');
      showToast(
        lang === 'ru'
          ? 'Промокод MAHALLA24 активирован: скидка 24% и +1 объявление!'
          : lang === 'uz_cyr'
            ? 'MAHALLA24 промокоди ёқилди: 24% чегирма ва +1 бепул эълон!'
            : 'MAHALLA24 promokodi faollashdi: 24% chegirma va +1 bepul e’lon!',
      );
      return;
    }
    showToast(
      lang === 'ru'
        ? 'Попробуйте промокод MAHALLA24 для скидки 24%'
        : lang === 'uz_cyr'
          ? '24% чегирма учун MAHALLA24 кодини киритинг'
          : '24% chegirma uchun MAHALLA24 kodini kiriting',
    );
  };

  const handleActivateOrGiftPlan = () => {
    const planInfo = PLAN_CATALOG[selectedPlan];
    if (planBuyMode === 'gift' && giftRecipient.trim().length < 5) {
      showToast(
        lang === 'ru'
          ? 'Укажите телефон или ID получателя подарка'
          : lang === 'uz_cyr'
            ? 'Совға олувчи телефони ёки ID киритинг'
            : 'Sovg‘a oluvchi telefoni yoki ID kiriting',
      );
      return;
    }

    if (planBuyMode === 'gift' && hasUnauthorizedPaymentInjection(giftNote)) {
      showToast(
        lang === 'ru'
          ? 'В заметке подарка нельзя указывать сторонние ссылки оплаты или карты.'
          : lang === 'uz_cyr'
            ? 'Совға изоҳида бегона тўлов ҳаволаси ёки карта рақами мумкин эмас.'
            : 'Sovg‘a izohida begona to‘lov havolasi yoki karta raqami kiritish mumkin emas.',
      );
      return;
    }

    requireAuth(() => {
      const now = Date.now();
      if (planBuyMode === 'self') {
        setActiveSubscription((prev) => {
          const isExtendable = prev && prev.expiresAt > now;
          const baseEnd = isExtendable ? prev.expiresAt : now;
          return {
            plan: selectedPlan,
            startedAt: isExtendable ? prev.startedAt : now,
            expiresAt: baseEnd + planInfo.durationMs,
            postsAllowance: (isExtendable ? prev.postsAllowance : 0) + planInfo.postsAllowance,
            postsUsed: isExtendable ? prev.postsUsed : 0,
          };
        });
        showToast(
          lang === 'ru'
            ? `Тариф «${planInfo.label[lang]}» активирован!`
            : lang === 'uz_cyr'
              ? `«${planInfo.label[lang]}» тарифи фаоллаштирилди!`
              : `«${planInfo.label[lang]}» tarifi faollashtirildi!`,
        );
      } else {
        const rec: GiftRecord = {
          id: `gift-${Date.now()}`,
          recipient: giftRecipient.trim(),
          plan: selectedPlan,
          sentAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          note: giftNote.trim() || 'Omadli savdo tilayman!',
        };
        setGiftedHistory((prev) => [rec, ...prev]);
        setGiftNote('');
        showToast(
          lang === 'ru'
            ? `Подарок (${planInfo.label[lang]}) отправлен: ${rec.recipient}`
            : lang === 'uz_cyr'
              ? `Совға (${planInfo.label[lang]}) юборилди: ${rec.recipient}`
              : `Sovg‘a (${planInfo.label[lang]}) yuborildi: ${rec.recipient}`,
        );
      }
    });
  };

  const getAdSlotEligibility = useCallback(
    (slotType: AdSlotType): { eligible: boolean; needsVerification?: boolean; reason: LocalizedText } => {
      if (slotType === 'top_banner') {
        return {
          eligible: true,
          reason: AD_SLOT_CATALOG.top_banner.eligibleLabel,
        };
      }
      if (slotType === 'feed_slot') {
        if (profileTier !== 'seller') {
          return {
            eligible: false,
            reason: {
              uz_lat: 'Faqat tasdiqlangan Sotuvchi / Usta uchun (Oddiy va Brend kira olmaydi)',
              uz_cyr: 'Фақат тасдиқланган Сотувчи / Уста учун (Оддий ва Бренд кира олмайди)',
              ru: 'Только для Продавца / Мастера (Обычный и Бренд не допускаются)',
            },
          };
        }
        if (!isVerified) {
          return {
            eligible: false,
            needsVerification: true,
            reason: {
              uz_lat: 'Sotuvchi hisobini telefon/profil orqali tasdiqlang',
              uz_cyr: 'Сотувчи ҳисобини телефон/профил орқали тасдиқланг',
              ru: 'Подтвердите аккаунт продавца по телефону',
            },
          };
        }
        return {
          eligible: true,
          reason: AD_SLOT_CATALOG.feed_slot.eligibleLabel,
        };
      }
      if (profileTier !== 'brand' && profileTier !== 'dealer') {
        return {
          eligible: false,
          reason: {
            uz_lat: 'Faqat tasdiqlangan Brend / Diler uchun (Oddiy va Sotuvchi kira olmaydi)',
            uz_cyr: 'Фақат тасдиқланган Бренд / Дилер учун (Оддий ва Сотувчи кира олмайди)',
            ru: 'Только для Бренда / Дилера (Обычный и Продавец не допускаются)',
          },
        };
      }
      if (!isVerified) {
        return {
          eligible: false,
          needsVerification: true,
          reason: {
            uz_lat: 'Brend / Diler hisobini telefon/hujjat orqali tasdiqlang',
            uz_cyr: 'Бренд / Дилер ҳисобини телефон/ҳужжат орқали тасдиқланг',
            ru: 'Подтвердите аккаунт бренда или дилера',
          },
        };
      }
      return {
        eligible: true,
        reason: AD_SLOT_CATALOG.search_spotlight.eligibleLabel,
      };
    },
    [profileTier, isVerified],
  );

  useEffect(() => {
    if (!getAdSlotEligibility(selectedAdSlotType).eligible) {
      if (profileTier === 'seller' && isVerified) {
        setSelectedAdSlotType('feed_slot');
      } else if ((profileTier === 'brand' || profileTier === 'dealer') && isVerified) {
        setSelectedAdSlotType('search_spotlight');
      } else {
        setSelectedAdSlotType('top_banner');
      }
    }
  }, [profileTier, isVerified, selectedAdSlotType, getAdSlotEligibility]);

  const handleAdSlotBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const res = await compressImageToWebp(file, {
      maxWidth: 1200,
      maxHeight: 720,
      quality: 0.82,
      targetBytes: 180 * 1024,
    });
    setAdSlotBannerUrl((prev) => {
      if (prev && prev.startsWith('blob:')) URL.revokeObjectURL(prev);
      return res.url;
    });
    setAdSlotMediaType('image');
    setAdSlotVideoError(null);
    showToast(
      lang === 'ru'
        ? `Баннер готов (${res.formatLabel} · ${res.sizeKb} KB)`
        : lang === 'uz_cyr'
          ? `Баннер тайёр (${res.formatLabel} · ${res.sizeKb} KB)`
          : `Banner tayyor (${res.formatLabel} · ${res.sizeKb} KB)`,
    );
  };

  const handleAdSlotVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      const msg =
        lang === 'ru'
          ? 'Размер короткого видеорекламы не должен превышать 15 МБ'
          : lang === 'uz_cyr'
            ? 'Қисқа видео реклама ҳажми 15 MB дан ошмаслиги керак'
            : 'Qisqa video reklama hajmi 15 MB dan oshmasligi kerak';
      setAdSlotVideoError(msg);
      showToast(msg);
      return;
    }
    const objUrl = URL.createObjectURL(file);
    const probe = document.createElement('video');
    probe.preload = 'metadata';
    probe.onloadedmetadata = () => {
      const rawDur = Number.isFinite(probe.duration) ? probe.duration : 0;
      const rounded = Math.round(rawDur);
      if (rawDur < 4.5 || rawDur > 7.5) {
        URL.revokeObjectURL(objUrl);
        const msg =
          lang === 'ru'
            ? `Видео должно длиться 5–7 секунд (ваше: ${rounded || rawDur.toFixed(1)}с)`
            : lang === 'uz_cyr'
              ? `Видео реклама давомийлиги 5–7 сония бўлиши керак (сизники: ${rounded || rawDur.toFixed(1)}с)`
              : `Video reklama davomiyligi 5–7 soniya bo‘lishi kerak (sizniki: ${rounded || rawDur.toFixed(1)}s)`;
        setAdSlotVideoError(msg);
        showToast(msg);
        return;
      }
      setAdSlotVideoError(null);
      setAdSlotVideoUrl((prev) => {
        if (prev && prev.startsWith('blob:')) URL.revokeObjectURL(prev);
        return objUrl;
      });
      setAdSlotVideoName(file.name);
      setAdSlotVideoDurationSec(Math.min(7, Math.max(5, rounded || 6)));
      setAdSlotMediaType('video');
      showToast(
        lang === 'ru'
          ? `Видеореклама (${Math.min(7, Math.max(5, rounded))}с) готова`
          : lang === 'uz_cyr'
            ? `Видео реклама (${Math.min(7, Math.max(5, rounded))}с) тайёр`
            : `Video reklama (${Math.min(7, Math.max(5, rounded))}s) tayyor!`,
      );
    };
    probe.onerror = () => {
      URL.revokeObjectURL(objUrl);
      const msg =
        lang === 'ru'
          ? 'Не удалось прочитать видеофайл. Используйте MP4 или WebM.'
          : 'Video faylni o‘qib bo‘lmadi. MP4 yoki WebM yuklang.';
      setAdSlotVideoError(msg);
      showToast(msg);
    };
    probe.src = objUrl;
  };

  const handleClearAdSlotMedia = () => {
    if (adSlotBannerUrl && adSlotBannerUrl.startsWith('blob:')) URL.revokeObjectURL(adSlotBannerUrl);
    if (adSlotVideoUrl && adSlotVideoUrl.startsWith('blob:')) URL.revokeObjectURL(adSlotVideoUrl);
    setAdSlotBannerUrl(null);
    setAdSlotVideoUrl(null);
    setAdSlotVideoName('');
    setAdSlotVideoDurationSec(0);
    setAdSlotVideoError(null);
  };

  const handleBookAdSlot = () => {
    const meta = AD_SLOT_CATALOG[selectedAdSlotType];
    const elig = getAdSlotEligibility(selectedAdSlotType);
    if (!elig.eligible) {
      showToast(
        lang === 'ru'
          ? `Доступно только: ${elig.reason.ru}`
          : lang === 'uz_cyr'
            ? `Фақат мос мақом учун: ${elig.reason.uz_cyr}`
            : `Faqat mos maqom uchun: ${elig.reason.uz_lat}`,
      );
      return;
    }

    const activeInSlot = bookedAdSlots.filter(
      (b) => b.slotType === selectedAdSlotType && b.expiresAt > nowTick,
    ).length;
    const remainingSlots = Math.max(0, meta.capacity - meta.initiallyOccupied - activeInSlot);

    if (remainingSlots <= 0) {
      showToast(
        lang === 'ru'
          ? 'Свободных мест в этом слоте сейчас нет'
          : lang === 'uz_cyr'
            ? 'Ушбу жойда ҳозирча бўш ўрин йўқ'
            : 'Ushbu joyda hozircha bo‘sh o‘rin yo‘q',
      );
      return;
    }

    if (adSlotMediaType === 'video' && !adSlotVideoUrl) {
      showToast(
        lang === 'ru'
          ? 'Загрузите короткое видео (5–7с) или переключитесь на фото-баннер'
          : '5–7 soniyalik video yuklang yoki rasm-bannerga o‘ting',
      );
      return;
    }

    requireAuth(() => {
      const now = Date.now();
      const durMs =
        selectedAdSlotDuration === '1d'
          ? 24 * 60 * 60 * 1000
          : selectedAdSlotDuration === '3d'
            ? 3 * 24 * 60 * 60 * 1000
            : 30 * 24 * 60 * 60 * 1000;
      const bName = adSlotBusinessName.trim() || newTitle.trim() || profileDisplayName || 'Mening Mahalla Do‘konim';
      const advName = adSlotAdvertiserName.trim() || profileDisplayName;
      const rawHandle = (adSlotUsername.trim() || profileUsername || '@mahalla_mehmoni').replace(/^@?/, '@');
      if (hasUnauthorizedPaymentInjection(bName) || hasUnauthorizedPaymentInjection(advName)) {
        showToast(
          lang === 'ru'
            ? 'В тексте рекламы запрещены платежные ссылки и номера карт.'
            : lang === 'uz_cyr'
              ? 'Реклама матнида тўлов ҳаволаси ёки карта рақами мумкин эмас.'
              : 'Reklama matnida to‘lov havolasi yoki karta raqami kiritish taqiqlangan.',
        );
        return;
      }
      const ownMatch = listings.find((l) => !INITIAL_LISTINGS.some((init) => init.id === l.id));
      setBookedAdSlots((prev) => [
        {
          id: `slot-${Date.now()}`,
          slotType: selectedAdSlotType,
          duration: selectedAdSlotDuration,
          businessName: bName,
          advertiserName: advName,
          advertiserHandle: rawHandle,
          mediaType: adSlotMediaType,
          bannerImageUrl: adSlotBannerUrl || undefined,
          videoUrl: adSlotMediaType === 'video' ? adSlotVideoUrl || undefined : undefined,
          videoDurationSec: adSlotMediaType === 'video' ? adSlotVideoDurationSec || 6 : undefined,
          linkedListingId: ownMatch?.id,
          bookedAt: now,
          expiresAt: now + durMs,
        },
        ...prev,
      ]);
      setAdSlotBusinessName('');
      setAdSlotVideoError(null);
      setActiveTab('home');
      showToast(
        lang === 'ru'
          ? `24/7 реклама «${meta.title[lang]}» опубликована!`
          : lang === 'uz_cyr'
            ? `24/7 реклама «${meta.title[lang]}» жойлаштирилди!`
            : `24/7 reklama «${meta.title[lang]}» joylashtirildi!`,
      );
    });
  };

  const handleSubmitIdentityRecovery = () => {
    if (recoveryOldPhone.trim().length < 7 || recoveryNewPhone.trim().length < 7 || !recoveryClue.trim()) {
      showToast(
        lang === 'ru'
          ? 'Заполните старый/новый номер и признаки активности'
          : lang === 'uz_cyr'
            ? 'Эски/янги рақам ва фаоллик белгиларини тўлдиринг'
            : 'Eski/yangi raqam va faollik belgilarini to‘ldiring',
      );
      return;
    }
    const req: IdentityRecoveryRequest = {
      id: `REC-${Math.floor(1000 + Math.random() * 9000)}`,
      oldPhone: recoveryOldPhone.trim(),
      newPhone: recoveryNewPhone.trim(),
      activityClue: recoveryClue.trim(),
      proofType: recoveryProofType,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setIdentityRequests((prev) => [req, ...prev]);
    setRecoveryClue('');
    setIdentityModalOpen(false);
    showToast(
      lang === 'ru'
        ? `Заявка на восстановление #${req.id} принята`
        : lang === 'uz_cyr'
          ? `Тиклаш сўрови #${req.id} қабул қилинди`
          : `Tiklash so‘rovi #${req.id} qabul qilindi`,
    );
  };

  const handleSubmitSupportTicket = () => {
    if (!supportSubject.trim() || !supportMessage.trim()) {
      showToast(
        lang === 'ru'
          ? 'Введите тему и текст обращения'
          : lang === 'uz_cyr'
            ? 'Мавзу ва мурожаат матнини киритинг'
            : 'Mavzu va murojaat matnini kiriting',
      );
      return;
    }
    const id = `SUP-${Math.floor(1000 + Math.random() * 9000)}`;
    const ticket: SupportTicket = {
      id,
      category: supportCategory,
      subject: supportSubject.trim(),
      message: supportMessage.trim(),
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'open',
    };
    setSupportTickets((prev) => [ticket, ...prev]);
    setSupportSubject('');
    setSupportMessage('');
    showToast(
      lang === 'ru'
        ? `Обращение #${id} отправлено в 24/7 поддержку`
        : lang === 'uz_cyr'
          ? `#${id} мурожаат 24/7 хизматга юборилди`
          : `#${id} murojaat 24/7 xizmatga yuborildi`,
    );
    window.setTimeout(() => {
      setSupportTickets((prev) =>
        prev.map((t) =>
          t.id === id
            ? {
                ...t,
                status: 'answered',
                reply:
                  lang === 'ru'
                    ? 'Оператор 24/7: Ваша заявка принята в работу, свяжемся по телефону/Telegram.'
                    : lang === 'uz_cyr'
                      ? '24/7 оператор: Сўровингиз қабул қилинди, тез орада боғланамиз.'
                      : '24/7 operator: So‘rovingiz qabul qilindi, tez orada bog‘lanamiz.',
              }
            : t,
        ),
      );
    }, 900);
  };

  const selectLanguageInitial = (chosen: Lang) => {
    setLang(chosen);
    setHasPickedLang(true);
    safeStorageSet('mk_lang_selected', '1');
  };

  const openPaymentDrawer = (mode: 'plan' | 'donate') => {
    setPaymentMode(mode);
    setPaymentDrawerOpen(true);
  };

  const handleConfirmOfficialPayment = () => {
    if (paymentMode === 'plan') {
      setPaymentDrawerOpen(false);
      handleActivateOrGiftPlan();
      return;
    }
    setDonationHistoryCount((n) => n + 1);
    setPaymentDrawerOpen(false);
    pushNotification(
      'role',
      {
        uz_lat: `Rahmat! Donat qabul qilindi (${formatMoney(donationAmountUzs, currency, lang)})`,
        uz_cyr: `Раҳмат! Донат қабул қилинди (${formatMoney(donationAmountUzs, currency, lang)})`,
        ru: `Спасибо! Донат подтверждён (${formatMoney(donationAmountUzs, currency, lang)})`,
      },
      {
        uz_lat: `Rasmiy kanal: ${OFFICIAL_PLATFORM_PAYMENT.recipientName} (${OFFICIAL_PLATFORM_PAYMENT.ownerCardMask}).`,
        uz_cyr: `Расмий канал: ${OFFICIAL_PLATFORM_PAYMENT.recipientName} (${OFFICIAL_PLATFORM_PAYMENT.ownerCardMask}).`,
        ru: `Официальный канал: ${OFFICIAL_PLATFORM_PAYMENT.recipientName} (${OFFICIAL_PLATFORM_PAYMENT.ownerCardMask}).`,
      },
    );
    showToast(
      lang === 'ru'
        ? 'Спасибо за поддержку проекта Mahalla Katalogi!'
        : lang === 'uz_cyr'
          ? 'Маҳалла Каталоги лойиҳасини қўллаб-қувватлаганингиз учун раҳмат!'
          : 'Mahalla Katalogi loyihasini qo‘llab-quvvatlaganingiz uchun rahmat!',
    );
  };

  const handleUnlockPin = () => {
    const clean = pinEntryInput.trim().toUpperCase();
    if (!clean) return;
    if (clean === secretPinCode) {
      playSound('follow');
      setPinSessionUnlocked(true);
      setPinEntryInput('');
      showToast(
        lang === 'ru'
          ? 'Доступ к защищённым настройкам открыт'
          : lang === 'uz_cyr'
            ? 'Ҳимояланган созламалар очилди'
            : 'Himoyalangan sozlamalar ochildi',
      );
      return;
    }
    showToast(
      lang === 'ru'
        ? 'Неверный PIN-код'
        : lang === 'uz_cyr'
          ? 'PIN коди нотўғри'
          : 'PIN kodi noto‘g‘ri',
    );
  };

  const handleSaveSecretPin = () => {
    const digits = newPinInput.replace(/\D/g, '');
    if (digits.length < 4 || digits.length > 6) {
      showToast(
        lang === 'ru'
          ? 'Введите PIN из 4–6 цифр'
          : lang === 'uz_cyr'
            ? '4–6 хонали рақамли PIN киритинг'
            : '4–6 xonali raqamli PIN kod kiriting',
      );
      return;
    }
    setSecretPinCode(digits);
    setSecretPinEnabled(true);
    setPinSessionUnlocked(true);
    setNewPinInput('');
    playSound('follow');
    showToast(
      lang === 'ru'
        ? 'Секретный PIN сохранён и включён'
        : lang === 'uz_cyr'
          ? 'Махфий PIN сақланди ва ёқилди'
          : 'Maxfiy PIN kod saqlandi va yoqildi',
    );
  };

  const toggleSave = (id: string) => {
    const target = listings.find((l) => l.id === id);
    const alreadySaved = savedIds.includes(id);
    if (!alreadySaved) {
      playSound('pop');
      if (target) recordInterest(target.category, 6, target.subCategory);
    }
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      showToast(exists ? UI_TEXT.cardActions.removedToast[lang] : UI_TEXT.cardActions.savedToast[lang]);
      return next;
    });
  };

  const addWorkToCart = useCallback(
    (
      itemId: string,
      listingId: string,
      title: LocalizedText,
      providerName: LocalizedText,
      priceUzs: number,
      unit: LocalizedText,
      originalPriceUzs?: number,
    ) => {
      const target = listings.find((l) => l.id === listingId);
      if (target) {
        recordInterest(target.category, 7, target.subCategory);
      }
      const fallbackOrig =
        originalPriceUzs ??
        (target?.priceDropped && target.previousPriceUzs && target.previousPriceUzs > priceUzs
          ? target.previousPriceUzs
          : undefined);

      setCart((prev) => {
        const found = prev.find((c) => c.itemId === itemId);
        if (found) {
          return prev.map((c) => (c.itemId === itemId ? { ...c, quantity: c.quantity + 1 } : c));
        }
        return [
          ...prev,
          {
            itemId,
            listingId,
            title,
            providerName,
            priceUzs,
            originalPriceUzs: fallbackOrig,
            unit,
            quantity: 1,
          },
        ];
      });
      setCartSelectedIds((prev) => (prev.includes(itemId) ? prev : [...prev, itemId]));
      playSound('pop');
      const addedMsg =
        lang === 'ru'
          ? `Добавлено в заказ: ${title[lang]}`
          : lang === 'uz_cyr'
            ? `Саватга қўшилди: ${title[lang]}`
            : `Savatga qo‘shildi: ${title[lang]}`;
      showToast(addedMsg);
    },
    [listings, lang, playSound],
  );

  const toggleCartItemSelected = useCallback((itemId: string) => {
    setCartSelectedIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId],
    );
  }, []);

  const toggleSellerGroupSelected = useCallback((itemIds: string[]) => {
    setCartSelectedIds((prev) => {
      const allSelected = itemIds.every((id) => prev.includes(id));
      if (allSelected) {
        return prev.filter((id) => !itemIds.includes(id));
      }
      const next = new Set(prev);
      itemIds.forEach((id) => next.add(id));
      return Array.from(next);
    });
  }, []);

  const toggleCompareEntry = (entry: CompareEntry) => {
    setCompareList((prev) => {
      const exists = prev.some((c) => c.id === entry.id);
      if (exists) {
        showToast(
          lang === 'ru'
            ? 'Убрано из сравнения'
            : lang === 'uz_cyr'
              ? 'Таққослашдан олиб ташланди'
              : 'Taqqoslashdan olib tashlandi',
        );
        return prev.filter((c) => c.id !== entry.id);
      }
      if (prev.length >= 5) {
        showToast(
          lang === 'ru'
            ? 'Максимум 5 позиций для сравнения'
            : lang === 'uz_cyr'
              ? 'Таққослаш учун кўпи билан 5 та'
              : 'Taqqoslash uchun ko‘pi bilan 5 ta',
        );
        return prev;
      }
      showToast(
        lang === 'ru'
          ? 'Добавлено к сравнению'
          : lang === 'uz_cyr'
            ? 'Таққослашга қўшилди'
            : 'Taqqoslashga qo‘shildi',
      );
      return [...prev, entry];
    });
  };

  const quickFillCompareSamples = () => {
    const sampleItems = listings.slice(0, 3).map((item): CompareEntry => {
      const firstWork = item.works?.[0];
      return {
        id: firstWork?.id || `cmp-${item.id}`,
        isExternal: false,
        listingId: item.id,
        title: firstWork?.title || item.name,
        providerName: item.name,
        priceUzs: firstWork?.priceUzs ?? item.startingPrice,
        rating: item.rating,
        roleLabel: ROLE_LABELS[item.activityRoles[0]],
        locationOrSource: item.district,
        experienceYears: item.experienceYears,
        completedJobs: item.completedJobs,
        unit: firstWork?.unit || item.priceUnit,
      };
    });
    setCompareList(sampleItems);
    setCompareOpen(true);
    showToast(
      lang === 'ru'
        ? 'Добавлены 3 примера для сравнения'
        : lang === 'uz_cyr'
          ? 'Таққослаш учун 3 та намуна қўшилди'
          : 'Taqqoslash uchun 3 ta namuna qo‘shildi',
    );
  };

  const handleSelectAreaZone = (zone: AreaZonePreset) => {
    setAreaZoneId(zone.id);
    setAreaCustomText(zone.label[lang]);
    setAreaRadiusKm(zone.radiusKm);
    setAreaGeoSource('preset');
    setProfileDistrict(zone.shortLabel[lang]);
    setGeoStatusNote(null);
    showToast(
      lang === 'ru'
        ? `Выбрана общая зона: ${zone.shortLabel[lang]} (~${zone.radiusKm} км)`
        : `Hudud tanlandi: ${zone.shortLabel[lang]} (~${zone.radiusKm} km)`,
    );
  };

  const handleSaveManualArea = () => {
    const cleaned = areaCustomText.trim();
    if (cleaned.length < 2) {
      showToast(
        lang === 'ru'
          ? 'Введите название района или махалли'
          : 'Tuman yoki mahalla nomini kiriting',
      );
      return;
    }
    if (hasUnauthorizedPaymentInjection(cleaned)) {
      showToast(
        lang === 'ru'
          ? 'В названии района запрещены ссылки или номера карт.'
          : 'Hudud nomiga karta yoki tashqi havola yozish taqiqlanadi.',
      );
      return;
    }
    const lower = cleaned.toLowerCase();
    const matchedZone =
      AREA_ZONES.find(
        (z) =>
          z.shortLabel.uz_lat.toLowerCase().includes(lower) ||
          z.matchTokens.some((tok) => lower.includes(tok)),
      ) || activeAreaZone;
    setAreaZoneId(matchedZone.id);
    setAreaCustomText(cleaned);
    setAreaRadiusKm(matchedZone.radiusKm);
    setAreaGeoSource('manual');
    setProfileDistrict(cleaned);
    setGeoStatusNote(null);
    showToast(
      lang === 'ru'
        ? `Приблизительная зона сохранена: ${cleaned}`
        : `Taxminiy hudud saqlandi: ${cleaned}`,
    );
  };

  const handleDetectGeolocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoStatusNote(
        lang === 'ru'
          ? 'Геолокация недоступна в браузере — выберите зону вручную ниже.'
          : 'Brauzerda geolokatsiya mavjud emas — quyidan hududni qo‘lda tanlang.',
      );
      return;
    }
    setGeoLoading(true);
    setGeoStatusNote(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoLoading(false);
        const { latitude, longitude } = pos.coords;
        let closest = AREA_ZONES[0];
        let bestDist = Infinity;
        for (const z of AREA_ZONES) {
          const d = Math.hypot(latitude - z.latApprox, longitude - z.lngApprox);
          if (d < bestDist) {
            bestDist = d;
            closest = z;
          }
        }
        setAreaZoneId(closest.id);
        setAreaCustomText(`${closest.shortLabel[lang]} (${lang === 'ru' ? 'автозона' : 'yaqin hudud'})`);
        setAreaRadiusKm(closest.radiusKm);
        setAreaGeoSource('geo');
        setProfileDistrict(closest.shortLabel[lang]);
        setGeoStatusNote(
          lang === 'ru'
            ? `Определена только общая зона (~${closest.radiusKm} км): ${closest.shortLabel[lang]}. Точный адрес скрыт.`
            : `Faqat umumiy hudud aniqlandi (~${closest.radiusKm} km): ${closest.shortLabel[lang]}. Aniq uy manzili saqlanmaydi.`,
        );
      },
      () => {
        setGeoLoading(false);
        setGeoStatusNote(
          lang === 'ru'
            ? 'Доступ к геолокации отклонён. Пожалуйста, выберите зону из списка или введите район вручную.'
            : 'Geolokatsiyaga ruxsat berilmadi. Iltimos, ro‘yxatdan tanlang yoki hududni qo‘lda kiriting.',
        );
      },
      { enableHighAccuracy: false, timeout: 6000, maximumAge: 120000 },
    );
  };

  const openChatThread = useCallback(
    (listingId: string) => {
      setActiveChatId(listingId);
      setMobileChatView('thread');
      setUnreadChatCounts((prev) => {
        if (!prev[listingId]) return prev;
        const next = { ...prev };
        delete next[listingId];
        return next;
      });
      const listing = listings.find((l) => l.id === listingId);
      if (listing) {
        setChatThreads((prev) => {
          if (prev[listingId]) return prev;
          const greeting =
            lang === 'ru'
              ? `Здравствуйте! Вы открыли чат с «${listing.name[lang]}». Напишите вопрос или отправьте предзаказ из корзины.`
              : lang === 'uz_cyr'
                ? `Ассалому алайкум! «${listing.name[lang]}» билан чат очилди. Саволингиз ёки саватдан буюртма юборинг.`
                : `Assalomu alaykum! «${listing.name[lang]}» bilan chat ochildi. Savolingiz yoki savatdan buyurtma yuboring.`;
          return {
            ...prev,
            [listingId]: [{ id: `init-${listingId}`, sender: 'provider', text: greeting, time: 'Hozir' }],
          };
        });
      }
    },
    [listings, lang],
  );

  const togglePinChat = useCallback((listingId: string) => {
    setPinnedChatIds((prev) => {
      const exists = prev.includes(listingId);
      showToast(
        exists
          ? lang === 'ru'
            ? 'Чат откреплён'
            : lang === 'uz_cyr'
              ? 'Суҳбат қадалишдан олинди'
              : 'Suhbat qadalishdan olindi'
          : lang === 'ru'
            ? 'Чат закреплён наверху'
            : lang === 'uz_cyr'
              ? 'Суҳбат юқорига қадалди'
              : 'Suhbat yuqoriga qadaldi',
      );
      return exists ? prev.filter((id) => id !== listingId) : [listingId, ...prev];
    });
  }, [lang]);

  const jumpToChat = useCallback(
    (listing: ListingItem) => {
      recordViewed(listing.id);
      incrementListingView(listing.id);
      incrementListingInquiry(listing.id);
      recordInterest(listing.category, 7, listing.subCategory);
      openChatThread(listing.id);
      setContactListing(null);
      setChatSubTab('chats');
      setActiveTab('chat');
    },
    [openChatThread],
  );

  const sendSellerPreOrderToChat = useCallback(
    (targetListingId: string, itemsToSend: CartItem[]) => {
      if (itemsToSend.length === 0) return;
      requireAuth(() => {
        const targetListing = listings.find((l) => l.id === targetListingId) || listings[0];
        if (!targetListing) return;
        incrementListingInquiry(targetListing.id);
        const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const orderCode = `MK-${Math.floor(1000 + Math.random() * 9000)}`;
        const totalUzs = itemsToSend.reduce((sum, item) => sum + item.priceUzs * item.quantity, 0);

        const summary: PreOrderSummary = {
          orderCode,
          items: itemsToSend.map((c) => ({ ...c })),
          totalUzs,
          status: 'pending',
          createdAt: nowTime,
        };

        const msgId = `po-${Date.now()}`;
        const introText =
          lang === 'ru'
            ? `Предзаказ #${orderCode} отправлен продавцу:`
            : lang === 'uz_cyr'
              ? `Олдиндан буюртма #${orderCode} сотувчига юборилди:`
              : `Oldindan buyurtma #${orderCode} sotuvchiga yuborildi:`;

        setActiveChatId(targetListing.id);
        setMobileChatView('thread');
        setChatSubTab('chats');
        setUnreadChatCounts((prev) => {
          if (!prev[targetListing.id]) return prev;
          const next = { ...prev };
          delete next[targetListing.id];
          return next;
        });
        setChatThreads((prev) => ({
          ...prev,
          [targetListing.id]: [
            ...(prev[targetListing.id] || []),
            { id: msgId, sender: 'user', text: introText, time: nowTime, preOrder: summary },
          ],
        }));
        playSound('message');

        window.setTimeout(() => {
          const reply =
            lang === 'ru'
              ? `Заказ #${orderCode} получен! Подскажите удобный ориентир и время доставки/визита.`
              : lang === 'uz_cyr'
                ? `Буюртма #${orderCode} қабул қилинди! Қулай мўлжал ва вақтни ёзинг.`
                : `Buyurtma #${orderCode} qabul qilindi! Qulay mo‘ljal va vaqtni yozing.`;
          setChatThreads((prev) => ({
            ...prev,
            [targetListing.id]: [
              ...(prev[targetListing.id] || []),
              { id: `po-r-${Date.now()}`, sender: 'provider', text: reply, time: nowTime },
            ],
          }));
          playSound('message');
        }, 550);

        showToast(
          lang === 'ru'
            ? `Предзаказ #${orderCode} отправлен в чат`
            : lang === 'uz_cyr'
              ? `#${orderCode} буюртма чатга юборилди`
              : `#${orderCode} buyurtma chatga yuborildi`,
        );
      });
    },
    [listings, lang, playSound],
  );

  const sendPreOrderToChat = useCallback(() => {
    const chosen = cart.filter((c) => cartSelectedIds.includes(c.itemId));
    const list = chosen.length > 0 ? chosen : cart;
    if (list.length === 0) return;
    const primaryListingId = list[0].listingId;
    const groupedForPrimary = list.filter((c) => c.listingId === primaryListingId);
    sendSellerPreOrderToChat(primaryListingId, groupedForPrimary);
  }, [cart, cartSelectedIds, sendSellerPreOrderToChat]);

  const updateOrderStatusInChat = useCallback(
    (threadId: string, msgId: string, nextStatus: OrderStatus) => {
      setChatThreads((prev) => ({
        ...prev,
        [threadId]: (prev[threadId] || []).map((m) =>
          m.id === msgId && m.preOrder ? { ...m, preOrder: { ...m.preOrder, status: nextStatus } } : m,
        ),
      }));
      showToast(`${ORDER_STATUS_LABELS[nextStatus][lang]}`);
    },
    [lang],
  );

  const sendChatText = useCallback(
    (textToSend: string) => {
      const trimmed = textToSend.trim();
      if (!trimmed) return;
      const msgId = `u-${Date.now()}`;
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const targetId = activeChatId;
      setChatThreads((prev) => ({
        ...prev,
        [targetId]: [...(prev[targetId] || []), { id: msgId, sender: 'user', text: trimmed, time: nowTime }],
      }));
      setChatInput('');
      playSound('pop');

      window.setTimeout(() => {
        const lower = trimmed.toLowerCase();
        let replyText =
          lang === 'ru'
            ? 'Принято! Уточним детали и сразу ответим.'
            : lang === 'uz_cyr'
              ? 'Қабул қилинди! Тафсилотларни кўриб дарҳол жавоб берамиз.'
              : 'Qabul qilindi! Tafsilotlarni ko‘rib darhol javob beramiz.';

        if (lower.includes('narx') || lower.includes('цена') || lower.includes('нарх')) {
          replyText =
            lang === 'ru'
              ? 'При заказе через Mahalla Katalogi делаем скидку 5% для жителей махалли.'
              : lang === 'uz_cyr'
                ? 'Маҳалла Каталоги орқали буюртмага 5% чегирма қилиб берамиз.'
                : 'Mahalla Katalogi orqali buyurtmaga mahalla ahli uchun 5% chegirma qilib beramiz.';
        } else if (lower.includes('manzil') || lower.includes('адрес') || lower.includes('манзил')) {
          const l = listings.find((x) => x.id === targetId);
          if (l) replyText = `${l.district[lang]}, ${l.mahalla[lang]} — ${l.landmark[lang]}`;
        } else if (lower.includes('yetkaz') || lower.includes('достав') || lower.includes('етказ')) {
          replyText =
            lang === 'ru'
              ? 'Да, по Булокбоши и Андижану доставка в день согласования.'
              : lang === 'uz_cyr'
                ? 'Ҳа, Булоқбоши ва Андижон бўйлаб келишилган куни етказиб берамиз.'
                : 'Ha, Buloqboshi va Andijon bo‘ylab kelishilgan kuni yetkazib beramiz.';
        } else if (lower.includes('tasdiq') || lower.includes('подтвер') || lower.includes('тасдиқ')) {
          replyText =
            lang === 'ru'
              ? 'Отлично, заказ подтвержден! Статус можно переключить на «Согласовано».'
              : lang === 'uz_cyr'
                ? 'Раҳмат, буюртма тасдиқланди! Ҳолатини «Келишилди» деб белгилашингиз мумкин.'
                : 'Rahmat, buyurtma tasdiqlandi! Holatini «Kelishildi» deb belgilashingiz mumkin.';
        }

        setChatThreads((prev) => ({
          ...prev,
          [targetId]: [
            ...(prev[targetId] || []),
            { id: `p-${Date.now()}`, sender: 'provider', text: replyText, time: nowTime },
          ],
        }));
        playSound('message');
      }, 550);
    },
    [activeChatId, lang, listings, playSound],
  );

  const handleCopyText = (value: string, customLabel?: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    showToast(`${customLabel || UI_TEXT.contactModal.copied[lang]}: ${value}`);
  };

  const handleCopyPhone = (phone: string) => handleCopyText(phone);

  const handleShareListing = (item: ListingItem) => {
    const shareText = `${item.name[lang]} — ${item.specialty[lang]} (${item.district[lang]}, ${item.phone})`;
    if (navigator.share) {
      navigator.share({ title: item.name[lang], text: shareText }).catch(() => {
        handleCopyText(shareText, lang === 'ru' ? 'Скопировано для отправки' : 'Ulashish uchun nusxalandi');
      });
      return;
    }
    handleCopyText(shareText, lang === 'ru' ? 'Скопировано для отправки' : 'Ulashish uchun nusxalandi');
  };

  // AI Assistant Query Resolver
  const handleAiAsk = (promptText: string) => {
    const q = promptText.trim();
    if (!q) return;
    const userMsg: AiMessage = { id: `ai-u-${Date.now()}`, sender: 'user', text: q };
    setAiMessages((prev) => [...prev, userMsg]);
    setAiInput('');

    const lower = q.toLowerCase();
    // Parse budget if numbers exist
    let budgetUzs: number | null = null;
    const numMatch = lower.replace(/\s+/g, '').match(/(\d+(?:[.,]\d+)?)/);
    if (numMatch) {
      let val = parseFloat(numMatch[1].replace(',', '.'));
      if (lower.includes('$') || lower.includes('usd') || lower.includes('dollar')) {
        budgetUzs = val * USD_RATE;
      } else if (lower.includes('mln') || lower.includes('million') || lower.includes('млн')) {
        budgetUzs = val * 1_000_000;
      } else if (val < 1000 && (lower.includes('ming') || lower.includes('тыс'))) {
        budgetUzs = val * 1000;
      } else if (val < 2000) {
        budgetUzs = val * USD_RATE;
      } else {
        budgetUzs = val;
      }
    }

    let matched = listings.filter((item) => {
      const hay = `${item.name.uz_lat} ${item.specialty.uz_lat} ${item.district.uz_lat} ${item.works
        .map((w) => w.title.uz_lat)
        .join(' ')}`.toLowerCase();
      const kwHit =
        ((lower.includes('eshik') || lower.includes('yog') || lower.includes('двер')) && item.id === 'usta-bahromjon') ||
        ((lower.includes('bog') || lower.includes('sug') || lower.includes('сад') || lower.includes('полив')) && item.id === 'vodiy-bog-dokon') ||
        ((lower.includes('darvoza') || lower.includes('temir') || lower.includes('ворот')) && item.id === 'usta-sardor-temir') ||
        ((lower.includes('somsa') || lower.includes('non') || lower.includes('самс')) && item.id === 'buloqboshi-tandir') ||
        ((lower.includes('santex') || lower.includes('kotel') || lower.includes('isit') || lower.includes('котл')) && item.id === 'usta-jasur-santexnik') ||
        ((lower.includes('atlas') || lower.includes('mato') || lower.includes('ткан')) && item.id === 'andijon-atlas-atelier') ||
        ((lower.includes('mebel') || lower.includes('shkaf') || lower.includes('мебел')) && item.id === 'asaka-mebel-brend') ||
        ((lower.includes('elektr') || lower.includes('montaj') || lower.includes('электр')) && item.id === 'buloqboshi-elektr-usta') ||
        ((lower.includes('pichoq') || lower.includes('idish') || lower.includes('нож')) && item.id === 'shahrixon-pichoq-ustaxona') ||
        ((lower.includes('avto') || lower.includes('shina') || lower.includes('авто') || lower.includes('шин')) && item.id === 'andijon-avto-deteyling') ||
        ((lower.includes('telefon') || lower.includes('texnika') || lower.includes('konditsioner') || lower.includes('телеф')) && item.id === 'andijon-smart-texnika') ||
        ((lower.includes('sport') || lower.includes('asal') || lower.includes('dorixona') || lower.includes('спорт')) && item.id === 'vodiy-sport-shifo') ||
        ((lower.includes('stanok') || lower.includes('yuk') || lower.includes('logistika') || lower.includes('станок')) && item.id === 'vodiy-stanok-logistika') ||
        (lower.includes('buloq') && item.district.uz_lat.includes('Buloqboshi')) ||
        (lower.includes('andijon') && item.district.uz_lat.includes('Andijon')) ||
        hay.includes(lower);
      const budgetHit = budgetUzs === null || item.startingPrice <= budgetUzs;
      const hasTopicKw =
        lower.includes('eshik') ||
        lower.includes('bog') ||
        lower.includes('darvoza') ||
        lower.includes('somsa') ||
        lower.includes('santex') ||
        lower.includes('atlas') ||
        lower.includes('mebel') ||
        lower.includes('elektr') ||
        lower.includes('pichoq') ||
        lower.includes('avto') ||
        lower.includes('telefon') ||
        lower.includes('sport') ||
        lower.includes('stanok') ||
        lower.includes('logistika');
      return (kwHit || !hasTopicKw) && budgetHit;
    });

    if (matched.length === 0 && budgetUzs !== null) {
      matched = listings.filter((l) => l.startingPrice <= budgetUzs!);
    }
    if (matched.length === 0) {
      matched = [...listings].sort((a, b) => b.rating - a.rating).slice(0, 2);
    } else {
      matched = [...matched].sort((a, b) => b.rating - a.rating).slice(0, 3);
    }

    const wantsCompare = lower.includes('taqqos') || lower.includes('solish') || lower.includes('сравн');
    const wantsWhatsApp = lower.includes('rossiya') || lower.includes('whatsapp') || lower.includes('росс');
    const matchedIds = matched.map((m) => m.id);

    let extractedQuery = '';
    if (lower.includes('eshik') || lower.includes('двер')) extractedQuery = 'eshik';
    else if (lower.includes('bog') || lower.includes('sug') || lower.includes('сад')) extractedQuery = 'sug‘orish';
    else if (lower.includes('darvoza') || lower.includes('ворот')) extractedQuery = 'darvoza';
    else if (lower.includes('somsa') || lower.includes('non') || lower.includes('самс')) extractedQuery = 'somsa';
    else if (lower.includes('santex') || lower.includes('kotel') || lower.includes('котл')) extractedQuery = 'santex';
    else if (lower.includes('atlas') || lower.includes('mato') || lower.includes('ткан')) extractedQuery = 'atlas';
    else if (lower.includes('mebel') || lower.includes('мебел')) extractedQuery = 'mebel';
    else if (lower.includes('avto') || lower.includes('shina') || lower.includes('авто')) extractedQuery = 'avto';
    else if (lower.includes('telefon') || lower.includes('texnika')) extractedQuery = 'smart';
    else if (lower.includes('buloq')) extractedQuery = 'Buloqboshi';
    else if (lower.includes('andijon')) extractedQuery = 'Andijon';

    const applyFilterPayload: AiSearchFilterPayload = {
      query: extractedQuery,
      maxPriceUzs: budgetUzs ?? undefined,
      sort: wantsCompare ? 'price_asc' : budgetUzs !== null ? 'price_asc' : 'rating_desc',
      enableExternal: wantsCompare,
      openCompare: wantsCompare,
    };

    let reply = '';
    if (wantsWhatsApp) {
      reply =
        lang === 'ru'
          ? 'Для заказов из России или зарубежья нажмите «Контакт» на любой карточке — там есть прямая кнопка WhatsApp для связи с мастером и отправки адреса родным в Андижане или Булокбоши.'
          : lang === 'uz_cyr'
            ? 'Россия ёки хориждан буюртма бериш учун исталган карточкада «Алоқа» тугмасини босинг — у ерда тўғридан-тўғри WhatsApp орқали ёзиш имкони бор.'
            : 'Rossiya yoki xorijdan buyurtma berish uchun istalgan kartochkada «Aloqa» tugmasini bosing — u yerda to‘g‘ridan-to‘g‘ri WhatsApp orqali bog‘lanish tugmasi bor.';
    } else if (budgetUzs !== null) {
      reply =
        lang === 'ru'
          ? `По бюджету до ${formatMoney(budgetUzs, currency, lang)} подобрал ${matched.length} проверенных варианта:`
          : lang === 'uz_cyr'
            ? `${formatMoney(budgetUzs, currency, lang)} гача бюджет учун ${matched.length} та ишончли вариант топилди:`
            : `${formatMoney(budgetUzs, currency, lang)} gacha byudjet uchun ${matched.length} ta ishonchli variant topildi:`;
    } else if (wantsCompare) {
      reply =
        lang === 'ru'
          ? 'Вы можете сравнить местные и внешние предложения бок о бок. Нажмите «Сравнить все» или примените фильтр в поиске.'
          : lang === 'uz_cyr'
            ? 'Маҳаллий ва ташқи таклифларни ёнма-ён солиштиришингиз мумкин. Қуйидаги тугма орқали бир босишда таққосланг.'
            : 'Mahalliy va tashqi takliflarni yonma-yon solishtirishingiz mumkin. Quyidagi tugma bilan hammasini taqqoslang yoki qidiruvga qo‘llang.';
    } else {
      reply =
        lang === 'ru'
          ? `Вот лучшие проверенные мастера и магазины по вашему запросу (${matched.length}):`
          : lang === 'uz_cyr'
            ? `Сўровингиз бўйича энг мос тасдиқланган уста ва дўконлар (${matched.length}):`
            : `So‘rovingiz bo‘yicha eng mos tasdiqlangan usta va do‘konlar (${matched.length}):`;
    }

    const aiReply: AiMessage = {
      id: `ai-r-${Date.now()}`,
      sender: 'ai',
      text: reply,
      matchedListingIds: matchedIds,
      suggestCompare: wantsCompare,
      applyFilterPayload,
    };
    window.setTimeout(() => setAiMessages((prev) => [...prev, aiReply]), 260);
  };

  const applyAiFilterToSearch = (payload: AiSearchFilterPayload) => {
    if (typeof payload.query === 'string') {
      setSearchQuery(payload.query);
    }
    if (typeof payload.maxPriceUzs === 'number' && payload.maxPriceUzs > 0) {
      const converted =
        currency === 'USD'
          ? Math.max(1, Math.round(payload.maxPriceUzs / USD_RATE)).toString()
          : Math.round(payload.maxPriceUzs).toString();
      setMaxPriceInput(converted);
      setFiltersOpen(true);
    }
    if (payload.sort) {
      setSearchSort(payload.sort);
    }
    if (payload.enableExternal) {
      setExternalEnabled(true);
      setExternalRequested(true);
    }
    if (payload.openCompare) {
      setCompareOpen(true);
    }
    setAiOpen(false);
    setActiveTab('search');
    showToast(
      lang === 'ru'
        ? 'Параметры AI применены в поиске'
        : 'AI tavsiyasi qidiruvga qo‘llandi',
    );
  };

  const addAiMatchesToCompare = (listingIds: string[]) => {
    const picked = listingIds
      .map((lid) => listings.find((l) => l.id === lid))
      .filter((x): x is ListingItem => Boolean(x))
      .slice(0, 5)
      .map((item): CompareEntry => {
        const firstWork = item.works?.[0];
        return {
          id: firstWork?.id || `w-${item.id}`,
          isExternal: false,
          listingId: item.id,
          title: firstWork?.title || item.name,
          providerName: item.name,
          priceUzs: firstWork?.priceUzs ?? item.startingPrice,
          rating: item.rating,
          roleLabel: ROLE_LABELS[item.activityRoles[0]],
          locationOrSource: item.district,
          experienceYears: item.experienceYears,
          completedJobs: item.completedJobs,
          unit: firstWork?.unit || item.priceUnit,
        };
      });
    if (picked.length === 0) return;
    setCompareList(picked);
    setCompareOpen(true);
    setAiOpen(false);
    setActiveTab('search');
    showToast(
      lang === 'ru'
        ? `${picked.length} варианта добавлены к сравнению`
        : `${picked.length} ta variant taqqoslashga qo‘shildi`,
    );
  };

  const handleTabClick = useCallback(
    (tab: TabId) => {
      if (tab === 'home' && activeTab === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeTab],
  );

  const handleContainerTouchStart = useCallback((e: React.TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    const isNoSwipe = Boolean(target?.closest('[data-no-swipe="true"], input, textarea, select'));
    swipeStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      ignore: isNoSwipe,
    };
  }, []);

  const handleContainerTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLElement>) => {
      const start = swipeStartRef.current;
      swipeStartRef.current = null;
      if (!start || start.ignore || e.changedTouches.length !== 1) return;

      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;
      if (Math.abs(dx) < 68 || Math.abs(dx) < Math.abs(dy) * 1.55) return;

      const idx = TAB_ORDER.indexOf(activeTab);
      if (dx < 0 && idx < TAB_ORDER.length - 1) {
        handleTabClick(TAB_ORDER[idx + 1]);
      } else if (dx > 0 && idx > 0) {
        handleTabClick(TAB_ORDER[idx - 1]);
      }
    },
    [activeTab, handleTabClick],
  );

  const cancelLongPress = useCallback(() => {
    if (longPressTimerRef.current) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    longPressOriginRef.current = null;
  }, []);

  const handleCardPointerDown = useCallback(
    (listing: ListingItem, e: React.PointerEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a')) return;

      cancelLongPress();
      longPressOriginRef.current = { x: e.clientX, y: e.clientY };
      longPressTimerRef.current = window.setTimeout(() => {
        suppressNextClickRef.current = true;
        openContactModal(listing);
        longPressTimerRef.current = null;
      }, 500);
    },
    [cancelLongPress],
  );

  const handleCardPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const origin = longPressOriginRef.current;
      if (!origin) return;
      if (Math.abs(e.clientX - origin.x) > 10 || Math.abs(e.clientY - origin.y) > 10) {
        cancelLongPress();
      }
    },
    [cancelLongPress],
  );

  const handleCardTap = useCallback(
    (listing: ListingItem, e: React.MouseEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a')) return;
      if (suppressNextClickRef.current) {
        suppressNextClickRef.current = false;
        return;
      }

      const now = Date.now();
      if (lastTapRef.current && lastTapRef.current.id === listing.id && now - lastTapRef.current.time < 320) {
        lastTapRef.current = null;
        toggleSave(listing.id);
        setDoubleTapBurstId(listing.id);
        window.setTimeout(() => {
          setDoubleTapBurstId((curr) => (curr === listing.id ? null : curr));
        }, 700);
      } else {
        lastTapRef.current = { id: listing.id, time: now };
      }
    },
    [],
  );

  const handleCardTouchStart = useCallback((listing: ListingItem, e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a')) return;
    e.stopPropagation();
    cardTouchRef.current = {
      id: listing.id,
      startX: e.touches[0].clientX,
      startY: e.touches[0].clientY,
      active: true,
    };
  }, []);

  const handleCardTouchMove = useCallback(
    (listing: ListingItem, e: React.TouchEvent<HTMLDivElement>) => {
      const st = cardTouchRef.current;
      if (!st || !st.active || st.id !== listing.id || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - st.startX;
      const dy = e.touches[0].clientY - st.startY;
      if (Math.abs(dy) > 36 && Math.abs(dx) < 20) {
        st.active = false;
        if (rafDragRef.current) {
          cancelAnimationFrame(rafDragRef.current);
          rafDragRef.current = null;
        }
        setCardSwipeDrag(null);
        return;
      }
      if (Math.abs(dx) > 12) {
        cancelLongPress();
        const clamped = Math.max(-88, Math.min(88, dx));
        if (rafDragRef.current) cancelAnimationFrame(rafDragRef.current);
        rafDragRef.current = requestAnimationFrame(() => {
          setCardSwipeDrag({ id: listing.id, dx: clamped });
          rafDragRef.current = null;
        });
      }
    },
    [cancelLongPress],
  );

  const handleCardTouchEnd = useCallback(
    (listing: ListingItem, e: React.TouchEvent<HTMLDivElement>) => {
      const st = cardTouchRef.current;
      cardTouchRef.current = null;
      if (rafDragRef.current) {
        cancelAnimationFrame(rafDragRef.current);
        rafDragRef.current = null;
      }
      setCardSwipeDrag(null);
      if (!st || !st.active || st.id !== listing.id || e.changedTouches.length !== 1) return;
      e.stopPropagation();

      const dx = e.changedTouches[0].clientX - st.startX;
      const dy = e.changedTouches[0].clientY - st.startY;
      if (Math.abs(dx) < 58 || Math.abs(dx) < Math.abs(dy) * 1.35) return;

      suppressNextClickRef.current = true;
      if (dx > 58) {
        jumpToChat(listing);
      } else if (dx < -58) {
        toggleSave(listing.id);
      }
    },
    [jumpToChat],
  );

  const theme = useMemo(() => {
    if (screenMode === 'solar') {
      return {
        pageBg: 'bg-[#FEF9EE] text-slate-950',
        headerBg: 'bg-[#FEF9EE]/95 backdrop-blur-md border-b-2 border-slate-950 text-slate-950',
        cardBg: 'bg-white border-2 border-slate-950 text-slate-950 shadow-[0_2px_10px_rgba(0,0,0,0.06)]',
        subtleBg: 'bg-amber-100/80 border-2 border-slate-950 text-slate-950',
        mutedText: 'text-slate-800',
        accentBtn: 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF] border-2 border-slate-950',
        secondaryBtn: 'bg-white border-2 border-slate-950 text-slate-950 hover:bg-amber-50',
        activePill: 'bg-[#1D4ED8] text-white border-2 border-slate-950',
        inactivePill: 'bg-white text-slate-950 border-2 border-slate-950 hover:bg-amber-50',
        navBg: 'bg-[#FEF9EE]/95 backdrop-blur-md border-t-2 border-slate-950 text-slate-950',
        accentText: 'text-[#1D4ED8]',
        emeraldText: 'text-[#059669]',
        emeraldBadge: 'bg-emerald-200 border-2 border-slate-950 text-slate-950',
        amberCard: 'bg-amber-100 border-2 border-slate-950 text-slate-950',
        divider: 'border-slate-950/20',
        inputBg: 'bg-white border-2 border-slate-950 text-slate-950 placeholder:text-slate-600',
        modalBg: 'bg-[#FEF9EE] border-2 border-slate-950 text-slate-950',
        warnBg: 'bg-sky-100 border-2 border-slate-950 text-slate-950',
      };
    }
    if (screenMode === 'dark') {
      return {
        pageBg: 'bg-[#0B1120] text-slate-100',
        headerBg: 'bg-[#0B1120]/90 backdrop-blur-md border-b border-slate-800/80 text-slate-100',
        cardBg: 'bg-[#111A2E]/95 backdrop-blur-xs border border-slate-800/90 text-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.45)]',
        subtleBg: 'bg-[#16223B]/90 border border-slate-800 text-slate-200',
        mutedText: 'text-slate-300',
        accentBtn: 'bg-[#2563EB] text-white hover:bg-[#1D4ED8] shadow-sm shadow-blue-950/50',
        secondaryBtn: 'bg-[#17233D] border border-slate-700/80 text-slate-100 hover:bg-[#1E2E50]',
        activePill: 'bg-[#2563EB] text-white border border-blue-400/40',
        inactivePill: 'bg-[#121C32] text-slate-300 border border-slate-800 hover:border-blue-600/50',
        navBg: 'bg-[#0B1120]/92 backdrop-blur-md border-t border-slate-800/80 text-slate-200',
        accentText: 'text-blue-400',
        emeraldText: 'text-emerald-400',
        emeraldBadge: 'bg-emerald-950/80 border border-emerald-700/60 text-emerald-300',
        amberCard: 'bg-gradient-to-br from-[#1B192B] via-[#151D33] to-[#111A2E] border border-amber-500/40 text-amber-100 shadow-[0_6px_24px_-6px_rgba(245,158,11,0.18)]',
        divider: 'border-slate-800',
        inputBg: 'bg-[#0D1528] border border-slate-700/80 text-slate-100 placeholder:text-slate-400 focus:border-blue-500',
        modalBg: 'bg-[#10182C] border border-slate-700/80 text-slate-100 shadow-2xl',
        warnBg: 'bg-blue-950/50 border border-blue-800/60 text-blue-100',
      };
    }
    return {
      pageBg: 'bg-[#FAF8F5] text-slate-900',
      headerBg: 'bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200/80 text-slate-900',
      cardBg: 'bg-white/95 backdrop-blur-xs border border-stone-200/80 text-slate-900 shadow-[0_2px_12px_-3px_rgba(29,78,216,0.06),0_1px_3px_rgba(0,0,0,0.04)]',
      subtleBg: 'bg-[#F4F1EA]/90 border border-stone-200/80 text-slate-800',
      mutedText: 'text-slate-600',
      accentBtn: 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF] shadow-sm shadow-blue-700/20',
      secondaryBtn: 'bg-white border border-stone-200/90 text-slate-800 hover:bg-stone-50 shadow-[0_1px_2px_rgba(0,0,0,0.03)]',
      activePill: 'bg-[#1D4ED8] text-white border border-[#1D4ED8] shadow-xs',
      inactivePill: 'bg-white text-slate-700 border border-stone-200 hover:border-blue-300',
      navBg: 'bg-[#FAF8F5]/92 backdrop-blur-md border-t border-stone-200/80 text-slate-700',
      accentText: 'text-[#1D4ED8]',
      emeraldText: 'text-[#059669]',
      emeraldBadge: 'bg-emerald-50 border border-emerald-200/90 text-[#059669]',
      amberCard: 'bg-gradient-to-br from-[#FFFBEB] via-[#FEF7E0] to-[#FAF8F5] border border-amber-300/75 text-slate-900 shadow-[0_4px_18px_-4px_rgba(217,119,6,0.12)]',
      divider: 'border-stone-200/80',
      inputBg: 'bg-white border border-stone-300/90 text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8]',
      modalBg: 'bg-[#FAF8F5] border border-stone-200 text-slate-900 shadow-2xl',
      warnBg: 'bg-blue-50/80 border border-blue-200/80 text-slate-900',
    };
  }, [screenMode]);

  const topUserInterests = useMemo(() => {
    return CATEGORY_TREE.map((cat) => ({
      id: cat.id,
      score: interestWeights[cat.id] || 0,
      meta: cat,
    }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [interestWeights]);

  const filteredHomeListings = useMemo(() => {
    const base =
      selectedCategory === 'all'
        ? listings
        : listings.filter((item) => {
            if (item.category !== selectedCategory) return false;
            if (selectedSubCategory !== 'all' && item.subCategory !== selectedSubCategory) return false;
            return true;
          });

    const hasSignals = Object.values(interestWeights).some((v) => v > 0);
    if (selectedCategory !== 'all' && !hasSignals) return base;

    const areaTokens = [
      ...activeAreaZone.matchTokens,
      areaCustomText.toLowerCase(),
    ].filter((t) => t.length >= 3);

    return [...base].sort((a, b) => {
      const aOwn = a.isOwn ? 18 : 0;
      const bOwn = b.isOwn ? 18 : 0;
      const aCatW = (interestWeights[a.category] || 0) * 1.6 + (a.subCategory ? (interestWeights[`sub:${a.subCategory}`] || 0) * 1.1 : 0);
      const bCatW = (interestWeights[b.category] || 0) * 1.6 + (b.subCategory ? (interestWeights[`sub:${b.subCategory}`] || 0) * 1.1 : 0);
      const aQuality = a.rating * 3 + Math.min(8, a.completedJobs * 0.04) + (a.videoUrl ? 4 : 0);
      const bQuality = b.rating * 3 + Math.min(8, b.completedJobs * 0.04) + (b.videoUrl ? 4 : 0);
      const aArea = areaTokens.some((t) => `${a.district.uz_lat} ${a.mahalla.uz_lat}`.toLowerCase().includes(t)) ? 5 : 0;
      const bArea = areaTokens.some((t) => `${b.district.uz_lat} ${b.mahalla.uz_lat}`.toLowerCase().includes(t)) ? 5 : 0;
      const aSavedBoost = savedIds.includes(a.id) ? 2 : 0;
      const bSavedBoost = savedIds.includes(b.id) ? 2 : 0;
      return bOwn + bCatW + bQuality + bArea + bSavedBoost - (aOwn + aCatW + aQuality + aArea + aSavedBoost);
    });
  }, [selectedCategory, selectedSubCategory, listings, interestWeights, activeAreaZone, areaCustomText, savedIds]);

  // Unified Search Profiles (Debounced 60fps + Quick Filters + Verified/Open-Data items)
  const searchProfiles = useMemo(() => {
    const q = debouncedSearchQuery.trim().toLowerCase();
    const rawMin = minPriceInput.trim()
      ? (currency === 'USD' ? parseFloat(minPriceInput) * USD_RATE : parseFloat(minPriceInput))
      : null;
    const rawMax = maxPriceInput.trim()
      ? (currency === 'USD' ? parseFloat(maxPriceInput) * USD_RATE : parseFloat(maxPriceInput))
      : null;
    const validMin = rawMin !== null && Number.isFinite(rawMin) ? Math.max(0, rawMin) : null;
    const validMax = rawMax !== null && Number.isFinite(rawMax) ? Math.max(0, rawMax) : null;
    const minUzs = validMin !== null && validMax !== null ? Math.min(validMin, validMax) : validMin;
    const maxUzs = validMin !== null && validMax !== null ? Math.max(validMin, validMax) : validMax;

    const areaTokens = [
      ...activeAreaZone.matchTokens,
      areaCustomText.toLowerCase(),
    ].filter((t) => t.length >= 3);

    const localFiltered = listings
      .filter((item) => {
        if (searchCategoryFilter !== 'all' && item.category !== searchCategoryFilter) return false;
        if (searchSubCategoryFilter !== 'all' && item.subCategory !== searchSubCategoryFilter) return false;
        if (minRatingFilter > 0 && item.rating < minRatingFilter) return false;
        if (videoOnlyFilter && !item.videoUrl) return false;
        if (discountOnlyFilter && !item.priceDropped) return false;
        if (
          areaFilterOnly &&
          areaTokens.length > 0 &&
          !areaTokens.some((t) =>
            `${item.region || ''} ${item.district.uz_lat} ${item.mahalla.uz_lat}`.toLowerCase().includes(t),
          )
        ) {
          return false;
        }
        if (selectedRoles.length > 0 && !selectedRoles.some((r) => item.activityRoles.includes(r))) {
          return false;
        }
        if (minUzs !== null && !Number.isNaN(minUzs)) {
          const hasMatchPrice = item.works.some((w) => w.priceUzs >= minUzs) || item.startingPrice >= minUzs;
          if (!hasMatchPrice) return false;
        }
        if (maxUzs !== null && !Number.isNaN(maxUzs)) {
          const hasMatchPrice = item.works.some((w) => w.priceUzs <= maxUzs) || item.startingPrice <= maxUzs;
          if (!hasMatchPrice) return false;
        }
        if (!q) return true;
        const subMeta = getSubCategoryMeta(item.category, item.subCategory);
        const hay = [
          item.name[lang],
          item.name.uz_lat,
          item.specialty[lang],
          item.district[lang],
          item.mahalla[lang],
          subMeta ? subMeta.label[lang] : '',
          ...item.works.map((w) => `${w.title[lang]} ${w.title.uz_lat}`),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => {
        if (searchSort === 'price_asc') return a.startingPrice - b.startingPrice;
        if (searchSort === 'rating_desc') return b.rating - a.rating || b.completedJobs - a.completedJobs;
        if (searchSort === 'jobs_desc') return b.completedJobs - a.completedJobs || b.rating - a.rating;
        if (searchSort === 'experience_desc') return b.experienceYears - a.experienceYears || b.completedJobs - a.completedJobs;
        const aAreaBoost = areaTokens.some((t) => `${a.district.uz_lat} ${a.mahalla.uz_lat}`.toLowerCase().includes(t)) ? 1 : 0;
        const bAreaBoost = areaTokens.some((t) => `${b.district.uz_lat} ${b.mahalla.uz_lat}`.toLowerCase().includes(t)) ? 1 : 0;
        if (aAreaBoost !== bAreaBoost) return bAreaBoost - aAreaBoost;
        return b.rating - a.rating;
      });

    const includeOpenData =
      !verifiedOnly &&
      !videoOnlyFilter &&
      !discountOnlyFilter &&
      minRatingFilter === 0 &&
      searchCategoryFilter === 'all' &&
      (selectedRoles.length === 0 || selectedRoles.includes('opendata'));

    const openDataFiltered = includeOpenData
      ? OPEN_DATA_BUSINESSES.filter((od) => {
          if (minUzs !== null && !Number.isNaN(minUzs) && od.estimatedPriceUzs < minUzs) return false;
          if (maxUzs !== null && !Number.isNaN(maxUzs) && od.estimatedPriceUzs > maxUzs) return false;
          if (
            areaFilterOnly &&
            areaTokens.length > 0 &&
            !areaTokens.some((t) => `${od.district.uz_lat} ${od.address.uz_lat}`.toLowerCase().includes(t))
          ) {
            return false;
          }
          if (!q) return true;
          const hay = `${od.name[lang]} ${od.name.uz_lat} ${od.category[lang]} ${od.district[lang]} ${od.address[lang]}`.toLowerCase();
          return hay.includes(q);
        })
      : [];

    return { localFiltered, openDataFiltered };
  }, [
    listings,
    debouncedSearchQuery,
    searchCategoryFilter,
    searchSubCategoryFilter,
    minPriceInput,
    maxPriceInput,
    currency,
    selectedRoles,
    minRatingFilter,
    verifiedOnly,
    areaFilterOnly,
    videoOnlyFilter,
    discountOnlyFilter,
    lang,
    searchSort,
    activeAreaZone,
    areaCustomText,
  ]);

  // Flat list of items/works for Search Mode B
  const searchFlatWorks = useMemo(() => {
    const q = debouncedSearchQuery.trim().toLowerCase();
    const rawMin = minPriceInput.trim()
      ? (currency === 'USD' ? parseFloat(minPriceInput) * USD_RATE : parseFloat(minPriceInput))
      : null;
    const rawMax = maxPriceInput.trim()
      ? (currency === 'USD' ? parseFloat(maxPriceInput) * USD_RATE : parseFloat(maxPriceInput))
      : null;
    const validMin = rawMin !== null && Number.isFinite(rawMin) ? Math.max(0, rawMin) : null;
    const validMax = rawMax !== null && Number.isFinite(rawMax) ? Math.max(0, rawMax) : null;
    const minUzs = validMin !== null && validMax !== null ? Math.min(validMin, validMax) : validMin;
    const maxUzs = validMin !== null && validMax !== null ? Math.max(validMin, validMax) : validMax;

    const list: Array<{ work: CatalogWorkItem; owner: ListingItem }> = [];
    for (const owner of searchProfiles.localFiltered) {
      for (const work of owner.works) {
        if (minUzs !== null && !Number.isNaN(minUzs) && work.priceUzs < minUzs) continue;
        if (maxUzs !== null && !Number.isNaN(maxUzs) && work.priceUzs > maxUzs) continue;
        if (
          q &&
          !`${work.title[lang]} ${work.title.uz_lat} ${owner.name[lang]} ${owner.district[lang]}`
            .toLowerCase()
            .includes(q)
        ) {
          continue;
        }
        list.push({ work, owner });
      }
    }
    if (searchSort === 'price_asc') {
      list.sort((a, b) => a.work.priceUzs - b.work.priceUzs);
    } else if (searchSort === 'rating_desc') {
      list.sort((a, b) => b.owner.rating - a.owner.rating || b.owner.completedJobs - a.owner.completedJobs);
    } else if (searchSort === 'jobs_desc') {
      list.sort((a, b) => b.owner.completedJobs - a.owner.completedJobs || b.owner.rating - a.owner.rating);
    } else if (searchSort === 'experience_desc') {
      list.sort((a, b) => b.owner.experienceYears - a.owner.experienceYears || b.owner.completedJobs - a.owner.completedJobs);
    }
    return list;
  }, [searchProfiles.localFiltered, debouncedSearchQuery, minPriceInput, maxPriceInput, currency, lang, searchSort]);

  // External 5-item fallback suggestions (sorted by lowest price/value first)
  const localMatchCount = searchProfiles.localFiltered.length + searchProfiles.openDataFiltered.length;
  const shouldShowExternal =
    externalEnabled &&
    ((debouncedSearchQuery.trim().length > 0 && localMatchCount === 0) ||
      externalRequested ||
      searchSort === 'external_first');

  const externalResults = useMemo(() => {
    if (!shouldShowExternal) return [];
    const q = debouncedSearchQuery.trim().toLowerCase();
    const sorted = [...EXTERNAL_FALLBACK_POOL].sort((a, b) =>
      searchSort === 'rating_desc' ? b.rating - a.rating : a.priceUzs - b.priceUzs,
    );
    if (!q) return sorted.slice(0, externalBatchCount);
    const matching = sorted.filter((ext) =>
      `${ext.title[lang]} ${ext.title.uz_lat} ${ext.categoryLabel[lang]} ${ext.location[lang]}`
        .toLowerCase()
        .includes(q),
    );
    const combined = matching.length >= 5 ? matching : [...matching, ...sorted.filter((s) => !matching.includes(s))];
    return combined.slice(0, externalBatchCount);
  }, [shouldShowExternal, debouncedSearchQuery, externalBatchCount, lang, searchSort]);

  const activeFiltersCount =
    (minPriceInput ? 1 : 0) +
    (maxPriceInput ? 1 : 0) +
    (searchCategoryFilter !== 'all' ? 1 : 0) +
    (searchSubCategoryFilter !== 'all' ? 1 : 0) +
    selectedRoles.length +
    (minRatingFilter > 0 ? 1 : 0) +
    (verifiedOnly ? 1 : 0) +
    (areaFilterOnly ? 1 : 0) +
    (videoOnlyFilter ? 1 : 0) +
    (discountOnlyFilter ? 1 : 0);

  const catalogPriceBoundsUzs = useMemo(() => {
    const prices: number[] = [];
    for (const item of listings) {
      if (item.startingPrice > 0) prices.push(item.startingPrice);
      for (const w of item.works) {
        if (w.priceUzs > 0) prices.push(w.priceUzs);
      }
    }
    for (const od of OPEN_DATA_BUSINESSES) {
      if (od.estimatedPriceUzs > 0) prices.push(od.estimatedPriceUzs);
    }
    if (prices.length === 0) return { min: 10000, max: 5000000 };
    const rawMin = Math.min(...prices);
    const rawMax = Math.max(...prices);
    return {
      min: rawMin,
      max: Math.max(rawMin + 100000, rawMax),
    };
  }, [listings]);

  const priceSpanUzs = Math.max(1, catalogPriceBoundsUzs.max - catalogPriceBoundsUzs.min);
  const priceSliderMinGapUzs = Math.max(
    currency === 'USD' ? USD_RATE : 25000,
    Math.round(priceSpanUzs * 0.03),
  );

  const effectiveMinPriceUzs = useMemo(() => {
    if (!minPriceInput.trim()) return catalogPriceBoundsUzs.min;
    const parsed = currency === 'USD' ? parseFloat(minPriceInput) * USD_RATE : parseFloat(minPriceInput);
    if (Number.isNaN(parsed)) return catalogPriceBoundsUzs.min;
    return Math.max(
      catalogPriceBoundsUzs.min,
      Math.min(parsed, catalogPriceBoundsUzs.max - priceSliderMinGapUzs),
    );
  }, [minPriceInput, currency, catalogPriceBoundsUzs, priceSliderMinGapUzs]);

  const effectiveMaxPriceUzs = useMemo(() => {
    if (!maxPriceInput.trim()) return catalogPriceBoundsUzs.max;
    const parsed = currency === 'USD' ? parseFloat(maxPriceInput) * USD_RATE : parseFloat(maxPriceInput);
    if (Number.isNaN(parsed)) return catalogPriceBoundsUzs.max;
    return Math.min(
      catalogPriceBoundsUzs.max,
      Math.max(parsed, effectiveMinPriceUzs + priceSliderMinGapUzs),
    );
  }, [maxPriceInput, currency, catalogPriceBoundsUzs, effectiveMinPriceUzs, priceSliderMinGapUzs]);

  const minPriceThumbPct = Math.max(
    0,
    Math.min(100, ((effectiveMinPriceUzs - catalogPriceBoundsUzs.min) / priceSpanUzs) * 100),
  );
  const maxPriceThumbPct = Math.max(
    minPriceThumbPct,
    Math.min(100, ((effectiveMaxPriceUzs - catalogPriceBoundsUzs.min) / priceSpanUzs) * 100),
  );

  const formatPriceInputFromUzs = (uzs: number) =>
    currency === 'USD'
      ? String(Math.max(1, Math.round(uzs / USD_RATE)))
      : String(Math.round(uzs));

  const applyPriceSliderValue = (thumb: 'min' | 'max', targetUzs: number) => {
    const snapped =
      currency === 'USD'
        ? Math.round(targetUzs / USD_RATE) * USD_RATE
        : Math.round(targetUzs / 10000) * 10000;

    if (thumb === 'min') {
      const nearFloor = targetUzs <= catalogPriceBoundsUzs.min + priceSpanUzs * 0.012;
      const clamped = nearFloor
        ? catalogPriceBoundsUzs.min
        : Math.max(
            catalogPriceBoundsUzs.min,
            Math.min(snapped, effectiveMaxPriceUzs - priceSliderMinGapUzs),
          );
      setMinPriceInput(clamped <= catalogPriceBoundsUzs.min ? '' : formatPriceInputFromUzs(clamped));
    } else {
      const nearCeil = targetUzs >= catalogPriceBoundsUzs.max - priceSpanUzs * 0.012;
      const clamped = nearCeil
        ? catalogPriceBoundsUzs.max
        : Math.min(
            catalogPriceBoundsUzs.max,
            Math.max(snapped, effectiveMinPriceUzs + priceSliderMinGapUzs),
          );
      setMaxPriceInput(clamped >= catalogPriceBoundsUzs.max ? '' : formatPriceInputFromUzs(clamped));
    }
  };

  const updatePriceSliderFromClientX = (clientX: number, thumb: 'min' | 'max') => {
    const rect = priceTrackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const targetUzs = catalogPriceBoundsUzs.min + ratio * priceSpanUzs;
    applyPriceSliderValue(thumb, targetUzs);
  };

  const handleSwitchFilterCurrency = (nextCur: Currency) => {
    if (nextCur === currency) return;
    if (minPriceInput.trim()) {
      const val = parseFloat(minPriceInput);
      if (!Number.isNaN(val)) {
        const nextVal =
          nextCur === 'USD'
            ? Math.max(1, Math.round(val / USD_RATE))
            : Math.round(val * USD_RATE);
        setMinPriceInput(String(nextVal));
      }
    }
    if (maxPriceInput.trim()) {
      const val = parseFloat(maxPriceInput);
      if (!Number.isNaN(val)) {
        const nextVal =
          nextCur === 'USD'
            ? Math.max(1, Math.round(val / USD_RATE))
            : Math.round(val * USD_RATE);
        setMaxPriceInput(String(nextVal));
      }
    }
    setCurrency(nextCur);
  };

  const rankedListings = useMemo(() => {
    const base = ratingFilter === 'all' ? listings : listings.filter((l) => l.type === ratingFilter);
    return [...base].sort((a, b) => {
      if (ratingSort === 'experience') return b.experienceYears - a.experienceYears;
      if (ratingSort === 'jobs') return b.completedJobs - a.completedJobs;
      return b.rating - a.rating || b.completedJobs - a.completedJobs;
    });
  }, [listings, ratingFilter, ratingSort]);

  const weekLeader = listings.find((l) => l.leaderBadge === 'week') || listings[0];
  const monthLeader = listings.find((l) => l.leaderBadge === 'month') || listings[1];
  const cartTotalCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart],
  );

  // Uzum Market-style Seller-grouped Cart + Discount savings
  const cartGroups = useMemo(() => {
    const map = new Map<
      string,
      {
        listingId: string;
        owner: ListingItem | undefined;
        providerName: LocalizedText;
        items: CartItem[];
        selectedCount: number;
        subtotalUzs: number;
        savingsUzs: number;
      }
    >();

    for (const item of cart) {
      const existing = map.get(item.listingId);
      const owner = listings.find((l) => l.id === item.listingId);
      const isSelected = cartSelectedIds.includes(item.itemId);
      const itemTotal = isSelected ? item.priceUzs * item.quantity : 0;
      const origPrice =
        item.originalPriceUzs && item.originalPriceUzs > item.priceUzs
          ? item.originalPriceUzs
          : owner?.priceDropped && owner.previousPriceUzs && owner.previousPriceUzs > item.priceUzs
            ? owner.previousPriceUzs
            : item.priceUzs;
      const itemSavings = isSelected ? Math.max(0, (origPrice - item.priceUzs) * item.quantity) : 0;

      if (existing) {
        existing.items.push(item);
        if (isSelected) existing.selectedCount += item.quantity;
        existing.subtotalUzs += itemTotal;
        existing.savingsUzs += itemSavings;
      } else {
        map.set(item.listingId, {
          listingId: item.listingId,
          owner,
          providerName: owner ? owner.name : item.providerName,
          items: [item],
          selectedCount: isSelected ? item.quantity : 0,
          subtotalUzs: itemTotal,
          savingsUzs: itemSavings,
        });
      }
    }
    return Array.from(map.values());
  }, [cart, cartSelectedIds, listings]);

  const cartSelectedTotals = useMemo(() => {
    let selectedItemsCount = 0;
    let totalUzs = 0;
    let totalSavingsUzs = 0;
    for (const g of cartGroups) {
      selectedItemsCount += g.selectedCount;
      totalUzs += g.subtotalUzs;
      totalSavingsUzs += g.savingsUzs;
    }
    return { selectedItemsCount, totalUzs, totalSavingsUzs };
  }, [cartGroups]);

  // Instagram Direct-Style Conversation List (Pinned first, Online dot, Role badge, Unread counter)
  const chatConversations = useMemo(() => {
    const entries = listings.map((listing, idx) => {
      const msgs = chatThreads[listing.id] || [];
      const lastMsg = msgs[msgs.length - 1];
      const isPinned = pinnedChatIds.includes(listing.id);
      const unreadCount = unreadChatCounts[listing.id] || 0;
      const isOnlineNow = !listing.isSoldOut && (idx % 3 !== 2 || msgs.length > 0);
      const roleTag: LocalizedText =
        listing.activityRoles.includes('brand_network') || listing.ownerRole === 'brand'
          ? { uz_lat: 'Brend', uz_cyr: 'Бренд', ru: 'Бренд' }
          : listing.type === 'shop'
            ? { uz_lat: 'Sotuvchi', uz_cyr: 'Сотувчи', ru: 'Продавец' }
            : { uz_lat: 'Usta', uz_cyr: 'Уста', ru: 'Мастер' };
      return {
        listing,
        msgs,
        lastMsg,
        isPinned,
        unreadCount,
        isOnlineNow,
        roleTag,
      };
    });

    entries.sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      if (a.unreadCount !== b.unreadCount) return b.unreadCount - a.unreadCount;
      if ((a.msgs.length > 0) !== (b.msgs.length > 0)) return a.msgs.length > 0 ? -1 : 1;
      return b.listing.rating - a.listing.rating;
    });

    if (chatFilterTab === 'unread') return entries.filter((e) => e.unreadCount > 0);
    if (chatFilterTab === 'pinned') return entries.filter((e) => e.isPinned);
    return entries;
  }, [listings, chatThreads, pinnedChatIds, unreadChatCounts, chatFilterTab]);

  const totalUnreadChatsCount = useMemo(
    () => Object.values(unreadChatCounts).reduce((sum, n) => sum + (n || 0), 0),
    [unreadChatCounts],
  );

  const activeChatListing = useMemo(
    () => listings.find((l) => l.id === activeChatId) || listings[0],
    [listings, activeChatId],
  );

  const unreadNotifCount = notifications.filter((n) => !n.read).length;
  const isUserOwnListing = (item: ListingItem) =>
    Boolean(item.isOwn) || !INITIAL_LISTINGS.some((init) => init.id === item.id);

  const renderInfoBtn = (topic: InfoTopic, label?: string) => (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        setInfoTopic(topic);
      }}
      aria-label={`${UI_TEXT.infoBtn[lang]} (${topic})`}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition-all active:scale-95 cursor-pointer min-h-[34px] whitespace-nowrap shrink-0 ${theme.secondaryBtn}`}
    >
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#1D4ED8] text-white font-bold text-[10px]">
        i
      </span>
      <span>{label || UI_TEXT.infoBtn[lang]}</span>
    </button>
  );

  const isItemVerifiedAccount = (item: ListingItem) =>
    Boolean(
      item.verified ||
        item.ownerRole === 'brand' ||
        item.activityRoles.includes('brand_network') ||
        item.leaderBadge,
    );

  const renderVerifiedCheck = (item: ListingItem, sizeClass = 'h-4 w-4', asIconOnly = false) => {
    if (!isItemVerifiedAccount(item)) return null;
    const label =
      lang === 'ru'
        ? 'Подтверждённый аккаунт / бренд'
        : lang === 'uz_cyr'
          ? 'Тасдиқланган бренд / расмий аккаунт'
          : 'Tasdiqlangan brend / rasmiy аккаунт';
    if (asIconOnly) {
      return (
        <span title={label} aria-label="Verified account" className="inline-flex items-center justify-center shrink-0">
          <BadgeCheck className={`${sizeClass} text-[#1D4ED8] dark:text-sky-400 fill-sky-500/15`} />
        </span>
      );
    }
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setInfoTopic('brandprotect');
        }}
        title={label}
        aria-label="Verified account"
        className="inline-flex items-center justify-center shrink-0 cursor-pointer hover:scale-110 transition-transform"
      >
        <BadgeCheck className={`${sizeClass} text-[#1D4ED8] dark:text-sky-400 fill-sky-500/15`} />
      </button>
    );
  };

  const renderListingVisual = (
    item: ListingItem,
    className = 'w-full h-full object-cover',
    compact = false,
  ) => {
    const isSvg = item.image.startsWith('svg:') || brokenImgIds[item.id];
    if (isSvg) {
      const key = item.image.replace('svg:', '');
      const palette =
        key === 'mebel'
          ? 'from-indigo-600 via-blue-600 to-indigo-800'
          : key === 'elektr'
            ? 'from-amber-500 via-orange-500 to-indigo-700'
            : key === 'pichoq'
              ? 'from-slate-800 via-indigo-900 to-blue-800'
              : key === 'avto'
                ? 'from-red-600 via-rose-600 to-slate-900'
                : key === 'elektronika'
                  ? 'from-cyan-600 via-blue-600 to-indigo-800'
                  : key === 'sport'
                    ? 'from-rose-500 via-pink-600 to-indigo-800'
                    : key === 'logistika'
                      ? 'from-slate-700 via-blue-800 to-indigo-950'
                      : 'from-emerald-600 via-teal-600 to-blue-700';
      return (
        <div
          className={`w-full h-full bg-gradient-to-br ${palette} text-white flex flex-col items-center justify-center ${
            compact ? 'p-1.5' : 'p-4'
          } text-center relative overflow-hidden`}
        >
          <div
            className={`${
              compact ? 'h-8 w-8 rounded-lg' : 'h-12 w-12 rounded-2xl mb-2'
            } bg-white/15 backdrop-blur-xs flex items-center justify-center shrink-0`}
          >
            {key === 'mebel' ? (
              <Sofa className={compact ? 'h-4 w-4' : 'h-6 w-6'} />
            ) : key === 'elektr' ? (
              <Zap className={compact ? 'h-4 w-4' : 'h-6 w-6'} />
            ) : key === 'pichoq' ? (
              <Award className={compact ? 'h-4 w-4' : 'h-6 w-6'} />
            ) : key === 'avto' ? (
              <Car className={compact ? 'h-4 w-4' : 'h-6 w-6'} />
            ) : key === 'elektronika' ? (
              <Smartphone className={compact ? 'h-4 w-4' : 'h-6 w-6'} />
            ) : key === 'sport' ? (
              <HeartPulse className={compact ? 'h-4 w-4' : 'h-6 w-6'} />
            ) : key === 'logistika' ? (
              <Truck className={compact ? 'h-4 w-4' : 'h-6 w-6'} />
            ) : (
              <Store className={compact ? 'h-4 w-4' : 'h-6 w-6'} />
            )}
          </div>
          {!compact && (
            <>
              <div className="text-sm font-extrabold line-clamp-1 max-w-[90%]">{item.name[lang]}</div>
              <div className="text-[11px] opacity-85 mt-0.5">{item.district[lang]}</div>
            </>
          )}
        </div>
      );
    }
    const isLoaded = Boolean(loadedImgIds[item.id]);
    return (
      <div className="relative w-full h-full overflow-hidden">
        {!isLoaded && <div className="absolute inset-0 skeleton-shimmer" aria-hidden="true" />}
        <img
          src={item.image}
          alt={item.name[lang]}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setLoadedImgIds((prev) => (prev[item.id] ? prev : { ...prev, [item.id]: true }))}
          onError={() => setBrokenImgIds((prev) => ({ ...prev, [item.id]: true }))}
          className={`${className} transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
    );
  };

  const renderViewModeToggle = (mode: FeedViewMode, onChange: (m: FeedViewMode) => void) => {
    const options: { id: FeedViewMode; label: LocalizedText; Icon: React.ComponentType<{ className?: string }> }[] = [
      { id: 'compact', label: { uz_lat: 'Qisqa', uz_cyr: 'Қисқа', ru: 'Кратко' }, Icon: LayoutGrid },
      { id: 'medium', label: { uz_lat: 'O‘rtacha', uz_cyr: 'Ўртача', ru: 'Средне' }, Icon: List },
      { id: 'full', label: { uz_lat: 'To‘liq', uz_cyr: 'Тўлиқ', ru: 'Подробно' }, Icon: LayoutList },
    ];
    return (
      <div
        data-no-swipe="true"
        role="group"
        aria-label={lang === 'ru' ? 'Вид карточек' : 'Ko‘rinish rejimi'}
        className={`inline-flex items-center gap-1 p-1 rounded-2xl ${theme.subtleBg}`}
      >
        {options.map(({ id, label, Icon }) => {
          const active = mode === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold min-h-[36px] inline-flex items-center gap-1.5 cursor-pointer transition-all whitespace-nowrap ios-press ${
                active ? theme.activePill : 'opacity-75 hover:opacity-100'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{label[lang]}</span>
            </button>
          );
        })}
      </div>
    );
  };

  const renderUnifiedCatalog = (
    activeCat: CategoryKey,
    activeSub: string,
    onSelectCat: (cat: CategoryKey) => void,
    onSelectSub: (sub: string) => void,
    scope: 'home' | 'search',
  ) => {
    const activeNode =
      activeCat !== 'all' ? CATEGORY_TREE.find((c) => c.id === activeCat) || null : null;

    return (
      <div className={`rounded-2xl p-2 sm:p-2.5 space-y-2 ${theme.cardBg}`}>
        {!catalogEdgeExpanded ? (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                playSound('pop');
                setCatalogEdgeExpanded(true);
              }}
              aria-label={lang === 'ru' ? 'Раскрыть каталог' : 'Katalogni yoyish'}
              title={lang === 'ru' ? 'Раскрыть 10 разделов' : '10 bo‘limni yoyish'}
              className={`shrink-0 min-h-[34px] px-2.5 rounded-xl text-[11px] font-extrabold inline-flex items-center gap-1.5 cursor-pointer ios-press ${theme.secondaryBtn}`}
            >
              <PanelLeftOpen className="h-3.5 w-3.5" />
              <span>{lang === 'ru' ? 'Каталог' : 'Katalog'}</span>
            </button>

            <div
              data-no-swipe="true"
              className="flex-1 min-w-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5"
            >
              <button
                type="button"
                onClick={() => {
                  onSelectCat('all');
                  onSelectSub('all');
                }}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap shrink-0 min-h-[34px] cursor-pointer ios-press ${
                  activeCat === 'all' ? theme.activePill : theme.inactivePill
                }`}
              >
                {UI_TEXT.categories.all[lang]} ({listings.length})
              </button>
              {CATEGORY_TREE.map((node) => {
                const meta = CATEGORY_META[node.id];
                const CatIcon = meta.Icon;
                const active = activeCat === node.id;
                const count = listings.filter((l) => l.category === node.id).length;
                return (
                  <button
                    key={`${scope}-dock-${node.id}`}
                    type="button"
                    title={CATEGORY_DESCRIPTIONS[node.id][lang]}
                    onClick={() => {
                      if (active) {
                        onSelectCat('all');
                        onSelectSub('all');
                      } else {
                        onSelectCat(node.id);
                        onSelectSub('all');
                        recordInterest(node.id, 2);
                      }
                    }}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap shrink-0 min-h-[34px] cursor-pointer inline-flex items-center gap-1.5 border transition-all ios-press ${
                      active ? meta.activeClass : theme.inactivePill
                    }`}
                  >
                    <CatIcon className={`h-3.5 w-3.5 ${active ? 'text-white' : meta.iconColor}`} />
                    <span>{UI_TEXT.categories[node.id][lang]}</span>
                    <span className="opacity-70 font-mono-num text-[10px]">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    playSound('pop');
                    setCatalogEdgeExpanded(false);
                  }}
                  aria-label={lang === 'ru' ? 'Свернуть к краю' : 'Chetga yig‘ish'}
                  className={`min-h-[32px] px-2.5 rounded-xl text-[11px] font-extrabold inline-flex items-center gap-1.5 cursor-pointer ios-press ${theme.secondaryBtn}`}
                >
                  <PanelLeftClose className="h-3.5 w-3.5" />
                  <span>{lang === 'ru' ? 'Свернуть' : lang === 'uz_cyr' ? 'Йиғиш' : 'Yig‘ish'}</span>
                </button>
                <span className="text-xs font-extrabold truncate inline-flex items-center gap-1">
                  <Layers className={`h-3.5 w-3.5 shrink-0 ${theme.accentText}`} />
                  <span>{lang === 'ru' ? 'Каталог (10 разделов)' : 'Katalog (10 bo‘lim)'}</span>
                </span>
              </div>

              {activeCat !== 'all' && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectCat('all');
                    onSelectSub('all');
                  }}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold min-h-[30px] cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  {UI_TEXT.categories.all[lang]} ({listings.length})
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onSelectCat('all');
                  onSelectSub('all');
                }}
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold min-h-[36px] flex items-center justify-between gap-1.5 cursor-pointer transition-all ios-press ${
                  activeCat === 'all' ? theme.activePill : theme.subtleBg
                }`}
              >
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{UI_TEXT.categories.all[lang]}</span>
                </span>
                <span className="font-mono-num text-[10px] opacity-80">{listings.length}</span>
              </button>

              {CATEGORY_TREE.map((node) => {
                const meta = CATEGORY_META[node.id];
                const CatIcon = meta.Icon;
                const active = activeCat === node.id;
                const count = listings.filter((l) => l.category === node.id).length;
                return (
                  <button
                    key={`${scope}-grid-${node.id}`}
                    type="button"
                    title={CATEGORY_DESCRIPTIONS[node.id][lang]}
                    onClick={() => {
                      if (active) {
                        onSelectCat('all');
                        onSelectSub('all');
                      } else {
                        onSelectCat(node.id);
                        onSelectSub('all');
                        recordInterest(node.id, 2);
                      }
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold min-h-[36px] flex items-center justify-between gap-1.5 border cursor-pointer transition-all ios-press ${
                      active ? meta.activeClass : theme.subtleBg
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <CatIcon className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-white' : meta.iconColor}`} />
                      <span className="truncate">{UI_TEXT.categories[node.id][lang]}</span>
                    </span>
                    <span className="font-mono-num text-[10px] opacity-75 shrink-0">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeNode && (
          <div data-no-swipe="true" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 border-t border-stone-200/60 dark:border-slate-800/70">
            <button
              type="button"
              onClick={() => onSelectSub('all')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 min-h-[30px] cursor-pointer ${
                activeSub === 'all' ? theme.activePill : theme.inactivePill
              }`}
            >
              {UI_TEXT.categories.all[lang]}
            </button>
            {activeNode.subcategories.map((sub) => {
              const SubIcon = sub.Icon;
              const isSubActive = activeSub === sub.id;
              return (
                <button
                  key={`${scope}-sub-${sub.id}`}
                  type="button"
                  onClick={() => {
                    onSelectSub(isSubActive ? 'all' : sub.id);
                    recordInterest(activeNode.id, 3, sub.id);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 min-h-[30px] cursor-pointer inline-flex items-center gap-1 ${
                    isSubActive ? theme.activePill : theme.inactivePill
                  }`}
                >
                  <SubIcon className={`h-3 w-3 ${isSubActive ? 'text-white' : CATEGORY_META[activeNode.id].iconColor}`} />
                  <span>{sub.label[lang]}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const getFeedGridClass = (mode: FeedViewMode) => {
    if (mode === 'compact') return 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3';
    if (mode === 'medium') return 'grid grid-cols-1 md:grid-cols-2 gap-3';
    return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4';
  };

  const renderListingCardByMode = (
    item: ListingItem,
    mode: FeedViewMode,
    options?: { preferManageActions?: boolean },
  ) => {
    const isSaved = savedIds.includes(item.id);
    const isOwnItem = Boolean(options?.preferManageActions && isUserOwnListing(item)) || isUserOwnListing(item);
    const showManage = Boolean(options?.preferManageActions) || isOwnItem;
    const dragDx = cardSwipeDrag?.id === item.id ? cardSwipeDrag.dx : 0;

    if (mode === 'compact') {
      return (
        <div
          key={`${mode}-${item.id}`}
          onClick={() => openContactModal(item)}
          className={`rounded-2xl overflow-hidden flex flex-col cursor-pointer ios-press ${theme.cardBg}`}
        >
          <div className="relative aspect-square overflow-hidden bg-indigo-950/10">
            {renderListingVisual(item, 'w-full h-full object-cover', true)}
            {item.videoUrl && (
              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-black/70 text-white backdrop-blur-md inline-flex items-center gap-1">
                <Play className="h-2.5 w-2.5 fill-current" />
                <span>{item.videoDurationSec ? `${item.videoDurationSec}s` : 'Video'}</span>
              </span>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleSave(item.id);
              }}
              aria-label="Bookmark"
              className="absolute top-2 right-2 h-8 w-8 rounded-full bg-black/55 backdrop-blur-md text-white flex items-center justify-center cursor-pointer"
            >
              <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
            </button>
          </div>
          <div className="p-2.5 flex-1 flex flex-col justify-between gap-1.5">
            <div className="flex items-center gap-1 min-w-0">
              <h3 className="text-xs font-extrabold line-clamp-1 flex-1">{item.name[lang]}</h3>
              {renderVerifiedCheck(item, 'h-3.5 w-3.5')}
            </div>
            <div className="flex items-center justify-between gap-1">
              <span className={`text-xs font-extrabold font-mono-num truncate ${theme.accentText}`}>
                {formatMoney(item.startingPrice, currency, lang)}
              </span>
              {showManage && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openEditListingModal(item, 'edit');
                  }}
                  aria-label="Edit"
                  className={`h-7 w-7 rounded-lg inline-flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <Pencil className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (mode === 'medium') {
      return (
        <div
          key={`${mode}-${item.id}`}
          onClick={() => openContactModal(item)}
          className={`rounded-2xl p-3 flex items-center gap-3 cursor-pointer ios-press ${theme.cardBg}`}
        >
          <div className="relative h-20 w-20 rounded-xl overflow-hidden shrink-0 bg-indigo-950/10">
            {renderListingVisual(item, 'w-full h-full object-cover', true)}
            {item.videoUrl && (
              <span className="absolute bottom-1 right-1 h-5 w-5 rounded-full bg-black/75 text-white flex items-center justify-center">
                <Play className="h-2.5 w-2.5 fill-current" />
              </span>
            )}
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1 min-w-0">
                <h3 className="text-sm font-extrabold truncate">{item.name[lang]}</h3>
                {renderVerifiedCheck(item, 'h-3.5 w-3.5')}
              </div>
              <span className="inline-flex items-center gap-0.5 text-[11px] font-bold font-mono-num text-[#D97706] dark:text-amber-400 shrink-0">
                <Star className="h-3 w-3 fill-current" />
                {item.rating.toFixed(1)}
              </span>
            </div>
            <p className={`text-xs line-clamp-1 ${theme.mutedText}`}>{item.specialty[lang]}</p>
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <div className="min-w-0">
                <span className={`text-xs font-extrabold font-mono-num ${theme.accentText}`}>
                  {formatMoney(item.startingPrice, currency, lang)}
                </span>
                <span className={`text-[10px] ml-1.5 ${theme.mutedText}`}>· {item.district[lang]}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSave(item.id);
                  }}
                  aria-label="Bookmark"
                  className={`h-8 w-8 rounded-xl inline-flex items-center justify-center cursor-pointer ${theme.secondaryBtn}`}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
                </button>
                {showManage ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditListingModal(item, 'edit');
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold min-h-[32px] cursor-pointer ${theme.accentBtn}`}
                  >
                    {lang === 'ru' ? 'Изм.' : 'Tahrir'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openContactModal(item);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold min-h-[32px] cursor-pointer ${theme.accentBtn}`}
                  >
                    {UI_TEXT.cardActions.contact[lang]}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div key={`${mode}-${item.id}`} className="relative overflow-hidden rounded-2xl">
        {dragDx !== 0 && (
          <div
            className={`absolute inset-0 flex items-center justify-between px-5 text-xs font-extrabold ${
              dragDx > 0
                ? 'bg-gradient-to-r from-emerald-600 to-indigo-600 text-white'
                : 'bg-gradient-to-l from-amber-500 to-orange-500 text-slate-950'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <MessageCircle className="h-4 w-4" />
              <span>Chat →</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span>← {lang === 'ru' ? 'Сохранить' : 'Saqlash'}</span>
              <Bookmark className="h-4 w-4" />
            </span>
          </div>
        )}

        <div
          onPointerDown={(e) => handleCardPointerDown(item, e)}
          onPointerMove={handleCardPointerMove}
          onPointerUp={cancelLongPress}
          onPointerCancel={cancelLongPress}
          onTouchStart={(e) => handleCardTouchStart(item, e)}
          onTouchMove={(e) => handleCardTouchMove(item, e)}
          onTouchEnd={(e) => handleCardTouchEnd(item, e)}
          onClick={(e) => handleCardTap(item, e)}
          style={{
            transform: dragDx ? `translateX(${dragDx}px)` : undefined,
            transition: dragDx ? 'none' : 'transform 200ms ease-out',
          }}
          className={`relative rounded-2xl overflow-hidden flex flex-col select-none h-full will-change-transform ${theme.cardBg}`}
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-indigo-950/10">
            {item.videoUrl ? (
              <video
                src={item.videoUrl}
                controls
                playsInline
                muted
                onClick={(e) => e.stopPropagation()}
                className="w-full h-full object-cover bg-black"
              />
            ) : (
              renderListingVisual(item)
            )}

            <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 max-w-[75%] pointer-events-none">
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold backdrop-blur-md ${theme.emeraldBadge}`}>
                ✓ {lang === 'ru' ? 'Проверен' : lang === 'uz_cyr' ? 'Тасдиқланган' : 'Tasdiqlangan'}
              </span>
              {!INITIAL_LISTINGS.some((init) => init.id === item.id) && (
                <span className="px-2 py-1 rounded-full text-[10px] font-extrabold bg-[#1D4ED8] text-white shadow-xs">
                  {lang === 'ru' ? 'Новое' : lang === 'uz_cyr' ? 'Янги' : 'Yangi'}
                </span>
              )}
              {item.videoUrl && (
                <span className="px-2 py-1 rounded-full text-[10px] font-extrabold bg-black/70 text-white backdrop-blur-md inline-flex items-center gap-1">
                  <Video className="h-2.5 w-2.5" />
                  <span>{item.videoDurationSec ? `${item.videoDurationSec}s` : 'Video'}</span>
                </span>
              )}
              {item.priceDropped && (
                <span className="px-2 py-1 rounded-full text-[10px] font-extrabold bg-[#059669] text-white inline-flex items-center gap-1 shadow-xs">
                  <Tag className="h-2.5 w-2.5" />
                  <span>{lang === 'ru' ? 'Цена снижена' : lang === 'uz_cyr' ? 'Нарх тушди' : 'Narx tushdi'}</span>
                </span>
              )}
              {item.isSoldOut && (
                <span className="px-2 py-1 rounded-full text-[10px] font-extrabold bg-slate-900/85 text-white shadow-xs">
                  {lang === 'ru' ? 'Продано / Закрыто' : lang === 'uz_cyr' ? 'Сотилди / Ёпилди' : 'Sotildi / Yopildi'}
                </span>
              )}
            </div>

            {!item.videoUrl && (
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
                <div className="flex items-center gap-1.5">
                  {item.photos && item.photos.length > 1 && (
                    <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold font-mono-num">
                      1/{item.photos.length}
                    </span>
                  )}
                  {item.rating >= 4.8 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 inline-flex items-center gap-0.5 shadow-xs">
                      <Crown className="h-2.5 w-2.5" />
                      <span>{item.rating >= 4.9 ? '4.9+ Top' : '4.8+ Top'}</span>
                    </span>
                  )}
                </div>
                {(() => {
                  const catMeta = CATEGORY_META[item.category];
                  const CIcon = catMeta.Icon;
                  const subMeta = getSubCategoryMeta(item.category, item.subCategory);
                  return (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border inline-flex items-center gap-1 shadow-xs max-w-[60%] truncate ${catMeta.softBadge}`}>
                      <CIcon className="h-2.5 w-2.5 shrink-0" />
                      <span className="truncate">
                        {subMeta ? subMeta.label[lang] : UI_TEXT.categories[item.category][lang]}
                      </span>
                    </span>
                  );
                })()}
              </div>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleSave(item.id);
              }}
              aria-label="Bookmark"
              className="absolute top-2.5 right-2.5 h-10 w-10 rounded-full bg-black/55 backdrop-blur-md text-white flex items-center justify-center cursor-pointer hover:bg-black/75"
            >
              <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
            </button>

            {doubleTapBurstId === item.id && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="h-16 w-16 rounded-full bg-white/90 shadow-xl flex items-center justify-center animate-heart-pop">
                  <Heart className="h-9 w-9 fill-rose-500 text-rose-500" />
                </div>
              </div>
            )}
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between gap-3">
            <div>
              <div className={`text-xs flex items-center justify-between gap-2 ${theme.mutedText}`}>
                <span className="truncate">
                  {item.region ? `${item.region} · ` : ''}
                  {item.district[lang]} · {item.mahalla[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold shrink-0">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      item.isSoldOut || (isOwnItem && profileWorkingStatus === 'busy')
                        ? 'bg-amber-500'
                        : 'bg-[#059669]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className={item.isSoldOut ? 'text-amber-600 dark:text-amber-400' : 'text-[#059669] dark:text-emerald-400'}>
                    {item.isSoldOut
                      ? lang === 'ru'
                        ? 'Закрыто'
                        : lang === 'uz_cyr'
                          ? 'Ёпилди'
                          : 'Yopildi'
                      : isOwnItem && profileWorkingStatus === 'busy'
                        ? lang === 'ru'
                          ? 'Занят'
                          : lang === 'uz_cyr'
                            ? 'Банд'
                            : 'Bandman'
                        : lang === 'ru'
                          ? 'На связи'
                          : lang === 'uz_cyr'
                            ? 'Ҳозир олади'
                            : 'Buyurtma oladi'}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-1 min-w-0">
                <h3 className="text-base font-bold leading-snug truncate">{item.name[lang]}</h3>
                {renderVerifiedCheck(item, 'h-4 w-4')}
              </div>
              <p className={`text-xs mt-1 line-clamp-2 ${theme.mutedText}`}>{item.specialty[lang]}</p>
              <div className={`text-[11px] mt-1 font-medium ${theme.mutedText}`}>{item.responseTime[lang]}</div>

              <div className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mt-3 font-mono-num ${theme.mutedText}`}>
                <span className="inline-flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  {item.rating.toFixed(1)}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {item.experienceYears} {UI_TEXT.cardActions.yearsExp[lang]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1" title={lang === 'ru' ? 'Просмотры' : 'Ko‘rishlar'}>
                  <Eye className="h-3.5 w-3.5" />
                  {getListingViews(item)}
                </span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(item.id);
                  }}
                  aria-label="Like"
                  className={`inline-flex items-center gap-1 font-bold cursor-pointer px-1.5 py-0.5 rounded-lg transition-colors ${
                    likedIds.includes(item.id)
                      ? 'text-rose-500 bg-rose-500/10'
                      : 'hover:text-rose-500'
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${likedIds.includes(item.id) ? 'fill-current' : ''}`} />
                  <span>{getListingLikes(item)}</span>
                </button>
              </div>
              {((item.featurePerks && item.featurePerks.length > 0) ||
                (item.branches && item.branches.length > 0)) && (
                <p className={`text-[11px] font-semibold mt-1.5 ${theme.accentText}`}>
                  {[
                    ...(item.featurePerks || []).slice(0, 2).map((p) => FEATURE_PERK_LABELS[p][lang]),
                    ...(item.branches && item.branches.length > 0
                      ? [
                          lang === 'ru'
                            ? `${item.branches.length} филиал(ов)`
                            : `${item.branches.length} filial`,
                        ]
                      : []),
                  ].join(' · ')}
                </p>
              )}
            </div>

            <div className={`pt-3 border-t ${theme.divider} flex items-center justify-between gap-2`}>
              <div>
                {item.priceDropped && item.previousPriceUzs && (
                  <div className={`text-[10px] line-through font-mono-num ${theme.mutedText}`}>
                    {formatMoney(item.previousPriceUzs, currency, lang)}
                  </div>
                )}
                <div className="text-sm font-extrabold font-mono-num">
                  {formatMoney(item.startingPrice, currency, lang)}
                </div>
                <div className={`text-[11px] ${theme.mutedText}`}>{item.priceUnit[lang]}</div>
              </div>
              <div className="flex items-center gap-1.5">
                {showManage ? (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openEditListingModal(item, 'analytics');
                      }}
                      aria-label={lang === 'ru' ? 'Аналитика' : 'Tahlil'}
                      className={`p-2 rounded-xl min-h-[40px] min-w-[40px] inline-flex items-center justify-center cursor-pointer ${theme.secondaryBtn}`}
                    >
                      <BarChart3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openEditListingModal(item, 'edit');
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold min-h-[40px] inline-flex items-center gap-1 cursor-pointer ${theme.secondaryBtn}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>{lang === 'ru' ? 'Изменить' : lang === 'uz_cyr' ? 'Таҳрирлаш' : 'Boshqarish'}</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const firstWork = item.works?.[0];
                      addWorkToCart(
                        firstWork?.id || `w-${item.id}`,
                        item.id,
                        firstWork?.title || item.name,
                        item.name,
                        firstWork?.priceUzs ?? item.startingPrice,
                        firstWork?.unit || item.priceUnit,
                      );
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold min-h-[40px] cursor-pointer ${theme.secondaryBtn}`}
                  >
                    {UI_TEXT.cardActions.order[lang]}
                  </button>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openContactModal(item);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold min-h-[40px] cursor-pointer ${theme.accentBtn}`}
                >
                  {UI_TEXT.cardActions.contact[lang]}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderPartialZoneMap = (compact = false) => {
    const outerRadius = compact ? 38 : 48;
    const innerRadius = compact ? 22 : 28;
    const zoneMatchesCount = listings.filter((item) =>
      activeAreaZone.matchTokens.some((tok) =>
        `${item.district.uz_lat} ${item.mahalla.uz_lat}`.toLowerCase().includes(tok),
      ),
    ).length;

    return (
      <div
        className={`relative rounded-2xl overflow-hidden border ${
          screenMode === 'dark'
            ? 'bg-gradient-to-br from-[#0F1B35] via-[#132347] to-[#0B1426] border-slate-700/80'
            : screenMode === 'solar'
              ? 'bg-amber-50 border-2 border-slate-950'
              : 'bg-gradient-to-br from-blue-50 via-indigo-50/70 to-emerald-50/60 border-stone-200/90'
        }`}
      >
        <svg
          viewBox="0 0 320 156"
          className={`w-full ${compact ? 'h-28' : 'h-44'} block select-none`}
          role="img"
          aria-label={areaCustomText}
        >
          {/* Soft neighborhood grid lines (no exact street/house details) */}
          <g
            stroke={screenMode === 'dark' ? '#334155' : '#cbd5e1'}
            strokeWidth="0.7"
            strokeDasharray="4 4"
            opacity="0.55"
          >
            <line x1="0" y1="42" x2="320" y2="42" />
            <line x1="0" y1="84" x2="320" y2="84" />
            <line x1="0" y1="124" x2="320" y2="124" />
            <line x1="76" y1="0" x2="76" y2="156" />
            <line x1="160" y1="0" x2="160" y2="156" />
            <line x1="244" y1="0" x2="244" y2="156" />
          </g>

          {/* Stylized canal/valley curve */}
          <path
            d="M 10 132 Q 110 88 188 94 T 312 46"
            fill="none"
            stroke={screenMode === 'dark' ? '#38bdf8' : '#60a5fa'}
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.35"
          />

          {/* Selected General Area Radius Circle (NOT a house pin) */}
          <circle
            cx={activeAreaZone.cx}
            cy={activeAreaZone.cy}
            r={outerRadius}
            fill={screenMode === 'dark' ? 'rgba(59,130,246,0.18)' : 'rgba(29,78,216,0.13)'}
            stroke={screenMode === 'dark' ? '#60a5fa' : '#1D4ED8'}
            strokeWidth="1.6"
            strokeDasharray="5 4"
          />
          <circle
            cx={activeAreaZone.cx}
            cy={activeAreaZone.cy}
            r={innerRadius}
            fill={screenMode === 'dark' ? 'rgba(16,185,129,0.22)' : 'rgba(5,150,105,0.18)'}
            stroke={screenMode === 'dark' ? '#34d399' : '#059669'}
            strokeWidth="1.5"
          />

          {/* Clickable District Zone Nodes */}
          {AREA_ZONES.map((z) => {
            const isSelected = z.id === activeAreaZone.id;
            return (
              <g
                key={z.id}
                onClick={() => handleSelectAreaZone(z)}
                className="cursor-pointer"
              >
                <circle
                  cx={z.cx}
                  cy={z.cy}
                  r={isSelected ? 7 : 5}
                  fill={isSelected ? '#1D4ED8' : screenMode === 'dark' ? '#64748b' : '#94a3b8'}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text
                  x={z.cx}
                  y={z.cy + (z.cy < 85 ? -11 : 17)}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight={isSelected ? '800' : '600'}
                  fill={
                    screenMode === 'dark'
                      ? isSelected
                        ? '#93c5fd'
                        : '#cbd5e1'
                      : isSelected
                        ? '#1e3a8a'
                        : '#475569'
                  }
                >
                  {z.shortLabel[lang]}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Bottom overlay summary pill */}
        <div className="px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] border-t border-slate-400/20">
          <span className="font-bold flex items-center gap-1.5 truncate">
            <Compass className={`h-3.5 w-3.5 shrink-0 ${theme.accentText}`} />
            <span className="truncate">
              ~{areaRadiusKm} km · {areaGeoSource === 'geo' ? 'GPS' : areaGeoSource === 'manual' ? (lang === 'ru' ? 'Вручную' : 'Qo‘lda') : (lang === 'ru' ? 'Зона' : 'Hudud')}
            </span>
          </span>
          <span className={`font-semibold ${theme.emeraldText}`}>
            {zoneMatchesCount > 0 ? zoneMatchesCount : listings.length}{' '}
            {lang === 'ru' ? 'мастеров рядом' : lang === 'uz_cyr' ? 'та уста яқин' : 'ta usta yaqin'}
          </span>
        </div>
      </div>
    );
  };

  const userListings = useMemo(
    () => listings.filter((l) => !INITIAL_LISTINGS.some((init) => init.id === l.id)),
    [listings],
  );

  const userStorefrontFallbackListing = useMemo<ListingItem>(
    () => ({
      id: 'user-storefront-profile',
      type: profileTier === 'ordinary' ? 'craft' : 'shop',
      category: 'masters_services',
      subCategory: 'welder',
      region: profileRegion,
      name: {
        uz_lat: profileDisplayName,
        uz_cyr: profileDisplayName,
        ru: profileDisplayName,
      },
      specialty: {
        uz_lat: profileBio,
        uz_cyr: profileBio,
        ru: profileBio,
      },
      mahalla: {
        uz_lat: profileDistrict,
        uz_cyr: profileDistrict,
        ru: profileDistrict,
      },
      district: {
        uz_lat: profileDistrict,
        uz_cyr: profileDistrict,
        ru: profileDistrict,
      },
      landmark: {
        uz_lat: areaCustomText,
        uz_cyr: areaCustomText,
        ru: areaCustomText,
      },
      phone: profileContactPhone,
      telegram: profileContactTelegram.replace(/^@/, ''),
      whatsapp: profileContactPhone,
      instagram: profileUsername.replace(/^@/, ''),
      ownerUsername: profileUsername,
      ownerRole: profileTier === 'brand' || profileTier === 'dealer' ? 'brand' : profileTier === 'seller' ? 'seller' : 'ordinary',
      rating: 4.9,
      experienceYears: 3,
      completedJobs: 18,
      startingPrice: 120000,
      priceUnit: { uz_lat: 'xizmatdan', uz_cyr: 'хизматдан', ru: 'от услуги' },
      verified: isVerified || profileTier !== 'ordinary',
      responseTime: { uz_lat: 'Tez javob beradi', uz_cyr: 'Тез жавоб беради', ru: 'Быстро отвечает' },
      sampleService: { uz_lat: profileBio, uz_cyr: profileBio, ru: profileBio },
      activityRoles: userBusinessRoles,
      image: profileAvatarUrl || VIP_IMAGE,
      works: [],
      isOwn: true,
    }),
    [
      profileTier,
      profileRegion,
      profileDisplayName,
      profileBio,
      profileDistrict,
      areaCustomText,
      profileContactPhone,
      profileContactTelegram,
      profileUsername,
      isVerified,
      userBusinessRoles,
      profileAvatarUrl,
    ],
  );

  // 3 Strictly Non-Overlapping 24/7 Ad Placements (3 Active Slots Rotating Sequentially)
  type AdTickerSlide = {
    id: string;
    listing: ListingItem;
    headline: string;
    advertiserName: string;
    advertiserHandle: string;
    mediaType: 'image' | 'video';
    bannerImageUrl?: string;
    videoUrl?: string;
  };

  const buildBookedAdSlide = useCallback(
    (s: BookedAdSlot, fallbackListing: ListingItem): AdTickerSlide => {
      const targetListing =
        (s.linkedListingId ? listings.find((l) => l.id === s.linkedListingId) : undefined) ||
        userListings[0] ||
        userStorefrontFallbackListing ||
        fallbackListing;
      return {
        id: s.id,
        listing: targetListing,
        headline: s.businessName,
        advertiserName: s.advertiserName || targetListing.name[lang],
        advertiserHandle:
          s.advertiserHandle || targetListing.ownerUsername || `@${targetListing.telegram}`,
        mediaType: s.mediaType === 'video' && s.videoUrl ? 'video' : 'image',
        bannerImageUrl: s.bannerImageUrl,
        videoUrl: s.videoUrl,
      };
    },
    [listings, userListings, userStorefrontFallbackListing, lang],
  );

  // Strictly disjoint 3-tier pools so NO listing overlaps across Umumiy, Sotuvchilar, and Brend tickers
  const { generalBannerSlides, sellerStripSlides, brandSpotlightSlides } = useMemo(() => {
    const wrapDefault = (prefix: string, listing: ListingItem): AdTickerSlide => ({
      id: `${prefix}-${listing.id}`,
      listing,
      headline: listing.specialty[lang],
      advertiserName: listing.name[lang],
      advertiserHandle: listing.ownerUsername || `@${listing.telegram}`,
      mediaType: listing.videoUrl ? 'video' : 'image',
      bannerImageUrl: undefined,
      videoUrl: listing.videoUrl,
    });

    // Tier 3: Brand & Major Business Spotlight (strictly brand / brand_network / dealer-wholesale)
    const brandDefaultPool = listings
      .filter(
        (l) =>
          l.ownerRole === 'brand' ||
          l.activityRoles.includes('brand_network') ||
          l.id === 'vodiy-stanok-logistika' ||
          l.id === 'andijon-smart-texnika',
      )
      .slice(0, 3);
    const brandIds = new Set(brandDefaultPool.map((l) => l.id));

    // Tier 2: Verified Seller / Master Strip (strictly seller/craft, never brandIds or ordinary)
    const sellerDefaultPool = listings
      .filter(
        (l) =>
          !brandIds.has(l.id) &&
          l.ownerRole !== 'brand' &&
          l.ownerRole !== 'ordinary' &&
          !l.activityRoles.includes('brand_network') &&
          (l.ownerRole === 'seller' ||
            l.id === 'usta-bahromjon' ||
            l.id === 'andijon-atlas-atelier' ||
            l.id === 'usta-sardor-temir' ||
            l.type === 'craft'),
      )
      .slice(0, 3);
    const sellerIds = new Set(sellerDefaultPool.map((l) => l.id));

    // Tier 1: Umumiy Reklama (strictly disjoint from Tier 2 and Tier 3)
    const generalDefaultPool = listings
      .filter((l) => !brandIds.has(l.id) && !sellerIds.has(l.id))
      .slice(0, 3);

    const activeGeneralBooked = bookedAdSlots
      .filter((s) => s.slotType === 'top_banner' && s.expiresAt > nowTick)
      .map((s) => buildBookedAdSlide(s, generalDefaultPool[0] || listings[0]));
    const activeSellerBooked = bookedAdSlots
      .filter((s) => s.slotType === 'feed_slot' && s.expiresAt > nowTick)
      .map((s) => buildBookedAdSlide(s, sellerDefaultPool[0] || listings[0]));
    const activeBrandBooked = bookedAdSlots
      .filter((s) => s.slotType === 'search_spotlight' && s.expiresAt > nowTick)
      .map((s) => buildBookedAdSlide(s, brandDefaultPool[0] || listings[0]));

    return {
      generalBannerSlides: [
        ...activeGeneralBooked,
        ...generalDefaultPool.map((l) => wrapDefault('gen', l)),
      ].slice(0, 3),
      sellerStripSlides: [
        ...activeSellerBooked,
        ...sellerDefaultPool.map((l) => wrapDefault('sel', l)),
      ].slice(0, 3),
      brandSpotlightSlides: [
        ...activeBrandBooked,
        ...brandDefaultPool.map((l) => wrapDefault('brd', l)),
      ].slice(0, 3),
    };
  }, [listings, bookedAdSlots, nowTick, lang, buildBookedAdSlide]);

  // Compact YouTube-stream-style 3-slot rotating live ticker strip (media/5-7s video + headline + @username ONLY)
  const renderAdTickerStrip = (
    zoneTitle: string,
    slides: AdTickerSlide[],
    accentClass: string,
    keyPrefix: string,
  ) => {
    if (slides.length === 0) return null;
    const activeIdx = adTickerIdx % slides.length;
    const activeSlide = slides[activeIdx] || slides[0];
    const isMediaBroken = Boolean(brokenAdMediaIds[activeSlide.id]);

    return (
      <section data-no-swipe="true" className="space-y-1">
        <div className="flex items-center justify-between px-1">
          <span className={`text-[10px] font-extrabold uppercase tracking-wider ${accentClass}`}>
            {zoneTitle}
          </span>
        </div>
        <button
          type="button"
          onClick={() => openContactModal(activeSlide.listing)}
          className={`w-full rounded-2xl p-1.5 pr-3 flex items-center gap-3 text-left cursor-pointer ios-press overflow-hidden min-h-[58px] ${theme.cardBg}`}
        >
          <div className="relative w-16 sm:w-20 h-11 sm:h-12 rounded-xl overflow-hidden shrink-0 bg-slate-900/10">
            {!isMediaBroken && activeSlide.mediaType === 'video' && activeSlide.videoUrl ? (
              <video
                key={`${keyPrefix}-v-${activeSlide.id}`}
                src={activeSlide.videoUrl}
                poster={activeSlide.bannerImageUrl}
                autoPlay
                loop
                muted
                playsInline
                onError={() =>
                  setBrokenAdMediaIds((prev) => ({ ...prev, [activeSlide.id]: true }))
                }
                className="w-full h-full object-cover"
              />
            ) : !isMediaBroken && activeSlide.bannerImageUrl ? (
              <img
                src={activeSlide.bannerImageUrl}
                alt={activeSlide.headline}
                onError={() =>
                  setBrokenAdMediaIds((prev) => ({ ...prev, [activeSlide.id]: true }))
                }
                className="w-full h-full object-cover"
              />
            ) : (
              renderListingVisual(activeSlide.listing, 'w-full h-full object-cover', true)
            )}
          </div>
          <div key={`${keyPrefix}-${activeSlide.id}`} className="min-w-0 flex-1 animate-ticker-slide">
            <div className="text-xs sm:text-sm font-extrabold truncate leading-tight">
              {activeSlide.headline}
            </div>
            <div className="flex items-center gap-1 min-w-0 text-[11px] mt-0.5">
              <span className={`font-semibold truncate ${theme.mutedText}`}>
                {activeSlide.advertiserName}
              </span>
              <span className={`font-bold truncate shrink-0 ${theme.accentText}`}>
                · {activeSlide.advertiserHandle}
              </span>
              {renderVerifiedCheck(activeSlide.listing, 'h-3.5 w-3.5', true)}
            </div>
          </div>
          {slides.length > 1 && (
            <span className="flex items-center gap-1 shrink-0 pl-1" aria-hidden="true">
              {slides.map((s, idx) => (
                <span
                  key={`${keyPrefix}-dot-${s.id}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIdx
                      ? 'w-3.5 bg-[#1D4ED8] dark:bg-blue-400'
                      : 'w-1.5 bg-slate-400/45 dark:bg-slate-600'
                  }`}
                />
              ))}
            </span>
          )}
        </button>
      </section>
    );
  };

  const recentlyViewedListings = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => listings.find((l) => l.id === id))
        .filter((x): x is ListingItem => Boolean(x)),
    [recentlyViewedIds, listings],
  );

  const profileCompletionPct = useMemo(
    () => 40 + (profileAvatarUrl ? 20 : 0) + (isVerified ? 20 : 0) + (userListings.length > 0 ? 20 : 0),
    [profileAvatarUrl, isVerified, userListings.length],
  );

  const cloudSyncPayloadInfo = useMemo(() => {
    const payload = {
      schema: 'supabase_ready_v1',
      account: {
        handle: profileUsername,
        displayName: profileDisplayName,
        tier: profileTier,
        verified: isVerified,
        verifiedMethod,
        roles: userBusinessRoles,
        areaZoneId,
        areaRadiusKm,
        pinProtected: secretPinEnabled,
      },
      publishedListings: userListings.map((item) => ({
        id: item.id,
        title: item.name.uz_lat,
        category: item.category,
        subCategory: item.subCategory || null,
        district: item.district.uz_lat,
        priceUzs: item.startingPrice,
        photoCount: item.photos?.length || 1,
      })),
      activePlan: activeSubscription
        ? {
            plan: activeSubscription.plan,
            expiresAt: activeSubscription.expiresAt,
            postsUsed: activeSubscription.postsUsed,
            postsAllowance: activeSubscription.postsAllowance,
          }
        : null,
      chatThreadsCount: Object.keys(chatThreads).length,
    };
    const json = JSON.stringify(payload);
    return {
      payload,
      bytes: json.length,
    };
  }, [
    profileUsername,
    profileDisplayName,
    profileTier,
    isVerified,
    verifiedMethod,
    userBusinessRoles,
    areaZoneId,
    areaRadiusKm,
    secretPinEnabled,
    userListings,
    activeSubscription,
    chatThreads,
  ]);

  // Initial Language Selector Screen
  if (!hasPickedLang) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center p-6 ${theme.pageBg}`}>
        <div className={`w-full max-w-lg rounded-3xl p-6 sm:p-8 ${theme.cardBg}`}>
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Mahalla Katalogi</h1>
              <p className={`text-sm mt-1 ${theme.mutedText}`}>Andijon · Buloqboshi · O‘zbekiston</p>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-600/25">
              <Globe className="h-6 w-6" />
            </div>
          </div>

          <h2 className="text-base font-bold mb-2 text-balance">{UI_TEXT.langScreenTitle.uz_lat}</h2>
          <p className={`text-sm leading-relaxed mb-6 ${theme.mutedText}`}>{UI_TEXT.langScreenSubtitle.uz_lat}</p>

          <div className="space-y-3">
            {[
              { code: 'uz_lat' as Lang, title: 'O‘zbekcha (Lotin)', sub: 'Asosiy davlat tili · Andijon va Buloqboshi' },
              { code: 'uz_cyr' as Lang, title: 'Ўзбекча (Кирилл)', sub: 'Ўзбек тили кирилл ёзувида' },
              { code: 'ru' as Lang, title: 'Русский язык', sub: 'Каталог мастеров и местных магазинов' },
            ].map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => selectLanguageInitial(item.code)}
                className={`w-full min-h-[60px] flex items-center justify-between gap-4 rounded-2xl px-5 py-3.5 text-left transition-transform active:scale-[0.99] cursor-pointer ${theme.secondaryBtn}`}
              >
                <div>
                  <div className="font-bold text-base">{item.title}</div>
                  <div className={`text-xs mt-0.5 ${theme.mutedText}`}>{item.sub}</div>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 opacity-70" />
              </button>
            ))}
          </div>

          <div className={`mt-6 pt-4 border-t ${theme.divider} flex items-center gap-2 text-xs ${theme.mutedText}`}>
            <ShieldCheck className={`h-4 w-4 shrink-0 ${theme.accentText}`} />
            <span>{UI_TEXT.guestBadge.uz_lat}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col overflow-x-hidden scrollbar-none transition-colors duration-150 ${theme.pageBg}`}>
      {/* Toast notification */}
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-slate-900/95 backdrop-blur-md text-white dark:bg-emerald-600/95 text-sm font-medium shadow-xl flex items-center gap-2 max-w-[90vw]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span className="truncate">{toast}</span>
        </div>
      )}

      {/* Top Navigation Bar */}
      <header className={`sticky top-0 z-30 h-13 sm:h-14 ${theme.headerBg}`}>
        <div className="max-w-6xl mx-auto h-full px-4 flex items-center justify-between gap-3">
          {/* Brand + AI Assistant trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleTabClick('home')}
              className="font-display text-base sm:text-lg font-extrabold tracking-tight whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2"
            >
              <span
                className="h-3 w-3 rounded-sm bg-gradient-to-br from-indigo-600 to-blue-500 inline-block shadow-xs"
                aria-hidden="true"
              />
              <span>{UI_TEXT.brand[lang]}</span>
            </button>
            <button
              type="button"
              onClick={() => setAiOpen(true)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer min-h-[32px] ${theme.activePill}`}
            >
              <Bot className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{UI_TEXT.aiBtn[lang]}</span>
              <span className="sm:hidden">AI</span>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5">
            {TAB_ORDER.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleTabClick(tab)}
                  className={`text-sm font-semibold whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? `border-current ${theme.accentText}`
                      : `border-transparent ${theme.mutedText} hover:opacity-100`
                  }`}
                >
                  {UI_TEXT.tabs[tab][lang]}
                  {tab === 'chat' && cartTotalCount > 0 ? ` (${cartTotalCount})` : ''}
                </button>
              );
            })}
          </nav>

          {/* Language, Offline/Install & Screen Mode Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {!isOnline && (
              <span
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap ${theme.warnBg}`}
                title={lang === 'ru' ? 'Офлайн-режим (кэш)' : 'Oflayn rejim (kesh)'}
              >
                <WifiOff className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{lang === 'ru' ? 'Офлайн' : 'Oflayn'}</span>
              </span>
            )}
            {!isStandaloneApp && (
              <button
                type="button"
                onClick={handleTriggerPwaInstall}
                aria-label={lang === 'ru' ? 'Установить приложение' : 'Ilovani o‘rnatish'}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold min-h-[36px] whitespace-nowrap cursor-pointer ${theme.accentBtn}`}
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden md:inline">
                  {lang === 'ru' ? 'Установить' : lang === 'uz_cyr' ? 'Ўрнатиш' : 'O‘rnatish'}
                </span>
              </button>
            )}
            <div
              className={`flex items-center rounded-lg p-0.5 text-xs font-semibold ${
                screenMode === 'solar'
                  ? 'border-2 border-black bg-white'
                  : screenMode === 'dark'
                    ? 'bg-slate-800 border border-slate-700'
                    : 'bg-slate-100 border border-slate-200'
              }`}
              role="group"
              aria-label="Language"
            >
              {(['uz_lat', 'uz_cyr', 'ru'] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-2 py-1 rounded-md whitespace-nowrap cursor-pointer transition-colors ${
                    lang === code ? theme.activePill : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  {code === 'uz_lat' ? 'UZ' : code === 'uz_cyr' ? 'ЎЗ' : 'RU'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleSoundEnabled}
              aria-label={
                soundEnabled
                  ? lang === 'ru'
                    ? 'Выключить звук'
                    : 'Ovozlarni o‘chirish'
                  : lang === 'ru'
                    ? 'Включить звук'
                    : 'Ovozlarni yoqish'
              }
              title={
                soundEnabled
                  ? lang === 'ru'
                    ? 'Звук включён'
                    : 'Ovozlar yoqilgan'
                  : lang === 'ru'
                    ? 'Без звука'
                    : 'Ovozlar o‘chiq'
              }
              className={`inline-flex items-center justify-center h-9 w-9 rounded-lg cursor-pointer shrink-0 ${
                soundEnabled ? theme.secondaryBtn : theme.inactivePill
              }`}
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 opacity-70" />}
            </button>

            <button
              type="button"
              onClick={() => setNotificationsOpen(true)}
              aria-label={lang === 'ru' ? 'Уведомления' : lang === 'uz_cyr' ? 'Билдиришномалар' : 'Bildirishnomalar'}
              className={`relative inline-flex items-center justify-center h-9 w-9 rounded-lg cursor-pointer shrink-0 ${theme.secondaryBtn}`}
            >
              <Bell className="h-4 w-4" />
              {unreadNotifCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#059669] text-white text-[10px] font-extrabold font-mono-num flex items-center justify-center shadow-xs">
                  {unreadNotifCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                setScreenMode((m) => (m === 'light' ? 'solar' : m === 'solar' ? 'dark' : 'light'))
              }
              aria-label={UI_TEXT.screenModes.label[lang]}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold min-h-[36px] whitespace-nowrap cursor-pointer ${theme.secondaryBtn}`}
            >
              {screenMode === 'light' && <Sun className="h-3.5 w-3.5" />}
              {screenMode === 'solar' && <Contrast className="h-3.5 w-3.5" />}
              {screenMode === 'dark' && <Moon className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{UI_TEXT.screenModes[screenMode][lang]}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main
        className="flex-1 w-full max-w-6xl mx-auto px-4 pt-3.5 pb-24 lg:pb-12 overflow-x-hidden scrollbar-none will-change-transform"
        onTouchStart={handleContainerTouchStart}
        onTouchEnd={handleContainerTouchEnd}
      >
        {/* Subtle Offline Cached Resilience Notice */}
        {!isOnline && (
          <div className={`mb-3 rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold ${theme.warnBg}`}>
            <span className="inline-flex items-center gap-2 min-w-0">
              <WifiOff className="h-4 w-4 shrink-0 text-[#D97706]" />
              <span className="truncate">
                {lang === 'ru'
                  ? 'Офлайн-режим: сохранённые посты, история, корзина и черновик доступны с устройства.'
                  : lang === 'uz_cyr'
                    ? 'Офлайн режим: кешланган эълонлар, сақланганлар ва қоралама қурилмангиздан ишламоқда.'
                    : 'Oflayn rejim: keshlangan e’lonlar, saqlanganlar va qoralama qurilmangizdan ishlamoqda.'}
              </span>
            </span>
          </div>
        )}

        {/* ======================== TAB 1: HOME ======================== */}
        {activeTab === 'home' && (
          <div key="tab-home" className="space-y-6 animate-tab-enter">

            {/* Ethical Zeigarnik Progress Bar (Profile completion or Pending Cart order) */}
            {(cart.length > 0 || profileCompletionPct < 100) && (
              <button
                type="button"
                onClick={() => {
                  if (cart.length > 0) {
                    setChatSubTab('cart');
                    setActiveTab('chat');
                  } else if (!profileAvatarUrl || !isVerified) {
                    setActiveTab('profile');
                  } else {
                    setActiveTab('add');
                  }
                }}
                className={`w-full rounded-2xl p-3 sm:p-3.5 text-left transition-all active:scale-[0.995] cursor-pointer flex items-center justify-between gap-3 ${theme.cardBg}`}
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="truncate">
                      {cart.length > 0
                        ? lang === 'ru'
                          ? `В корзине есть несогласованный предзаказ (${cartTotalCount})`
                          : lang === 'uz_cyr'
                            ? `Саватда келишилмаган буюртма бор (${cartTotalCount} та)`
                            : `Savatda kelishilmagan buyurtma bor (${cartTotalCount} ta)`
                        : lang === 'ru'
                          ? `Профиль готов на ${profileCompletionPct}% — ${
                              !profileAvatarUrl
                                ? 'добавьте фото'
                                : !isVerified
                                  ? 'подтвердите номер'
                                  : 'добавьте объявление'
                            }`
                          : lang === 'uz_cyr'
                            ? `Профил ${profileCompletionPct}% тайёр — ${
                                !profileAvatarUrl
                                  ? 'расм қўшинг'
                                  : !isVerified
                                    ? 'рақамни тасдиқланг'
                                    : 'илк эълон қўшинг'
                              }`
                            : `Profil ${profileCompletionPct}% tayyor — ${
                                !profileAvatarUrl
                                  ? 'rasm qo‘shing'
                                  : !isVerified
                                    ? 'raqamni tasdiqlang'
                                    : 'ilk e’loningizni qo‘shing'
                              }`}
                    </span>
                    <span className={`font-mono-num shrink-0 ${cart.length > 0 ? 'text-[#D97706] dark:text-amber-400' : theme.accentText}`}>
                      {cart.length > 0 ? `${cartTotalCount} ta` : `${profileCompletionPct}%`}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-stone-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        cart.length > 0 ? 'bg-[#D97706]' : 'bg-[#1D4ED8] dark:bg-blue-500'
                      }`}
                      style={{ width: `${cart.length > 0 ? 75 : profileCompletionPct}%` }}
                    />
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 opacity-60" />
              </button>
            )}

            {/* Zone 1: Compact YouTube-Style 3-Slot Rotating 24/7 Umumiy Reklama */}
            {renderAdTickerStrip(
              AD_SLOT_CATALOG.top_banner.title[lang],
              generalBannerSlides,
              theme.accentText,
              'home-top',
            )}

            {/* Leaders Section + Jump to Search Top Rating */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight">{UI_TEXT.leaders.title[lang]}</h2>
                  <p className={`text-sm mt-0.5 ${theme.mutedText}`}>{UI_TEXT.leaders.subtitle[lang]}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchSort('rating_desc');
                      setLeaderboardOpen(true);
                      handleTabClick('search');
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold min-h-[34px] inline-flex items-center gap-1.5 cursor-pointer ${theme.secondaryBtn}`}
                  >
                    <Trophy className="h-3.5 w-3.5 text-amber-500" />
                    <span>
                      {lang === 'ru'
                        ? `Топ рейтинг (${rankedListings.length}) →`
                        : lang === 'uz_cyr'
                          ? `Топ рейтинг (${rankedListings.length}) →`
                          : `Top reyting (${rankedListings.length}) →`}
                    </span>
                  </button>
                  {renderInfoBtn('leaders')}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { item: weekLeader, title: UI_TEXT.leaders.weekBadge[lang], icon: Hammer },
                  { item: monthLeader, title: UI_TEXT.leaders.monthBadge[lang], icon: Store },
                ].map(({ item, title, icon: RoleIcon }) => {
                  const isLiked = likedIds.includes(item.id);
                  return (
                    <div key={item.id} className={`rounded-2xl p-4 flex flex-col sm:flex-row gap-4 ${theme.cardBg}`}>
                      <div className="w-full sm:w-36 h-40 sm:h-auto rounded-xl overflow-hidden shrink-0">
                        {renderListingVisual(item)}
                      </div>
                      <div className="flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#D97706] dark:text-amber-400">
                              <Award className="h-4 w-4" />
                              <span>{title}</span>
                            </div>
                            <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${theme.emeraldBadge}`}>
                              ✓ {lang === 'ru' ? 'Проверен' : lang === 'uz_cyr' ? 'Тасдиқланган' : 'Tasdiqlangan'}
                            </span>
                          </div>
                          <h3 className="text-base font-bold mt-1">{item.name[lang]}</h3>
                          <p className={`text-xs mt-1 line-clamp-2 ${theme.mutedText}`}>{item.specialty[lang]}</p>
                          <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mt-2.5 font-mono-num ${theme.mutedText}`}>
                            <span className="inline-flex items-center gap-1 font-bold text-[#D97706] dark:text-amber-400">
                              <Star className="h-3.5 w-3.5 fill-current" />
                              {item.rating.toFixed(1)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {item.experienceYears} {UI_TEXT.cardActions.yearsExp[lang]}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Eye className="h-3.5 w-3.5" />
                              {getListingViews(item)}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleLike(item.id)}
                              className={`inline-flex items-center gap-1 font-bold cursor-pointer ${
                                isLiked ? 'text-rose-500' : 'hover:text-rose-500'
                              }`}
                            >
                              <Heart className={`h-3.5 w-3.5 ${isLiked ? 'fill-current' : ''}`} />
                              <span>{getListingLikes(item)}</span>
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openContactModal(item)}
                            className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold min-h-[40px] inline-flex items-center justify-center gap-1.5 cursor-pointer ${theme.accentBtn}`}
                          >
                            <RoleIcon className="h-3.5 w-3.5" />
                            <span>{UI_TEXT.cardActions.contact[lang]}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleSave(item.id)}
                            aria-label="Save"
                            className={`min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center cursor-pointer ${theme.secondaryBtn}`}
                          >
                            <Bookmark
                              className={`h-4 w-4 ${savedIds.includes(item.id) ? 'fill-current text-amber-500' : ''}`}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* History ("Oxirgi ko‘rilganlar") Horizontal Strip */}
            {recentlyViewedListings.length > 0 && (
              <section className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <History className={`h-4 w-4 ${theme.accentText}`} />
                    <h2 className="text-base sm:text-lg font-extrabold tracking-tight">
                      {lang === 'ru'
                        ? 'История · Недавно просмотренные'
                        : lang === 'uz_cyr'
                          ? 'Тарих · Охирги кўрилганлар'
                          : 'Tarix · Oxirgi ko‘rilganlar'}
                    </h2>
                  </div>
                  {renderInfoBtn('history')}
                </div>

                <div data-no-swipe="true" className="flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-1">
                  {recentlyViewedListings.map((recent) => (
                    <button
                      key={`hist-${recent.id}`}
                      type="button"
                      onClick={() => openContactModal(recent)}
                      className={`min-w-[235px] max-w-[250px] shrink-0 rounded-2xl p-3 text-left flex items-center gap-3 cursor-pointer transition-transform active:scale-[0.98] ${theme.cardBg}`}
                    >
                      <div className="h-13 w-13 rounded-xl overflow-hidden shrink-0">
                        {renderListingVisual(recent, 'w-full h-full object-cover', true)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-extrabold truncate">{recent.name[lang]}</div>
                        <div className={`text-[11px] truncate ${theme.mutedText}`}>{recent.district[lang]}</div>
                        <div className="flex items-center justify-between gap-1 text-[11px] font-mono-num mt-1">
                          <span className={`font-bold ${theme.accentText}`}>
                            {formatMoney(recent.startingPrice, currency, lang)}
                          </span>
                          <span className="inline-flex items-center gap-0.5 font-bold text-[#D97706] dark:text-amber-400">
                            <Star className="h-3 w-3 fill-current" />
                            {recent.rating.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Unified Compact Edge-Docked Catalog + Taobao "Siz uchun tavsiya" + 3-Mode Feed */}
            <section className="space-y-4">
              {renderUnifiedCatalog(
                selectedCategory,
                selectedSubCategory,
                setSelectedCategory,
                setSelectedSubCategory,
                'home',
              )}

              {/* Zone 2: Compact YouTube-Style 3-Slot Rotating Sotuvchilar Reklamasi */}
              {renderAdTickerStrip(
                AD_SLOT_CATALOG.feed_slot.title[lang],
                sellerStripSlides,
                theme.emeraldText,
                'home-mid',
              )}

              {/* Recommended Feed Header + Taobao Interest Signals + 3-Mode Display Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <Sparkles className={`h-4 w-4 shrink-0 ${theme.accentText}`} />
                    <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
                      {selectedCategory === 'all'
                        ? lang === 'ru'
                          ? 'Рекомендуем для вас'
                          : lang === 'uz_cyr'
                            ? 'Сиз учун тавсия'
                            : 'Siz uchun tavsiya'
                        : UI_TEXT.categories[selectedCategory][lang]}
                    </h2>
                  </div>
                  {topUserInterests.length > 0 && (
                    <p className={`text-xs ${theme.mutedText}`}>
                      {`${lang === 'ru' ? 'Ваши интересы:' : 'Qiziqishlaringiz:'} ${topUserInterests
                        .map((t) => t.meta.label[lang])
                        .join(' · ')}`}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {topUserInterests.length > 0 && (
                    <button
                      type="button"
                      onClick={resetInterestWeights}
                      className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold min-h-[36px] inline-flex items-center gap-1 cursor-pointer ${theme.secondaryBtn}`}
                      title={lang === 'ru' ? 'Сбросить интересы' : 'Tavsiyalarni yangilash'}
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>{lang === 'ru' ? 'Сброс' : 'Yangilash'}</span>
                    </button>
                  )}
                  {renderViewModeToggle(homeViewMode, setHomeViewMode)}
                </div>
              </div>

              <div className={getFeedGridClass(homeViewMode)}>
                {filteredHomeListings.map((item) => renderListingCardByMode(item, homeViewMode))}
              </div>
            </section>

            {/* Zone 3: Compact YouTube-Style 3-Slot Rotating Brend va Yirik Tadbirkorlar */}
            {renderAdTickerStrip(
              AD_SLOT_CATALOG.search_spotlight.title[lang],
              brandSpotlightSlides,
              theme.accentText,
              'home-bot',
            )}

            {/* Open-Data Directory Cards */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Building2 className={`h-5 w-5 ${theme.accentText}`} />
                  <h2 className="text-xl font-extrabold tracking-tight">{UI_TEXT.openData.title[lang]}</h2>
                </div>
                {renderInfoBtn('opendata')}
              </div>

              <div className={`rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm ${theme.warnBg}`}>
                <Info className="h-5 w-5 shrink-0 mt-0.5 text-indigo-600 dark:text-indigo-400" />
                <p className="leading-relaxed">{UI_TEXT.openData.disclaimer[lang]}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {OPEN_DATA_BUSINESSES.map((biz) => {
                  const isClaimedPending = claimedIds.includes(biz.id);
                  return (
                    <div key={biz.id} className={`rounded-2xl p-4 flex flex-col justify-between gap-4 ${theme.cardBg}`}>
                      <div className="space-y-2">
                        <div className={`text-xs flex items-center gap-1.5 ${theme.mutedText}`}>
                          <span>{biz.category[lang]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{biz.sourceLabel[lang]}</span>
                        </div>
                        <h3 className="text-base font-bold leading-snug">{biz.name[lang]}</h3>
                        <div className={`text-xs space-y-1.5 ${theme.mutedText}`}>
                          <p className="flex items-start gap-1.5">
                            <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                            <span>{biz.address[lang]}</span>
                          </p>
                          <p className="flex items-center gap-1.5 font-mono-num">
                            <Clock className="h-3.5 w-3.5 shrink-0" />
                            <span>{biz.hours}</span>
                          </p>
                          <button
                            type="button"
                            onClick={() => handleCopyPhone(biz.phonePublic)}
                            className="inline-flex items-center gap-1.5 font-mono-num hover:underline cursor-pointer text-left"
                          >
                            <Phone className="h-3.5 w-3.5 shrink-0" />
                            <span>{biz.phonePublic}</span>
                            <Copy className="h-3 w-3 opacity-70" />
                          </button>
                        </div>
                      </div>

                      {isClaimedPending ? (
                        <div className={`rounded-xl px-3 py-2.5 text-xs font-semibold flex items-center gap-2 ${theme.emeraldBadge}`}>
                          <FileCheck2 className="h-4 w-4 shrink-0" />
                          <span>{UI_TEXT.openData.claimPending[lang]}</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setClaimBusiness(biz);
                            setClaimOwnerName('');
                            setClaimPhone('+998 ');
                            setClaimProofDetail('');
                          }}
                          className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold min-h-[44px] cursor-pointer flex items-center justify-center gap-2 ${theme.secondaryBtn}`}
                        >
                          <ShieldCheck className="h-4 w-4" />
                          <span>{UI_TEXT.openData.claimBtn[lang]}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ======================== TAB 2: SEARCH (STAGE 2 UZUM FILTERS + EXTERNAL FALLBACK + COMPARISON) ======================== */}
        {activeTab === 'search' && (
          <div key="tab-search" className="space-y-6 animate-tab-enter">
            {/* Zone 3: Compact YouTube-Style 3-Slot Rotating Brend va Yirik Tadbirkorlar (Top of Search) */}
            {renderAdTickerStrip(
              AD_SLOT_CATALOG.search_spotlight.title[lang],
              brandSpotlightSlides,
              theme.accentText,
              'search-top',
            )}
            {/* Search Input + Uzum Collapsible Filter Trigger */}
            <section className={`rounded-2xl p-4 sm:p-5 space-y-4 ${theme.cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h1 className="text-xl font-extrabold">{UI_TEXT.tabs.search[lang]}</h1>
                  <button
                    type="button"
                    onClick={() => setAreaMapOpen(true)}
                    className={`mt-1 inline-flex items-center gap-1.5 text-[11px] font-bold cursor-pointer ${theme.accentText}`}
                  >
                    <Compass className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate max-w-[230px] sm:max-w-none">
                      {areaCustomText} (~{areaRadiusKm} km)
                    </span>
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLeaderboardOpen((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold min-h-[36px] cursor-pointer ${
                      leaderboardOpen ? theme.activePill : theme.secondaryBtn
                    }`}
                  >
                    <Trophy className="h-3.5 w-3.5 text-amber-500" />
                    <span>{UI_TEXT.ratingTitle[lang]}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCompareOpen((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold min-h-[36px] cursor-pointer ${
                      compareOpen || compareList.length > 0 ? theme.activePill : theme.secondaryBtn
                    }`}
                  >
                    <Scale className="h-3.5 w-3.5" />
                    <span>
                      {UI_TEXT.cardActions.compare[lang]}
                      {compareList.length > 0 ? ` (${compareList.length})` : ''}
                    </span>
                  </button>
                </div>
              </div>

              {leaderboardOpen && (
                <div className={`rounded-2xl p-3.5 space-y-2.5 ${theme.subtleBg}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold inline-flex items-center gap-1.5">
                      <Trophy className="h-4 w-4 text-amber-500" />
                      <span>
                        {lang === 'ru' ? 'Топ мастеров и магазинов' : lang === 'uz_cyr' ? 'Топ уста ва дўконлар' : 'Top ustalar va do‘konlar reytingi'}
                      </span>
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {([
                        { id: 'all', label: UI_TEXT.categories.all[lang] },
                        { id: 'craft', label: lang === 'ru' ? 'Мастера' : lang === 'uz_cyr' ? 'Усталар' : 'Ustalar' },
                        { id: 'shop', label: lang === 'ru' ? 'Магазины' : lang === 'uz_cyr' ? 'Дўконлар' : 'Do‘konlar' },
                      ] as const).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setRatingFilter(f.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                            ratingFilter === f.id ? theme.activePill : theme.inactivePill
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                      {([
                        { key: 'rating', label: { uz_lat: 'Bahosi', uz_cyr: 'Баҳоси', ru: 'Оценка' } },
                        { key: 'experience', label: { uz_lat: 'Tajriba', uz_cyr: 'Тажриба', ru: 'Опыт' } },
                        { key: 'jobs', label: { uz_lat: 'Ishlar', uz_cyr: 'Ишлар', ru: 'Работы' } },
                      ] as const).map((s) => (
                        <button
                          key={s.key}
                          type="button"
                          onClick={() => setRatingSort(s.key)}
                          className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                            ratingSort === s.key ? theme.activePill : theme.inactivePill
                          }`}
                        >
                          {s.label[lang]}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setLeaderboardOpen(false)}
                        aria-label="Close leaderboard"
                        className="p-1 opacity-70 hover:opacity-100 cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div data-no-swipe="true" className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pb-1">
                    {rankedListings.slice(0, 8).map((item, idx) => (
                      <button
                        key={`sr-top-${item.id}`}
                        type="button"
                        onClick={() => openContactModal(item)}
                        className={`min-w-[210px] rounded-xl p-2.5 text-left flex items-center gap-2.5 shrink-0 cursor-pointer ${theme.cardBg}`}
                      >
                        <span className={`h-7 w-7 rounded-lg text-[11px] font-mono-num font-extrabold flex items-center justify-center shrink-0 ${idx === 0 ? theme.activePill : theme.subtleBg}`}>
                          #{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{item.name[lang]}</div>
                          <div className={`text-[10px] font-mono-num ${theme.mutedText}`}>
                            {item.rating.toFixed(1)} ★ · {item.completedJobs} {UI_TEXT.cardActions.jobsDone[lang]} · {item.experienceYears} {UI_TEXT.cardActions.yearsExp[lang]}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Search Bar + Filter Expand Arrow */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className={`h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${theme.mutedText}`} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      lang === 'ru'
                        ? 'Поиск мастера, товара, цены или махалли...'
                        : lang === 'uz_cyr'
                          ? 'Уста, товар, хизмат ёки маҳаллани қидиринг...'
                          : 'Usta, tovar, xizmat yoki mahallani qidiring...'
                    }
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setFiltersOpen((v) => !v)}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold min-h-[44px] cursor-pointer whitespace-nowrap shrink-0 ${
                    filtersOpen || activeFiltersCount > 0 ? theme.activePill : theme.secondaryBtn
                  }`}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  <span>
                    {UI_TEXT.searchStage2.filtersBtn[lang]}
                    {activeFiltersCount > 0 ? ` (${activeFiltersCount})` : ''}
                  </span>
                  {filtersOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
              </div>

              {/* Streamlined Quick Filter Chips (Hudud, Narx oralig‘i, Reyting 4.5+, Tasdiqlanganlar, Video borlar, Chegirmalar) */}
              <div data-no-swipe="true" className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                <button
                  type="button"
                  onClick={() => setAreaFilterOnly((v) => !v)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 min-h-[36px] inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                    areaFilterOnly ? theme.activePill : theme.inactivePill
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'ru' ? 'Район' : lang === 'uz_cyr' ? 'Ҳудуд' : 'Hudud'} ({activeAreaZone.shortLabel[lang]})
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setFiltersOpen((v) => !v)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 min-h-[36px] inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                    minPriceInput || maxPriceInput ? theme.activePill : theme.inactivePill
                  }`}
                >
                  <Wallet className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'ru' ? 'Диапазон цен' : lang === 'uz_cyr' ? 'Нарх оралиғи' : 'Narx oralig‘i'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setMinRatingFilter((prev) => (prev >= 4.5 ? 0 : 4.5))}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 min-h-[36px] inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                    minRatingFilter >= 4.5 ? theme.activePill : theme.inactivePill
                  }`}
                >
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>
                    {lang === 'ru' ? 'Рейтинг 4.5+' : lang === 'uz_cyr' ? 'Рейтинг 4.5+' : 'Reyting 4.5+'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setVerifiedOnly((v) => !v)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 min-h-[36px] inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                    verifiedOnly ? theme.activePill : theme.inactivePill
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  <span>
                    {lang === 'ru' ? 'Проверенные' : lang === 'uz_cyr' ? 'Тасдиқланганлар' : 'Tasdiqlanganlar'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setVideoOnlyFilter((v) => !v)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 min-h-[36px] inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                    videoOnlyFilter ? theme.activePill : theme.inactivePill
                  }`}
                >
                  <Video className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'ru' ? 'С видео' : lang === 'uz_cyr' ? 'Видео борлар' : 'Video borlar'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setDiscountOnlyFilter((v) => !v)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 min-h-[36px] inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                    discountOnlyFilter ? theme.activePill : theme.inactivePill
                  }`}
                >
                  <Tag className="h-3.5 w-3.5 text-emerald-500" />
                  <span>
                    {lang === 'ru' ? 'Скидки' : lang === 'uz_cyr' ? 'Чегирмалар' : 'Chegirmalar'}
                  </span>
                </button>
              </div>

              {/* Unified Compact Edge-Docked Catalog (Identical in Home & Search) */}
              {renderUnifiedCatalog(
                searchCategoryFilter,
                searchSubCategoryFilter,
                setSearchCategoryFilter,
                setSearchSubCategoryFilter,
                'search',
              )}

              {/* Expandable Uzum-Style Nested Filter Panel */}
              {filtersOpen && (
                <div className={`rounded-2xl p-4 space-y-4 ${theme.subtleBg}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold">{UI_TEXT.searchStage2.filtersBtn[lang]}</span>
                      {renderInfoBtn('filters')}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setMinPriceInput('');
                        setMaxPriceInput('');
                        setSearchCategoryFilter('all');
                        setSearchSubCategoryFilter('all');
                        setSelectedRoles([]);
                        setMinRatingFilter(0);
                        setVerifiedOnly(false);
                        setAreaFilterOnly(false);
                        setVideoOnlyFilter(false);
                        setDiscountOnlyFilter(false);
                      }}
                      className={`text-xs font-semibold underline cursor-pointer ${theme.accentText}`}
                    >
                      {UI_TEXT.searchStage2.resetFilters[lang]}
                    </button>
                  </div>

                  {/* Uzum-Style Dual-Handle Price Range Slider + Currency Toggle + Synced Inputs */}
                  <div
                    data-no-swipe="true"
                    className={`rounded-2xl p-3.5 space-y-3 border ${
                      screenMode === 'solar'
                        ? 'bg-white border-2 border-slate-950'
                        : screenMode === 'dark'
                          ? 'bg-[#0D1528]/80 border-slate-800'
                          : 'bg-white/85 border-stone-200/90'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-extrabold">
                          {UI_TEXT.searchStage2.priceRange[lang]}
                        </div>
                        <div className={`text-xs font-mono-num font-bold mt-0.5 ${theme.accentText}`}>
                          {formatMoney(effectiveMinPriceUzs, currency, lang)} —{' '}
                          {formatMoney(effectiveMaxPriceUzs, currency, lang)}
                        </div>
                      </div>

                      <div
                        className="inline-flex items-center gap-1 p-1 rounded-xl border border-stone-200/80 dark:border-slate-700"
                        role="group"
                        aria-label={UI_TEXT.searchStage2.currency[lang]}
                      >
                        {(['UZS', 'USD'] as Currency[]).map((cur) => (
                          <button
                            key={cur}
                            type="button"
                            onClick={() => handleSwitchFilterCurrency(cur)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold min-h-[32px] cursor-pointer transition-colors ${
                              currency === cur ? theme.activePill : theme.mutedText
                            }`}
                          >
                            {cur}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Dual-Handle Slider Track */}
                    <div className="pt-2 pb-1 px-2">
                      <div
                        ref={priceTrackRef}
                        data-no-swipe="true"
                        onTouchStart={(e) => e.stopPropagation()}
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          const rect = e.currentTarget.getBoundingClientRect();
                          const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100));
                          const distMin = Math.abs(pct - minPriceThumbPct);
                          const distMax = Math.abs(pct - maxPriceThumbPct);
                          const chosen: 'min' | 'max' =
                            distMin === distMax ? (pct >= maxPriceThumbPct ? 'max' : 'min') : distMin < distMax ? 'min' : 'max';
                          setDraggingPriceThumb(chosen);
                          try {
                            e.currentTarget.setPointerCapture(e.pointerId);
                          } catch {
                            // Ignore if pointer capture unavailable
                          }
                          updatePriceSliderFromClientX(e.clientX, chosen);
                        }}
                        onPointerMove={(e) => {
                          if (!draggingPriceThumb) return;
                          e.stopPropagation();
                          updatePriceSliderFromClientX(e.clientX, draggingPriceThumb);
                        }}
                        onPointerUp={(e) => {
                          if (!draggingPriceThumb) return;
                          e.stopPropagation();
                          setDraggingPriceThumb(null);
                        }}
                        onPointerCancel={() => setDraggingPriceThumb(null)}
                        className="relative h-8 flex items-center cursor-pointer touch-none select-none"
                      >
                        {/* Base Track */}
                        <div
                          className={`w-full h-1.5 rounded-full relative ${
                            screenMode === 'solar'
                              ? 'bg-amber-200 border border-slate-950/30'
                              : screenMode === 'dark'
                                ? 'bg-slate-700'
                                : 'bg-stone-300/80'
                          }`}
                        >
                          {/* Active Range Segment */}
                          <div
                            className="absolute top-0 bottom-0 rounded-full bg-[#1D4ED8] dark:bg-blue-500 transition-[left,width] duration-75"
                            style={{
                              left: `${minPriceThumbPct}%`,
                              width: `${Math.max(0, maxPriceThumbPct - minPriceThumbPct)}%`,
                            }}
                          />
                        </div>

                        {/* Left Thumb (Min Price) */}
                        <button
                          type="button"
                          role="slider"
                          aria-label={`${UI_TEXT.searchStage2.from[lang]} (${currency})`}
                          aria-valuemin={catalogPriceBoundsUzs.min}
                          aria-valuemax={effectiveMaxPriceUzs - priceSliderMinGapUzs}
                          aria-valuenow={Math.round(effectiveMinPriceUzs)}
                          data-no-swipe="true"
                          style={{ left: `${minPriceThumbPct}%` }}
                          onTouchStart={(e) => e.stopPropagation()}
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            setDraggingPriceThumb('min');
                            try {
                              e.currentTarget.setPointerCapture(e.pointerId);
                            } catch {
                              // Ignore
                            }
                          }}
                          onPointerMove={(e) => {
                            if (draggingPriceThumb !== 'min') return;
                            e.stopPropagation();
                            updatePriceSliderFromClientX(e.clientX, 'min');
                          }}
                          onPointerUp={(e) => {
                            if (draggingPriceThumb !== 'min') return;
                            e.stopPropagation();
                            setDraggingPriceThumb(null);
                          }}
                          onPointerCancel={() => setDraggingPriceThumb(null)}
                          onKeyDown={(e) => {
                            const step = currency === 'USD' ? USD_RATE * 5 : 50000;
                            if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                              e.preventDefault();
                              applyPriceSliderValue('min', effectiveMinPriceUzs + step);
                            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                              e.preventDefault();
                              applyPriceSliderValue('min', effectiveMinPriceUzs - step);
                            }
                          }}
                          className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-11 w-11 flex items-center justify-center touch-none cursor-grab active:cursor-grabbing focus:outline-none ${
                            draggingPriceThumb === 'min' ? 'z-20' : 'z-10'
                          }`}
                        >
                          <span
                            className={`h-6 w-6 rounded-full bg-white border-[3px] border-[#1D4ED8] dark:border-blue-400 shadow-md transition-transform ${
                              draggingPriceThumb === 'min' ? 'scale-115 ring-4 ring-blue-500/25' : 'hover:scale-105'
                            }`}
                          />
                        </button>

                        {/* Right Thumb (Max Price) */}
                        <button
                          type="button"
                          role="slider"
                          aria-label={`${UI_TEXT.searchStage2.to[lang]} (${currency})`}
                          aria-valuemin={effectiveMinPriceUzs + priceSliderMinGapUzs}
                          aria-valuemax={catalogPriceBoundsUzs.max}
                          aria-valuenow={Math.round(effectiveMaxPriceUzs)}
                          data-no-swipe="true"
                          style={{ left: `${maxPriceThumbPct}%` }}
                          onTouchStart={(e) => e.stopPropagation()}
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            setDraggingPriceThumb('max');
                            try {
                              e.currentTarget.setPointerCapture(e.pointerId);
                            } catch {
                              // Ignore
                            }
                          }}
                          onPointerMove={(e) => {
                            if (draggingPriceThumb !== 'max') return;
                            e.stopPropagation();
                            updatePriceSliderFromClientX(e.clientX, 'max');
                          }}
                          onPointerUp={(e) => {
                            if (draggingPriceThumb !== 'max') return;
                            e.stopPropagation();
                            setDraggingPriceThumb(null);
                          }}
                          onPointerCancel={() => setDraggingPriceThumb(null)}
                          onKeyDown={(e) => {
                            const step = currency === 'USD' ? USD_RATE * 5 : 50000;
                            if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                              e.preventDefault();
                              applyPriceSliderValue('max', effectiveMaxPriceUzs + step);
                            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                              e.preventDefault();
                              applyPriceSliderValue('max', effectiveMaxPriceUzs - step);
                            }
                          }}
                          className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-11 w-11 flex items-center justify-center touch-none cursor-grab active:cursor-grabbing focus:outline-none ${
                            draggingPriceThumb === 'max' ? 'z-20' : 'z-10'
                          }`}
                        >
                          <span
                            className={`h-6 w-6 rounded-full bg-white border-[3px] border-[#1D4ED8] dark:border-blue-400 shadow-md transition-transform ${
                              draggingPriceThumb === 'max' ? 'scale-115 ring-4 ring-blue-500/25' : 'hover:scale-105'
                            }`}
                          />
                        </button>
                      </div>

                      {/* Subtly Faded Absolute Catalog Min / Max Bounds */}
                      <div className="flex items-center justify-between text-[11px] font-mono-num opacity-50 select-none mt-0.5">
                        <span>{formatMoney(catalogPriceBoundsUzs.min, currency, lang)}</span>
                        <span>{formatMoney(catalogPriceBoundsUzs.max, currency, lang)}</span>
                      </div>
                    </div>

                    {/* Direct Numeric Inputs Synced Underneath (Clamp min <= max cleanly on blur) */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="space-y-1">
                        <label className={`text-[11px] font-bold block ${theme.mutedText}`}>
                          {UI_TEXT.searchStage2.from[lang]} ({currency})
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={minPriceInput}
                          onChange={(e) => setMinPriceInput(e.target.value.replace(/^-/, ''))}
                          onBlur={() => {
                            const minVal = parseFloat(minPriceInput);
                            const maxVal = parseFloat(maxPriceInput);
                            if (!Number.isNaN(minVal) && minVal < 0) {
                              setMinPriceInput('0');
                            } else if (!Number.isNaN(minVal) && !Number.isNaN(maxVal) && minVal > maxVal) {
                              setMaxPriceInput(String(minVal));
                            }
                          }}
                          placeholder={formatPriceInputFromUzs(catalogPriceBoundsUzs.min)}
                          className={`w-full px-3 py-2 rounded-xl text-sm font-mono-num min-h-[40px] outline-none ${theme.inputBg}`}
                        />
                      </div>

                      <div className="space-y-1">
                        <label className={`text-[11px] font-bold block ${theme.mutedText}`}>
                          {UI_TEXT.searchStage2.to[lang]} ({currency})
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={maxPriceInput}
                          onChange={(e) => setMaxPriceInput(e.target.value.replace(/^-/, ''))}
                          onBlur={() => {
                            const minVal = parseFloat(minPriceInput);
                            const maxVal = parseFloat(maxPriceInput);
                            if (!Number.isNaN(maxVal) && maxVal < 0) {
                              setMaxPriceInput('0');
                            } else if (!Number.isNaN(minVal) && !Number.isNaN(maxVal) && maxVal < minVal) {
                              setMinPriceInput(String(maxVal));
                            }
                          }}
                          placeholder={formatPriceInputFromUzs(catalogPriceBoundsUzs.max)}
                          className={`w-full px-3 py-2 rounded-xl text-sm font-mono-num min-h-[40px] outline-none ${theme.inputBg}`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Activity / 9 Business Roles + Open Data Multi-Select Chips */}
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold">{UI_TEXT.searchStage2.roles[lang]}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {ALL_ACTIVITY_ROLES.map((role) => {
                        const active = selectedRoles.includes(role);
                        const meta = ROLE_META[role];
                        const RoleIcon = meta.Icon;
                        return (
                          <button
                            key={role}
                            type="button"
                            onClick={() =>
                              setSelectedRoles((prev) =>
                                prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role],
                              )
                            }
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold min-h-[36px] cursor-pointer transition-all inline-flex items-center gap-1.5 border ${
                              active ? meta.activeClass : theme.inactivePill
                            }`}
                          >
                            <RoleIcon className={`h-3.5 w-3.5 ${active ? 'text-white' : meta.iconColor}`} />
                            <span>{ROLE_LABELS[role][lang]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Rating Thresholds, Top-Rated Highlight & Quality Sorts */}
                  <div className="space-y-2.5 pt-1">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold mr-1 inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                          <span>{UI_TEXT.searchStage2.minRating[lang]}:</span>
                        </span>
                        {[0, 4.0, 4.5, 4.9].map((r) => {
                          const isTop = r === 4.9;
                          const active = minRatingFilter === r;
                          return (
                            <button
                              key={r}
                              type="button"
                              onClick={() => setMinRatingFilter(r)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono-num min-h-[36px] cursor-pointer inline-flex items-center gap-1 transition-all ${
                                active
                                  ? isTop
                                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-sm'
                                    : theme.activePill
                                  : isTop
                                    ? 'bg-amber-50 text-amber-800 border border-amber-300 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-700/60'
                                    : theme.inactivePill
                              }`}
                            >
                              {isTop && <Crown className="h-3.5 w-3.5" />}
                              <span>
                                {r === 0
                                  ? UI_TEXT.categories.all[lang]
                                  : isTop
                                    ? '4.9+ Top'
                                    : `${r.toFixed(1)}+`}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => setVerifiedOnly((v) => !v)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold min-h-[38px] inline-flex items-center gap-1.5 cursor-pointer ${
                          verifiedOnly ? theme.activePill : theme.inactivePill
                        }`}
                      >
                        <ShieldCheck className="h-4 w-4 text-emerald-500" />
                        <span>{UI_TEXT.searchStage2.verifiedOnly[lang]}</span>
                      </button>
                    </div>

                    {/* Quality & Trust Quick Filters inside Collapsible Panel */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setSearchSort('rating_desc');
                          setMinRatingFilter((prev) => (prev === 4.9 ? 0 : 4.9));
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold min-h-[36px] inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                          searchSort === 'rating_desc' && minRatingFilter >= 4.9
                            ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-sm'
                            : theme.secondaryBtn
                        }`}
                      >
                        <Award className="h-3.5 w-3.5 text-amber-500" />
                        <span>
                          {lang === 'ru'
                            ? 'Мастера и магазины с высшим рейтингом'
                            : lang === 'uz_cyr'
                              ? 'Энг баланд рейтингли усталар ва дўконлар'
                              : 'Eng baland reytingli ustalar va do‘konlar'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSearchSort('jobs_desc')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold min-h-[36px] inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                          searchSort === 'jobs_desc'
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : theme.inactivePill
                        }`}
                      >
                        <Trophy className={`h-3.5 w-3.5 ${searchSort === 'jobs_desc' ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}`} />
                        <span>
                          {lang === 'ru'
                            ? 'Больше выполненных заказов'
                            : lang === 'uz_cyr'
                              ? 'Кўп буюртма бажарганлар'
                              : 'Ko‘p buyurtma bajarganlar'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSearchSort('experience_desc')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold min-h-[36px] inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                          searchSort === 'experience_desc'
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : theme.inactivePill
                        }`}
                      >
                        <Briefcase className={`h-3.5 w-3.5 ${searchSort === 'experience_desc' ? 'text-white' : 'text-indigo-600 dark:text-indigo-400'}`} />
                        <span>
                          {lang === 'ru'
                            ? 'Многолетний опыт'
                            : lang === 'uz_cyr'
                              ? 'Кўп йиллик тажриба'
                              : 'Ko‘p yillik tajriba'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Search View Mode A / B Switcher + External Fallback Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-1.5" data-no-swipe="true">
                  <button
                    type="button"
                    onClick={() => setSearchViewMode('profile')}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold min-h-[40px] cursor-pointer ${
                      searchViewMode === 'profile' ? theme.activePill : theme.inactivePill
                    }`}
                  >
                    {UI_TEXT.searchStage2.modeA[lang]}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchViewMode('items')}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold min-h-[40px] cursor-pointer ${
                      searchViewMode === 'items' ? theme.activePill : theme.inactivePill
                    }`}
                  >
                    {UI_TEXT.searchStage2.modeB[lang]}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExternalEnabled((v) => !v)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold min-h-[40px] cursor-pointer ${
                      externalEnabled ? theme.activePill : theme.inactivePill
                    }`}
                  >
                    {UI_TEXT.searchStage2.externalToggle[lang]}: {externalEnabled ? 'ON' : 'OFF'}
                  </button>
                  {externalEnabled && (
                    <button
                      type="button"
                      onClick={() => setExternalRequested((v) => !v)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold min-h-[40px] cursor-pointer ${theme.secondaryBtn}`}
                    >
                      {UI_TEXT.searchStage2.searchExternalBtn[lang]}
                    </button>
                  )}
                  {renderInfoBtn('external')}
                </div>
              </div>

              {/* Multi-Angle Search & Discovery Sort Strip */}
              <div className="pt-1 space-y-1.5">
                <div className={`text-[11px] font-bold flex items-center gap-1.5 ${theme.mutedText}`}>
                  <ArrowUpDown className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'ru'
                      ? 'Многосторонний поиск и сортировка:'
                      : lang === 'uz_cyr'
                        ? 'Кўп қиррали қидирув ва саралаш:'
                        : 'Ko‘p qirrali qidiruv va saralash:'}
                  </span>
                </div>
                <div data-no-swipe="true" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  {([
                    {
                      id: 'recommended',
                      uz_lat: 'Tavsiya etilgan',
                      uz_cyr: 'Тавсия этилган',
                      ru: 'Рекомендуемые',
                    },
                    {
                      id: 'rating_desc',
                      uz_lat: 'Eng baland reytingli ustalar va do‘konlar',
                      uz_cyr: 'Энг баланд рейтингли усталар ва дўконлар',
                      ru: 'Топ-рейтинг мастеров и магазинов',
                    },
                    {
                      id: 'jobs_desc',
                      uz_lat: 'Ko‘p buyurtma bajarganlar',
                      uz_cyr: 'Кўп буюртма бажарганлар',
                      ru: 'Больше выполненных заказов',
                    },
                    {
                      id: 'experience_desc',
                      uz_lat: 'Ko‘p yillik tajriba',
                      uz_cyr: 'Кўп йиллик тажриба',
                      ru: 'Многолетний опыт',
                    },
                    {
                      id: 'price_asc',
                      uz_lat: 'Arzondan qimmatga',
                      uz_cyr: 'Арзондан қимматга',
                      ru: 'Сначала дешевле',
                    },
                    {
                      id: 'external_first',
                      uz_lat: 'Tashqi 5 ta manba',
                      uz_cyr: 'Ташқи 5 та манба',
                      ru: '5 внешних вариантов',
                    },
                  ] as const).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSearchSort(s.id);
                        if (s.id === 'external_first') {
                          setExternalEnabled(true);
                          setExternalRequested(true);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer inline-flex items-center gap-1.5 ${
                        searchSort === s.id ? theme.activePill : theme.inactivePill
                      }`}
                    >
                      {s.id === 'rating_desc' && <Crown className="h-3.5 w-3.5 text-amber-400" />}
                      {s.id === 'jobs_desc' && <Trophy className="h-3.5 w-3.5 text-emerald-400" />}
                      {s.id === 'experience_desc' && <Briefcase className="h-3.5 w-3.5 text-sky-400" />}
                      <span>{s[lang]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Dedicated Side-by-Side "Taqqoslash" (Comparison) Section inside Search */}
            {compareOpen && (
              <section className={`rounded-2xl p-4 sm:p-5 space-y-3 ${theme.cardBg}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Scale className={`h-4 w-4 ${theme.accentText}`} />
                    <h2 className="text-base font-extrabold">
                      {UI_TEXT.searchStage2.compareTitle[lang]} ({compareList.length}/5)
                    </h2>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {compareList.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setCompareList([])}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${theme.secondaryBtn}`}
                      >
                        {lang === 'ru' ? 'Очистить' : 'Tozalash'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setCompareOpen(false)}
                      aria-label="Close comparison"
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${theme.secondaryBtn}`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {compareList.length === 0 ? (
                  <div className={`rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${theme.subtleBg}`}>
                    <div className="space-y-0.5 text-xs">
                      <div className="font-bold">
                        {lang === 'ru'
                          ? 'Выберите до 5 товаров или услуг для сравнения бок о бок'
                          : lang === 'uz_cyr'
                            ? 'Нарх, рейтинг ва тажрибани солиштириш учун 5 тагача вариант танланг'
                            : 'Narx, reyting, tajriba va manbani solishtirish uchun 5 tagacha variant tanlang'}
                      </div>
                      <div className={theme.mutedText}>
                        {lang === 'ru'
                          ? 'Можно сравнивать местных мастеров и внешние источники вместе.'
                          : 'Mahalliy ustalar va tashqi manbalarni yonma-yon solishtirishingiz mumkin.'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={quickFillCompareSamples}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold min-h-[40px] cursor-pointer shrink-0 ${theme.accentBtn}`}
                    >
                      {lang === 'ru' ? 'Сравнить 3 примера' : '3 ta namunani taqqoslash'}
                    </button>
                  </div>
                ) : (
                  (() => {
                    const lowestPrice = Math.min(...compareList.map((c) => c.priceUzs));
                    const highestRating = Math.max(...compareList.map((c) => c.rating));
                    return (
                      <div data-no-swipe="true" className="overflow-x-auto pb-2">
                        <table className="w-full min-w-[640px] text-left border-collapse text-xs">
                          <thead>
                            <tr className={`border-b ${theme.divider}`}>
                              <th className="py-2 pr-3 font-bold w-36">
                                {lang === 'ru' ? 'Параметр' : lang === 'uz_cyr' ? 'Кўрсаткич' : 'Ko‘rsatkich'}
                              </th>
                              {compareList.map((c) => (
                                <th key={c.id} className="py-2 px-3 font-bold min-w-[185px] align-top">
                                  <div className="flex items-start justify-between gap-1">
                                    <div>
                                      <div>{c.title[lang]}</div>
                                      <div className={`text-[11px] font-normal mt-0.5 ${theme.mutedText}`}>
                                        {c.providerName[lang]}
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => toggleCompareEntry(c)}
                                      aria-label="Remove from compare"
                                      className="p-1 opacity-70 hover:opacity-100 cursor-pointer"
                                    >
                                      <X className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                  {c.isExternal && (
                                    <div className={`mt-1.5 rounded-lg p-1.5 text-[10px] leading-snug ${theme.warnBg}`}>
                                      {UI_TEXT.externalWarning[lang]}
                                    </div>
                                  )}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800">
                            <tr>
                              <td className={`py-2.5 pr-3 font-semibold ${theme.mutedText}`}>
                                {lang === 'ru' ? 'Цена' : lang === 'uz_cyr' ? 'Нархи' : 'Narxi'} ({currency})
                              </td>
                              {compareList.map((c) => (
                                <td key={c.id} className="py-2.5 px-3 font-mono-num font-bold">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span>{formatMoney(c.priceUzs, currency, lang)}</span>
                                    {compareList.length > 1 && c.priceUzs === lowestPrice && (
                                      <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${theme.emeraldBadge}`}>
                                        {lang === 'ru' ? 'Выгоднее' : 'Eng arzon'}
                                      </span>
                                    )}
                                  </div>
                                </td>
                              ))}
                            </tr>
                            <tr>
                              <td className={`py-2.5 pr-3 font-semibold ${theme.mutedText}`}>
                                {UI_TEXT.ratingTitle[lang]}
                              </td>
                              {compareList.map((c) => (
                                <td key={c.id} className="py-2.5 px-3 font-mono-num">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span>{c.rating > 0 ? `${c.rating.toFixed(1)} ★` : '—'}</span>
                                    {compareList.length > 1 && c.rating === highestRating && (
                                      <span className="px-1.5 py-0.5 rounded-md text-[10px] font-extrabold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                                        {lang === 'ru' ? 'Топ' : 'Eng yuqori'}
                                      </span>
                                    )}
                                  </div>
                                </td>
                              ))}
                            </tr>
                            <tr>
                              <td className={`py-2.5 pr-3 font-semibold ${theme.mutedText}`}>
                                {UI_TEXT.searchStage2.roles[lang]}
                              </td>
                              {compareList.map((c) => (
                                <td key={c.id} className="py-2.5 px-3">
                                  {c.roleLabel[lang]}
                                </td>
                              ))}
                            </tr>
                            <tr>
                              <td className={`py-2.5 pr-3 font-semibold ${theme.mutedText}`}>
                                {lang === 'ru' ? 'Опыт / Заказы' : lang === 'uz_cyr' ? 'Тажриба / Ишлар' : 'Tajriba / Ishlar'}
                              </td>
                              {compareList.map((c) => (
                                <td key={c.id} className="py-2.5 px-3 font-mono-num">
                                  {c.isExternal
                                    ? lang === 'ru'
                                      ? 'Внешний каталог'
                                      : 'Tashqi katalog'
                                    : `${c.experienceYears ?? 5} ${UI_TEXT.cardActions.yearsExp[lang]} · ${c.completedJobs ?? 40} ${UI_TEXT.cardActions.jobsDone[lang]}`}
                                </td>
                              ))}
                            </tr>
                            <tr>
                              <td className={`py-2.5 pr-3 font-semibold ${theme.mutedText}`}>
                                {lang === 'ru' ? 'Район / Источник' : lang === 'uz_cyr' ? 'Ҳудуд / Манба' : 'Hudud / Manba'}
                              </td>
                              {compareList.map((c) => (
                                <td key={c.id} className="py-2.5 px-3">
                                  {c.locationOrSource[lang]}
                                </td>
                              ))}
                            </tr>
                            <tr>
                              <td className={`py-2.5 pr-3 font-semibold ${theme.mutedText}`}>
                                {lang === 'ru' ? 'Действие' : lang === 'uz_cyr' ? 'Амал' : 'Amal'}
                              </td>
                              {compareList.map((c) => (
                                <td key={c.id} className="py-2.5 px-3">
                                  {!c.isExternal && c.listingId ? (
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          addWorkToCart(
                                            c.id,
                                            c.listingId!,
                                            c.title,
                                            c.providerName,
                                            c.priceUzs,
                                            c.unit || { uz_lat: 'dona', uz_cyr: 'дона', ru: 'шт.' },
                                          )
                                        }
                                        className={`px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer inline-flex items-center gap-1 ${theme.accentBtn}`}
                                      >
                                        <ShoppingCart className="h-3.5 w-3.5" />
                                        <span>{lang === 'ru' ? 'В корзину' : 'Savatga qo‘shish'}</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          openChatThread(c.listingId!);
                                          setChatSubTab('chats');
                                          setActiveTab('chat');
                                        }}
                                        aria-label="Open chat"
                                        className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${theme.secondaryBtn}`}
                                      >
                                        Chat
                                      </button>
                                    </div>
                                  ) : (
                                    <span className={`text-[11px] ${theme.mutedText}`}>
                                      {lang === 'ru' ? 'Внешний источник' : lang === 'uz_cyr' ? 'Ташқи манба' : 'Tashqi manba'}
                                    </span>
                                  )}
                                </td>
                              ))}
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    );
                  })()
                )}
              </section>
            )}

            {/* MODE A: Profile + Items / Works */}
            {searchViewMode === 'profile' && (
              <section className="space-y-4">
                {searchProfiles.localFiltered.map((owner) => (
                  <div key={owner.id} className={`rounded-2xl p-4 sm:p-5 space-y-4 ${theme.cardBg}`}>
                    {/* Compact Owner/Team Profile Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="h-14 w-14 rounded-xl overflow-hidden shrink-0 bg-indigo-950/10">
                          {renderListingVisual(owner, 'w-full h-full object-cover', true)}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h3 className="text-base font-extrabold">{owner.name[lang]}</h3>
                            {renderVerifiedCheck(owner, 'h-4 w-4')}
                            <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${theme.emeraldBadge}`}>
                              ✓ Tasdiqlangan
                            </span>
                            {owner.rating >= 4.9 && (
                              <span className="px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 inline-flex items-center gap-1 shadow-xs">
                                <Crown className="h-3 w-3" />
                                <span>4.9+ Top</span>
                              </span>
                            )}
                            {owner.completedJobs >= 90 && (
                              <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-400/40 inline-flex items-center gap-1 font-mono-num">
                                <Trophy className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                                <span>{owner.completedJobs}+ {lang === 'ru' ? 'заказов' : 'ish'}</span>
                              </span>
                            )}
                            {owner.experienceYears >= 8 && (
                              <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-400/40 inline-flex items-center gap-1 font-mono-num">
                                <Award className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
                                <span>{owner.experienceYears} {lang === 'ru' ? 'лет' : 'yil'}</span>
                              </span>
                            )}
                          </div>
                          <p className={`text-xs mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 ${theme.mutedText}`}>
                            <span>
                              {owner.district[lang]} · {owner.mahalla[lang]} · {owner.experienceYears}{' '}
                              {UI_TEXT.cardActions.yearsExp[lang]} · {owner.rating.toFixed(1)} ★
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono-num">
                              · <Eye className="h-3 w-3" /> {getListingViews(owner)}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleLike(owner.id)}
                              className={`inline-flex items-center gap-1 font-mono-num font-bold cursor-pointer ${
                                likedIds.includes(owner.id) ? 'text-rose-500' : 'hover:text-rose-500'
                              }`}
                            >
                              · <Heart className={`h-3 w-3 ${likedIds.includes(owner.id) ? 'fill-current' : ''}`} />
                              <span>{getListingLikes(owner)}</span>
                            </button>
                          </p>
                          <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                            {owner.activityRoles.map((r) => {
                              const rMeta = ROLE_META[r];
                              const RIcon = rMeta.Icon;
                              return (
                                <span
                                  key={r}
                                  className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border inline-flex items-center gap-1 ${rMeta.softBadge}`}
                                >
                                  <RIcon className="h-2.5 w-2.5" />
                                  <span>{ROLE_LABELS[r][lang]}</span>
                                </span>
                              );
                            })}
                            <span className={`text-[11px] font-mono-num ${theme.mutedText}`}>
                              · {getSellerFollowersCount(owner)}{' '}
                              {lang === 'ru' ? 'подписч.' : lang === 'uz_cyr' ? 'кузатувчи' : 'kuzatuvchi'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {isUserOwnListing(owner) ? (
                          <button
                            type="button"
                            onClick={() => openEditListingModal(owner, 'edit')}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold min-h-[40px] inline-flex items-center gap-1.5 cursor-pointer ${theme.secondaryBtn}`}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>{lang === 'ru' ? 'Управление' : 'Boshqarish'}</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => toggleFollowSeller(owner)}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold min-h-[40px] inline-flex items-center gap-1.5 cursor-pointer ${
                              followedSellerIds.includes(owner.id) ? theme.activePill : theme.secondaryBtn
                            }`}
                          >
                            <UserPlus className="h-3.5 w-3.5" />
                            <span>
                              {followedSellerIds.includes(owner.id)
                                ? lang === 'ru'
                                  ? 'Подписан ✓'
                                  : lang === 'uz_cyr'
                                    ? 'Кузатилмоқда ✓'
                                    : 'Kuzatilmoqda ✓'
                                : lang === 'ru'
                                  ? 'Подписаться'
                                  : lang === 'uz_cyr'
                                    ? 'Кузатиш'
                                    : 'Obuna bo‘lish'}
                            </span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openContactModal(owner)}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold min-h-[40px] shrink-0 cursor-pointer ${theme.accentBtn}`}
                        >
                          {UI_TEXT.cardActions.contact[lang]}
                        </button>
                      </div>
                    </div>

                    {/* Items / Works Underneath */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {owner.works.map((work) => {
                        const inCompare = compareList.some((c) => c.id === work.id);
                        return (
                          <div
                            key={work.id}
                            className={`rounded-xl p-3.5 flex flex-col justify-between gap-3 ${theme.subtleBg}`}
                          >
                            <div>
                              <h4 className="text-sm font-bold">{work.title[lang]}</h4>
                              <p className={`text-xs mt-1 ${theme.mutedText}`}>{work.spec[lang]}</p>
                            </div>
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-300/40 dark:border-slate-700/60">
                              <span className="text-sm font-extrabold font-mono-num">
                                {formatMoney(work.priceUzs, currency, lang)}{' '}
                                <span className={`text-xs font-normal ${theme.mutedText}`}>/ {work.unit[lang]}</span>
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    toggleCompareEntry({
                                      id: work.id,
                                      isExternal: false,
                                      listingId: owner.id,
                                      title: work.title,
                                      providerName: owner.name,
                                      priceUzs: work.priceUzs,
                                      rating: owner.rating,
                                      roleLabel: ROLE_LABELS[owner.activityRoles[0]],
                                      locationOrSource: owner.district,
                                      experienceYears: owner.experienceYears,
                                      completedJobs: owner.completedJobs,
                                      unit: work.unit,
                                    })
                                  }
                                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold min-h-[36px] cursor-pointer ${
                                    inCompare ? theme.activePill : theme.secondaryBtn
                                  }`}
                                >
                                  {UI_TEXT.cardActions.compare[lang]}
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    addWorkToCart(work.id, owner.id, work.title, owner.name, work.priceUzs, work.unit)
                                  }
                                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold min-h-[36px] cursor-pointer ${theme.accentBtn}`}
                                >
                                  {UI_TEXT.cardActions.order[lang]}
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {/* Unclaimed Open-Data matches if verifiedOnly is OFF */}
                {searchProfiles.openDataFiltered.map((od) => (
                  <div key={od.id} className={`rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${theme.cardBg}`}>
                    <div>
                      <div className={`text-xs ${theme.mutedText}`}>
                        {ROLE_LABELS.opendata[lang]} · {od.category[lang]} · {od.district[lang]}
                      </div>
                      <h3 className="text-base font-bold mt-0.5">{od.name[lang]}</h3>
                      <p className={`text-xs mt-0.5 ${theme.mutedText}`}>{od.address[lang]}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setClaimBusiness(od)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold min-h-[40px] shrink-0 cursor-pointer ${theme.secondaryBtn}`}
                    >
                      {UI_TEXT.openData.claimBtn[lang]}
                    </button>
                  </div>
                ))}
              </section>
            )}

            {/* MODE B: Direct Products / Works / Listings */}
            {searchViewMode === 'items' && (
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {searchFlatWorks.map(({ work, owner }) => {
                  const inCompare = compareList.some((c) => c.id === work.id);
                  return (
                    <div key={work.id} className={`rounded-2xl overflow-hidden flex flex-col ${theme.cardBg}`}>
                      <div className="relative aspect-[4/3] overflow-hidden bg-indigo-950/10">
                        {renderListingVisual(owner)}
                        <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1 max-w-[85%]">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${theme.emeraldBadge}`}>
                            ✓ Tasdiqlangan
                          </span>
                          {owner.rating >= 4.9 && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 inline-flex items-center gap-0.5 shadow-xs">
                              <Crown className="h-2.5 w-2.5" />
                              <span>4.9+ Top</span>
                            </span>
                          )}
                          {owner.completedJobs >= 90 && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#059669] text-white inline-flex items-center gap-0.5 shadow-xs">
                              <Trophy className="h-2.5 w-2.5" />
                              <span>{owner.completedJobs}+</span>
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <div className={`text-xs flex flex-wrap items-center justify-between gap-2 ${theme.mutedText}`}>
                            <span className="truncate">
                              {owner.name[lang]} · {owner.district[lang]} · {owner.rating.toFixed(1)} ★
                            </span>
                            <div className="flex items-center gap-2 font-mono-num shrink-0">
                              <span className="inline-flex items-center gap-0.5">
                                <Eye className="h-3.5 w-3.5" />
                                {getListingViews(owner)}
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleLike(owner.id)}
                                className={`inline-flex items-center gap-0.5 font-bold cursor-pointer ${
                                  likedIds.includes(owner.id) ? 'text-rose-500' : 'hover:text-rose-500'
                                }`}
                              >
                                <Heart className={`h-3.5 w-3.5 ${likedIds.includes(owner.id) ? 'fill-current' : ''}`} />
                                <span>{getListingLikes(owner)}</span>
                              </button>
                            </div>
                          </div>
                          <h3 className="text-base font-bold mt-1 leading-snug">{work.title[lang]}</h3>
                          <p className={`text-xs mt-1 ${theme.mutedText}`}>{work.spec[lang]}</p>
                        </div>

                        <div className={`pt-3 border-t ${theme.divider} space-y-2.5`}>
                          <div className="text-base font-extrabold font-mono-num">
                            {formatMoney(work.priceUzs, currency, lang)}{' '}
                            <span className={`text-xs font-normal ${theme.mutedText}`}>/ {work.unit[lang]}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                toggleCompareEntry({
                                  id: work.id,
                                  isExternal: false,
                                  listingId: owner.id,
                                  title: work.title,
                                  providerName: owner.name,
                                  priceUzs: work.priceUzs,
                                  rating: owner.rating,
                                  roleLabel: ROLE_LABELS[owner.activityRoles[0]],
                                  locationOrSource: owner.district,
                                  experienceYears: owner.experienceYears,
                                  completedJobs: owner.completedJobs,
                                  unit: work.unit,
                                })
                              }
                              className={`py-2 px-3 rounded-xl text-xs font-semibold min-h-[40px] cursor-pointer ${
                                inCompare ? theme.activePill : theme.secondaryBtn
                              }`}
                            >
                              {UI_TEXT.cardActions.compare[lang]}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                addWorkToCart(work.id, owner.id, work.title, owner.name, work.priceUzs, work.unit)
                              }
                              className={`py-2 px-3 rounded-xl text-xs font-semibold min-h-[40px] cursor-pointer ${theme.accentBtn}`}
                            >
                              {UI_TEXT.cardActions.order[lang]}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </section>
            )}

            {/* Clear Empty-State Recovery with 1-Tap Reset */}
            {(localMatchCount === 0 || (searchViewMode === 'items' && searchFlatWorks.length === 0)) && (
              <div className={`rounded-3xl p-6 sm:p-8 text-center space-y-3 ${theme.cardBg}`}>
                <div className={`mx-auto h-12 w-12 rounded-2xl flex items-center justify-center ${theme.subtleBg}`}>
                  <Search className={`h-6 w-6 ${theme.accentText}`} />
                </div>
                <div className="space-y-1">
                  <p className="text-sm sm:text-base font-extrabold">
                    {lang === 'ru'
                      ? 'В локальном каталоге по этим условиям ничего не найдено'
                      : lang === 'uz_cyr'
                        ? 'Маҳаллий каталогда бу шартлар бўйича натижа топилмади'
                        : 'Mahalliy katalogda bu shartlar bo‘yicha natija topilmadi'}
                  </p>
                  <p className={`text-xs ${theme.mutedText}`}>
                    {externalEnabled && localMatchCount === 0
                      ? lang === 'ru'
                        ? 'Сбросьте фильтры ниже или посмотрите 5 вариантов из внешних источников.'
                        : lang === 'uz_cyr'
                          ? 'Қуйидаги тугма орқали фильтрларни тозаланг ёки ташқи таклифларни кўринг.'
                          : 'Quyidagi tugma orqali filtrlarni tozalang yoki tashqi takliflarni ko‘ring.'
                      : lang === 'ru'
                        ? 'Попробуйте изменить запрос или сбросить фильтры.'
                        : lang === 'uz_cyr'
                          ? 'Қидирувни ўзгартиринг ёки барча фильтрларни тозаланг.'
                          : 'Qidiruvni o‘zgartiring yoki barcha filtrlarni tozalang.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setDebouncedSearchQuery('');
                    setMinPriceInput('');
                    setMaxPriceInput('');
                    setSearchCategoryFilter('all');
                    setSearchSubCategoryFilter('all');
                    setSelectedRoles([]);
                    setMinRatingFilter(0);
                    setVerifiedOnly(false);
                    setAreaFilterOnly(false);
                    setVideoOnlyFilter(false);
                    setDiscountOnlyFilter(false);
                    setSearchSort('recommended');
                  }}
                  className={`px-5 py-2.5 rounded-xl text-xs font-extrabold min-h-[44px] inline-flex items-center gap-2 cursor-pointer ios-press ${theme.accentBtn}`}
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{UI_TEXT.searchStage2.resetFilters[lang]}</span>
                </button>
              </div>
            )}

            {/* External 5-Item Fallback Results + Warning Banner */}
            {externalResults.length > 0 && (
              <section className="space-y-4">
                <div className={`rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm ${theme.warnBg}`}>
                  <Info className="h-5 w-5 shrink-0 mt-0.5 text-indigo-600 dark:text-indigo-400" />
                  <div>
                    <div className="font-extrabold">{UI_TEXT.externalWarning[lang]}</div>
                    <p className="text-xs mt-0.5 opacity-90">
                      {lang === 'ru'
                        ? 'Отсортировано сначала по более доступной цене.'
                        : lang === 'uz_cyr'
                          ? 'Аввал нархи арзонроқ ва мос таклифлар бўйича сараланган.'
                          : 'Avval narxi arzonroq va mos takliflar bo‘yicha saralangan.'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {externalResults.map((ext) => {
                    const inCompare = compareList.some((c) => c.id === ext.id);
                    return (
                      <div key={ext.id} className={`rounded-2xl p-4 flex flex-col justify-between gap-3 ${theme.cardBg}`}>
                        <div className="space-y-2">
                          <div className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold flex items-start gap-1.5 ${theme.warnBg}`}>
                            <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-indigo-600 dark:text-indigo-400" />
                            <span>{UI_TEXT.externalWarning[lang]}</span>
                          </div>
                          <div className={`text-xs ${theme.mutedText}`}>
                            {ext.source[lang]} · {ext.categoryLabel[lang]}
                          </div>
                          <h3 className="text-sm sm:text-base font-bold leading-snug">{ext.title[lang]}</h3>
                          <div className={`text-xs font-mono-num ${theme.mutedText}`}>
                            {ext.location[lang]} · {ext.rating.toFixed(1)} ★
                          </div>
                        </div>

                        <div className={`pt-3 border-t ${theme.divider} flex items-center justify-between gap-2`}>
                          <div className="text-base font-extrabold font-mono-num">
                            {formatMoney(ext.priceUzs, currency, lang)}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              toggleCompareEntry({
                                id: ext.id,
                                isExternal: true,
                                title: ext.title,
                                providerName: ext.source,
                                priceUzs: ext.priceUzs,
                                rating: ext.rating,
                                roleLabel: ext.roleLabel,
                                locationOrSource: ext.source,
                              });
                              setCompareOpen(true);
                            }}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold min-h-[40px] cursor-pointer ${
                              inCompare ? theme.activePill : theme.secondaryBtn
                            }`}
                          >
                            {UI_TEXT.cardActions.compare[lang]}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {externalBatchCount < EXTERNAL_FALLBACK_POOL.length && (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => setExternalBatchCount((n) => Math.min(EXTERNAL_FALLBACK_POOL.length, n + 5))}
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold min-h-[44px] cursor-pointer ${theme.secondaryBtn}`}
                    >
                      {UI_TEXT.searchStage2.showMore5[lang]}
                    </button>
                  </div>
                )}
              </section>
            )}
          </div>
        )}

        {/* ======================== TAB 3: JOYLASHTIRISH (+) UNIFIED CREATION HUB ======================== */}
        {activeTab === 'add' && (
          <div key="tab-add" className="space-y-6 animate-tab-enter">
            <div className={`rounded-2xl p-5 sm:p-6 space-y-6 ${theme.cardBg}`}>
              {/* Header + Plans Trigger */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h1 className="text-xl font-extrabold">{UI_TEXT.tabs.add[lang]}</h1>
                  <p className={`text-sm mt-1 ${theme.mutedText}`}>
                    {lang === 'ru'
                      ? 'Единый центр публикаций: объявление, магазин/мастерская или бренд с филиалами.'
                      : lang === 'uz_cyr'
                        ? 'Ягона жойлаштириш маркази: оддий эълон, дўкон/устахона ёки филиалли бренд.'
                        : 'Yagona joylashtirish markazi: e’lon, do‘kon/ustaxona yoki ko‘p filialli brend qo‘shing.'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {renderInfoBtn('addrole')}
                  <button
                    type="button"
                    onClick={() => setPlansModalOpen(true)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold min-h-[40px] cursor-pointer inline-flex items-center gap-1.5 ${theme.activePill}`}
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>
                      {lang === 'ru'
                        ? 'Тарифы и Подарки'
                        : lang === 'uz_cyr'
                          ? 'Тарифлар ва Совға'
                          : 'Tariflar va Sovg‘a'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Honest Active Subscription / Free Quota Status (for listing modes) */}
              {addHubMode !== 'ad' && (
                activeSubscription && activeSubscription.expiresAt > nowTick ? (
                  <div className={`rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 ${theme.subtleBg}`}>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-extrabold">
                        <BadgeCheck className={`h-4 w-4 ${theme.accentText}`} />
                        <span>
                          {lang === 'ru' ? 'Активный тариф:' : lang === 'uz_cyr' ? 'Фаол тариф:' : 'Faol tarif:'}{' '}
                          {PLAN_CATALOG[activeSubscription.plan].label[lang]}
                        </span>
                      </div>
                      <div className={`text-xs font-mono-num ${theme.mutedText}`}>
                        {lang === 'ru' ? 'Осталось времени:' : lang === 'uz_cyr' ? 'Қолган вақт:' : 'Qolgan vaqt:'}{' '}
                        <strong className={theme.accentText}>
                          {formatRemainingCountdown(activeSubscription.expiresAt, nowTick, lang)}
                        </strong>{' '}
                        · {lang === 'ru' ? 'Постов:' : lang === 'uz_cyr' ? 'Эълон:' : 'E’lon:'}{' '}
                        {Math.max(0, activeSubscription.postsAllowance - activeSubscription.postsUsed)} /{' '}
                        {activeSubscription.postsAllowance}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setPlanBuyMode('self');
                        setPlansModalOpen(true);
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold min-h-[38px] cursor-pointer ${theme.secondaryBtn}`}
                    >
                      {lang === 'ru' ? 'Продлить / Подарить' : lang === 'uz_cyr' ? 'Узайтириш / Совға' : 'Uzaytirish / Sovg‘a'}
                    </button>
                  </div>
                ) : (
                  <div className={`rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 ${theme.subtleBg}`}>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-extrabold">
                        <Clock className={`h-4 w-4 ${theme.accentText}`} />
                        <span>
                          {addRole === 'ordinary'
                            ? lang === 'ru'
                              ? `Осталось бесплатных объявлений: ${freePostsRemaining} из 2`
                              : lang === 'uz_cyr'
                                ? `Қолган бепул эълонлар: 2 тадан ${freePostsRemaining} та`
                                : `Qolgan bepul e’lonlar: 2 tadan ${freePostsRemaining} ta`
                            : lang === 'ru'
                              ? 'Профиль продавца / бренда (можно выбрать тариф в любой момент)'
                              : lang === 'uz_cyr'
                                ? 'Сотувчи / бренд профили (тарифни исталган пайт танлаш мумкин)'
                                : 'Sotuvchi / brend profili (tarifni istalgan payt tanlash mumkin)'}
                        </span>
                      </div>
                      {addRole === 'ordinary' && freePostsRemaining === 1 && (
                        <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                          {lang === 'ru'
                            ? 'Осталось 1 бесплатное объявление!'
                            : lang === 'uz_cyr'
                              ? 'Фақат 1 та бепул эълон қолди!'
                              : 'Faqat 1 ta bepul e’lon qoldi!'}
                        </p>
                      )}
                      {addRole === 'ordinary' && (
                        <p className={`text-xs font-mono-num ${theme.mutedText}`}>
                          {lang === 'ru'
                            ? `Бонус за рекламу на этой неделе: использовано ${adRewardsUsedThisWeek} из 2`
                            : lang === 'uz_cyr'
                              ? `Ҳафталик реклама бонуси: 2 тадан ${2 - adRewardsUsedThisWeek} таси бўш`
                              : `Haftalik reklama bonusi: 2 tadan ${2 - adRewardsUsedThisWeek} tasi bo‘sh`}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {addRole === 'ordinary' && freePostsRemaining === 0 && (
                        <button
                          type="button"
                          onClick={handleStartAdReward}
                          disabled={adRewardsUsedThisWeek >= 2}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold min-h-[38px] cursor-pointer disabled:opacity-50 inline-flex items-center gap-1.5 ${theme.accentBtn}`}
                        >
                          <PlayCircle className="h-4 w-4" />
                          <span>
                            {lang === 'ru'
                              ? '+1 пост за рекламу'
                              : lang === 'uz_cyr'
                                ? 'Реклама кўриб +1 эълон'
                                : 'Reklama ko‘rib +1 e’lon'}
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setPlansModalOpen(true)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold min-h-[38px] cursor-pointer inline-flex items-center gap-1.5 ${theme.secondaryBtn}`}
                      >
                        <Gift className="h-3.5 w-3.5" />
                        <span>{lang === 'ru' ? 'Тарифы / Подарить' : lang === 'uz_cyr' ? 'Тариф / Совға' : 'Tarif / Sovg‘a'}</span>
                      </button>
                    </div>
                  </div>
                )
              )}

              {addHubMode !== 'ad' && (newTitle.trim() || newSpecialty.trim() || newLandmark.trim() || newPhotos.length > 0) && (
                <div className={`rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs ${theme.subtleBg}`}>
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <HardDrive className={`h-3.5 w-3.5 ${theme.accentText}`} />
                    <span>
                      {lang === 'ru'
                        ? 'Черновик автоматически сохранён на устройстве (офлайн-доступ)'
                        : lang === 'uz_cyr'
                          ? 'Қоралама қурилмангизда автоматик сақланди (офлайн)'
                          : 'Qoralama qurilmangizda avtomatik saqlandi (oflayn ham ishlaydi)'}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setNewTitle('');
                      setNewSpecialty('');
                      setNewLandmark('');
                      setNewPhotos([]);
                      handleClearNewVideo();
                      safeStorageRemove('mk_draft_post');
                      void idbPut('ephemeral_state', 'draft_post', null);
                      showToast(lang === 'ru' ? 'Черновик очищен' : 'Qoralama tozalandi');
                    }}
                    className="font-bold underline cursor-pointer opacity-80 hover:opacity-100"
                  >
                    {lang === 'ru' ? 'Сбросить черновик' : 'Qoralamani tozalash'}
                  </button>
                </div>
              )}

              {/* 1. Unified Creation Hub Segmented Tabs (E'lon, Do'kon/Ustaxona, Brend, 24/7 Reklama) */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold">
                  {lang === 'ru'
                    ? '1. Формат размещения'
                    : lang === 'uz_cyr'
                      ? '1. Жойлаштириш турини танланг'
                      : '1. Joylashtirish turini tanlang'}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {([
                    {
                      id: 'ordinary',
                      icon: User,
                      uz_lat: 'E’lon',
                      uz_cyr: 'Эълон',
                      ru: 'Объявление',
                      sub: {
                        uz_lat: 'Tovar / xizmat · 2 bepul',
                        uz_cyr: 'Товар / хизмат · 2 бепул',
                        ru: 'Товар / услуга · 2 беспл.',
                      },
                    },
                    {
                      id: 'seller',
                      icon: Store,
                      uz_lat: 'Do‘kon / Ustaxona',
                      uz_cyr: 'Дўкон / Устахона',
                      ru: 'Магазин / Мастер',
                      sub: {
                        uz_lat: 'Manzil + faoliyat chiplari',
                        uz_cyr: 'Манзил + фаолият чиплари',
                        ru: 'Точка, адрес и чипы',
                      },
                    },
                    {
                      id: 'brand',
                      icon: Building2,
                      uz_lat: 'Brend va Filiallar',
                      uz_cyr: 'Бренд ва Филиал',
                      ru: 'Бренд и Филиалы',
                      sub: {
                        uz_lat: 'Asosiy brend + filiallar',
                        uz_cyr: 'Асосий бренд + филиаллар',
                        ru: 'Бренд + сеть филиалов',
                      },
                    },
                    {
                      id: 'ad',
                      icon: Sparkles,
                      uz_lat: '24/7 Reklama',
                      uz_cyr: '24/7 Реклама',
                      ru: '24/7 Реклама',
                      sub: {
                        uz_lat: 'Banner yoki 5–7s video',
                        uz_cyr: 'Баннер ёки 5–7s видео',
                        ru: 'Баннер или видео 5–7с',
                      },
                    },
                  ] as const).map((r) => {
                    const RIcon = r.icon;
                    const active = addHubMode === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          setAddHubMode(r.id);
                          if (r.id !== 'ad') {
                            setAddRole(r.id);
                          }
                        }}
                        className={`p-3.5 rounded-xl text-left min-h-[64px] cursor-pointer flex items-start gap-2.5 transition-colors ios-press ${
                          active ? theme.activePill : theme.inactivePill
                        }`}
                      >
                        <RIcon className="h-4 w-4 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold truncate">{r[lang]}</div>
                          <div className="text-[11px] opacity-85 mt-0.5 leading-snug">{r.sub[lang]}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dedicated 24/7 Reklama Booking & Live 5-7s Video / Banner Creator Inside Joylashtirish (+) */}
              {addHubMode === 'ad' && (
                <div className="space-y-4">
                  {/* Account Tier Switcher + Verification Check */}
                  <div className={`rounded-2xl p-3.5 space-y-2.5 ${theme.subtleBg}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                      <span className={theme.mutedText}>
                        {lang === 'ru' ? 'Ваш статус аккаунта:' : lang === 'uz_cyr' ? 'Жорий мақомингиз:' : 'Joriy hisob maqomingiz:'}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className={theme.accentText}>{PROFILE_TIER_META[profileTier].label[lang]}</span>
                        {profileTier !== 'ordinary' && !isVerified && (
                          <button
                            type="button"
                            onClick={() => requireAuth(() => {})}
                            className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/20 text-amber-800 dark:text-amber-300 cursor-pointer"
                          >
                            {lang === 'ru' ? 'Подтвердить' : 'Tasdiqlash +'}
                          </button>
                        )}
                        {isVerified && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                            ✓ {lang === 'ru' ? 'Вериф.' : 'Tasdiqlangan'}
                          </span>
                        )}
                        {renderInfoBtn('adslots')}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                      {(['ordinary', 'seller', 'dealer', 'brand'] as ProfileTier[]).map((tKey) => (
                        <button
                          key={`hub-ad-tier-${tKey}`}
                          type="button"
                          onClick={() => setProfileTier(tKey)}
                          className={`py-1.5 px-2 rounded-xl text-[11px] font-bold cursor-pointer truncate ${
                            profileTier === tKey ? theme.activePill : theme.inactivePill
                          }`}
                        >
                          {PROFILE_TIER_META[tKey].label[lang]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3 Strictly Non-Overlapping Ad Placements */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold">
                      {lang === 'ru'
                        ? '2. Выберите 24/7 рекламное место (строгие права)'
                        : lang === 'uz_cyr'
                          ? '2. Реклама жойини танланг (қатъий даражалар)'
                          : '2. Reklama o‘rnini tanlang (qat’iy rollar bo‘yicha)'}
                    </div>
                    {(['top_banner', 'feed_slot', 'search_spotlight'] as AdSlotType[]).map((slotKey) => {
                      const meta = AD_SLOT_CATALOG[slotKey];
                      const elig = getAdSlotEligibility(slotKey);
                      const bookedByUser = bookedAdSlots.filter(
                        (b) => b.slotType === slotKey && b.expiresAt > nowTick,
                      ).length;
                      const openCount = Math.max(0, meta.capacity - meta.initiallyOccupied - bookedByUser);
                      const active = selectedAdSlotType === slotKey && elig.eligible;
                      return (
                        <button
                          key={`hub-slot-${slotKey}`}
                          type="button"
                          disabled={!elig.eligible}
                          onClick={() => {
                            if (!elig.eligible) return;
                            setSelectedAdSlotType(slotKey);
                          }}
                          className={`w-full rounded-2xl p-3.5 text-left transition-colors space-y-1 ${
                            !elig.eligible
                              ? `${theme.inactivePill} opacity-55 cursor-not-allowed`
                              : active
                                ? `${theme.activePill} cursor-pointer`
                                : `${theme.inactivePill} cursor-pointer`
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs sm:text-sm font-extrabold">{meta.title[lang]}</span>
                            <span className="text-[11px] font-mono-num font-bold shrink-0">
                              {lang === 'ru'
                                ? `Свободно: ${openCount}/${meta.capacity}`
                                : lang === 'uz_cyr'
                                  ? `Бўш: ${openCount}/${meta.capacity}`
                                  : `Bo‘sh: ${openCount}/${meta.capacity}`}
                            </span>
                          </div>
                          <p className="text-[11px] opacity-85">{meta.desc[lang]}</p>
                          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px] font-bold">
                            <span>{elig.eligible ? meta.eligibleLabel[lang] : elig.reason[lang]}</span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] shrink-0 ${
                                elig.eligible
                                  ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                              }`}
                            >
                              {elig.eligible
                                ? lang === 'ru'
                                  ? '✓ Доступно'
                                  : '✓ Ochiq'
                                : elig.needsVerification
                                  ? lang === 'ru'
                                    ? '🔒 Нужна проверка'
                                    : '🔒 Tasdiqlash kerak'
                                  : lang === 'ru'
                                    ? '🔒 Закрыто для вашей роли'
                                    : '🔒 Rolingiz uchun yopiq'}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Ad Media Picker: Banner Photo OR 5-7s Looping Live Video */}
                  <div className={`rounded-2xl p-4 space-y-3 ${theme.subtleBg}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-extrabold">
                        {lang === 'ru'
                          ? '3. Медиа рекламы: Фото-баннер или 5–7с видео'
                          : lang === 'uz_cyr'
                            ? '3. Реклама медиаси: Баннер расм ёки 5–7с видео'
                            : '3. Reklama mediasi: Banner rasm yoki 5–7s jonli video'}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setAdSlotMediaType('image')}
                          className={`px-3 py-1.5 rounded-xl text-[11px] font-bold min-h-[34px] cursor-pointer inline-flex items-center gap-1 ${
                            adSlotMediaType === 'image' ? theme.activePill : theme.inactivePill
                          }`}
                        >
                          <ImagePlus className="h-3.5 w-3.5" />
                          <span>{lang === 'ru' ? 'Баннер' : 'Rasm'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setAdSlotMediaType('video')}
                          className={`px-3 py-1.5 rounded-xl text-[11px] font-bold min-h-[34px] cursor-pointer inline-flex items-center gap-1 ${
                            adSlotMediaType === 'video' ? theme.activePill : theme.inactivePill
                          }`}
                        >
                          <Video className="h-3.5 w-3.5" />
                          <span>{lang === 'ru' ? 'Видео (5–7с)' : 'Video (5–7s)'}</span>
                        </button>
                      </div>
                    </div>

                    {adSlotMediaType === 'image' ? (
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`text-[11px] ${theme.mutedText}`}>
                            {lang === 'ru'
                              ? 'Автоматическое сжатие в .webp для быстрой загрузки.'
                              : 'Banner avtomatik .webp formatida siqiladi.'}
                          </span>
                          <label className={`px-3.5 py-2 rounded-xl text-xs font-bold min-h-[38px] cursor-pointer inline-flex items-center gap-1.5 ${theme.accentBtn}`}>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleAdSlotBannerUpload}
                              className="hidden"
                            />
                            <Camera className="h-3.5 w-3.5" />
                            <span>
                              {adSlotBannerUrl
                                ? lang === 'ru'
                                  ? 'Заменить баннер'
                                  : 'Bannerni almashtirish'
                                : lang === 'ru'
                                  ? '+ Загрузить баннер'
                                  : '+ Banner tanlash'}
                            </span>
                          </label>
                        </div>
                        {adSlotBannerUrl && (
                          <div className="relative rounded-2xl overflow-hidden h-36 bg-slate-900/10">
                            <img src={adSlotBannerUrl} alt="Ad banner" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={handleClearAdSlotMedia}
                              aria-label="Remove banner"
                              className="absolute top-2 right-2 h-8 w-8 rounded-full bg-black/65 text-white flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`text-[11px] ${theme.mutedText}`}>
                            {lang === 'ru'
                              ? 'Короткий ролик ровно 5–7 сек (MP4/WebM до 15 МБ), без звука в цикле.'
                              : 'Aniq 5–7 soniyalik qisqa video (MP4/WebM, 15 MB gacha), ovozsiz aylanib turadi.'}
                          </span>
                          <label className={`px-3.5 py-2 rounded-xl text-xs font-bold min-h-[38px] cursor-pointer inline-flex items-center gap-1.5 ${theme.accentBtn}`}>
                            <input
                              type="file"
                              accept="video/mp4,video/webm,video/*"
                              onChange={handleAdSlotVideoUpload}
                              className="hidden"
                            />
                            <Video className="h-3.5 w-3.5" />
                            <span>
                              {adSlotVideoUrl
                                ? lang === 'ru'
                                  ? 'Заменить (5–7с)'
                                  : 'Almashtirish (5–7s)'
                                : lang === 'ru'
                                  ? '+ Видео (5–7с)'
                                  : '+ 5–7s Video tanlash'}
                            </span>
                          </label>
                        </div>
                        {adSlotVideoError && (
                          <div className={`rounded-xl px-3 py-2 text-xs font-bold text-rose-600 dark:text-rose-400 ${theme.cardBg}`}>
                            {adSlotVideoError}
                          </div>
                        )}
                        {adSlotVideoUrl && (
                          <div className="relative rounded-2xl overflow-hidden h-40 bg-black">
                            <video
                              src={adSlotVideoUrl}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/70 text-white text-[10px] font-bold">
                              {adSlotVideoName || 'video.mp4'} · {adSlotVideoDurationSec || 6}s
                            </div>
                            <button
                              type="button"
                              onClick={handleClearAdSlotMedia}
                              aria-label="Remove video"
                              className="absolute top-2 right-2 h-8 w-8 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Short Headline + Advertiser Name / @username */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-bold mb-1">
                        {lang === 'ru' ? 'Короткий заголовок рекламы *' : lang === 'uz_cyr' ? 'Қисқа реклама сарлавҳаси *' : 'Qisqa reklama sarlavhasi *'}
                      </label>
                      <input
                        type="text"
                        maxLength={70}
                        value={adSlotBusinessName}
                        onChange={(e) => setAdSlotBusinessName(e.target.value)}
                        placeholder={lang === 'ru' ? 'Напр.: Весенняя скидка 20% на двери' : 'Masalan: Bahorgi 20% chegirma · MDF eshiklar'}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold mb-1">
                        {lang === 'ru' ? 'Имя рекламодателя' : lang === 'uz_cyr' ? 'Реклама берувчи номи' : 'Reklama beruvchi nomi'}
                      </label>
                      <input
                        type="text"
                        value={adSlotAdvertiserName}
                        onChange={(e) => setAdSlotAdvertiserName(e.target.value)}
                        placeholder={profileDisplayName}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">@username</label>
                      <input
                        type="text"
                        value={adSlotUsername}
                        onChange={(e) => setAdSlotUsername(e.target.value)}
                        placeholder={profileUsername}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono-num min-h-[44px] outline-none ${theme.inputBg}`}
                      />
                    </div>
                  </div>

                  {/* Duration & Promo */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold">
                      {lang === 'ru' ? '4. Срок размещения' : lang === 'uz_cyr' ? '4. Жойлаштириш муддати' : '4. Joylashtirish muddati'}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {(['1d', '3d', '1m'] as VipDuration[]).map((dur) => {
                        const basePrice = AD_SLOT_CATALOG[selectedAdSlotType].prices[dur];
                        const priceUzs = promoApplied ? Math.round(basePrice * 0.8) : basePrice;
                        const active = selectedAdSlotDuration === dur;
                        return (
                          <button
                            key={`hub-dur-${dur}`}
                            type="button"
                            onClick={() => setSelectedAdSlotDuration(dur)}
                            className={`rounded-xl p-3 text-left cursor-pointer min-h-[56px] ${
                              active ? theme.activePill : theme.inactivePill
                            }`}
                          >
                            <div className="text-xs font-bold">{UI_TEXT.vip.durations[dur].label[lang]}</div>
                            <div className="text-xs font-mono-num mt-0.5 font-extrabold">
                              {formatMoney(priceUzs, currency, lang)}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <input
                        type="text"
                        value={promoCodeInput}
                        onChange={(e) => setPromoCodeInput(e.target.value)}
                        placeholder="Promo: MAHALLA24 (-20%)"
                        className={`flex-1 min-w-[160px] px-3 py-2 rounded-xl text-xs font-mono-num min-h-[40px] outline-none ${theme.inputBg}`}
                      />
                      <button
                        type="button"
                        onClick={() => handleApplyPromoCode()}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold min-h-[40px] cursor-pointer ${
                          promoApplied ? theme.emeraldBadge : theme.secondaryBtn
                        }`}
                      >
                        {promoApplied ? '✓ MAHALLA24 (-20%)' : lang === 'ru' ? 'Применить' : 'Qo‘llash'}
                      </button>
                      <button
                        type="button"
                        onClick={() => openPaymentDrawer('plan')}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold min-h-[40px] cursor-pointer inline-flex items-center gap-1.5 ${theme.secondaryBtn}`}
                      >
                        <QrCode className="h-3.5 w-3.5" />
                        <span>{lang === 'ru' ? 'Click / QR' : 'Rasmiy to‘lov'}</span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleBookAdSlot}
                    className={`w-full py-3.5 px-4 rounded-xl text-sm font-extrabold min-h-[48px] cursor-pointer flex items-center justify-center gap-2 ios-press ${
                      getAdSlotEligibility(selectedAdSlotType).eligible ? theme.accentBtn : theme.secondaryBtn
                    }`}
                  >
                    <Check className="h-4 w-4" />
                    <span>
                      {getAdSlotEligibility(selectedAdSlotType).eligible
                        ? lang === 'ru'
                          ? 'Опубликовать 24/7 рекламу'
                          : lang === 'uz_cyr'
                            ? '24/7 рекламани жойлаштириш'
                            : '24/7 reklamani joylashtirish'
                        : lang === 'ru'
                          ? 'Выберите подходящий статус выше'
                          : 'Yuqoridan mos maqomni tanlang'}
                    </span>
                  </button>
                </div>
              )}

              {addHubMode !== 'ad' && (
                <>

              {/* 2. Multi-Photo Uploader + Replace / Delete / Set Main */}
              <div className={`rounded-2xl p-4 space-y-3 ${theme.subtleBg}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-extrabold flex items-center gap-1.5">
                      <ImagePlus className={`h-4 w-4 ${theme.accentText}`} />
                      <span>
                        {lang === 'ru'
                          ? `Фотографии (${newPhotos.length}/6)`
                          : lang === 'uz_cyr'
                            ? `Расмлар (${newPhotos.length}/6)`
                            : `Rasmlar yuklash (${newPhotos.length}/6)`}
                      </span>
                    </div>
                    <p className={`text-[11px] mt-0.5 ${theme.mutedText}`}>
                      {lang === 'ru'
                        ? 'Первое фото — главное. Можно заменить, удалить или сделать главным.'
                        : lang === 'uz_cyr'
                          ? 'Биринчи расм — асосий. Хоҳлаган расмни алмаштиринг ёки асосий қилинг.'
                          : 'Birinchi rasm — asosiy. Istalgan rasmni almashtirish, o‘chirish yoki asosiy qilish mumkin.'}
                    </p>
                  </div>
                  <label
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold min-h-[38px] cursor-pointer inline-flex items-center gap-1.5 ${
                      newPhotos.length >= 6 ? 'opacity-50 pointer-events-none ' : ''
                    }${theme.accentBtn}`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={newPhotos.length >= 6}
                      onChange={handleNewPhotosUpload}
                      className="hidden"
                    />
                    <Camera className="h-3.5 w-3.5" />
                    <span>{lang === 'ru' ? '+ Загрузить фото' : lang === 'uz_cyr' ? '+ Расм танлаш' : '+ Rasmlar tanlash'}</span>
                  </label>
                </div>

                {newPhotos.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {newPhotos.map((src, idx) => {
                      const sizeBadge = getOptimizedImageBadge(src);
                      return (
                        <div key={`new-ph-${idx}`} className={`rounded-xl overflow-hidden flex flex-col ${theme.cardBg}`}>
                          <div className="relative aspect-[4/3] bg-slate-900/10">
                            <img src={src} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                            {idx === 0 && (
                              <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#059669] text-white shadow-xs">
                                {lang === 'ru' ? 'Главное' : lang === 'uz_cyr' ? 'Асосий' : 'Asosiy'}
                              </span>
                            )}
                            {sizeBadge && (
                              <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-md text-[9px] font-bold font-mono-num bg-black/70 text-emerald-300 backdrop-blur-xs shadow-xs">
                                {sizeBadge}
                              </span>
                            )}
                          </div>
                          <div className="p-2 flex flex-wrap items-center gap-1">
                            {idx > 0 && (
                              <button
                                type="button"
                                onClick={() => handleSetMainNewPhoto(idx)}
                                className={`flex-1 py-1 px-1.5 rounded-lg text-[10px] font-bold cursor-pointer ${theme.secondaryBtn}`}
                              >
                                {lang === 'ru' ? 'Главным' : 'Asosiy'}
                              </button>
                            )}
                            <label
                              className={`flex-1 py-1 px-1.5 rounded-lg text-[10px] font-bold text-center cursor-pointer ${theme.secondaryBtn}`}
                            >
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleReplaceNewPhoto(idx, e)}
                                className="hidden"
                              />
                              {lang === 'ru' ? 'Заменить' : 'Almashtir'}
                            </label>
                            <button
                              type="button"
                              onClick={() => handleDeleteNewPhoto(idx)}
                              aria-label={lang === 'ru' ? 'Удалить' : 'O‘chirish'}
                              className={`py-1 px-2 rounded-lg text-[10px] font-bold text-rose-600 dark:text-rose-400 cursor-pointer ${theme.secondaryBtn}`}
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 2b. Video Upload + Role-Based Frequency Quota */}
              {(() => {
                const vq = getVideoQuotaStatus();
                return (
                  <div className={`rounded-2xl p-4 space-y-3 ${theme.subtleBg}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-extrabold flex items-center gap-1.5">
                          <Video className={`h-4 w-4 ${theme.accentText}`} />
                          <span>
                            {lang === 'ru'
                              ? 'Видео-обзор (необязательно)'
                              : lang === 'uz_cyr'
                                ? 'Видео лавҳа (ихтиёрий)'
                                : 'Video lavha yuklash (ixtiyoriy)'}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${vq.isReady ? theme.emeraldBadge : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'}`}>
                            {vq.isBrandOrDealer
                              ? lang === 'ru'
                                ? 'Бренд / Дилер: 1 раз в 2 дня'
                                : lang === 'uz_cyr'
                                  ? 'Бренд / Дилер: 2 кунда 1 видео'
                                  : 'Brend / Diler: 2 kunda 1 video'
                              : lang === 'ru'
                                ? 'Обычный / Продавец: 1 раз в неделю'
                                : lang === 'uz_cyr'
                                  ? 'Оддий / Сотувчи: ҳафтада 1 видео'
                                  : 'Oddiy / Sotuvchi: haftasiga 1 video'}
                          </span>
                        </div>
                        <p className={`text-[11px] mt-1 ${theme.mutedText}`}>
                          {vq.isReady
                            ? lang === 'ru'
                              ? 'Лимит доступен: можно загрузить короткий видеоролик до 35 МБ.'
                              : lang === 'uz_cyr'
                                ? 'Видео лимити очиқ: 35 MB гача қисқа видео юклашингиз мумкин.'
                                : 'Video yuklash limiti ochiq: 35 MB gacha qisqa video biriktirishingiz mumkin.'
                            : lang === 'ru'
                              ? `Следующее видео через ${formatRemainingCountdown(vq.lastPostedAt + vq.cooldownMs, nowTick, lang)}`
                              : lang === 'uz_cyr'
                                ? `Кейинги видео учун ${formatRemainingCountdown(vq.lastPostedAt + vq.cooldownMs, nowTick, lang)} қолди`
                                : `Keyingi video joylash uchun ${formatRemainingCountdown(vq.lastPostedAt + vq.cooldownMs, nowTick, lang)} qoldi`}
                        </p>
                      </div>

                      <label
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold min-h-[38px] inline-flex items-center gap-1.5 ${
                          vq.isReady ? `cursor-pointer ${theme.secondaryBtn}` : 'opacity-50 pointer-events-none ' + theme.secondaryBtn
                        }`}
                      >
                        <input
                          type="file"
                          accept="video/*"
                          disabled={!vq.isReady}
                          onChange={handleNewVideoUpload}
                          className="hidden"
                        />
                        <Video className="h-3.5 w-3.5" />
                        <span>
                          {newVideoUrl
                            ? lang === 'ru'
                              ? 'Заменить видео'
                              : 'Videoni almashtir'
                            : lang === 'ru'
                              ? '+ Выбрать видео'
                              : lang === 'uz_cyr'
                                ? '+ Видео танлаш'
                                : '+ Video tanlash'}
                        </span>
                      </label>
                    </div>

                    {newVideoUrl && (
                      <div className={`rounded-2xl p-2.5 space-y-2 ${theme.cardBg}`}>
                        <video
                          src={newVideoUrl}
                          controls
                          playsInline
                          muted
                          className="w-full max-h-56 rounded-xl bg-black object-cover"
                        />
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className={`truncate font-semibold ${theme.mutedText}`}>
                            {newVideoName || 'video.mp4'}
                            {newVideoDurationSec > 0 ? ` · ${newVideoDurationSec}s` : ''}
                          </span>
                          <button
                            type="button"
                            onClick={handleClearNewVideo}
                            className={`px-2.5 py-1 rounded-lg font-bold text-rose-600 dark:text-rose-400 cursor-pointer inline-flex items-center gap-1 ${theme.secondaryBtn}`}
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>{lang === 'ru' ? 'Удалить' : 'O‘chirish'}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* 3. Quick Category (10 Main + Sub-Category) & District Chips */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2.5">
                  <div className="text-xs font-bold">
                    {lang === 'ru' ? '2. Категория и подкатегория (10 разделов)' : lang === 'uz_cyr' ? '2. Бўлим ва ички тоифа (10 та)' : '2. Bo‘lim va ichki toifa (10 ta)'}
                  </div>
                  <div data-no-swipe="true" className="flex flex-wrap gap-1.5">
                    {CATEGORY_TREE.map((node) => {
                      const cat = node.id;
                      const meta = CATEGORY_META[cat];
                      const CatIcon = meta.Icon;
                      const active = newCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setNewCategory(cat);
                            if (node.subcategories[0]) {
                              setNewSubCategory(node.subcategories[0].id);
                            }
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold min-h-[36px] cursor-pointer transition-all inline-flex items-center gap-1.5 border ${
                            active ? meta.activeClass : theme.inactivePill
                          }`}
                        >
                          <CatIcon className={`h-3.5 w-3.5 ${active ? 'text-white' : meta.iconColor}`} />
                          <span>{UI_TEXT.categories[cat][lang]}</span>
                        </button>
                      );
                    })}
                  </div>
                  {(() => {
                    const activeNode = CATEGORY_TREE.find((c) => c.id === newCategory);
                    if (!activeNode) return null;
                    return (
                      <div data-no-swipe="true" className="flex flex-wrap gap-1.5 pt-1">
                        {activeNode.subcategories.map((sub) => {
                          const SubIcon = sub.Icon;
                          const isSub = newSubCategory === sub.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => setNewSubCategory(sub.id)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold min-h-[32px] cursor-pointer inline-flex items-center gap-1 ${
                                isSub ? theme.activePill : theme.inactivePill
                              }`}
                            >
                              <SubIcon className={`h-3 w-3 ${isSub ? 'text-white' : CATEGORY_META[newCategory].iconColor}`} />
                              <span>{sub.label[lang]}</span>
                            </button>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>

                <div className="space-y-2.5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold">
                      {lang === 'ru' ? '3. Вилоят / Республика' : lang === 'uz_cyr' ? '3. Вилоят / Шаҳар' : '3. Viloyat / Respublika'}
                    </label>
                    <select
                      value={newRegion}
                      onChange={(e) => setNewRegion(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold min-h-[42px] outline-none ${theme.inputBg}`}
                    >
                      {UZBEKISTAN_REGIONS.map((reg) => (
                        <option key={reg.id} value={reg.id}>
                          {reg.label[lang]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="text-xs font-bold">
                    {lang === 'ru' ? 'Район / Город' : lang === 'uz_cyr' ? 'Туман / Шаҳар' : 'Tuman / Shahar'}
                  </div>
                  <div data-no-swipe="true" className="flex flex-wrap gap-1.5">
                    {['Buloqboshi', 'Andijon shahri', 'Asaka', 'Shahrixon', 'Xo‘jaobod'].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setNewDistrict(d)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold min-h-[36px] cursor-pointer ${
                          newDistrict === d ? theme.activePill : theme.inactivePill
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4. Main Listing Details + Rich Textarea Description */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {addRole === 'brand'
                      ? lang === 'ru'
                        ? 'Название бренда или команды *'
                        : lang === 'uz_cyr'
                          ? 'Бренд ёки жамоа номи *'
                          : 'Brend yoki jamoa nomi *'
                      : addRole === 'seller'
                        ? lang === 'ru'
                          ? 'Название магазина или мастерской *'
                          : lang === 'uz_cyr'
                            ? 'Дўкон ёки устахона номи *'
                            : 'Do‘kon yoki ustaxona nomi *'
                        : lang === 'ru'
                          ? 'Заголовок объявления *'
                          : lang === 'uz_cyr'
                            ? 'Эълон сарлавҳаси *'
                            : 'E’lon sarlavhasi *'}
                  </label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder={
                      lang === 'ru'
                        ? 'Напр.: СтройМаркет Булокбоши'
                        : lang === 'uz_cyr'
                          ? 'Масалан: Булоқбоши мебел устахонаси'
                          : 'Masalan: Buloqboshi mebel ustaxonasi'
                    }
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    {lang === 'ru'
                      ? `Начальная цена (${currency})`
                      : lang === 'uz_cyr'
                        ? `Бошланғич нарх (${currency})`
                        : `Boshlang‘ich narx (${currency})`}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={newPriceInput}
                    onChange={(e) => setNewPriceInput(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono-num min-h-[44px] outline-none ${theme.inputBg}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    {lang === 'ru' ? 'Махалля' : lang === 'uz_cyr' ? 'Маҳалла' : 'Mahalla'}
                  </label>
                  <input
                    type="text"
                    value={newMahalla}
                    onChange={(e) => setNewMahalla(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    {lang === 'ru' ? 'Ориентир (необязательно)' : lang === 'uz_cyr' ? 'Мўлжал (ихтиёрий)' : 'Mo‘ljal (ixtiyoriy)'}
                  </label>
                  <input
                    type="text"
                    value={newLandmark}
                    onChange={(e) => setNewLandmark(e.target.value)}
                    placeholder={
                      lang === 'ru'
                        ? 'Напр.: Возле центральной мечети'
                        : lang === 'uz_cyr'
                          ? 'Масалан: Марказий бозор ёнида'
                          : 'Masalan: Markaziy bozor yonida'
                    }
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">
                    {lang === 'ru'
                      ? 'Подробное описание услуги, магазина или филиалов'
                      : lang === 'uz_cyr'
                        ? 'Батафсил тавсиф (хизмат, маҳсулот, кафолат, вақт)'
                        : 'Batafsil tavsif (xizmat, mahsulot, kafolat va ish vaqti)'}
                  </label>
                  <textarea
                    rows={3}
                    value={newSpecialty}
                    onChange={(e) => setNewSpecialty(e.target.value)}
                    placeholder={
                      lang === 'ru'
                        ? 'Напр.: Качественные двери из ореха, выезд на замер бесплатно, гарантия 2 года...'
                        : lang === 'uz_cyr'
                          ? 'Масалан: Сифатли ёнғоқ эшиклар, ўлчов олиш бепул, 2 йил кафолат...'
                          : 'Masalan: Sifatli yong‘oq eshiklar, o‘lchov olish bepul, 2 yil kafolat va yetkazib berish...'
                    }
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm outline-none resize-y ${theme.inputBg}`}
                  />
                </div>
              </div>

              {/* 4. Seller & Brand Multi-Select Activity & Feature Chips */}
              {(addRole === 'seller' || addRole === 'brand') && (
                <div className={`rounded-2xl p-4 space-y-4 ${theme.subtleBg}`}>
                  <div className="space-y-2">
                    <div className="text-xs font-extrabold">
                      {lang === 'ru'
                        ? 'Вид деятельности (выберите несколько без ввода текста)'
                        : lang === 'uz_cyr'
                          ? 'Фаолият тури (ёзмасдан бир нечтасини танланг)'
                          : 'Faoliyat turi (yozmasdan bir nechtasini tanlang)'}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {BUSINESS_ROLE_ORDER.map((r) => {
                        const active = newActivityRoles.includes(r);
                        const meta = ROLE_META[r];
                        const RoleIcon = meta.Icon;
                        return (
                          <button
                            key={r}
                            type="button"
                            onClick={() =>
                              setNewActivityRoles((prev) =>
                                prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r],
                              )
                            }
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold min-h-[36px] cursor-pointer inline-flex items-center gap-1.5 border transition-all ${
                              active ? meta.activeClass : theme.inactivePill
                            }`}
                          >
                            {active ? (
                              <Check className="h-3.5 w-3.5 text-white" />
                            ) : (
                              <RoleIcon className={`h-3.5 w-3.5 ${meta.iconColor}`} />
                            )}
                            <span>{ROLE_LABELS[r][lang]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-extrabold">
                      {lang === 'ru'
                        ? 'Преимущества и условия сервиса (чипы)'
                        : lang === 'uz_cyr'
                          ? 'Қулайликлар ва шартлар (чип танлаш)'
                          : 'Qulayliklar va shartlar (chip tanlash)'}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        ['delivery', 'installment', 'warranty', 'custom_order', 'available_24_7'] as FeaturePerk[]
                      ).map((perk) => {
                        const active = newFeaturePerks.includes(perk);
                        return (
                          <button
                            key={perk}
                            type="button"
                            onClick={() =>
                              setNewFeaturePerks((prev) =>
                                prev.includes(perk) ? prev.filter((x) => x !== perk) : [...prev, perk],
                              )
                            }
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold min-h-[36px] cursor-pointer inline-flex items-center gap-1 ${
                              active ? theme.activePill : theme.inactivePill
                            }`}
                          >
                            {active && <Check className="h-3.5 w-3.5" />}
                            <span>{FEATURE_PERK_LABELS[perk][lang]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* 5. Brand / Team Extra: Experience, Completed Jobs, Branches & Portfolio */}
              {addRole === 'brand' && (
                <div className={`rounded-2xl p-4 space-y-4 ${theme.subtleBg}`}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold mb-1">
                        {lang === 'ru' ? 'Опыт работы (лет)' : lang === 'uz_cyr' ? 'Иш тажрибаси (йил)' : 'Ish tajribasi (yil)'}
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="60"
                        value={newExperienceYears}
                        onChange={(e) => setNewExperienceYears(Math.max(1, Number(e.target.value) || 1))}
                        className={`w-full px-3 py-2 rounded-xl text-sm font-mono-num min-h-[40px] outline-none ${theme.inputBg}`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">
                        {lang === 'ru'
                          ? 'Выполненных заказов'
                          : lang === 'uz_cyr'
                            ? 'Бажарилган буюртмалар сони'
                            : 'Bajarilgan buyurtmalar soni'}
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="5000"
                        value={newCompletedJobs}
                        onChange={(e) => setNewCompletedJobs(Math.max(1, Number(e.target.value) || 1))}
                        className={`w-full px-3 py-2 rounded-xl text-sm font-mono-num min-h-[40px] outline-none ${theme.inputBg}`}
                      />
                    </div>
                  </div>

                  {/* Branch Manager */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-extrabold flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" />
                      <span>
                        {lang === 'ru'
                          ? `Филиалы бренда (${newBranches.length})`
                          : lang === 'uz_cyr'
                            ? `Бренд филиаллари (${newBranches.length})`
                            : `Brend filiallari (${newBranches.length})`}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {newBranches.map((br) => (
                        <div
                          key={br.id}
                          className={`rounded-xl p-3 flex items-center justify-between gap-2 text-xs ${theme.cardBg}`}
                        >
                          <div className="min-w-0">
                            <div className="font-bold truncate">
                              {br.name} · {br.district}
                            </div>
                            <div className={`truncate ${theme.mutedText}`}>
                              {br.landmark} · {br.phone}
                            </div>
                          </div>
                          {newBranches.length > 1 && (
                            <button
                              type="button"
                              onClick={() => setNewBranches((prev) => prev.filter((x) => x.id !== br.id))}
                              aria-label="Remove branch"
                              className="p-1.5 rounded-lg opacity-75 hover:opacity-100 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-1">
                      <input
                        type="text"
                        value={branchNameInput}
                        onChange={(e) => setBranchNameInput(e.target.value)}
                        placeholder={lang === 'ru' ? 'Название филиала' : 'Filial nomi'}
                        className={`px-3 py-2 rounded-xl text-xs min-h-[40px] outline-none ${theme.inputBg}`}
                      />
                      <select
                        value={branchDistrictInput}
                        onChange={(e) => setBranchDistrictInput(e.target.value)}
                        className={`px-3 py-2 rounded-xl text-xs min-h-[40px] outline-none ${theme.inputBg}`}
                      >
                        {['Buloqboshi', 'Andijon shahri', 'Asaka', 'Shahrixon', 'Xo‘jaobod'].map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={branchLandmarkInput}
                        onChange={(e) => setBranchLandmarkInput(e.target.value)}
                        placeholder={lang === 'ru' ? 'Ориентир' : 'Mo‘ljal'}
                        className={`px-3 py-2 rounded-xl text-xs min-h-[40px] outline-none ${theme.inputBg}`}
                      />
                      <div className="flex gap-1.5">
                        <input
                          type="tel"
                          value={branchPhoneInput}
                          onChange={(e) => setBranchPhoneInput(e.target.value)}
                          placeholder="+998..."
                          className={`flex-1 min-w-0 px-3 py-2 rounded-xl text-xs font-mono-num min-h-[40px] outline-none ${theme.inputBg}`}
                        />
                        <button
                          type="button"
                          onClick={handleAddBranch}
                          aria-label="Add branch"
                          className={`px-3 rounded-xl text-xs font-bold min-h-[40px] cursor-pointer shrink-0 ${theme.accentBtn}`}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Team Portfolio */}
                  <div className="space-y-2">
                    <div className="text-xs font-extrabold">
                      {lang === 'ru'
                        ? 'Портфолио работ команды'
                        : lang === 'uz_cyr'
                          ? 'Жамоа ишлари портфели'
                          : 'Jamoa ishlari portfeli'}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {newPortfolioTags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setNewPortfolioTags((prev) => prev.filter((x) => x !== tag))}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1 ${theme.secondaryBtn}`}
                        >
                          <span>{tag}</span>
                          <X className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newPortfolioInput}
                        onChange={(e) => setNewPortfolioInput(e.target.value)}
                        placeholder={
                          lang === 'ru'
                            ? 'Добавить выполненный проект...'
                            : 'Bajarilgan ish namunasini qo‘shish...'
                        }
                        className={`flex-1 px-3 py-2 rounded-xl text-xs min-h-[40px] outline-none ${theme.inputBg}`}
                      />
                      <button
                        type="button"
                        onClick={handleAddPortfolioTag}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold min-h-[40px] cursor-pointer ${theme.secondaryBtn}`}
                      >
                        {lang === 'ru' ? 'Добавить' : lang === 'uz_cyr' ? 'Қўшиш' : 'Qo‘shish'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Listing */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handlePublishListing}
                  className={`w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-extrabold min-h-[48px] cursor-pointer inline-flex items-center justify-center gap-2 ${theme.accentBtn}`}
                >
                  <PlusCircle className="h-4 w-4" />
                  <span>
                    {lang === 'ru'
                      ? 'Опубликовать в каталог'
                      : lang === 'uz_cyr'
                        ? 'Каталогга жойлаш'
                        : 'Katalogga joylash'}
                  </span>
                </button>
              </div>
                </>
              )}
            </div>

            {/* Quick Management & Analytics for User's Own Posts */}
            {userListings.length > 0 && (
              <div className={`rounded-2xl p-5 space-y-3 ${theme.cardBg}`}>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-extrabold flex items-center gap-2">
                    <BarChart3 className={`h-4 w-4 ${theme.accentText}`} />
                    <span>
                      {lang === 'ru'
                        ? `Мои объявления — Управление и аналитика (${userListings.length})`
                        : lang === 'uz_cyr'
                          ? `Менинг эълонларим — Бошқариш ва таҳлил (${userListings.length})`
                          : `Mening e’lonlarim — Boshqarish va tahlil (${userListings.length})`}
                    </span>
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {userListings.map((item) => (
                    <div
                      key={`manage-own-${item.id}`}
                      className={`rounded-xl p-3 flex items-center justify-between gap-3 ${theme.subtleBg}`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="h-12 w-12 rounded-xl overflow-hidden shrink-0">
                          {renderListingVisual(item, 'w-full h-full object-cover', true)}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold truncate">{item.name[lang]}</div>
                          <div className={`text-[11px] font-mono-num flex items-center gap-2 ${theme.mutedText}`}>
                            <span>{formatMoney(item.startingPrice, currency, lang)}</span>
                            <span className="inline-flex items-center gap-0.5">
                              <Eye className="h-3 w-3" /> {getListingViews(item)}
                            </span>
                            <span className="inline-flex items-center gap-0.5">
                              <Heart className="h-3 w-3" /> {getListingLikes(item)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditListingModal(item, 'analytics')}
                          aria-label={lang === 'ru' ? 'Аналитика' : 'Tahlil'}
                          className={`p-2 rounded-lg text-xs font-bold min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer ${theme.secondaryBtn}`}
                        >
                          <BarChart3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditListingModal(item, 'edit')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold min-h-[36px] cursor-pointer ${theme.accentBtn}`}
                        >
                          {lang === 'ru' ? 'Изм.' : 'Boshqarish'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Active Booked 24/7 Ad Slots + Gifted History Summary */}
            {(bookedAdSlots.length > 0 || giftedHistory.length > 0) && (
              <div className={`rounded-2xl p-5 space-y-3 ${theme.cardBg}`}>
                <h2 className="text-sm font-extrabold flex items-center gap-2">
                  <CalendarClock className={`h-4 w-4 ${theme.accentText}`} />
                  <span>
                    {lang === 'ru'
                      ? 'Ваши активные слоты 24/7 и подарки'
                      : lang === 'uz_cyr'
                        ? 'Сизнинг фаол 24/7 жойларингиз ва совғалар'
                        : 'Sizning faol 24/7 joylaringiz va sovg‘alar'}
                  </span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {bookedAdSlots.map((slot) => (
                    <div key={slot.id} className={`rounded-xl p-3 space-y-1 ${theme.subtleBg}`}>
                      <div className="font-bold">
                        {AD_SLOT_CATALOG[slot.slotType].title[lang]} — {slot.businessName}
                      </div>
                      <div className={`font-mono-num ${theme.accentText}`}>
                        {formatRemainingCountdown(slot.expiresAt, nowTick, lang)}
                      </div>
                    </div>
                  ))}
                  {giftedHistory.map((g) => (
                    <div key={g.id} className={`rounded-xl p-3 space-y-1 ${theme.subtleBg}`}>
                      <div className="font-bold flex items-center gap-1.5">
                        <Gift className="h-3.5 w-3.5" />
                        <span>
                          {PLAN_CATALOG[g.plan].label[lang]} → {g.recipient}
                        </span>
                      </div>
                      <div className={theme.mutedText}>
                        {g.sentAt} · {g.note}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ======================== TAB 5: CART + CHAT PRE-ORDER SYSTEM ======================== */}
        {activeTab === 'chat' && (
          <div key="tab-chat" className="space-y-4 animate-tab-enter">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-xl font-extrabold">{UI_TEXT.tabs.chat[lang]}</h1>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {(['UZS', 'USD'] as Currency[]).map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrency(cur)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold min-h-[32px] cursor-pointer ${
                        currency === cur ? theme.activePill : theme.inactivePill
                      }`}
                    >
                      {cur}
                    </button>
                  ))}
                </div>
                {renderInfoBtn('preorder')}
              </div>
            </div>

            {/* Clean Sub-tab Switcher: Suhbatlar vs Savat / Buyurtma */}
            <div className="grid grid-cols-2 gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setChatSubTab('chats')}
                className={`py-2.5 px-3 rounded-xl text-xs font-extrabold min-h-[44px] inline-flex items-center justify-center gap-2 cursor-pointer ${
                  chatSubTab === 'chats' ? theme.activePill : theme.inactivePill
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {lang === 'ru' ? 'Чаты' : lang === 'uz_cyr' ? 'Суҳбатлар' : 'Suhbatlar'}
                  {totalUnreadChatsCount > 0 ? ` (${totalUnreadChatsCount})` : ''}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setChatSubTab('cart')}
                className={`py-2.5 px-3 rounded-xl text-xs font-extrabold min-h-[44px] inline-flex items-center justify-center gap-2 cursor-pointer ${
                  chatSubTab === 'cart' ? theme.activePill : theme.inactivePill
                }`}
              >
                <ShoppingCart className="h-4 w-4" />
                <span>
                  {lang === 'ru' ? 'Корзина' : lang === 'uz_cyr' ? 'Сават / Буюртма' : 'Savat / Buyurtma'} (
                  {cartTotalCount})
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Uzum Market-Style Grouped Cart Panel */}
              <div
                className={`${
                  chatSubTab === 'cart' ? 'block' : 'hidden lg:block'
                } lg:col-span-5 rounded-3xl p-4 sm:p-5 space-y-4 ${theme.cardBg}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-extrabold flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5 text-[#1D4ED8] dark:text-blue-400" />
                    <span>
                      {lang === 'ru'
                        ? 'Корзина (по продавцам)'
                        : lang === 'uz_cyr'
                          ? 'Сават (сотувчилар кесимида)'
                          : 'Savat (sotuvchilar bo‘yicha)'}
                    </span>
                  </h2>
                  <span className="text-xs font-mono-num font-extrabold px-2.5 py-1 rounded-full bg-blue-500/10 text-[#1D4ED8] dark:text-blue-300">
                    {cartTotalCount}
                  </span>
                </div>

                {cart.length === 0 ? (
                  <p className={`text-sm py-8 text-center ${theme.mutedText}`}>
                    {lang === 'ru'
                      ? 'Корзина пуста. Добавьте товар или услугу с главной или из поиска.'
                      : lang === 'uz_cyr'
                        ? 'Сават бўш. Бош саҳифа ёки қидирувдан танланг.'
                        : 'Savat bo‘sh. Bosh sahifa yoki qidiruvdan tanlang.'}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {/* Select All Master Bar */}
                    <div className={`rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 ${theme.subtleBg}`}>
                      <button
                        type="button"
                        onClick={() => {
                          const allIds = cart.map((c) => c.itemId);
                          const allSelected = allIds.every((id) => cartSelectedIds.includes(id));
                          setCartSelectedIds(allSelected ? [] : allIds);
                        }}
                        className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer min-h-[36px]"
                      >
                        <span
                          className={`h-5 w-5 rounded-md flex items-center justify-center border transition-colors ${
                            cart.length > 0 && cart.every((c) => cartSelectedIds.includes(c.itemId))
                              ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                              : 'border-stone-400/70 dark:border-slate-600'
                          }`}
                        >
                          {cart.length > 0 && cart.every((c) => cartSelectedIds.includes(c.itemId)) && (
                            <Check className="h-3.5 w-3.5" />
                          )}
                        </span>
                        <span>
                          {lang === 'ru'
                            ? 'Выбрать всё'
                            : lang === 'uz_cyr'
                              ? 'Барчасини танлаш'
                              : 'Barchasini tanlash'}
                        </span>
                      </button>
                      <span className={`text-[11px] font-mono-num font-semibold ${theme.mutedText}`}>
                        {cartSelectedTotals.selectedItemsCount} / {cartTotalCount}
                      </span>
                    </div>

                    {/* Seller-Grouped Cart Cards */}
                    {cartGroups.map((group) => {
                      const groupItemIds = group.items.map((x) => x.itemId);
                      const isGroupAllSelected = groupItemIds.every((id) => cartSelectedIds.includes(id));
                      return (
                        <div
                          key={`cg-${group.listingId}`}
                          className={`rounded-2xl p-3.5 space-y-3 border border-stone-200/70 dark:border-slate-700/70 ${theme.subtleBg}`}
                        >
                          {/* Seller Header + Group Checkbox */}
                          <div className="flex items-center justify-between gap-2 pb-2 border-b border-stone-300/40 dark:border-slate-700/50">
                            <button
                              type="button"
                              onClick={() => toggleSellerGroupSelected(groupItemIds)}
                              className="flex items-center gap-2 min-w-0 text-left cursor-pointer"
                            >
                              <span
                                className={`h-5 w-5 rounded-md flex items-center justify-center border shrink-0 transition-colors ${
                                  isGroupAllSelected
                                    ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                                    : 'border-stone-400/70 dark:border-slate-600'
                                }`}
                              >
                                {isGroupAllSelected && <Check className="h-3.5 w-3.5" />}
                              </span>
                              <div className="min-w-0">
                                <div className="text-xs font-extrabold truncate">{group.providerName[lang]}</div>
                                {group.owner && (
                                  <div className={`text-[10px] truncate ${theme.mutedText}`}>
                                    {group.owner.district[lang]} · ★ {group.owner.rating.toFixed(1)}
                                  </div>
                                )}
                              </div>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                openChatThread(group.listingId);
                                setChatSubTab('chats');
                              }}
                              className={`text-[11px] font-bold px-2.5 py-1 rounded-lg cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                            >
                              Chat →
                            </button>
                          </div>

                          {/* Items inside this Seller Group */}
                          <div className="space-y-2.5">
                            {group.items.map((c) => {
                              const isSelected = cartSelectedIds.includes(c.itemId);
                              const orig =
                                c.originalPriceUzs && c.originalPriceUzs > c.priceUzs
                                  ? c.originalPriceUzs
                                  : null;
                              return (
                                <div
                                  key={c.itemId}
                                  className={`rounded-xl p-2.5 space-y-2 ${theme.cardBg}`}
                                >
                                  <div className="flex items-start gap-2.5">
                                    <button
                                      type="button"
                                      onClick={() => toggleCartItemSelected(c.itemId)}
                                      aria-label="Select item"
                                      className={`mt-0.5 h-5 w-5 rounded-md flex items-center justify-center border shrink-0 cursor-pointer transition-colors ${
                                        isSelected
                                          ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                                          : 'border-stone-400/70 dark:border-slate-600'
                                      }`}
                                    >
                                      {isSelected && <Check className="h-3.5 w-3.5" />}
                                    </button>
                                    <div className="min-w-0 flex-1">
                                      <div className="text-xs sm:text-sm font-bold leading-snug">
                                        {c.title[lang]}
                                      </div>
                                      <div className={`text-[10px] ${theme.mutedText}`}>
                                        {formatMoney(c.priceUzs, currency, lang)} / {c.unit[lang]}
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setCart((prev) => prev.filter((x) => x.itemId !== c.itemId));
                                        setCartSelectedIds((prev) => prev.filter((id) => id !== c.itemId));
                                      }}
                                      aria-label="Remove"
                                      className="p-1.5 rounded-lg opacity-65 hover:opacity-100 cursor-pointer shrink-0"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </button>
                                  </div>

                                  <div className="flex items-center justify-between gap-2 pt-1 pl-7">
                                    <div className="inline-flex items-center gap-1 rounded-xl p-0.5 border border-stone-200/80 dark:border-slate-700">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setCart((prev) =>
                                            prev
                                              .map((x) =>
                                                x.itemId === c.itemId ? { ...x, quantity: x.quantity - 1 } : x,
                                              )
                                              .filter((x) => x.quantity > 0),
                                          )
                                        }
                                        aria-label="Decrease"
                                        className={`h-8 w-8 rounded-lg flex items-center justify-center cursor-pointer ${theme.secondaryBtn}`}
                                      >
                                        <Minus className="h-3.5 w-3.5" />
                                      </button>
                                      <span className="text-xs font-mono-num font-extrabold w-7 text-center">
                                        {c.quantity}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setCart((prev) =>
                                            prev.map((x) =>
                                              x.itemId === c.itemId ? { ...x, quantity: x.quantity + 1 } : x,
                                            ),
                                          )
                                        }
                                        aria-label="Increase"
                                        className={`h-8 w-8 rounded-lg flex items-center justify-center cursor-pointer ${theme.secondaryBtn}`}
                                      >
                                        <Plus className="h-3.5 w-3.5" />
                                      </button>
                                    </div>

                                    <div className="text-right font-mono-num">
                                      {orig && (
                                        <div className={`text-[10px] line-through ${theme.mutedText}`}>
                                          {formatMoney(orig * c.quantity, currency, lang)}
                                        </div>
                                      )}
                                      <div className="text-xs sm:text-sm font-extrabold">
                                        {formatMoney(c.priceUzs * c.quantity, currency, lang)}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          {/* Seller Subtotal + 1-Tap Chat Pre-Order */}
                          <div className="pt-2 border-t border-stone-300/40 dark:border-slate-700/50 space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className={theme.mutedText}>
                                {lang === 'ru' ? 'Итого по продавцу:' : 'Sotuvchi jami:'}
                              </span>
                              <span className="font-mono-num font-extrabold">
                                {formatMoney(group.subtotalUzs, currency, lang)}
                              </span>
                            </div>
                            {group.savingsUzs > 0 && (
                              <div className="flex items-center justify-between text-[11px] font-bold text-[#059669] dark:text-emerald-400">
                                <span>
                                  {lang === 'ru'
                                    ? 'Выгода / Скидка:'
                                    : lang === 'uz_cyr'
                                      ? 'Тежалган чегирма:'
                                      : 'Tejalgan chegirma:'}
                                </span>
                                <span className="font-mono-num">
                                  −{formatMoney(group.savingsUzs, currency, lang)}
                                </span>
                              </div>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                const selectedFromGroup = group.items.filter((it) =>
                                  cartSelectedIds.includes(it.itemId),
                                );
                                sendSellerPreOrderToChat(
                                  group.listingId,
                                  selectedFromGroup.length > 0 ? selectedFromGroup : group.items,
                                );
                              }}
                              className={`w-full py-2.5 px-3 rounded-xl text-xs font-extrabold min-h-[42px] cursor-pointer flex items-center justify-center gap-1.5 ${theme.accentBtn}`}
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>
                                {lang === 'ru'
                                  ? 'Согласовать в чате / Заказать'
                                  : lang === 'uz_cyr'
                                    ? 'Чат орқали келишиш / Буюртма'
                                    : 'Chat orqali kelishish / Buyurtma berish'}
                              </span>
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {/* Global Selected Summary Bar */}
                    <div className={`pt-3 border-t ${theme.divider} space-y-1.5`}>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold">
                          {lang === 'ru' ? 'Выбрано к заказу:' : 'Tanlangan jami:'}
                        </span>
                        <span className="text-base font-extrabold font-mono-num">
                          {formatMoney(cartSelectedTotals.totalUzs, currency, lang)}
                        </span>
                      </div>
                      {cartSelectedTotals.totalSavingsUzs > 0 && (
                        <div className="flex items-center justify-between text-xs font-bold text-[#059669] dark:text-emerald-400">
                          <span>
                            {lang === 'ru'
                              ? 'Общая скидка:'
                              : lang === 'uz_cyr'
                                ? 'Жами тежалди:'
                                : 'Jami tejaldi:'}
                          </span>
                          <span className="font-mono-num">
                            −{formatMoney(cartSelectedTotals.totalSavingsUzs, currency, lang)}
                          </span>
                        </div>
                      )}
                      <div className={`text-[11px] font-mono-num text-right ${theme.mutedText}`}>
                        {currency === 'UZS'
                          ? `≈ ${formatMoney(cartSelectedTotals.totalUzs, 'USD', lang)}`
                          : `≈ ${formatMoney(cartSelectedTotals.totalUzs, 'UZS', lang)}`}
                      </div>
                      <button
                        type="button"
                        onClick={sendPreOrderToChat}
                        className={`w-full py-3 px-4 rounded-xl text-sm font-extrabold min-h-[46px] cursor-pointer flex items-center justify-center gap-2 ${theme.secondaryBtn}`}
                      >
                        <Package className="h-4 w-4" />
                        <span>
                          {lang === 'ru'
                            ? 'Отправить выбранное в чат'
                            : lang === 'uz_cyr'
                              ? 'Танланган буюртмани чатга юбориш'
                              : 'Tanlangan buyurtmani chatga yuborish'}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Instagram Direct-Style Multi-Person Chat Panel */}
              <div
                className={`${
                  chatSubTab === 'chats' ? 'grid' : 'hidden lg:grid'
                } lg:col-span-7 grid-cols-1 md:grid-cols-12 rounded-3xl overflow-hidden min-h-[540px] ${theme.cardBg}`}
              >
                {/* Conversation List Column */}
                <div
                  className={`${
                    mobileChatView === 'list' ? 'flex' : 'hidden md:flex'
                  } md:col-span-5 flex-col border-b md:border-b-0 md:border-r ${theme.divider}`}
                >
                  <div className="p-3.5 space-y-2.5 border-b border-stone-200/70 dark:border-slate-800">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-sm font-extrabold flex items-center gap-1.5">
                        <MessageCircle className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400" />
                        <span>Direct · {chatConversations.length}</span>
                      </h2>
                      {totalUnreadChatsCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-[#059669] text-white text-[10px] font-extrabold font-mono-num">
                          {totalUnreadChatsCount} {lang === 'ru' ? 'нов.' : 'yangi'}
                        </span>
                      )}
                    </div>

                    {/* Instagram Direct Filter Tabs: Barchasi / O‘qilmagan / Saqlangan */}
                    <div className="grid grid-cols-3 gap-1">
                      {(
                        [
                          { id: 'all', label: { uz_lat: 'Barchasi', uz_cyr: 'Барчаси', ru: 'Все' } },
                          { id: 'unread', label: { uz_lat: 'O‘qilmagan', uz_cyr: 'Ўқилмаган', ru: 'Непрочит.' } },
                          { id: 'pinned', label: { uz_lat: 'Saqlangan', uz_cyr: 'Сақланган', ru: 'Закреп.' } },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setChatFilterTab(tab.id)}
                          className={`py-1.5 px-2 rounded-xl text-[11px] font-bold cursor-pointer truncate ${
                            chatFilterTab === tab.id ? theme.activePill : theme.inactivePill
                          }`}
                        >
                          {tab.label[lang]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto divide-y divide-stone-200/50 dark:divide-slate-800/70 max-h-[450px]">
                    {chatConversations.length === 0 ? (
                      <p className={`text-xs text-center py-8 px-4 ${theme.mutedText}`}>
                        {lang === 'ru'
                          ? 'В этом фильтре пока нет чатов.'
                          : lang === 'uz_cyr'
                            ? 'Бу бўлимда ҳозирча суҳбат йўқ.'
                            : 'Bu bo‘limda hozircha suhbat yo‘q.'}
                      </p>
                    ) : (
                      chatConversations.map((conv) => {
                        const isSelected = activeChatId === conv.listing.id;
                        return (
                          <button
                            key={`conv-${conv.listing.id}`}
                            type="button"
                            onClick={() => openChatThread(conv.listing.id)}
                            className={`w-full p-3 text-left flex items-center gap-2.5 cursor-pointer transition-colors ${
                              isSelected ? theme.subtleBg : 'hover:bg-stone-50/70 dark:hover:bg-slate-800/40'
                            }`}
                          >
                            {/* Avatar + Live Green Online Dot */}
                            <div className="relative h-11 w-11 shrink-0">
                              <div className="h-11 w-11 rounded-full overflow-hidden border border-stone-200/80 dark:border-slate-700">
                                {renderListingVisual(conv.listing, 'w-full h-full object-cover', true)}
                              </div>
                              {conv.isOnlineNow && (
                                <span
                                  className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-[#059669] ring-2 ring-white dark:ring-[#111827]"
                                  aria-label="Online"
                                />
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-1.5">
                                <span className="text-xs font-extrabold truncate flex items-center gap-1">
                                  {conv.isPinned && (
                                    <Pin className="h-3 w-3 text-[#D97706] fill-amber-400 shrink-0" />
                                  )}
                                  <span className="truncate">{conv.listing.name[lang]}</span>
                                  {renderVerifiedCheck(conv.listing, 'h-3 w-3', true)}
                                </span>
                                <span className={`text-[10px] font-mono-num shrink-0 ${theme.mutedText}`}>
                                  {conv.lastMsg?.time || 'Online'}
                                </span>
                              </div>

                              <div className="flex items-center justify-between gap-1.5 mt-0.5">
                                <span className={`text-[11px] truncate ${theme.mutedText}`}>
                                  {conv.lastMsg ? conv.lastMsg.text : conv.listing.specialty[lang]}
                                </span>
                                <div className="flex items-center gap-1 shrink-0">
                                  <span className="px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                                    {conv.roleTag[lang]}
                                  </span>
                                  {conv.unreadCount > 0 && (
                                    <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#1D4ED8] text-white text-[10px] font-mono-num font-extrabold flex items-center justify-center">
                                      {conv.unreadCount}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Active Direct Message Thread Column */}
                <div
                  className={`${
                    mobileChatView === 'thread' ? 'flex' : 'hidden md:flex'
                  } md:col-span-7 flex-col justify-between p-4 space-y-3`}
                >
                  {/* DM Header + Pin Toggle + Referenced Product/Service Card */}
                  {activeChatListing && (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-stone-200/70 dark:border-slate-800">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <button
                            type="button"
                            onClick={() => setMobileChatView('list')}
                            aria-label="Back to chats"
                            className={`md:hidden h-9 w-9 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                          >
                            <ArrowLeft className="h-4 w-4" />
                          </button>
                          <div className="relative h-10 w-10 shrink-0">
                            <div className="h-10 w-10 rounded-full overflow-hidden">
                              {renderListingVisual(activeChatListing, 'w-full h-full object-cover', true)}
                            </div>
                            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[#059669] ring-2 ring-white dark:ring-[#111827]" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 min-w-0">
                              <span className="text-xs sm:text-sm font-extrabold truncate">
                                {activeChatListing.name[lang]}
                              </span>
                              {renderVerifiedCheck(activeChatListing, 'h-3.5 w-3.5')}
                            </div>
                            <div className={`text-[10px] flex items-center gap-1.5 ${theme.mutedText}`}>
                              <span className="text-[#059669] dark:text-emerald-400 font-bold">● Online</span>
                              <span>·</span>
                              <span>{activeChatListing.district[lang]}</span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => togglePinChat(activeChatListing.id)}
                          className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0 ${
                            pinnedChatIds.includes(activeChatListing.id)
                              ? theme.activePill
                              : theme.secondaryBtn
                          }`}
                        >
                          <Pin className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline">
                            {pinnedChatIds.includes(activeChatListing.id)
                              ? lang === 'ru'
                                ? 'Закреплён'
                                : 'Qadalgan'
                              : lang === 'ru'
                                ? 'Закрепить'
                                : 'Qadash'}
                          </span>
                        </button>
                      </div>

                      {/* Referenced Product / Service Card inside Chat Header */}
                      <div className={`rounded-2xl p-2.5 flex items-center justify-between gap-2.5 ${theme.subtleBg}`}>
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="h-11 w-11 rounded-xl overflow-hidden shrink-0">
                            {renderListingVisual(activeChatListing, 'w-full h-full object-cover', true)}
                          </div>
                          <div className="min-w-0">
                            <div className="text-[11px] font-bold truncate">
                              {activeChatListing.works?.[0]?.title[lang] || activeChatListing.specialty[lang]}
                            </div>
                            <div className={`text-xs font-mono-num font-extrabold ${theme.accentText}`}>
                              {formatMoney(
                                activeChatListing.works?.[0]?.priceUzs ?? activeChatListing.startingPrice,
                                currency,
                                lang,
                              )}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => openContactModal(activeChatListing)}
                          className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                        >
                          {lang === 'ru' ? 'Подробнее' : 'Batafsil'}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Messages Feed */}
                  <div className={`flex-1 rounded-2xl p-3 space-y-3 max-h-[290px] overflow-y-auto ${theme.subtleBg}`}>
                    {(chatThreads[activeChatId] || []).map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex flex-col max-w-[92%] sm:max-w-[85%] ${
                          msg.sender === 'user' ? 'ml-auto items-end' : 'items-start'
                        }`}
                      >
                        <div
                          className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                            msg.sender === 'user' ? theme.accentBtn : theme.cardBg
                          }`}
                        >
                          <div>{msg.text}</div>

                          {/* Structured Pre-Order Summary Card inside Chat */}
                          {msg.preOrder && (
                            <div className={`mt-2.5 rounded-xl p-3 space-y-2 text-xs ${theme.cardBg}`}>
                              <div className="flex items-center justify-between gap-2 font-bold">
                                <span className="font-mono-num">#{msg.preOrder.orderCode}</span>
                                <span className={theme.accentText}>
                                  {ORDER_STATUS_LABELS[msg.preOrder.status][lang]}
                                </span>
                              </div>
                              <div className="space-y-1">
                                {msg.preOrder.items.map((it) => (
                                  <div key={it.itemId} className="flex justify-between gap-2">
                                    <span className="truncate">
                                      {it.title[lang]} × {it.quantity}
                                    </span>
                                    <span className="font-mono-num font-semibold shrink-0">
                                      {formatMoney(it.priceUzs * it.quantity, currency, lang)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                              <div className={`pt-2 border-t ${theme.divider} flex justify-between font-extrabold`}>
                                <span>{lang === 'ru' ? 'Всего:' : lang === 'uz_cyr' ? 'Жами:' : 'Jami:'}</span>
                                <span className="font-mono-num">
                                  {formatMoney(msg.preOrder.totalUzs, currency, lang)}
                                </span>
                              </div>

                              {/* Order Status Selector */}
                              <div className="pt-1.5 flex flex-wrap gap-1">
                                {(['pending', 'agreed', 'on_the_way'] as OrderStatus[]).map((st) => (
                                  <button
                                    key={st}
                                    type="button"
                                    onClick={() => updateOrderStatusInChat(activeChatId, msg.id, st)}
                                    className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                                      msg.preOrder?.status === st ? theme.activePill : theme.inactivePill
                                    }`}
                                  >
                                    {ORDER_STATUS_LABELS[st][lang]}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                        <span className={`text-[10px] font-mono-num mt-1 ${theme.mutedText}`}>{msg.time}</span>
                      </div>
                    ))}
                    {!(chatThreads[activeChatId] || []).length && (
                      <p className={`text-xs text-center py-8 ${theme.mutedText}`}>
                        {lang === 'ru'
                          ? 'Напишите сообщение или отправьте предзаказ из корзины.'
                          : lang === 'uz_cyr'
                            ? 'Хабар ёзинг ёки саватдан буюртма юборинг.'
                            : 'Xabar yozing yoki savatdan buyurtma yuboring.'}
                      </p>
                    )}
                  </div>

                  {/* Quick Reply Chips + Send Bar */}
                  <div className="space-y-2">
                    <div data-no-swipe="true" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                      {[
                        {
                          uz_lat: 'Hozir bormi?',
                          uz_cyr: 'Ҳозир борми?',
                          ru: 'Есть в наличии?',
                        },
                        {
                          uz_lat: 'Narxi oxiri qancha?',
                          uz_cyr: 'Нархи охири қанча?',
                          ru: 'Какая окончательная цена?',
                        },
                        {
                          uz_lat: 'Ustaxonaga borsam bo‘ladimi?',
                          uz_cyr: 'Устахонага борсам бўладими?',
                          ru: 'Можно зайти в мастерскую?',
                        },
                        {
                          uz_lat: 'Manzilni tashlang',
                          uz_cyr: 'Манзилни ташланг',
                          ru: 'Отправьте адрес',
                        },
                        {
                          uz_lat: 'Yetkazib berish bormi?',
                          uz_cyr: 'Етказиб бериш борми?',
                          ru: 'Есть ли доставка?',
                        },
                      ].map((chip, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => sendChatText(chip[lang])}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer min-h-[34px] ios-press ${theme.secondaryBtn}`}
                        >
                          {chip[lang]}
                        </button>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        sendChatText(chatInput);
                      }}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder={
                          lang === 'ru' ? 'Написать сообщение...' : lang === 'uz_cyr' ? 'Хабар ёзиш...' : 'Xabar yozish...'
                        }
                        className={`flex-1 px-4 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                      />
                      <button
                        type="submit"
                        aria-label="Send"
                        className={`h-11 px-4 rounded-xl font-semibold text-sm flex items-center gap-1.5 cursor-pointer shrink-0 ${theme.accentBtn}`}
                      >
                        <Send className="h-4 w-4" />
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================== TAB 6: INSTAGRAM-STYLE ULTRA-CLEAN PROFILE ======================== */}
        {activeTab === 'profile' && (
          <div key="tab-profile" className="space-y-5 animate-tab-enter">
            <section className={`rounded-3xl p-5 sm:p-6 space-y-5 ${theme.cardBg}`}>
              {/* Profile Cover Banner (Upload, 4 Presets, Delete) */}
              {(() => {
                const activePreset = COVER_BANNERS.find((b) => b.id === profileCoverPreset) || COVER_BANNERS[0];
                return (
                  <div className="relative h-32 sm:h-40 rounded-2xl overflow-hidden shadow-xs">
                    {profileCoverUrl ? (
                      <img
                        src={profileCoverUrl}
                        alt="Profile cover"
                        onError={() => {
                          if (profileCoverUrl.startsWith('blob:')) URL.revokeObjectURL(profileCoverUrl);
                          setProfileCoverUrl(null);
                        }}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${activePreset.gradient}`} />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/45 backdrop-blur-md">
                        {COVER_BANNERS.map((preset) => (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              setProfileCoverUrl(null);
                              setProfileCoverPreset(preset.id);
                            }}
                            aria-label={preset.label[lang]}
                            title={preset.label[lang]}
                            className={`h-4 w-4 rounded-full bg-gradient-to-br ${preset.gradient} cursor-pointer transition-transform ${
                              !profileCoverUrl && profileCoverPreset === preset.id
                                ? 'ring-2 ring-white scale-110'
                                : 'opacity-80 hover:opacity-100'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <label className="px-2.5 py-1.5 rounded-xl bg-black/55 backdrop-blur-md text-white text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-black/70">
                          <input type="file" accept="image/*" onChange={handleCoverUpload} className="hidden" />
                          <Camera className="h-3.5 w-3.5" />
                          <span>{lang === 'ru' ? 'Обложка' : lang === 'uz_cyr' ? 'Муқова' : 'Muqova'}</span>
                        </label>
                        {profileCoverUrl && (
                          <button
                            type="button"
                            onClick={() => {
                              if (profileCoverUrl.startsWith('blob:')) URL.revokeObjectURL(profileCoverUrl);
                              setProfileCoverUrl(null);
                            }}
                            aria-label={lang === 'ru' ? 'Удалить обложку' : 'Muqovani o‘chirish'}
                            className="h-7 w-7 rounded-xl bg-black/55 backdrop-blur-md text-white flex items-center justify-center cursor-pointer hover:bg-rose-600/85"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Top Handle Bar (1-Tap @username Copy + Share Card + Verified Check) + Gear Settings Trigger */}
              <div className="flex items-center justify-between gap-2.5 flex-wrap">
                <div className="flex items-center gap-1.5 min-w-0">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyText(
                        profileUsername,
                        lang === 'ru' ? 'Username скопирован' : lang === 'uz_cyr' ? '@username нусхаланди' : '@username nusxalandi',
                      )
                    }
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-sm sm:text-base font-extrabold min-h-[40px] cursor-pointer ios-press truncate ${theme.subtleBg}`}
                    title={lang === 'ru' ? 'Нажмите, чтобы скопировать' : 'Nusxalash uchun bosing'}
                  >
                    <span className="truncate">{profileUsername}</span>
                    <Copy className="h-3.5 w-3.5 opacity-65 shrink-0" />
                  </button>
                  {(isVerified || profileTier !== 'ordinary') && (
                    <button
                      type="button"
                      onClick={() => setInfoTopic('brandprotect')}
                      aria-label="Verified profile"
                      className="inline-flex items-center justify-center cursor-pointer shrink-0"
                    >
                      <BadgeCheck className="h-5 w-5 text-[#1D4ED8] dark:text-sky-400 fill-sky-500/15" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const shareSummary = `${profileDisplayName} (${profileUsername}) — ${profileDistrict} · ${profileContactPhone}`;
                      if (navigator.share) {
                        navigator.share({ title: profileDisplayName, text: shareSummary }).catch(() => {
                          handleCopyText(shareSummary, lang === 'ru' ? 'Визитка скопирована' : 'Profil vizitkasi nusxalandi');
                        });
                      } else {
                        handleCopyText(shareSummary, lang === 'ru' ? 'Визитка скопирована' : 'Profil vizitkasi nusxalandi');
                      }
                    }}
                    aria-label={lang === 'ru' ? 'Поделиться профилем' : 'Profilni ulashish'}
                    className={`h-10 w-10 rounded-xl inline-flex items-center justify-center cursor-pointer shrink-0 ios-press ${theme.secondaryBtn}`}
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end">
                  {!isStandaloneApp && (
                    <button
                      type="button"
                      onClick={handleTriggerPwaInstall}
                      aria-label={lang === 'ru' ? 'Установить приложение' : 'Ilovani o‘rnatish'}
                      className={`h-11 px-3 rounded-2xl inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer ios-press ${theme.accentBtn}`}
                    >
                      <Download className="h-4 w-4" />
                      <span className="hidden md:inline">
                        {lang === 'ru' ? 'Установить' : lang === 'uz_cyr' ? 'Иловани ўрнатиш' : 'Ilovani o‘rnatish'}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openPaymentDrawer('donate')}
                    aria-label={lang === 'ru' ? 'Оплата и донат' : 'To‘lov va donat'}
                    className={`h-11 px-3 rounded-2xl inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer ios-press ${theme.secondaryBtn}`}
                  >
                    <QrCode className="h-4 w-4" />
                    <span className="hidden sm:inline">
                      {lang === 'ru' ? 'Оплата / QR' : lang === 'uz_cyr' ? 'Тўлов / QR' : 'To‘lov / QR'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(true)}
                    aria-label={lang === 'ru' ? 'Настройки' : lang === 'uz_cyr' ? 'Созламалар' : 'Sozlamalar'}
                    className={`h-11 px-3.5 rounded-2xl inline-flex items-center gap-2 text-xs font-bold cursor-pointer shrink-0 ios-press ${theme.secondaryBtn}`}
                  >
                    <Settings className="h-4 w-4" />
                    <span>{lang === 'ru' ? 'Настройки' : lang === 'uz_cyr' ? 'Созламалар' : 'Sozlamalar'}</span>
                  </button>
                </div>
              </div>

              {/* Quick Account Preview Toggle: Owner Analytics vs Customer Storefront View */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className={`inline-flex items-center gap-1 p-1 rounded-2xl ${theme.subtleBg}`}>
                  <button
                    type="button"
                    onClick={() => setProfilePreviewMode('owner')}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold min-h-[34px] cursor-pointer ios-press ${
                      profilePreviewMode === 'owner' ? theme.activePill : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    {lang === 'ru' ? 'Кабинет владельца' : lang === 'uz_cyr' ? 'Эга таҳлили' : 'Ega tahlili'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfilePreviewMode('customer')}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold min-h-[34px] cursor-pointer ios-press ${
                      profilePreviewMode === 'customer' ? theme.activePill : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    {lang === 'ru' ? 'Вид для клиентов' : lang === 'uz_cyr' ? 'Мижоз кўриниши' : 'Mijoz ko‘rinishi'}
                  </button>
                </div>
                <span className={`inline-flex items-center gap-1 text-[11px] font-semibold ${theme.mutedText}`}>
                  <Clock className="h-3.5 w-3.5 text-[#059669] dark:text-emerald-400" />
                  <span>
                    {lang === 'ru'
                      ? 'Обычно отвечает за 10 мин'
                      : lang === 'uz_cyr'
                        ? 'Одатда 10 дақиқада жавоб беради'
                        : 'Odatda 10 daqiqada javob beradi'}
                  </span>
                </span>
              </div>

              {profilePreviewMode === 'customer' && (
                <div className={`rounded-2xl p-3.5 space-y-2.5 border ${theme.warnBg}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-extrabold flex items-center gap-1.5">
                      <Eye className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400" />
                      <span>
                        {lang === 'ru'
                          ? 'Публичная витрина: так ваш профиль видят покупатели'
                          : lang === 'uz_cyr'
                            ? 'Оммавий кўриниш: мижозлар профилингизни шундай кўради'
                            : 'Ommaviy ko‘rinish: mijozlar do‘koningizni shunday ko‘radi'}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono-num font-bold">
                      {PROFILE_TIER_META[profileTier].label[lang]}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyPhone(profileContactPhone)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold min-h-[38px] inline-flex items-center gap-1.5 cursor-pointer ${theme.secondaryBtn}`}
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>{profileContactPhone}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('chat')}
                      className={`px-3 py-2 rounded-xl text-xs font-bold min-h-[38px] inline-flex items-center gap-1.5 cursor-pointer ${theme.accentBtn}`}
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{lang === 'ru' ? 'Написать в чат' : 'Chatda yozish'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Instagram Header: Circular Avatar Photo Upload / Safe Delete + 3 Clean Stat Counters */}
              <div className="flex items-center gap-4 sm:gap-7">
                <div className="relative shrink-0">
                  <label className="relative block cursor-pointer group">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                    <div
                      className={`h-20 w-20 sm:h-24 sm:w-24 rounded-full overflow-hidden flex items-center justify-center border-2 border-[#1D4ED8]/30 shadow-sm ${theme.subtleBg}`}
                    >
                      {profileAvatarUrl ? (
                        <img
                          src={profileAvatarUrl}
                          alt="Profile avatar"
                          onError={() => {
                            if (profileAvatarUrl.startsWith('blob:')) URL.revokeObjectURL(profileAvatarUrl);
                            setProfileAvatarUrl(null);
                          }}
                          className="w-full h-full object-cover"
                        />
                      ) : isVerified ? (
                        <UserCheck className={`h-9 w-9 ${theme.accentText}`} />
                      ) : (
                        <User className="h-9 w-9 opacity-75" />
                      )}
                    </div>
                    <span
                      className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shadow-md border-2 border-white dark:border-slate-900 group-hover:scale-105 transition-transform"
                      title={lang === 'ru' ? 'Загрузить фото' : 'Rasm yuklash'}
                    >
                      <Camera className="h-4 w-4" />
                    </span>
                    {profileAvatarUrl && getOptimizedImageBadge(profileAvatarUrl) && (
                      <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full text-[9px] font-bold font-mono-num whitespace-nowrap bg-slate-900/85 text-emerald-300 shadow-xs">
                        {getOptimizedImageBadge(profileAvatarUrl)}
                      </span>
                    )}
                  </label>
                  {profileAvatarUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        if (profileAvatarUrl.startsWith('blob:')) URL.revokeObjectURL(profileAvatarUrl);
                        setProfileAvatarUrl(null);
                        showToast(lang === 'ru' ? 'Фото профиля удалено' : 'Profil rasmi o‘chirildi');
                      }}
                      aria-label={lang === 'ru' ? 'Удалить фото профиля' : 'Profil rasmini o‘chirish'}
                      className="absolute -top-1 -right-1 h-7 w-7 rounded-full bg-black/70 text-white flex items-center justify-center shadow-md cursor-pointer hover:bg-rose-600 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex-1 grid grid-cols-3 gap-2 text-center">
                  <div className={`rounded-2xl py-2.5 px-2 ${theme.subtleBg}`}>
                    <div className="text-base sm:text-lg font-extrabold font-mono-num">{userListings.length}</div>
                    <div className={`text-[11px] font-medium truncate ${theme.mutedText}`}>
                      {lang === 'ru' ? 'Посты' : lang === 'uz_cyr' ? 'Эълонлар' : 'E’lonlar'}
                    </div>
                  </div>
                  <div className={`rounded-2xl py-2.5 px-2 ${theme.subtleBg}`}>
                    <div className="text-base sm:text-lg font-extrabold font-mono-num">
                      {userListings.reduce((sum, l) => sum + l.completedJobs, 0)}
                    </div>
                    <div className={`text-[11px] font-medium truncate ${theme.mutedText}`}>
                      {lang === 'ru' ? 'Работы' : lang === 'uz_cyr' ? 'Ишлар' : 'Ishlar'}
                    </div>
                  </div>
                  <div className={`rounded-2xl py-2.5 px-2 ${theme.subtleBg}`}>
                    <div className="text-base sm:text-lg font-extrabold font-mono-num text-[#D97706] dark:text-amber-400">
                      {isVerified ? '5.0 ★' : '4.9 ★'}
                    </div>
                    <div className={`text-[11px] font-medium truncate ${theme.mutedText}`}>
                      {lang === 'ru' ? 'Рейтинг' : lang === 'uz_cyr' ? 'Рейтинг' : 'Reyting'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Social Metrics: Followers, Following, Total Views */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className={`rounded-2xl py-2 px-2 ${theme.subtleBg}`}>
                  <div className="text-sm sm:text-base font-extrabold font-mono-num">
                    {18 + (isVerified ? 6 : 0) + userListings.length * 4}
                  </div>
                  <div className={`text-[11px] font-medium truncate ${theme.mutedText}`}>
                    {lang === 'ru' ? 'Подписчики' : lang === 'uz_cyr' ? 'Кузатувчилар' : 'Kuzatuvchilar'}
                  </div>
                </div>
                <div className={`rounded-2xl py-2 px-2 ${theme.subtleBg}`}>
                  <div className="text-sm sm:text-base font-extrabold font-mono-num">
                    {followedSellerIds.length}
                  </div>
                  <div className={`text-[11px] font-medium truncate ${theme.mutedText}`}>
                    {lang === 'ru' ? 'Подписки' : lang === 'uz_cyr' ? 'Кузатилганлар' : 'Kuzatilayotganlar'}
                  </div>
                </div>
                <div className={`rounded-2xl py-2 px-2 ${theme.subtleBg}`}>
                  <div className={`text-sm sm:text-base font-extrabold font-mono-num ${theme.accentText}`}>
                    {userListings.reduce((sum, item) => sum + getListingViews(item), 0) + profileBonusViews}
                  </div>
                  <div className={`text-[11px] font-medium truncate ${theme.mutedText}`}>
                    {lang === 'ru' ? 'Просмотры' : lang === 'uz_cyr' ? 'Кўришлар' : 'Umumiy ko‘rishlar'}
                  </div>
                </div>
              </div>

              {/* Followed Sellers / Masters / Brands Strip */}
              {followedSellerIds.length > 0 && (
                <div className={`rounded-2xl p-3 space-y-2 ${theme.subtleBg}`}>
                  <div className="text-xs font-extrabold flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5">
                      <UserPlus className={`h-3.5 w-3.5 ${theme.accentText}`} />
                      <span>
                        {lang === 'ru'
                          ? `Мои подписки (${followedSellerIds.length})`
                          : lang === 'uz_cyr'
                            ? `Кузатаётганларим (${followedSellerIds.length})`
                            : `Kuzatayotgan sotuvchi va ustalar (${followedSellerIds.length})`}
                      </span>
                    </span>
                  </div>
                  <div data-no-swipe="true" className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                    {listings
                      .filter((l) => followedSellerIds.includes(l.id))
                      .map((followed) => (
                        <div
                          key={`flw-${followed.id}`}
                          className={`min-w-[180px] rounded-xl p-2 flex items-center justify-between gap-2 shrink-0 ${theme.cardBg}`}
                        >
                          <button
                            type="button"
                            onClick={() => openContactModal(followed)}
                            className="flex items-center gap-2 min-w-0 text-left cursor-pointer"
                          >
                            <div className="h-8 w-8 rounded-lg overflow-hidden shrink-0">
                              {renderListingVisual(followed, 'w-full h-full object-cover', true)}
                            </div>
                            <div className="min-w-0">
                              <div className="text-[11px] font-bold truncate">{followed.name[lang]}</div>
                              <div className={`text-[10px] truncate ${theme.mutedText}`}>
                                {followed.district[lang]}
                              </div>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleFollowSeller(followed)}
                            aria-label="Unfollow"
                            className="p-1 opacity-60 hover:opacity-100 cursor-pointer shrink-0"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Bio, Live Working Status & Location */}
              <div className="space-y-3">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-extrabold">{profileDisplayName}</div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          profileWorkingStatus === 'available' ? 'bg-[#059669]' : 'bg-amber-500'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={
                          profileWorkingStatus === 'available'
                            ? 'text-[#059669] dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }
                      >
                        {profileWorkingStatus === 'available'
                          ? lang === 'ru'
                            ? 'Принимаю заказы'
                            : lang === 'uz_cyr'
                              ? 'Ҳозир буюртма оламан'
                              : 'Hozir buyurtma olaman'
                          : lang === 'ru'
                            ? 'Временно занят'
                            : lang === 'uz_cyr'
                              ? 'Ҳозир бандман'
                              : 'Bandman'}
                      </span>
                    </span>
                  </div>
                  <p className={`text-xs mt-1 leading-relaxed ${theme.mutedText}`}>{profileBio}</p>
                  <div className={`text-[11px] mt-1 flex items-center gap-1.5 font-medium ${theme.mutedText}`}>
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      {(UZBEKISTAN_REGIONS.find((r) => r.id === profileRegion)?.label[lang] || profileRegion)} · {profileDistrict}
                    </span>
                  </div>
                </div>

                {/* Compact Approximate Area Zone Summary + Mini Zone Map inside Profile */}
                <div className={`rounded-2xl p-3.5 space-y-2.5 ${theme.subtleBg}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold min-w-0">
                      <MapIcon className={`h-4 w-4 ${theme.accentText} shrink-0`} />
                      <span className="truncate">
                        {lang === 'ru' ? 'Общая зона:' : 'Hudud xaritasi:'} {areaCustomText}
                      </span>
                    </div>
                    {renderInfoBtn('areazone')}
                  </div>
                  {renderPartialZoneMap(true)}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleDetectGeolocation}
                      disabled={geoLoading}
                      className={`py-2 px-2.5 rounded-xl text-[11px] font-bold min-h-[38px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${theme.secondaryBtn}`}
                    >
                      <LocateFixed className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {geoLoading
                          ? '...'
                          : lang === 'ru'
                            ? 'Авто (GPS)'
                            : lang === 'uz_cyr'
                              ? 'Автоматик аниқлаш'
                              : 'Avtomatik aniqlash'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAreaMapOpen(true)}
                      className={`py-2 px-2.5 rounded-xl text-[11px] font-bold min-h-[38px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${theme.secondaryBtn}`}
                    >
                      <Compass className="h-3.5 w-3.5 shrink-0" />
                      <span>{lang === 'ru' ? 'Выбрать зону' : lang === 'uz_cyr' ? 'Ҳудуд / Харита' : 'Hudud / Xarita'}</span>
                    </button>
                  </div>
                </div>

                {/* Clear Role Upgrade Banner Directly Below Bio */}
                <div className={`rounded-2xl p-3.5 space-y-2.5 ${theme.subtleBg}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${PROFILE_TIER_META[profileTier].colorClass}`}>
                      {lang === 'ru' ? 'Статус:' : lang === 'uz_cyr' ? 'Мақом:' : 'Maqom:'}{' '}
                      {PROFILE_TIER_META[profileTier].label[lang]}
                    </span>
                    {renderInfoBtn('brandprotect')}
                  </div>
                  {profileTier !== 'ordinary' && userBusinessRoles.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {userBusinessRoles.map((roleKey) => {
                        const rMeta = ROLE_META[roleKey];
                        const RIcon = rMeta.Icon;
                        return (
                          <span
                            key={`pr-role-${roleKey}`}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 border ${theme.cardBg}`}
                          >
                            <RIcon className={`h-3 w-3 ${rMeta.iconColor}`} />
                            <span>{ROLE_LABELS[roleKey][lang]}</span>
                          </span>
                        );
                      })}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => openRoleUpgrade()}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-extrabold min-h-[44px] cursor-pointer flex items-center justify-center gap-2 ${theme.accentBtn}`}
                  >
                    <BadgeCheck className="h-4 w-4 shrink-0" />
                    <span>
                      {lang === 'ru'
                        ? 'Перейти на Продавца / Бизнес (9 ролей)'
                        : lang === 'uz_cyr'
                          ? 'Сотувчи / Бизнесга ўтиш (9 йўналиш)'
                          : 'Sotuvchi / Biznesga o‘tish (9 yo‘nalish)'}
                    </span>
                  </button>
                </div>

                {/* Ethical Zeigarnik Progress inside Profile */}
                {profileCompletionPct < 100 && (
                  <div className={`rounded-2xl p-3 space-y-1.5 ${theme.subtleBg}`}>
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span>
                        {lang === 'ru'
                          ? `Профиль заполнен на ${profileCompletionPct}%`
                          : lang === 'uz_cyr'
                            ? `Профил ${profileCompletionPct}% тайёр`
                            : `Profil ${profileCompletionPct}% tayyor`}
                      </span>
                      <span className={`font-mono-num ${theme.accentText}`}>{profileCompletionPct}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-stone-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1D4ED8] dark:bg-blue-500 transition-all duration-300"
                        style={{ width: `${profileCompletionPct}%` }}
                      />
                    </div>
                    <div className={`text-[11px] ${theme.mutedText}`}>
                      {!profileAvatarUrl
                        ? lang === 'ru'
                          ? 'Нажмите на иконку камеры, чтобы добавить реальное фото.'
                          : lang === 'uz_cyr'
                            ? 'Расм қўшиш учун камера белгисини босинг.'
                            : 'Haqiqiy rasm qo‘shish uchun kamera belgisini bosing.'
                        : !isVerified
                          ? lang === 'ru'
                            ? 'Подтвердите номер телефона или Telegram.'
                            : lang === 'uz_cyr'
                              ? 'Телефон ёки Telegram орқали тасдиқланг.'
                              : 'Telefon yoki Telegram orқали tasdiqlang.'
                          : lang === 'ru'
                            ? 'Добавьте своё первое объявление во вкладке «Разместить».'
                            : lang === 'uz_cyr'
                              ? '«Жойлаштириш» бўлимидан илк эълонингизни жойланг.'
                              : '«Joylashtirish» bo‘limidan ilk e’loningizni joylang.'}
                    </div>
                  </div>
                )}

                {/* Action Row: Edit Profile + Photo Upload + Verify/New Post */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={openEditProfileModal}
                    className={`py-2.5 px-2.5 rounded-xl text-xs font-bold min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${theme.secondaryBtn}`}
                  >
                    <Pencil className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">
                      {lang === 'ru' ? 'Редакт.' : lang === 'uz_cyr' ? 'Таҳрирлаш' : 'Profilni tahrirlash'}
                    </span>
                  </button>
                  <label
                    className={`py-2.5 px-2.5 rounded-xl text-xs font-bold min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${theme.secondaryBtn}`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                    <Camera className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">
                      {lang === 'ru' ? 'Фото' : lang === 'uz_cyr' ? 'Расм' : 'Rasm yuklash'}
                    </span>
                  </label>
                  {!isVerified ? (
                    <button
                      type="button"
                      onClick={() => requireAuth(() => {})}
                      className={`py-2.5 px-2.5 rounded-xl text-xs font-bold min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${theme.accentBtn}`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        {lang === 'ru' ? 'Подтв.' : lang === 'uz_cyr' ? 'Тасдиқ' : 'Tasdiqlash'}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab('add')}
                      className={`py-2.5 px-2.5 rounded-xl text-xs font-bold min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${theme.accentBtn}`}
                    >
                      <Plus className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        {lang === 'ru' ? 'Пост' : lang === 'uz_cyr' ? 'Эълон' : 'Yangi e’lon'}
                      </span>
                    </button>
                  )}
                </div>

                {/* Instagram-style Circular Story Highlights */}
                <div
                  data-no-swipe="true"
                  className="flex items-center gap-3 overflow-x-auto pt-1 pb-0.5"
                >
                  {STORY_HIGHLIGHTS_META.map((hl) => (
                    <button
                      key={hl.id}
                      type="button"
                      onClick={() => setActiveHighlight(hl.id)}
                      className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
                    >
                      <span className="p-[2.5px] rounded-full bg-gradient-to-tr from-[#1D4ED8] via-indigo-500 to-amber-500 group-active:scale-95 transition-transform">
                        <span
                          className={`h-14 w-14 rounded-full bg-gradient-to-br ${hl.gradient} text-white flex items-center justify-center border-2 border-white dark:border-slate-900 shadow-xs`}
                        >
                          {hl.id === 'prices' && <Tag className="h-5 w-5" />}
                          {hl.id === 'works' && <Briefcase className="h-5 w-5" />}
                          {hl.id === 'address' && <MapPin className="h-5 w-5" />}
                          {hl.id === 'warranty' && <ShieldCheck className="h-5 w-5" />}
                        </span>
                      </span>
                      <span className="text-[11px] font-bold">{hl.label[lang]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Instagram-Style 3-Tab Switcher (E’lonlar / Videolar / Saqlanganlar) + 3-Mode Display Toggle */}
            {(() => {
              const userVideoListings = userListings.filter((l) => Boolean(l.videoUrl));
              const savedListings = listings.filter((l) => savedIds.includes(l.id));
              const vq = getVideoQuotaStatus();
              return (
                <section className="space-y-4">
                  <div className={`grid grid-cols-3 gap-1.5 p-1 rounded-2xl ${theme.subtleBg}`}>
                    <button
                      type="button"
                      onClick={() => setProfileSubTab('posts')}
                      className={`py-2.5 px-2 rounded-xl text-[11px] sm:text-xs font-extrabold min-h-[42px] cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors ios-press ${
                        profileSubTab === 'posts' ? theme.activePill : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        {lang === 'ru' ? 'Посты' : lang === 'uz_cyr' ? 'Эълонлар' : 'E’lonlar'} ({userListings.length})
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setProfileSubTab('videos')}
                      className={`py-2.5 px-2 rounded-xl text-[11px] sm:text-xs font-extrabold min-h-[42px] cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors ios-press ${
                        profileSubTab === 'videos' ? theme.activePill : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      <Video className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        {lang === 'ru' ? 'Видео' : lang === 'uz_cyr' ? 'Видеолар' : 'Videolar'} ({userVideoListings.length})
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setProfileSubTab('saved')}
                      className={`py-2.5 px-2 rounded-xl text-[11px] sm:text-xs font-extrabold min-h-[42px] cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors ios-press ${
                        profileSubTab === 'saved' ? theme.activePill : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        {lang === 'ru' ? 'Сохр.' : lang === 'uz_cyr' ? 'Сақланган' : 'Saqlanganlar'} ({savedListings.length})
                      </span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`text-xs font-bold ${theme.mutedText}`}>
                      {profileSubTab === 'posts'
                        ? lang === 'ru'
                          ? 'Ваши объявления'
                          : 'Joylashtirilgan e’lonlar'
                        : profileSubTab === 'videos'
                          ? vq.isBrandOrDealer
                            ? lang === 'ru'
                              ? 'Лимит: 1 видео раз в 2 дня'
                              : 'Brend/Diler limiti: 2 kunda 1 video'
                            : lang === 'ru'
                              ? 'Лимит: 1 видео в неделю'
                              : 'Oddiy/Sotuvchi limiti: haftada 1 video'
                          : lang === 'ru'
                            ? 'Закладки'
                            : 'Saqlangan e’lonlar'}
                    </span>
                    {renderViewModeToggle(profileViewMode, setProfileViewMode)}
                  </div>

                  {/* Posts Tab */}
                  {profileSubTab === 'posts' && (
                    <div>
                      {userListings.length === 0 ? (
                        <div className={`rounded-3xl p-8 text-center space-y-3 ${theme.cardBg}`}>
                          <div className={`mx-auto h-14 w-14 rounded-2xl flex items-center justify-center ${theme.subtleBg}`}>
                            <LayoutGrid className={`h-7 w-7 ${theme.accentText}`} />
                          </div>
                          <h2 className="text-base font-extrabold">
                            {lang === 'ru'
                              ? 'Пока нет ваших публикаций'
                              : lang === 'uz_cyr'
                                ? 'Ҳали эълон қўшмадингиз'
                                : 'Hali e’lon qo‘shmadingiz'}
                          </h2>
                          <p className={`text-xs max-w-sm mx-auto ${theme.mutedText}`}>
                            {lang === 'ru'
                              ? 'Добавьте товар, услугу или профиль магазина — они появятся здесь.'
                              : lang === 'uz_cyr'
                                ? 'Товар, устачилик хизмати ёки дўкон профилини қўшинг — барчаси шу ерда кўринади.'
                                : 'Tovar, ustachilik xizmati yoki do‘kon profilini qo‘shing — barchasi shu yerda tartibli ko‘rinadi.'}
                          </p>
                          <button
                            type="button"
                            onClick={() => setActiveTab('add')}
                            className={`px-5 py-2.5 rounded-xl text-xs font-extrabold min-h-[44px] cursor-pointer inline-flex items-center gap-1.5 ${theme.accentBtn}`}
                          >
                            <Plus className="h-4 w-4" />
                            <span>
                              {lang === 'ru'
                                ? 'Добавить первое объявление'
                                : lang === 'uz_cyr'
                                  ? 'Биринчи эълонни қўшиш'
                                  : 'Birinchi e’lonni qo‘shish'}
                            </span>
                          </button>
                        </div>
                      ) : (
                        <div className={getFeedGridClass(profileViewMode)}>
                          {userListings.map((item) =>
                            renderListingCardByMode(item, profileViewMode, { preferManageActions: true }),
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Videos Tab */}
                  {profileSubTab === 'videos' && (
                    <div className="space-y-3">
                      <div className={`rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 ${theme.subtleBg}`}>
                        <div className="text-xs font-semibold">
                          {vq.isReady ? (
                            <span className="text-[#059669] dark:text-emerald-400 font-bold">
                              ✓ {lang === 'ru' ? 'Можно загрузить новое видео' : 'Yangi video joylash mumkin'}
                            </span>
                          ) : (
                            <span className="text-amber-700 dark:text-amber-400 font-bold">
                              ⏳ {lang === 'ru' ? 'До следующего видео:' : 'Keyingi video:'}{' '}
                              {formatRemainingCountdown(vq.lastPostedAt + vq.cooldownMs, nowTick, lang)}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveTab('add')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold min-h-[36px] cursor-pointer inline-flex items-center gap-1 ${theme.accentBtn}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>{lang === 'ru' ? 'Добавить видео' : 'Video qo‘shish'}</span>
                        </button>
                      </div>

                      {userVideoListings.length === 0 ? (
                        <div className={`rounded-3xl p-8 text-center space-y-2.5 ${theme.cardBg}`}>
                          <Video className={`h-8 w-8 mx-auto ${theme.accentText} opacity-80`} />
                          <h3 className="text-sm font-extrabold">
                            {lang === 'ru'
                              ? 'Пока нет видеообзоров'
                              : lang === 'uz_cyr'
                                ? 'Ҳали видео эълонлар йўқ'
                                : 'Hali video e’lonlar yo‘q'}
                          </h3>
                          <p className={`text-xs max-w-sm mx-auto ${theme.mutedText}`}>
                            {lang === 'ru'
                              ? 'Обычные продавцы могут публиковать 1 видео в неделю, бренды и дилеры — 1 видео каждые 2 дня.'
                              : 'Oddiy/Sotuvchi haftada 1 ta, Brend/Diler esa 2 kunda 1 ta video lavha joylashtira oladi.'}
                          </p>
                        </div>
                      ) : (
                        <div className={getFeedGridClass(profileViewMode)}>
                          {userVideoListings.map((item) =>
                            renderListingCardByMode(item, profileViewMode, { preferManageActions: true }),
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Saved Tab with Smart Folder Filter Pills */}
                  {profileSubTab === 'saved' && (() => {
                    const filteredSaved = savedListings.filter((item) => {
                      if (savedFilterTab === 'goods') return item.type === 'shop';
                      if (savedFilterTab === 'masters') return item.type === 'craft';
                      if (savedFilterTab === 'dropped') return Boolean(item.priceDropped);
                      return true;
                    });
                    return (
                      <div className="space-y-3">
                        {savedListings.length > 0 && (
                          <div data-no-swipe="true" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                            {(
                              [
                                { id: 'all', label: UI_TEXT.categories.all[lang], count: savedListings.length },
                                {
                                  id: 'goods',
                                  label: lang === 'ru' ? 'Товары' : lang === 'uz_cyr' ? 'Товарлар' : 'Tovarlar',
                                  count: savedListings.filter((i) => i.type === 'shop').length,
                                },
                                {
                                  id: 'masters',
                                  label: lang === 'ru' ? 'Мастера' : lang === 'uz_cyr' ? 'Усталар' : 'Ustalar',
                                  count: savedListings.filter((i) => i.type === 'craft').length,
                                },
                                {
                                  id: 'dropped',
                                  label: lang === 'ru' ? 'Цена ниже' : lang === 'uz_cyr' ? 'Нархи тушганлар' : 'Narxi tushganlar',
                                  count: savedListings.filter((i) => Boolean(i.priceDropped)).length,
                                },
                              ] as const
                            ).map((folder) => (
                              <button
                                key={folder.id}
                                type="button"
                                onClick={() => setSavedFilterTab(folder.id)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ios-press ${
                                  savedFilterTab === folder.id ? theme.activePill : theme.inactivePill
                                }`}
                              >
                                {folder.label} ({folder.count})
                              </button>
                            ))}
                          </div>
                        )}

                        {savedListings.length === 0 ? (
                          <div className={`rounded-3xl p-8 text-center space-y-2 ${theme.cardBg}`}>
                            <Bookmark className="h-8 w-8 mx-auto text-amber-500 opacity-80" />
                            <p className={`text-sm ${theme.mutedText}`}>
                              {lang === 'ru'
                                ? 'Дважды нажмите на любую карточку на главной, чтобы сохранить её сюда.'
                                : lang === 'uz_cyr'
                                  ? 'Бош саҳифадаги исталган карточкага икки марта босиб сақланг.'
                                  : 'Bosh sahifadagi istalgan kartochkaga ikki marta bosib saqlang.'}
                            </p>
                          </div>
                        ) : filteredSaved.length === 0 ? (
                          <div className={`rounded-3xl p-6 text-center space-y-2.5 ${theme.cardBg}`}>
                            <p className={`text-xs font-bold ${theme.mutedText}`}>
                              {lang === 'ru'
                                ? 'В этой папке пока нет сохранённых объявлений.'
                                : 'Ushbu bo‘limda saqlangan e’lonlar yo‘q.'}
                            </p>
                            <button
                              type="button"
                              onClick={() => setSavedFilterTab('all')}
                              className={`px-4 py-2 rounded-xl text-xs font-bold min-h-[38px] cursor-pointer ${theme.secondaryBtn}`}
                            >
                              {UI_TEXT.categories.all[lang]}
                            </button>
                          </div>
                        ) : (
                          <div className={getFeedGridClass(profileViewMode)}>
                            {filteredSaved.map((item) =>
                              renderListingCardByMode(
                                item,
                                profileViewMode,
                                { preferManageActions: profilePreviewMode === 'owner' && isUserOwnListing(item) },
                              ),
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </section>
              );
            })()}
          </div>
        )}
      </main>

      {/* Bottom 5-Button Navigation Bar with Elevated Central Joylashtirish (+) */}
      <nav
        aria-label="Primary bottom navigation"
        className={`fixed bottom-0 left-0 right-0 z-30 h-16 lg:hidden ${theme.navBg}`}
      >
        <div className="max-w-xl mx-auto h-full grid grid-cols-5 items-center px-1">
          {([
            { id: 'home', icon: Home },
            { id: 'search', icon: Search },
            { id: 'add', icon: Plus },
            { id: 'chat', icon: MessageCircle },
            { id: 'profile', icon: User },
          ] as const).map(({ id, icon: Icon }) => {
            const isActive = activeTab === id;
            const isCenterAdd = id === 'add';
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleTabClick(id)}
                className={`relative h-full flex flex-col items-center justify-center gap-0.5 px-1 cursor-pointer transition-colors ${
                  isActive ? theme.accentText : theme.mutedText
                }`}
              >
                {isCenterAdd ? (
                  <div
                    className={`h-9 w-11 -mt-2 rounded-2xl flex items-center justify-center shadow-md transition-transform active:scale-95 ${
                      isActive
                        ? 'bg-gradient-to-tr from-[#1D4ED8] to-indigo-600 text-white ring-2 ring-blue-300 dark:ring-blue-500/40'
                        : 'bg-gradient-to-tr from-[#1D4ED8] to-indigo-600 text-white'
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2.6} />
                  </div>
                ) : (
                  <div className="relative">
                    <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 1.9} />
                    {id === 'chat' && cartTotalCount > 0 && (
                      <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-amber-500 text-black text-[10px] font-bold flex items-center justify-center font-mono-num">
                        {cartTotalCount}
                      </span>
                    )}
                  </div>
                )}
                <span className={`text-[10px] truncate max-w-full leading-tight ${isCenterAdd ? 'font-extrabold' : 'font-semibold'}`}>
                  {UI_TEXT.tabs[id][lang]}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ======================== MODAL: AI ASSISTANT ======================== */}
      {aiOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setAiOpen(false)}
        >
          <div
            className={`w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 max-h-[90vh] flex flex-col ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAiOpen(false)}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${theme.activePill}`}>
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold">{UI_TEXT.aiBtn[lang]}</h2>
                  <div className={`text-[11px] ${theme.mutedText}`}>{UI_TEXT.brand[lang]}</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {renderInfoBtn('ai')}
                <button
                  type="button"
                  onClick={() => setAiOpen(false)}
                  aria-label="Close"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Quick Prompt Chips */}
            <div data-no-swipe="true" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {[
                {
                  uz_lat: '1.5 mln so‘mgacha eshik ustasi',
                  uz_cyr: '1.5 млн сўмгача эшик устаси',
                  ru: 'Мастер по дверям до 1.5 млн сум',
                },
                {
                  uz_lat: 'Bog‘ uchun sug‘orish 30$',
                  uz_cyr: 'Боғ учун суғориш 30$',
                  ru: 'Полив для сада до 30$',
                },
                {
                  uz_lat: 'Buloqboshi eng yaxshi usta',
                  uz_cyr: 'Булоқбоши энг яхши уста',
                  ru: 'Лучший мастер Булокбоши',
                },
                {
                  uz_lat: 'Rossiyadan WhatsApp zakaz',
                  uz_cyr: 'Россиядан WhatsApp заказ',
                  ru: 'Заказ из России через WhatsApp',
                },
                {
                  uz_lat: 'Arzon va reytingli variantlarni taqqosla',
                  uz_cyr: 'Арзон ва рейтингли вариантларни таққосла',
                  ru: 'Сравни недорогие и топовые варианты',
                },
              ].map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAiAsk(chip[lang])}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer min-h-[34px] ${theme.secondaryBtn}`}
                >
                  {chip[lang]}
                </button>
              ))}
            </div>

            {/* AI Conversation Feed */}
            <div className={`flex-1 rounded-2xl p-3.5 space-y-3 overflow-y-auto min-h-[220px] max-h-[340px] ${theme.subtleBg}`}>
              {aiMessages.map((m) => (
                <div key={m.id} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm max-w-[92%] space-y-2 ${
                      m.sender === 'user' ? theme.accentBtn : theme.cardBg
                    }`}
                  >
                    <p className="leading-relaxed">{m.text}</p>
                    {m.matchedListingIds && m.matchedListingIds.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        {m.matchedListingIds.map((lid) => {
                          const item = listings.find((x) => x.id === lid);
                          if (!item) return null;
                          return (
                            <div
                              key={item.id}
                              className={`rounded-xl p-2 flex items-center justify-between gap-2 ${theme.subtleBg}`}
                            >
                              <div className="min-w-0">
                                <div className="font-bold text-xs truncate">{item.name[lang]}</div>
                                <div className={`text-[11px] font-mono-num ${theme.mutedText}`}>
                                  {formatMoney(item.startingPrice, currency, lang)} · {item.rating} ★
                                </div>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    const firstWork = item.works?.[0];
                                    toggleCompareEntry({
                                      id: firstWork?.id || `w-${item.id}`,
                                      isExternal: false,
                                      listingId: item.id,
                                      title: firstWork?.title || item.name,
                                      providerName: item.name,
                                      priceUzs: firstWork?.priceUzs ?? item.startingPrice,
                                      rating: item.rating,
                                      roleLabel: ROLE_LABELS[item.activityRoles[0]],
                                      locationOrSource: item.district,
                                      experienceYears: item.experienceYears,
                                      completedJobs: item.completedJobs,
                                      unit: firstWork?.unit || item.priceUnit,
                                    });
                                    setCompareOpen(true);
                                    setAiOpen(false);
                                    setActiveTab('search');
                                  }}
                                  className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${theme.secondaryBtn}`}
                                >
                                  {UI_TEXT.cardActions.compare[lang]}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setAiOpen(false);
                                    openContactModal(item);
                                  }}
                                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${theme.accentBtn}`}
                                >
                                  {UI_TEXT.cardActions.contact[lang]}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                        {(m.applyFilterPayload || (m.matchedListingIds && m.matchedListingIds.length > 1)) && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {m.applyFilterPayload && (
                              <button
                                type="button"
                                onClick={() => applyAiFilterToSearch(m.applyFilterPayload!)}
                                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer inline-flex items-center gap-1 ${theme.accentBtn}`}
                              >
                                <Search className="h-3 w-3" />
                                <span>{lang === 'ru' ? 'Применить в поиске' : 'Qidiruvga qo‘llash'}</span>
                              </button>
                            )}
                            {m.matchedListingIds && m.matchedListingIds.length > 1 && (
                              <button
                                type="button"
                                onClick={() => addAiMatchesToCompare(m.matchedListingIds!)}
                                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer inline-flex items-center gap-1 ${theme.secondaryBtn}`}
                              >
                                <Scale className="h-3 w-3" />
                                <span>{lang === 'ru' ? 'Сравнить все' : 'Hammasini taqqoslash'}</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAiAsk(aiInput);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder={
                  lang === 'ru'
                    ? 'Например: мастер по котлам до 300 000 сум...'
                    : lang === 'uz_cyr'
                      ? 'Масалан: 300 000 сўмгача сантехник...'
                      : 'Masalan: 300 000 so‘mgacha santexnik...'
                }
                className={`flex-1 px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
              />
              <button
                type="submit"
                aria-label="Ask AI"
                className={`h-11 px-4 rounded-xl font-bold text-sm cursor-pointer shrink-0 ${theme.accentBtn}`}
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ======================== MODAL: QUICK CONTACT ======================== */}
      {contactListing && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setContactListing(null)}
        >
          <div
            className={`w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 rounded-full mx-auto bg-indigo-200 dark:bg-indigo-800 sm:hidden" />
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setContactListing(null)}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ios-press ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0">
                  <div className={`text-xs font-semibold truncate ${theme.accentText}`}>
                    {contactListing.district[lang]} · {contactListing.mahalla[lang]}
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5 min-w-0">
                    <h2 className="text-lg font-extrabold truncate">{contactListing.name[lang]}</h2>
                    {renderVerifiedCheck(contactListing, 'h-4.5 w-4.5')}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-0.5">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyText(
                          contactListing.ownerUsername || `@${contactListing.telegram}`,
                          lang === 'ru' ? 'Username скопирован' : '@username nusxalandi',
                        )
                      }
                      className={`inline-flex items-center gap-1 text-[11px] font-bold cursor-pointer hover:underline ${theme.accentText}`}
                    >
                      <span>{contactListing.ownerUsername || `@${contactListing.telegram}`}</span>
                      <Copy className="h-3 w-3 opacity-75" />
                    </button>
                    <span className={`text-[11px] inline-flex items-center gap-1 ${theme.mutedText}`}>
                      <Clock className="h-3 w-3 text-[#059669] dark:text-emerald-400" />
                      {contactListing.responseTime[lang]}
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setContactListing(null)}
                aria-label="Close"
                className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ios-press ${theme.secondaryBtn}`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Live Seller Social Stats + Working Follow / Like Toggle */}
            <div className={`rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 ${theme.subtleBg}`}>
              <div className={`flex flex-wrap items-center gap-3 text-xs font-mono-num ${theme.mutedText}`}>
                <span className="inline-flex items-center gap-1 font-bold">
                  <Eye className="h-3.5 w-3.5" />
                  <span>{getListingViews(contactListing)}</span>
                </span>
                <button
                  type="button"
                  onClick={() => toggleLike(contactListing.id)}
                  className={`inline-flex items-center gap-1 font-bold cursor-pointer px-2 py-1 rounded-lg ${
                    likedIds.includes(contactListing.id) ? 'text-rose-500 bg-rose-500/10' : 'hover:text-rose-500'
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${likedIds.includes(contactListing.id) ? 'fill-current' : ''}`} />
                  <span>{getListingLikes(contactListing)}</span>
                </button>
                <span className="inline-flex items-center gap-1 font-bold">
                  <Users className="h-3.5 w-3.5" />
                  <span>
                    {getSellerFollowersCount(contactListing)}{' '}
                    {lang === 'ru' ? 'подп.' : lang === 'uz_cyr' ? 'кузатувчи' : 'kuzatuvchi'}
                  </span>
                </span>
              </div>

              {isUserOwnListing(contactListing) ? (
                <button
                  type="button"
                  onClick={() => {
                    const target = contactListing;
                    setContactListing(null);
                    openEditListingModal(target, 'analytics');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold min-h-[36px] inline-flex items-center gap-1.5 cursor-pointer ${theme.accentBtn}`}
                >
                  <BarChart3 className="h-3.5 w-3.5" />
                  <span>{lang === 'ru' ? 'Управление / Анализ' : 'Boshqarish va Tahlil'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => toggleFollowSeller(contactListing)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold min-h-[36px] inline-flex items-center gap-1.5 cursor-pointer ${
                    followedSellerIds.includes(contactListing.id) ? theme.activePill : theme.secondaryBtn
                  }`}
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>
                    {followedSellerIds.includes(contactListing.id)
                      ? lang === 'ru'
                        ? 'Подписан ✓'
                        : lang === 'uz_cyr'
                          ? 'Кузатилмоқда ✓'
                          : 'Kuzatilmoqda ✓'
                      : lang === 'ru'
                        ? 'Подписаться'
                        : lang === 'uz_cyr'
                          ? 'Кузатиш'
                          : 'Obuna bo‘lish'}
                  </span>
                </button>
              )}
            </div>

            {contactListing.videoUrl && (
              <video
                src={contactListing.videoUrl}
                controls
                playsInline
                muted
                className="w-full max-h-60 rounded-2xl bg-black object-cover"
              />
            )}

            {contactListing.photos && contactListing.photos.length > 1 && (
              <div data-no-swipe="true" className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {contactListing.photos.map((photoSrc, idx) => (
                  <img
                    key={`ct-ph-${idx}`}
                    src={photoSrc}
                    alt={`${contactListing.name[lang]} ${idx + 1}`}
                    className="h-16 w-20 rounded-xl object-cover shrink-0 border border-stone-200 dark:border-slate-700"
                  />
                ))}
              </div>
            )}

            <div className={`rounded-2xl p-3.5 space-y-2.5 ${theme.subtleBg}`}>
              <div className={`text-xs ${theme.mutedText}`}>{UI_TEXT.contactModal.phone[lang]}</div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-extrabold font-mono-num">{contactListing.phone}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopyPhone(contactListing.phone)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold min-h-[38px] inline-flex items-center gap-1.5 cursor-pointer ${theme.secondaryBtn}`}
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{UI_TEXT.contactModal.copy[lang]}</span>
                  </button>
                  <a
                    href={`tel:${contactListing.phone.replace(/\s+/g, '')}`}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold min-h-[38px] inline-flex items-center gap-1.5 ${theme.accentBtn}`}
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{UI_TEXT.contactModal.call[lang]}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <a
                href={`https://t.me/${contactListing.telegram}`}
                target="_blank"
                rel="noreferrer"
                className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold min-h-[44px] flex items-center justify-between ${theme.secondaryBtn}`}
              >
                <span className="flex items-center gap-2.5">
                  <Send className="h-4 w-4 text-sky-500" />
                  <span>Telegram: @{contactListing.telegram}</span>
                </span>
                <ExternalLink className="h-4 w-4 opacity-60" />
              </a>

              <a
                href={`https://wa.me/${contactListing.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold min-h-[44px] flex items-center justify-between ${theme.secondaryBtn}`}
              >
                <span className="flex flex-col text-left">
                  <span className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-emerald-500" />
                    <span>WhatsApp: {contactListing.whatsapp}</span>
                  </span>
                  <span className={`text-[11px] font-normal ${theme.mutedText}`}>
                    {UI_TEXT.contactModal.whatsappHint[lang]}
                  </span>
                </span>
                <ExternalLink className="h-4 w-4 opacity-60 shrink-0" />
              </a>

              <a
                href={`https://instagram.com/${contactListing.instagram}`}
                target="_blank"
                rel="noreferrer"
                className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold min-h-[44px] flex items-center justify-between ${theme.secondaryBtn}`}
              >
                <span className="flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 text-rose-500" />
                  <span>Instagram: @{contactListing.instagram}</span>
                </span>
                <ExternalLink className="h-4 w-4 opacity-60" />
              </a>
            </div>

            <button
              type="button"
              onClick={() =>
                handleCopyText(
                  `${contactListing.district[lang]}, ${contactListing.mahalla[lang]} — ${contactListing.landmark[lang]}`,
                )
              }
              className={`w-full text-left rounded-2xl p-3.5 flex items-start justify-between gap-2.5 text-xs cursor-pointer hover:opacity-90 ${theme.subtleBg}`}
            >
              <div className="flex items-start gap-2.5">
                <MapPin className={`h-4 w-4 shrink-0 mt-0.5 ${theme.accentText}`} />
                <div>
                  <div className="font-bold">{UI_TEXT.contactModal.landmark[lang]}</div>
                  <p className={`mt-0.5 ${theme.mutedText}`}>
                    {contactListing.district[lang]}, {contactListing.mahalla[lang]} — {contactListing.landmark[lang]}
                  </p>
                </div>
              </div>
              <Copy className="h-4 w-4 shrink-0 opacity-60 mt-0.5" />
            </button>

            {((contactListing.featurePerks && contactListing.featurePerks.length > 0) ||
              (contactListing.branches && contactListing.branches.length > 0) ||
              (contactListing.portfolioTags && contactListing.portfolioTags.length > 0)) && (
              <div className={`rounded-2xl p-3.5 space-y-2 text-xs ${theme.subtleBg}`}>
                {contactListing.featurePerks && contactListing.featurePerks.length > 0 && (
                  <div className="font-semibold">
                    {contactListing.featurePerks.map((p) => FEATURE_PERK_LABELS[p][lang]).join(' · ')}
                  </div>
                )}
                {contactListing.branches && contactListing.branches.length > 0 && (
                  <div className="space-y-1">
                    <div className="font-bold">
                      {lang === 'ru'
                        ? `Филиалы (${contactListing.branches.length}):`
                        : `Filiallar (${contactListing.branches.length}):`}
                    </div>
                    {contactListing.branches.map((br) => (
                      <div key={br.id} className={theme.mutedText}>
                        • {br.name} ({br.district}, {br.landmark}) · {br.phone}
                      </div>
                    ))}
                  </div>
                )}
                {contactListing.portfolioTags && contactListing.portfolioTags.length > 0 && (
                  <div className={theme.mutedText}>
                    {lang === 'ru' ? 'Портфолио:' : 'Portfel:'} {contactListing.portfolioTags.join(' · ')}
                  </div>
                )}
              </div>
            )}

            {/* Smart Similar-Items Strip inside Listing Detail Modal */}
            {(() => {
              const similarListings = listings
                .filter((l) => l.id !== contactListing.id && (l.category === contactListing.category || l.district.uz_lat === contactListing.district.uz_lat))
                .slice(0, 4);
              if (similarListings.length === 0) return null;
              return (
                <div className="space-y-2">
                  <div className="text-xs font-extrabold flex items-center gap-1.5">
                    <Sparkles className={`h-3.5 w-3.5 ${theme.accentText}`} />
                    <span>
                      {lang === 'ru'
                        ? 'Похожие предложения'
                        : lang === 'uz_cyr'
                          ? 'Ўхшаш таклифлар'
                          : 'O‘xshash takliflar'}
                    </span>
                  </div>
                  <div data-no-swipe="true" className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pb-0.5">
                    {similarListings.map((sim) => (
                      <button
                        key={`sim-${sim.id}`}
                        type="button"
                        onClick={() => openContactModal(sim)}
                        className={`min-w-[185px] max-w-[205px] shrink-0 rounded-2xl p-2 text-left flex items-center gap-2 cursor-pointer ios-press ${theme.subtleBg}`}
                      >
                        <div className="h-11 w-11 rounded-xl overflow-hidden shrink-0">
                          {renderListingVisual(sim, 'w-full h-full object-cover', true)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span className="text-[11px] font-extrabold truncate">{sim.name[lang]}</span>
                            {renderVerifiedCheck(sim, 'h-3 w-3', true)}
                          </div>
                          <div className={`text-[10px] truncate ${theme.mutedText}`}>{sim.district[lang]}</div>
                          <div className={`text-[11px] font-mono-num font-bold ${theme.accentText}`}>
                            {formatMoney(sim.startingPrice, currency, lang)}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}

            <button
              type="button"
              onClick={() => {
                const target = {
                  id: contactListing.id,
                  name: contactListing.name[lang],
                  handle: `@${contactListing.telegram}`,
                };
                setContactListing(null);
                openReportModal(target);
              }}
              className={`w-full py-2 px-3 rounded-xl text-xs font-semibold min-h-[40px] flex items-center justify-center gap-1.5 cursor-pointer opacity-80 hover:opacity-100 ${theme.subtleBg}`}
            >
              <Flag className="h-3.5 w-3.5 shrink-0" />
              <span>
                {lang === 'ru'
                  ? 'Поддельный профиль / Занято моё имя'
                  : lang === 'uz_cyr'
                    ? 'Сохта профил / Номимни эгаллаган'
                    : 'Soxta profil / Nomimni egallagan'}
              </span>
            </button>

            {/* Sticky Compact Frosted Bottom Action Bar */}
            <div
              className={`sticky bottom-0 -mx-5 sm:-mx-6 -mb-5 sm:-mb-6 px-5 sm:px-6 py-3 border-t backdrop-blur-md flex items-center gap-2 ${
                screenMode === 'dark'
                  ? 'bg-[#10182C]/92 border-slate-800'
                  : screenMode === 'solar'
                    ? 'bg-[#FEF9EE]/95 border-slate-950'
                    : 'bg-[#FAF8F5]/92 border-stone-200/80'
              }`}
            >
              <button
                type="button"
                onClick={() => handleShareListing(contactListing)}
                aria-label={lang === 'ru' ? 'Поделиться' : 'Ulashish'}
                className={`h-11 w-11 rounded-xl flex items-center justify-center cursor-pointer shrink-0 ios-press ${theme.secondaryBtn}`}
              >
                <Share2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const firstWork = contactListing.works?.[0];
                  addWorkToCart(
                    firstWork?.id || `w-${contactListing.id}`,
                    contactListing.id,
                    firstWork?.title || contactListing.name,
                    contactListing.name,
                    firstWork?.priceUzs ?? contactListing.startingPrice,
                    firstWork?.unit || contactListing.priceUnit,
                  );
                }}
                className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold min-h-[44px] flex items-center justify-center gap-1.5 cursor-pointer ios-press ${theme.secondaryBtn}`}
              >
                <ShoppingBag className="h-4 w-4 shrink-0" />
                <span className="truncate">{UI_TEXT.cardActions.order[lang]}</span>
              </button>
              <button
                type="button"
                onClick={() => jumpToChat(contactListing)}
                className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold min-h-[44px] flex items-center justify-center gap-1.5 cursor-pointer ios-press ${theme.accentBtn}`}
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span className="truncate">{UI_TEXT.contactModal.goToChat[lang]}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================== MODAL: CLAIM OPEN-DATA BUSINESS ======================== */}
      {claimBusiness && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setClaimBusiness(null)}
        >
          <div
            className={`w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setClaimBusiness(null)}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0">
                  <h2 className="text-lg font-extrabold">{UI_TEXT.claimModal.title[lang]}</h2>
                  <p className={`text-xs mt-1 truncate ${theme.mutedText}`}>{claimBusiness.name[lang]}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setClaimBusiness(null)}
                aria-label="Close"
                className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className={`rounded-xl p-3 text-xs leading-relaxed ${theme.subtleBg}`}>
              {UI_TEXT.claimModal.subtitle[lang]}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!claimOwnerName.trim() || !claimProofDetail.trim() || claimPhone.trim().length < 9) return;
                setClaimedIds((prev) => [...prev, claimBusiness.id]);
                setClaimBusiness(null);
                showToast(UI_TEXT.claimModal.submittedToast[lang]);
              }}
              className="space-y-3"
            >
              <div>
                <label className="block text-xs font-bold mb-1">{UI_TEXT.claimModal.ownerName[lang]}</label>
                <input
                  type="text"
                  required
                  value={claimOwnerName}
                  onChange={(e) => setClaimOwnerName(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">{UI_TEXT.claimModal.phone[lang]}</label>
                <input
                  type="tel"
                  required
                  value={claimPhone}
                  onChange={(e) => setClaimPhone(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono-num min-h-[44px] outline-none ${theme.inputBg}`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">{UI_TEXT.claimModal.proofType[lang]}</label>
                <select
                  value={claimProofType}
                  onChange={(e) => setClaimProofType(e.target.value as 'inn' | 'cert' | 'photo')}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                >
                  <option value="inn">{UI_TEXT.claimModal.proofOptions.inn[lang]}</option>
                  <option value="cert">{UI_TEXT.claimModal.proofOptions.cert[lang]}</option>
                  <option value="photo">{UI_TEXT.claimModal.proofOptions.photo[lang]}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">{UI_TEXT.claimModal.proofDetail[lang]}</label>
                <textarea
                  required
                  rows={2}
                  value={claimProofDetail}
                  onChange={(e) => setClaimProofDetail(e.target.value)}
                  placeholder={
                    claimProofType === 'inn'
                      ? '304512980'
                      : claimProofType === 'cert'
                        ? 'YATT-041298'
                        : lang === 'ru'
                          ? 'Опишите ориентир и удобное время звонка'
                          : 'Mo‘ljal va qo‘ng‘iroq uchun qulay vaqtni yozing'
                  }
                  className={`w-full px-3.5 py-2 rounded-xl text-sm outline-none ${theme.inputBg}`}
                />
              </div>

              <button
                type="submit"
                disabled={!claimOwnerName.trim() || !claimProofDetail.trim() || claimPhone.trim().length < 9}
                className={`w-full py-3 px-4 rounded-xl text-sm font-bold min-h-[48px] cursor-pointer disabled:opacity-50 ${theme.accentBtn}`}
              >
                {UI_TEXT.claimModal.submit[lang]}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ======================== MODAL: SUBSCRIPTION PLANS & GIFTING ======================== */}
      {plansModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setPlansModalOpen(false)}
        >
          <div
            className={`w-full sm:max-w-xl rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setPlansModalOpen(false)}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0">
                  <h2 className="text-lg font-extrabold">
                    {lang === 'ru'
                      ? 'Тарифы (1д / 3д / Мес / 3мес / Год) и Подарки'
                      : lang === 'uz_cyr'
                        ? 'Тарифлар (1к / 3к / Ой / 3 ой / Йил) ва Совға'
                        : 'Tariflar (1k / 3k / Oy / 3 oy / Yil) va Sovg‘a'}
                  </h2>
                  <p className={`text-xs mt-1 ${theme.mutedText}`}>
                    {lang === 'ru'
                      ? 'Повторная покупка суммирует дни и лимиты. Можно подарить любому мастеру.'
                      : lang === 'uz_cyr'
                        ? 'Қайта харид муддат ва лимитни узайтиради. Бошқа устага совға қилиш мумкин.'
                        : 'Qayta xarid muddat va limitni uzaytiradi. Boshqa ustaga sovg‘a qilish mumkin.'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {renderInfoBtn('plans')}
                <button
                  type="button"
                  onClick={() => setPlansModalOpen(false)}
                  aria-label="Close"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer ${theme.secondaryBtn}`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Active Plan Live Countdown */}
            {activeSubscription && activeSubscription.expiresAt > nowTick && (
              <div className={`rounded-2xl p-3.5 text-xs space-y-1 ${theme.subtleBg}`}>
                <div className="font-extrabold flex items-center justify-between">
                  <span>
                    {lang === 'ru' ? 'Текущий тариф:' : lang === 'uz_cyr' ? 'Амалдаги тариф:' : 'Amaldagi tarif:'}{' '}
                    {PLAN_CATALOG[activeSubscription.plan].label[lang]}
                  </span>
                  <span className={`font-mono-num ${theme.accentText}`}>
                    {formatRemainingCountdown(activeSubscription.expiresAt, nowTick, lang)}
                  </span>
                </div>
              </div>
            )}

            {/* Promo Code Strip inside Plans */}
            <div className={`rounded-2xl p-3 space-y-2 ${theme.amberCard}`}>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-extrabold flex items-center gap-1.5">
                  <TicketPercent className="h-4 w-4 text-amber-600 dark:text-amber-300" />
                  <span>{lang === 'ru' ? 'Промокод -24%:' : 'Promokod -24%:'}</span>
                  <button
                    type="button"
                    onClick={() => {
                      handleCopyText('MAHALLA24');
                      setPromoCodeInput('MAHALLA24');
                    }}
                    className="font-mono-num underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    MAHALLA24
                    <Copy className="h-3 w-3" />
                  </button>
                </span>
                {promoApplied && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${theme.emeraldBadge}`}>
                    ✓ -24%
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCodeInput}
                  onChange={(e) => setPromoCodeInput(e.target.value)}
                  placeholder="MAHALLA24"
                  className={`flex-1 px-3 py-1.5 rounded-xl text-xs font-mono-num uppercase min-h-[38px] outline-none ${theme.inputBg}`}
                />
                <button
                  type="button"
                  onClick={() => handleApplyPromoCode()}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold min-h-[38px] cursor-pointer ${theme.accentBtn}`}
                >
                  {lang === 'ru' ? 'Применить' : lang === 'uz_cyr' ? 'Қўллаш' : 'Qo‘llash'}
                </button>
              </div>
            </div>

            {/* Self vs Gift Toggle */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPlanBuyMode('self')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold min-h-[42px] cursor-pointer ${
                  planBuyMode === 'self' ? theme.activePill : theme.inactivePill
                }`}
              >
                {lang === 'ru'
                  ? 'Активировать себе'
                  : lang === 'uz_cyr'
                    ? 'Ўзимга фаоллаштириш'
                    : 'O‘zimga faollashtirish'}
              </button>
              <button
                type="button"
                onClick={() => setPlanBuyMode('gift')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold min-h-[42px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                  planBuyMode === 'gift' ? theme.activePill : theme.inactivePill
                }`}
              >
                <Gift className="h-4 w-4" />
                <span>
                  {lang === 'ru'
                    ? 'Подарить другому'
                    : lang === 'uz_cyr'
                      ? 'Бировга совға қилиш'
                      : 'Birovga sovg‘a qilish'}
                </span>
              </button>
            </div>

            {/* 5 Plan Tiers */}
            <div className="space-y-2">
              {(['1d', '3d', '1m', '3m', '1y'] as PlanTier[]).map((tier) => {
                const p = PLAN_CATALOG[tier];
                const active = selectedPlan === tier;
                const finalPrice = getDiscountedPlanPrice(tier);
                const roleHint =
                  tier === '1d'
                    ? lang === 'ru'
                      ? 'Рекомендуем обычному пользователю'
                      : lang === 'uz_cyr'
                        ? 'Оддий фойдаланувчи учун тавсия'
                        : 'Oddiy foydalanuvchi uchun tavsiya'
                    : tier === '3d'
                      ? lang === 'ru'
                        ? 'Рекомендуем продавцу'
                        : lang === 'uz_cyr'
                          ? 'Сотувчи учун тавсия'
                          : 'Sotuvchi uchun tavsiya'
                      : null;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setSelectedPlan(tier)}
                    className={`w-full rounded-xl p-3 text-left flex items-center justify-between gap-3 cursor-pointer ${
                      active ? theme.activePill : theme.inactivePill
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-sm font-extrabold">{p.label[lang]}</span>
                        {roleHint && (
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                              active ? 'bg-white/20 text-white' : theme.emeraldBadge
                            }`}
                          >
                            {roleHint}
                          </span>
                        )}
                      </div>
                      <div className="text-xs opacity-85 mt-0.5">{p.postLimitLabel[lang]}</div>
                    </div>
                    <div className="text-right font-mono-num shrink-0">
                      {promoApplied && (
                        <div className="text-[10px] line-through opacity-70">
                          {formatMoney(p.priceUzs, currency, lang)}
                        </div>
                      )}
                      <div className="text-sm font-extrabold">{formatMoney(finalPrice, currency, lang)}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {planBuyMode === 'gift' && (
              <div className={`rounded-2xl p-3.5 space-y-2.5 ${theme.subtleBg}`}>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {lang === 'ru'
                      ? 'Телефон или ID получателя'
                      : lang === 'uz_cyr'
                        ? 'Олувчи телефони ёки ID'
                        : 'Oluvchi telefoni yoki ID'}
                  </label>
                  <input
                    type="text"
                    value={giftRecipient}
                    onChange={(e) => setGiftRecipient(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl text-xs font-mono-num min-h-[40px] outline-none ${theme.inputBg}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {lang === 'ru' ? 'Поздравление / заметка' : lang === 'uz_cyr' ? 'Табрик ёки изоҳ' : 'Tabrik yoki izoh'}
                  </label>
                  <input
                    type="text"
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder={lang === 'ru' ? 'Успешной работы!' : 'Omadli savdo tilayman!'}
                    className={`w-full px-3 py-2 rounded-xl text-xs min-h-[40px] outline-none ${theme.inputBg}`}
                  />
                </div>
              </div>
            )}

            {/* Official Anti-Fraud Payment Channel Preview */}
            <div className={`rounded-2xl p-3.5 space-y-2.5 ${theme.subtleBg}`}>
              <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#059669] shrink-0" />
                  <span>{OFFICIAL_PLATFORM_PAYMENT.ownerAccountLabel[lang]}</span>
                </span>
                {renderInfoBtn('officialpay')}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyText(OFFICIAL_PLATFORM_PAYMENT.ownerCardNumber)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono-num font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${theme.cardBg}`}
                >
                  <span>{OFFICIAL_PLATFORM_PAYMENT.ownerCardNumber}</span>
                  <Copy className="h-3.5 w-3.5 opacity-70" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlansModalOpen(false);
                    openPaymentDrawer('plan');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold min-h-[36px] cursor-pointer inline-flex items-center gap-1.5 ${theme.secondaryBtn}`}
                >
                  <QrCode className="h-3.5 w-3.5" />
                  <span>{lang === 'ru' ? 'Оплата через Click / QR' : lang === 'uz_cyr' ? 'Click / QR орқали тўлаш' : 'Click / QR orqali to‘lash'}</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleActivateOrGiftPlan}
              className={`w-full py-3 px-4 rounded-xl text-sm font-extrabold min-h-[48px] cursor-pointer flex items-center justify-center gap-2 ${theme.accentBtn}`}
            >
              {planBuyMode === 'gift' ? <Gift className="h-4 w-4" /> : <Check className="h-4 w-4" />}
              <span>
                {planBuyMode === 'gift'
                  ? lang === 'ru'
                    ? `Отправить подарок (${PLAN_CATALOG[selectedPlan].label[lang]})`
                    : lang === 'uz_cyr'
                      ? `Совға юбориш (${PLAN_CATALOG[selectedPlan].label[lang]})`
                      : `Sovg‘a yuborish (${PLAN_CATALOG[selectedPlan].label[lang]})`
                  : lang === 'ru'
                    ? `Активировать тариф (${formatMoney(getDiscountedPlanPrice(selectedPlan), currency, lang)})`
                    : lang === 'uz_cyr'
                      ? `Тарифни фаоллаштириш (${formatMoney(getDiscountedPlanPrice(selectedPlan), currency, lang)})`
                      : `Tarifni faollashtirish (${formatMoney(getDiscountedPlanPrice(selectedPlan), currency, lang)})`}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* ======================== MODAL: PROGRESSIVE AUTH & VERIFICATION GATE ======================== */}
      {authGateOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => {
            pendingActionRef.current = null;
            setAuthGateOpen(false);
          }}
        >
          <div
            className={`w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    pendingActionRef.current = null;
                    setAuthGateOpen(false);
                  }}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0">
                  <h2 className="text-lg font-extrabold flex items-center gap-2">
                    <ShieldCheck className={`h-5 w-5 shrink-0 ${theme.accentText}`} />
                    <span>
                      {lang === 'ru'
                        ? 'Быстрое подтверждение профиля'
                        : lang === 'uz_cyr'
                          ? 'Профилни тез тасдиқлаш'
                          : 'Profilni tez tasdiqlash'}
                    </span>
                  </h2>
                  <p className={`text-xs mt-1 ${theme.mutedText}`}>
                    {lang === 'ru'
                      ? 'Для обычных пользователей всё просто: только ваше имя и телефон или Google — без лишних анкет.'
                      : lang === 'uz_cyr'
                        ? 'Оддий кириш учун фақат исмингиз ва телефон ёки Google кифоя — ортиқча саволларсиз.'
                        : 'Oddiy ro‘yxatdan o‘tish juda oson: faqat ismingiz va Telefon yoki Google — ortiqcha savollarsiz.'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {renderInfoBtn('auth')}
                <button
                  type="button"
                  onClick={() => {
                    pendingActionRef.current = null;
                    setAuthGateOpen(false);
                  }}
                  aria-label="Close"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer ${theme.secondaryBtn}`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                {lang === 'ru' ? 'Ваше имя *' : lang === 'uz_cyr' ? 'Исмингиз *' : 'Ismingiz *'}
              </label>
              <input
                type="text"
                value={authNameInput}
                onChange={(e) => setAuthNameInput(e.target.value)}
                placeholder={lang === 'ru' ? 'Напр.: Алишер' : lang === 'uz_cyr' ? 'Масалан: Алишер' : 'Masalan: Alisher'}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAuthMethodTab('phone')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold min-h-[42px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                  authMethodTab === 'phone' ? theme.activePill : theme.inactivePill
                }`}
              >
                <Smartphone className="h-4 w-4" />
                <span>Telefon (SMS)</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthMethodTab('google')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold min-h-[42px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                  authMethodTab === 'google' ? theme.activePill : theme.inactivePill
                }`}
              >
                <Globe className="h-4 w-4" />
                <span>Google</span>
              </button>
            </div>

            {authMethodTab === 'phone' ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {lang === 'ru' ? 'Номер телефона' : lang === 'uz_cyr' ? 'Телефон рақамингиз' : 'Telefon raqamingiz'}
                  </label>
                  <input
                    type="tel"
                    value={authPhoneInput}
                    onChange={(e) => setAuthPhoneInput(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono-num min-h-[44px] outline-none ${theme.inputBg}`}
                  />
                </div>
                {authCodeSent && (
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {lang === 'ru'
                        ? 'SMS-код (тестовый код: 4829)'
                        : lang === 'uz_cyr'
                          ? 'SMS код (синов коди: 4829)'
                          : 'SMS kod (sinov kodi: 4829)'}
                    </label>
                    <input
                      type="text"
                      value={authCodeInput}
                      onChange={(e) => setAuthCodeInput(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono-num min-h-[44px] outline-none ${theme.inputBg}`}
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-2.5">
                <label className="block text-xs font-bold">Google Gmail</label>
                <input
                  type="email"
                  value={authGoogleEmail}
                  onChange={(e) => setAuthGoogleEmail(e.target.value)}
                  placeholder="ismingiz@gmail.com"
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                />
                <p className={`text-xs ${theme.mutedText}`}>
                  {lang === 'ru'
                    ? 'Вход в 1 клик через Google. Бизнес-направления нужны только если позже захотите стать продавцом.'
                    : lang === 'uz_cyr'
                      ? 'Google орқали 1 босишда кириш. Бизнес йўналиши фақат кейинроқ сотувчи бўлмоқчи бўлсангиз сўралади.'
                      : 'Google orqali 1 bosishda kirish. Biznes yo‘nalishlari faqat keyinchalik sotuvchi bo‘lmoqchi bo‘lsangiz so‘raladi.'}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setTwoFactorEnabled((v) => !v)}
              className={`w-full rounded-xl p-3 text-left text-xs flex items-center justify-between gap-3 cursor-pointer ${theme.subtleBg}`}
            >
              <div>
                <div className="font-bold">
                  {lang === 'ru'
                    ? 'Включить 2FA защиту (SMS + Telegram)'
                    : lang === 'uz_cyr'
                      ? '2-босқичли ҳимояни ёқиш (SMS + Telegram)'
                      : '2-bosqichli himoyani yoqish (SMS + Telegram)'}
                </div>
                <div className={theme.mutedText}>
                  {lang === 'ru' ? 'Без Google Authenticator' : 'Google Authenticator talab qilinmaydi'}
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-lg font-bold ${twoFactorEnabled ? theme.activePill : theme.inactivePill}`}>
                {twoFactorEnabled ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCompleteAuth}
              className={`w-full py-3 px-4 rounded-xl text-sm font-extrabold min-h-[48px] cursor-pointer ${theme.accentBtn}`}
            >
              {authMethodTab === 'phone' && !authCodeSent
                ? lang === 'ru'
                  ? 'Получить SMS-код'
                  : lang === 'uz_cyr'
                    ? 'SMS код олиш'
                    : 'SMS kod olish'
                : lang === 'ru'
                  ? 'Подтвердить и продолжить'
                  : lang === 'uz_cyr'
                    ? 'Тасдиқлаш ва давом этиш'
                    : 'Tasdiqlash va davom etish'}
            </button>
          </div>
        </div>
      )}

      {/* ======================== MODAL: AD REWARD +1 FREE POST ======================== */}
      {adRewardModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => {
            if (adRewardSecondsLeft <= 0) setAdRewardModalOpen(false);
          }}
        >
          <div
            className={`w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                {adRewardSecondsLeft <= 0 && (
                  <button
                    type="button"
                    onClick={() => setAdRewardModalOpen(false)}
                    aria-label="Back"
                    className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                )}
                <PlayCircle className={`h-5 w-5 shrink-0 ${theme.accentText}`} />
                <h2 className="text-base font-extrabold">
                  {lang === 'ru'
                    ? 'Просмотр рекламы (+1 объявление)'
                    : lang === 'uz_cyr'
                      ? 'Қисқа реклама (+1 бепул эълон)'
                      : 'Qisqa reklama (+1 bepul e’lon)'}
                </h2>
              </div>
              {adRewardSecondsLeft <= 0 && (
                <button
                  type="button"
                  onClick={() => setAdRewardModalOpen(false)}
                  aria-label="Close"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            <div className={`rounded-2xl p-4 space-y-2 ${theme.subtleBg}`}>
              <div className="text-xs font-bold">
                {lang === 'ru'
                  ? 'Партнер махалли: «Vodiy Bog‘ va Ko‘chatlari» — весенний сезон!'
                  : lang === 'uz_cyr'
                    ? 'Маҳалла ҳамкори: «Водий Боғ ва Кўчатлари» — баҳорги мавсум!'
                    : 'Mahalla hamkori: «Vodiy Bog‘ va Ko‘chatlari» — bahorgi mavsum!'}
              </div>
              <p className={`text-xs ${theme.mutedText}`}>
                {adRewardSecondsLeft > 0
                  ? lang === 'ru'
                    ? `Подождите ${adRewardSecondsLeft} сек...`
                    : lang === 'uz_cyr'
                      ? `Илтимос кутинг: ${adRewardSecondsLeft} сония...`
                      : `Iltimos kuting: ${adRewardSecondsLeft} soniya...`
                  : lang === 'ru'
                    ? 'Готово! Теперь можно получить +1 бесплатное объявление.'
                    : lang === 'uz_cyr'
                      ? 'Тайёр! Энди +1 та бепул эълонни олишингиз мумкин.'
                      : 'Tayyor! Endi +1 ta bepul e’lonni olishingiz mumkin.'}
              </p>
            </div>

            <button
              type="button"
              disabled={adRewardSecondsLeft > 0}
              onClick={handleClaimAdReward}
              className={`w-full py-3 px-4 rounded-xl text-sm font-extrabold min-h-[48px] cursor-pointer disabled:opacity-50 ${theme.accentBtn}`}
            >
              {adRewardSecondsLeft > 0
                ? `${adRewardSecondsLeft}s`
                : lang === 'ru'
                  ? 'Забрать +1 объявление'
                  : lang === 'uz_cyr'
                    ? '+1 та эълонни олиш'
                    : '+1 ta e’lonni olish'}
            </button>
          </div>
        </div>
      )}

      {/* ======================== MODAL: IDENTITY PROOF RECOVERY (LOST SIM) ======================== */}
      {identityModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setIdentityModalOpen(false)}
        >
          <div
            className={`w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setIdentityModalOpen(false)}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0">
                  <h2 className="text-lg font-extrabold">
                    {lang === 'ru'
                      ? 'Восстановление профиля по подтверждению личности'
                      : lang === 'uz_cyr'
                        ? 'Профилни тиклаш / Ўзлигини исботлаш'
                        : 'Profilni tiklash / O‘zligini isbotlash'}
                  </h2>
                  <p className={`text-xs mt-1 ${theme.mutedText}`}>
                    {lang === 'ru'
                      ? 'Для случаев утери или замены SIM-карты.'
                      : lang === 'uz_cyr'
                        ? 'SIM-карта йўқолганда ёки алмаштирилганда.'
                        : 'SIM-karta yo‘qolganda yoki almashtirilganda.'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {renderInfoBtn('identityproof')}
                <button
                  type="button"
                  onClick={() => setIdentityModalOpen(false)}
                  aria-label="Close"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer ${theme.secondaryBtn}`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold mb-1">
                  {lang === 'ru' ? 'Старый номер телефона' : lang === 'uz_cyr' ? 'Эски телефон рақами' : 'Eski telefon raqami'}
                </label>
                <input
                  type="tel"
                  value={recoveryOldPhone}
                  onChange={(e) => setRecoveryOldPhone(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono-num min-h-[44px] outline-none ${theme.inputBg}`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {lang === 'ru' ? 'Новый номер телефона' : lang === 'uz_cyr' ? 'Янги телефон рақами' : 'Yangi telefon raqami'}
                </label>
                <input
                  type="tel"
                  value={recoveryNewPhone}
                  onChange={(e) => setRecoveryNewPhone(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono-num min-h-[44px] outline-none ${theme.inputBg}`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {lang === 'ru'
                    ? 'Признаки активности (последние заказы, закладки)'
                    : lang === 'uz_cyr'
                      ? 'Охирги фаоллик белгилари (буюртма ёки сақланганлар)'
                      : 'Oxirgi faollik belgilari (buyurtma yoki saqlanganlar)'}
                </label>
                <textarea
                  rows={2}
                  value={recoveryClue}
                  onChange={(e) => setRecoveryClue(e.target.value)}
                  placeholder={
                    lang === 'ru'
                      ? 'Напр.: Заказывал 2 кг самсы и сохранил Usta Bahromjon'
                      : 'Masalan: Usta Bahromjonni saqlaganman va oxirgi buyurtma somsa edi'
                  }
                  className={`w-full px-3.5 py-2 rounded-xl text-xs outline-none ${theme.inputBg}`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {lang === 'ru' ? 'Способ подтверждения' : lang === 'uz_cyr' ? 'Тасдиқлаш усули' : 'Tasdiqlash usuli'}
                </label>
                <select
                  value={recoveryProofType}
                  onChange={(e) =>
                    setRecoveryProofType(e.target.value as 'passport_selfie' | 'shop_photo' | 'receipt')
                  }
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs min-h-[44px] outline-none ${theme.inputBg}`}
                >
                  <option value="passport_selfie">
                    {lang === 'ru' ? 'Селфи с паспортом / ID-картой' : 'Pasport / ID-karta bilan selfi'}
                  </option>
                  <option value="shop_photo">
                    {lang === 'ru' ? 'Фото на фоне мастерской / магазина' : 'Ustaxona / do‘kon oldida foto'}
                  </option>
                  <option value="receipt">
                    {lang === 'ru' ? 'Чек последней оплаты тарифа' : 'Oxirgi tarif to‘lovi cheki'}
                  </option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmitIdentityRecovery}
              className={`w-full py-3 px-4 rounded-xl text-sm font-extrabold min-h-[48px] cursor-pointer ${theme.accentBtn}`}
            >
              {lang === 'ru'
                ? 'Отправить заявку на восстановление'
                : lang === 'uz_cyr'
                  ? 'Тиклаш сўровини юбориш'
                  : 'Tiklash so‘rovini yuborish'}
            </button>
          </div>
        </div>
      )}

      {/* ======================== MODAL: INTERNAL SETTINGS (SOZLAMALAR) DRAWER ======================== */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className={`w-full sm:max-w-xl rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 space-y-3.5 max-h-[92vh] overflow-y-auto ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 pb-1">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  aria-label="Back"
                  className={`h-10 w-10 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${theme.activePill}`}>
                  <Settings className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-extrabold truncate">
                    {lang === 'ru' ? 'Настройки' : lang === 'uz_cyr' ? 'Созламалар' : 'Sozlamalar'}
                  </h2>
                  <p className={`text-[11px] truncate ${theme.mutedText}`}>
                    {lang === 'ru'
                      ? 'Экран, звук, тарифы и безопасность аккаунта'
                      : lang === 'uz_cyr'
                        ? 'Экран, овоз, тарифлар ва аккаунт хавфсизлиги'
                        : 'Ekran, ovoz, tariflar va akkaunt xavfsizligi'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close"
                className={`h-10 w-10 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 1. Profil, ekran, til va ovozlar */}
            <section className={`rounded-2xl p-3.5 space-y-3 ${theme.cardBg}`}>
              <div>
                <label className="block text-xs font-bold mb-1">Bio</label>
                <input
                  type="text"
                  value={profileBio}
                  onChange={(e) => setProfileBio(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl text-xs min-h-[38px] outline-none ${theme.inputBg}`}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {(['light', 'solar', 'dark'] as ScreenMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setScreenMode(mode)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold min-h-[34px] cursor-pointer inline-flex items-center gap-1 ${
                        screenMode === mode ? theme.activePill : theme.inactivePill
                      }`}
                    >
                      {mode === 'light' && <Sun className="h-3.5 w-3.5" />}
                      {mode === 'solar' && <Contrast className="h-3.5 w-3.5" />}
                      {mode === 'dark' && <Moon className="h-3.5 w-3.5" />}
                      <span>{UI_TEXT.screenModes[mode][lang]}</span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSettingsOpen(false);
                    setHasPickedLang(false);
                  }}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold min-h-[34px] cursor-pointer inline-flex items-center gap-1.5 ${theme.secondaryBtn}`}
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{lang === 'ru' ? 'Язык' : lang === 'uz_cyr' ? 'Тил' : 'Til'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={toggleSoundEnabled}
                className={`w-full rounded-xl px-3 py-2 text-xs flex items-center justify-between cursor-pointer transition-colors ${theme.subtleBg}`}
              >
                <span className="inline-flex items-center gap-2 font-bold">
                  {soundEnabled ? (
                    <Volume2 className={`h-4 w-4 ${theme.accentText}`} />
                  ) : (
                    <VolumeX className="h-4 w-4 opacity-60" />
                  )}
                  <span>
                    {lang === 'ru'
                      ? 'Звуки интерфейса (подписка, лайк, чат)'
                      : lang === 'uz_cyr'
                        ? 'Овозларни ёқиш / ўчириш'
                        : 'Ovozlarni yoqish / o‘chirish'}
                  </span>
                </span>
                <span className={`px-2.5 py-0.5 rounded-md font-extrabold ${soundEnabled ? theme.activePill : theme.inactivePill}`}>
                  {soundEnabled ? 'ON' : 'OFF'}
                </span>
              </button>
            </section>

            {/* 2. Tariflar, promokod va to‘lov (Compact) */}
            <section className={`rounded-2xl p-3.5 space-y-2.5 ${theme.amberCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <TicketPercent className="h-4 w-4 text-[#D97706] dark:text-amber-300 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-extrabold truncate">
                      {lang === 'ru' ? 'Тарифы и MAHALLA24' : 'Tariflar va MAHALLA24'}
                    </h3>
                    <p className={`text-[11px] truncate ${theme.mutedText}`}>
                      {activeSubscription && activeSubscription.expiresAt > nowTick
                        ? `${PLAN_CATALOG[activeSubscription.plan].label[lang]} · ${formatRemainingCountdown(activeSubscription.expiresAt, nowTick, lang)}`
                        : lang === 'ru'
                          ? '-24% по промокоду MAHALLA24'
                          : 'MAHALLA24 promokodi bilan -24% chegirma'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSettingsOpen(false);
                      openPaymentDrawer('donate');
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold min-h-[34px] cursor-pointer inline-flex items-center gap-1 ${theme.secondaryBtn}`}
                  >
                    <QrCode className="h-3.5 w-3.5" />
                    <span>{lang === 'ru' ? 'Click / QR' : 'To‘lov'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSettingsOpen(false);
                      setPlansModalOpen(true);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold min-h-[34px] cursor-pointer inline-flex items-center gap-1 ${theme.accentBtn}`}
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    <span>{lang === 'ru' ? 'Тарифы' : 'Tariflar'}</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={promoCodeInput}
                  onChange={(e) => setPromoCodeInput(e.target.value)}
                  placeholder="MAHALLA24"
                  className={`flex-1 px-3 py-1.5 rounded-xl text-xs font-mono-num uppercase min-h-[36px] outline-none ${theme.inputBg}`}
                />
                <button
                  type="button"
                  onClick={() => handleApplyPromoCode()}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold min-h-[36px] cursor-pointer ${theme.accentBtn}`}
                >
                  {promoApplied ? '✓ -24%' : lang === 'ru' ? 'Применить' : 'Qo‘llash'}
                </button>
              </div>
            </section>

            {/* 3. Unified "Akkaunt xavfsizligi" (1-Tap Expand / Collapse Toggle + Clean Switches) */}
            <section className={`rounded-2xl p-3.5 space-y-3 transition-all ${theme.cardBg}`}>
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playSound('pop');
                    setSecurityExpanded((v) => !v);
                  }}
                  aria-expanded={securityExpanded}
                  className="flex-1 flex items-center justify-between gap-2 text-left cursor-pointer min-h-[38px]"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className={`h-4 w-4 shrink-0 ${theme.accentText}`} />
                    <span className="min-w-0">
                      <span className="block text-sm font-extrabold truncate">
                        {lang === 'ru'
                          ? 'Безопасность аккаунта'
                          : lang === 'uz_cyr'
                            ? 'Аккаунт хавфсизлиги'
                            : 'Akkaunt xavfsizligi'}
                      </span>
                      <span className={`block text-[11px] truncate ${theme.mutedText}`}>
                        {`PIN: ${secretPinEnabled ? 'ON' : 'OFF'} · 2FA: ${twoFactorEnabled ? 'ON' : 'OFF'} · ${
                          vaultFreezeMode
                            ? lang === 'ru'
                              ? 'Заморожен'
                              : 'Muzlatilgan'
                            : lang === 'ru'
                              ? 'Активен'
                              : 'Faol'
                        }`}
                      </span>
                    </span>
                  </span>
                  <span className={`px-2 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 shrink-0 ${theme.secondaryBtn}`}>
                    <span>{securityExpanded ? (lang === 'ru' ? 'Свернуть' : 'Yig‘ish') : (lang === 'ru' ? 'Открыть' : 'Ochish')}</span>
                    {securityExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </span>
                </button>
                {renderInfoBtn('vault')}
              </div>

              {securityExpanded && (
                secretPinEnabled && !pinSessionUnlocked ? (
                  <div className={`rounded-xl p-4 space-y-3 text-center ${theme.subtleBg}`}>
                    <div className="mx-auto h-10 w-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                      <Lock className="h-5 w-5" />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-sm font-extrabold">
                        {lang === 'ru' ? 'Введите секретный PIN' : 'Maxfiy PIN kodni kiriting'}
                      </h4>
                      <p className={`text-[11px] ${theme.mutedText}`}>
                        {lang === 'ru'
                          ? 'Для изменения настроек защиты введите 4–6 значный PIN (по умолчанию 2407).'
                          : 'Himoya sozlamalari uchun 4–6 xonali PIN (boshlang‘ich 2407) kiriting.'}
                      </p>
                    </div>
                    <div className="max-w-xs mx-auto space-y-2">
                      <input
                        type="password"
                        inputMode="numeric"
                        value={pinEntryInput}
                        onChange={(e) => setPinEntryInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleUnlockPin();
                        }}
                        placeholder="PIN (2407)"
                        className={`w-full px-3 py-2 rounded-xl text-center text-sm font-mono-num font-bold min-h-[40px] outline-none ${theme.inputBg}`}
                      />
                      <div className="grid grid-cols-5 gap-1">
                        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((digit) => (
                          <button
                            key={digit}
                            type="button"
                            onClick={() => setPinEntryInput((prev) => `${prev}${digit}`.slice(0, 6))}
                            className={`py-1.5 rounded-lg text-xs font-mono-num font-bold cursor-pointer ${theme.secondaryBtn}`}
                          >
                            {digit}
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setPinEntryInput('')}
                          className={`px-3 py-2 rounded-xl text-xs font-bold min-h-[38px] cursor-pointer ${theme.secondaryBtn}`}
                        >
                          {lang === 'ru' ? 'Сброс' : 'Tozalash'}
                        </button>
                        <button
                          type="button"
                          onClick={handleUnlockPin}
                          className={`flex-1 py-2 px-3 rounded-xl text-xs font-extrabold min-h-[38px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${theme.accentBtn}`}
                        >
                          <Unlock className="h-3.5 w-3.5" />
                          <span>{lang === 'ru' ? 'Открыть' : 'Ochish'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5 pt-1">
                    {/* Switch 1: Secret PIN Lock */}
                    <div className={`rounded-xl p-3 space-y-2 text-xs ${theme.subtleBg}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold inline-flex items-center gap-1.5">
                          <KeyRound className="h-3.5 w-3.5" />
                          <span>{lang === 'ru' ? 'Секретный PIN-замок' : 'Maxfiy PIN qulfi'}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setSecretPinEnabled((v) => !v);
                            playSound('pop');
                            showToast(
                              !secretPinEnabled
                                ? lang === 'ru'
                                  ? `PIN-замок включён (${secretPinCode})`
                                  : `PIN qulfi yoqildi (${secretPinCode})`
                                : lang === 'ru'
                                  ? 'PIN-замок отключён'
                                  : 'PIN qulfi o‘chirildi',
                            );
                          }}
                          className={`px-2.5 py-1 rounded-md font-extrabold cursor-pointer ${
                            secretPinEnabled ? theme.activePill : theme.inactivePill
                          }`}
                        >
                          {secretPinEnabled ? 'ON' : 'OFF'}
                        </button>
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="password"
                          inputMode="numeric"
                          maxLength={6}
                          value={newPinInput}
                          onChange={(e) => setNewPinInput(e.target.value.replace(/\D/g, ''))}
                          placeholder={lang === 'ru' ? 'Новый PIN (4–6 цифр)' : 'Yangi PIN (4–6 raqam)'}
                          className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-mono-num min-h-[36px] outline-none ${theme.inputBg}`}
                        />
                        <button
                          type="button"
                          onClick={handleSaveSecretPin}
                          className={`px-3 py-1.5 rounded-lg font-bold min-h-[36px] cursor-pointer ${theme.accentBtn}`}
                        >
                          {lang === 'ru' ? 'Сохранить' : 'Saqlash'}
                        </button>
                      </div>

                      {secretPinEnabled && (
                        <button
                          type="button"
                          onClick={() => {
                            setPinSessionUnlocked(false);
                            showToast(lang === 'ru' ? 'Раздел заблокирован' : 'Xavfsizlik bo‘limi qulflandi');
                          }}
                          className={`w-full py-1.5 px-3 rounded-lg font-bold min-h-[34px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${theme.secondaryBtn}`}
                        >
                          <Lock className="h-3.5 w-3.5" />
                          <span>{lang === 'ru' ? 'Заблокировать сейчас' : 'Hozir qulflash'}</span>
                        </button>
                      )}
                    </div>

                    {/* Switch 2: 2FA + Telegram */}
                    <div className={`rounded-xl p-3 space-y-2 text-xs ${theme.subtleBg}`}>
                      <button
                        type="button"
                        onClick={() => {
                          setTwoFactorEnabled((v) => !v);
                          playSound('pop');
                          showToast(!twoFactorEnabled ? '2FA ON (SMS + Telegram)' : '2FA OFF');
                        }}
                        className="w-full flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="font-bold inline-flex items-center gap-1.5">
                          <Shield className="h-3.5 w-3.5" />
                          <span>{lang === 'ru' ? '2FA (SMS + Telegram)' : '2-bosqichli himoya (SMS + Telegram)'}</span>
                        </span>
                        <span className={`px-2.5 py-1 rounded-md font-extrabold ${twoFactorEnabled ? theme.activePill : theme.inactivePill}`}>
                          {twoFactorEnabled ? 'ON' : 'OFF'}
                        </span>
                      </button>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={linkedTelegramHandle}
                          onChange={(e) => setLinkedTelegramHandle(e.target.value)}
                          className={`flex-1 px-3 py-1.5 rounded-lg text-xs min-h-[36px] outline-none ${theme.inputBg}`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setTelegramLinked((v) => !v);
                            playSound('pop');
                            showToast(
                              !telegramLinked
                                ? `Telegram bog‘landi: ${linkedTelegramHandle}`
                                : lang === 'ru'
                                  ? 'Telegram отвязан'
                                  : 'Telegram uzildi',
                            );
                          }}
                          className={`px-3 py-1.5 rounded-lg font-bold min-h-[36px] cursor-pointer ${
                            telegramLinked ? theme.activePill : theme.secondaryBtn
                          }`}
                        >
                          {telegramLinked ? (lang === 'ru' ? 'Привязан' : 'Bog‘langan') : (lang === 'ru' ? 'Привязать' : 'Bog‘lash')}
                        </button>
                      </div>
                    </div>

                    {/* Switch 3: Profile Freeze Mode */}
                    <button
                      type="button"
                      onClick={() => {
                        setVaultFreezeMode((v) => !v);
                        playSound('pop');
                        showToast(!vaultFreezeMode ? 'Muzlatish rejimi yoqildi' : 'Muzlatish rejimi o‘chirildi');
                      }}
                      className={`w-full rounded-xl p-3 text-xs flex items-center justify-between gap-2 cursor-pointer ${
                        vaultFreezeMode ? theme.warnBg : theme.subtleBg
                      }`}
                    >
                      <span className="font-bold inline-flex items-center gap-1.5">
                        <Snowflake className="h-3.5 w-3.5" />
                        <span>{lang === 'ru' ? 'Заморозка профиля (защита от правок)' : 'Profilni muzlatish (himoya rejimi)'}</span>
                      </span>
                      <span className={`px-2.5 py-1 rounded-md font-extrabold ${vaultFreezeMode ? theme.activePill : theme.inactivePill}`}>
                        {vaultFreezeMode ? 'ON' : 'OFF'}
                      </span>
                    </button>

                    {/* Trusted Contact, Business STIR & Lost SIM Recovery */}
                    <div className={`rounded-xl p-3 space-y-2 text-xs ${theme.subtleBg}`}>
                      <div className="flex items-center justify-between font-bold">
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5" />
                          <span>{lang === 'ru' ? 'Доверенный контакт и ИНН' : 'Ishonchli kontakt va STIR'}</span>
                        </span>
                        {renderInfoBtn('trustedcontact')}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={trustedContactName}
                          onChange={(e) => setTrustedContactName(e.target.value)}
                          placeholder={lang === 'ru' ? 'Имя контакта' : 'Kontakt ismi'}
                          className={`px-3 py-1.5 rounded-lg text-xs min-h-[36px] outline-none ${theme.inputBg}`}
                        />
                        <input
                          type="tel"
                          value={trustedContactPhone}
                          onChange={(e) => setTrustedContactPhone(e.target.value)}
                          placeholder="+998 90 ..."
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono-num min-h-[36px] outline-none ${theme.inputBg}`}
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={vaultCoOwnerName}
                          onChange={(e) => setVaultCoOwnerName(e.target.value)}
                          placeholder={lang === 'ru' ? '2-й управляющий' : '2-boshqaruvchi'}
                          className={`px-3 py-1.5 rounded-lg text-xs min-h-[36px] outline-none ${theme.inputBg}`}
                        />
                        <input
                          type="text"
                          value={vaultTinInput}
                          onChange={(e) => setVaultTinInput(e.target.value)}
                          placeholder="STIR / INN"
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono-num min-h-[36px] outline-none ${theme.inputBg}`}
                        />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => showToast(`Saqlandi: ${trustedContactName}`)}
                          className={`flex-1 py-1.5 px-3 rounded-lg font-bold min-h-[36px] cursor-pointer ${theme.secondaryBtn}`}
                        >
                          {lang === 'ru' ? 'Сохранить' : 'Saqlash'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSettingsOpen(false);
                            setIdentityModalOpen(true);
                          }}
                          className={`flex-1 py-1.5 px-3 rounded-lg font-bold min-h-[36px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${theme.accentBtn}`}
                        >
                          <FileCheck2 className="h-3.5 w-3.5" />
                          <span>{lang === 'ru' ? 'Восстановить SIM' : 'SIM tiklash'}</span>
                        </button>
                      </div>
                      {identityRequests.length > 0 && (
                        <div className={`rounded-lg p-2 text-[11px] font-bold ${theme.cardBg}`}>
                          #{identityRequests[0].id} · {identityRequests[0].oldPhone} → {identityRequests[0].newPhone}
                        </div>
                      )}
                    </div>
                  </div>
                )
              )}
            </section>

            {/* 4. Qurilma xotirasi va 24/7 Yordam (Compact) */}
            <section className={`rounded-2xl p-3.5 space-y-2.5 ${theme.cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <HardDrive className={`h-4 w-4 ${theme.accentText}`} />
                  <span className="font-extrabold">
                    {lang === 'ru' ? 'Память и кэш:' : 'Qurilma keshi:'}
                  </span>
                  <span className="font-mono-num font-bold opacity-80">
                    ~{formatBytesHuman(storageMetrics.localBytes + storageMetrics.idbBytes)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => void handleClearDeviceCache()}
                    className={`px-2.5 py-1.5 rounded-xl font-bold min-h-[34px] cursor-pointer inline-flex items-center gap-1 ${theme.secondaryBtn}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{lang === 'ru' ? 'Очистить' : 'Tozalash'}</span>
                  </button>
                  {!isStandaloneApp && (
                    <button
                      type="button"
                      onClick={() => {
                        setSettingsOpen(false);
                        void handleTriggerPwaInstall();
                      }}
                      className={`px-2.5 py-1.5 rounded-xl font-bold min-h-[34px] cursor-pointer inline-flex items-center gap-1 ${theme.accentBtn}`}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{lang === 'ru' ? 'Установить' : 'O‘rnatish'}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="pt-2 border-t border-stone-200/70 dark:border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setSupportExpanded((v) => !v)}
                  className="w-full flex items-center justify-between gap-2 text-xs font-extrabold cursor-pointer min-h-[34px]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Headphones className={`h-4 w-4 ${theme.accentText}`} />
                    <span>{lang === 'ru' ? 'Поддержка 24/7' : '24/7 Qo‘llab-quvvatlash'}</span>
                  </span>
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold inline-flex items-center gap-1 ${theme.secondaryBtn}`}>
                    <span>{supportTickets.length}</span>
                    {supportExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </span>
                </button>

                {supportExpanded && (
                  <div className="space-y-2.5 pt-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {([
                        { id: 'recovery', uz_lat: 'Profil tiklash', uz_cyr: 'Профил тиклаш', ru: 'Восстановление' },
                        { id: 'complaint', uz_lat: 'Shikoyat', uz_cyr: 'Шикоят', ru: 'Жалоба' },
                        { id: 'billing', uz_lat: 'To‘lov', uz_cyr: 'Тўлов', ru: 'Оплата' },
                        { id: 'tech', uz_lat: 'Texnik yordam', uz_cyr: 'Техник ёрдам', ru: 'Техподдержка' },
                      ] as const).map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setSupportCategory(cat.id)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold min-h-[30px] cursor-pointer ${
                            supportCategory === cat.id ? theme.activePill : theme.inactivePill
                          }`}
                        >
                          {cat[lang]}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={supportSubject}
                      onChange={(e) => setSupportSubject(e.target.value)}
                      placeholder={lang === 'ru' ? 'Тема обращения *' : 'Murojaat mavzusi *'}
                      className={`w-full px-3 py-2 rounded-xl text-xs min-h-[36px] outline-none ${theme.inputBg}`}
                    />
                    <textarea
                      rows={2}
                      value={supportMessage}
                      onChange={(e) => setSupportMessage(e.target.value)}
                      placeholder={lang === 'ru' ? 'Опишите вопрос...' : 'Savol yoki muammoni yozing...'}
                      className={`w-full px-3 py-2 rounded-xl text-xs outline-none ${theme.inputBg}`}
                    />
                    <button
                      type="button"
                      onClick={handleSubmitSupportTicket}
                      className={`w-full py-2 px-4 rounded-xl text-xs font-extrabold min-h-[38px] cursor-pointer inline-flex items-center justify-center gap-2 ${theme.accentBtn}`}
                    >
                      <LifeBuoy className="h-4 w-4" />
                      <span>{lang === 'ru' ? 'Отправить' : 'Yuborish'}</span>
                    </button>
                    {supportTickets.slice(0, 3).map((t) => (
                      <div key={t.id} className={`rounded-xl p-2.5 space-y-1 text-xs ${theme.subtleBg}`}>
                        <div className="flex items-center justify-between font-bold">
                          <span>#{t.id} · {t.subject}</span>
                          <span className="text-[10px] opacity-75">{t.status === 'answered' ? 'Javob berildi' : 'Qabul qilindi'}</span>
                        </div>
                        <p className={theme.mutedText}>{t.message}</p>
                        {t.reply && <div className={`rounded-lg p-2 font-semibold ${theme.cardBg}`}>{t.reply}</div>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* ======================== MODAL: ROLE UPGRADE & VERIFICATION (4 TIERS) ======================== */}
      {roleUpgradeOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setRoleUpgradeOpen(false)}
        >
          <div
            className={`w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => (roleUpgradeStep === 2 ? setRoleUpgradeStep(1) : setRoleUpgradeOpen(false))}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-extrabold leading-snug">
                    {lang === 'ru'
                      ? 'Переход на Продавца и Бизнес'
                      : lang === 'uz_cyr'
                        ? 'Сотувчи / Бизнесга ўтиш'
                        : 'Sotuvchi / Biznesga o‘tish'}
                  </h2>
                  <p className={`text-xs ${theme.mutedText}`}>
                    {roleUpgradeStep === 1
                      ? lang === 'ru'
                        ? 'Шаг 1 из 2: Уровень аккаунта и направления работы'
                        : lang === 'uz_cyr'
                          ? '1-қадам / 2: Мақом ва фаолият йўналишларини танланг'
                          : '1-qadam / 2: Maqom va yo‘nalishingizni tanlang'
                      : lang === 'ru'
                        ? 'Шаг 2 из 2: Защита бренда и проверка'
                        : '2-qadam / 2: Tasdiqlovchi ma’lumot va himoya'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRoleUpgradeOpen(false)}
                aria-label="Close"
                className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {roleUpgradeStep === 1 ? (
              <div className="space-y-3">
                {(['ordinary', 'seller', 'dealer', 'brand'] as ProfileTier[]).map((tierKey, idx) => {
                  const meta = PROFILE_TIER_META[tierKey];
                  const selected = roleUpgradeTarget === tierKey;
                  return (
                    <button
                      key={tierKey}
                      type="button"
                      onClick={() => setRoleUpgradeTarget(tierKey)}
                      className={`w-full rounded-2xl p-3.5 text-left transition-all cursor-pointer flex items-start justify-between gap-3 ${
                        selected ? 'ring-2 ring-[#1D4ED8] bg-blue-50/70 dark:bg-blue-950/30' : theme.subtleBg
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${meta.colorClass}`}>
                            {idx + 1}. {meta.label[lang]}
                          </span>
                          {profileTier === tierKey && (
                            <span className="text-[10px] font-extrabold text-[#059669] dark:text-emerald-400">
                              ✓ {lang === 'ru' ? 'Текущий' : 'Hozirgi'}
                            </span>
                          )}
                        </div>
                        <p className={`text-xs leading-relaxed ${theme.mutedText}`}>{meta.desc[lang]}</p>
                      </div>
                      <span
                        className={`h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 ${
                          selected ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white' : 'border-stone-400'
                        }`}
                      >
                        {selected && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}

                {roleUpgradeTarget !== 'ordinary' && (
                  <div className={`rounded-2xl p-3.5 space-y-2 ${theme.subtleBg}`}>
                    <div className="text-xs font-extrabold">
                      {lang === 'ru'
                        ? 'В каких направлениях вы работаете? (выберите 1 или несколько)'
                        : lang === 'uz_cyr'
                          ? 'Қандай йўналишда ишлайсиз? (1 ёки бир нечтасини танланг)'
                          : 'Qanday yo‘nalishda ishlaysiz? (1 yoki bir nechtasini tanlang)'}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {BUSINESS_ROLE_ORDER.map((role) => {
                        const active = userBusinessRoles.includes(role);
                        const meta = ROLE_META[role];
                        const RoleIcon = meta.Icon;
                        return (
                          <button
                            key={`up-role-${role}`}
                            type="button"
                            onClick={() =>
                              setUserBusinessRoles((prev) =>
                                prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role],
                              )
                            }
                            className={`px-3 py-2 rounded-xl text-xs font-semibold min-h-[38px] cursor-pointer inline-flex items-center justify-between gap-2 border transition-all text-left ${
                              active ? meta.activeClass : theme.inactivePill
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5 min-w-0">
                              <RoleIcon className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-white' : meta.iconColor}`} />
                              <span className="truncate">{ROLE_LABELS[role][lang]}</span>
                            </span>
                            {active && <Check className="h-3.5 w-3.5 text-white shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (roleUpgradeTarget === 'ordinary') {
                      handleSubmitRoleUpgrade();
                    } else {
                      if (userBusinessRoles.length === 0) {
                        showToast(
                          lang === 'ru'
                            ? 'Выберите хотя бы одно направление деятельности'
                            : 'Kamida bitta faoliyat yo‘nalishini tanlang',
                        );
                        return;
                      }
                      setRoleUpgradeStep(2);
                    }
                  }}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-extrabold min-h-[48px] cursor-pointer ${theme.accentBtn}`}
                >
                  {roleUpgradeTarget === 'ordinary'
                    ? lang === 'ru'
                      ? 'Оставить «Обычный»'
                      : '«Oddiy» maqomini saqlash'
                    : lang === 'ru'
                      ? 'Продолжить оформление →'
                      : 'Tasdiqlash bosqichiga o‘tish →'}
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                <div className={`rounded-2xl p-3 flex items-center justify-between gap-2 ${theme.subtleBg}`}>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${PROFILE_TIER_META[roleUpgradeTarget].colorClass}`}>
                    {PROFILE_TIER_META[roleUpgradeTarget].label[lang]}
                  </span>
                  {renderInfoBtn('brandprotect')}
                </div>

                {/* Selected Business Roles Recap + Quick Toggle */}
                <div className={`rounded-2xl p-3 space-y-1.5 ${theme.subtleBg}`}>
                  <div className="text-[11px] font-bold">
                    {lang === 'ru' ? 'Ваши бизнес-направления:' : 'Tanlangan yo‘nalishlaringiz:'}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {BUSINESS_ROLE_ORDER.map((role) => {
                      const active = userBusinessRoles.includes(role);
                      const meta = ROLE_META[role];
                      const RoleIcon = meta.Icon;
                      return (
                        <button
                          key={`s2-role-${role}`}
                          type="button"
                          onClick={() =>
                            setUserBusinessRoles((prev) =>
                              prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role],
                            )
                          }
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold min-h-[32px] cursor-pointer inline-flex items-center gap-1 border transition-all ${
                            active ? meta.activeClass : theme.inactivePill
                          }`}
                        >
                          <RoleIcon className={`h-3 w-3 ${active ? 'text-white' : meta.iconColor}`} />
                          <span>{ROLE_LABELS[role][lang]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {roleUpgradeTarget === 'seller' && (
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold block">
                        {lang === 'ru'
                          ? '1. Фото магазина или мастерской *'
                          : lang === 'uz_cyr'
                            ? '1. Дўкон ёки устахона расми *'
                            : '1. Do‘kon yoki ustaxona rasmi (haqiqiy isbot) *'}
                      </label>
                      <label
                        className={`w-full py-3 px-4 rounded-xl text-xs font-bold min-h-[48px] cursor-pointer flex items-center justify-center gap-2 ${theme.secondaryBtn}`}
                      >
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleUpgradeShopPhoto}
                          className="hidden"
                        />
                        <Camera className="h-4 w-4" />
                        <span>
                          {upgradeShopPhotoUrl
                            ? lang === 'ru'
                              ? 'Фото загружено ✓ (сменить)'
                              : 'Rasm yuklandi ✓ (almashtirish)'
                            : lang === 'ru'
                              ? 'Выбрать фото с устройства'
                              : 'Qurilmadan rasm tanlash'}
                        </span>
                      </label>
                      {upgradeShopPhotoUrl && (
                        <div className="relative">
                          <img
                            src={upgradeShopPhotoUrl}
                            alt="Shop proof"
                            className="w-full h-32 object-cover rounded-2xl border border-emerald-400/50"
                          />
                          {getOptimizedImageBadge(upgradeShopPhotoUrl) && (
                            <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md text-[10px] font-bold font-mono-num bg-black/75 text-emerald-300 backdrop-blur-xs">
                              {getOptimizedImageBadge(upgradeShopPhotoUrl)}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="space-y-1">
                        <label className="text-xs font-bold block">Telefon *</label>
                        <input
                          type="text"
                          value={profileContactPhone}
                          onChange={(e) => setProfileContactPhone(e.target.value)}
                          className={`w-full px-3 py-2 rounded-xl text-xs font-mono-num min-h-[40px] outline-none ${theme.inputBg}`}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold block">Telegram</label>
                        <input
                          type="text"
                          value={profileContactTelegram}
                          onChange={(e) => setProfileContactTelegram(e.target.value)}
                          className={`w-full px-3 py-2 rounded-xl text-xs min-h-[40px] outline-none ${theme.inputBg}`}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {roleUpgradeTarget === 'dealer' && (
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold block">
                        {lang === 'ru'
                          ? 'Название родительского бренда *'
                          : 'Asosiy Brend nomi *'}
                      </label>
                      <input
                        type="text"
                        value={upgradeBrandName}
                        onChange={(e) => setUpgradeBrandName(e.target.value)}
                        placeholder="Masalan: Artel, Akfa, Imzo yoki Andijon Atlas"
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold block">
                        {lang === 'ru'
                          ? 'Код одобрения бренда или номер договора *'
                          : 'Brend tasdiq kodi yoki dilerlik shartnomasi *'}
                      </label>
                      <input
                        type="text"
                        value={upgradeDealerCode}
                        onChange={(e) => setUpgradeDealerCode(e.target.value)}
                        placeholder="Masalan: DLR-2026-ANDIJON"
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono-num min-h-[44px] outline-none ${theme.inputBg}`}
                      />
                    </div>
                    <label
                      className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold min-h-[42px] cursor-pointer flex items-center justify-center gap-2 ${theme.secondaryBtn}`}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleUpgradeShopPhoto}
                        className="hidden"
                      />
                      <FileCheck2 className="h-4 w-4" />
                      <span>
                        {upgradeShopPhotoUrl
                          ? lang === 'ru'
                            ? 'Документ прикреплён ✓'
                            : 'Hujjat rasmi biriktirildi ✓'
                          : lang === 'ru'
                            ? 'Или прикрепить фото сертификата дилера'
                            : 'Yoki dilerlik sertifikati rasmini yuklash'}
                      </span>
                    </label>
                  </div>
                )}

                {roleUpgradeTarget === 'brand' && (
                  <div className="space-y-3">
                    <div className={`rounded-2xl p-3 text-xs leading-relaxed ${theme.warnBg}`}>
                      {lang === 'ru'
                        ? 'Для защиты брендов без ИНН (9 цифр) занятие защищённого имени запрещено. После проверки включится «Бизнес-сейф».'
                        : lang === 'uz_cyr'
                          ? 'Номларни ҳимоялаш учун 9 хонали СТИР ёки гувоҳнома талаб қилинади. Тасдиқлангач «Бизнес Сейфи» ёқилади.'
                          : 'Brend nomlarini egallab olishdan himoya qilish uchun 9 xonali STIR (INN) yoki guvohnoma majburiy. Tasdiqlangach Biznes Seyfi himoyasi ulanadi.'}
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold block">
                        {lang === 'ru' ? 'Официальное название бренда' : 'Rasmiy Brend / Jamoa nomi'}
                      </label>
                      <input
                        type="text"
                        value={upgradeBrandName}
                        onChange={(e) => setUpgradeBrandName(e.target.value)}
                        placeholder="Masalan: Andijon Atlas Markazi"
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold block">
                        {lang === 'ru' ? 'ИНН / STIR (9 цифр) или свидетельство *' : 'STIR / INN raqami (9 ta raqam) *'}
                      </label>
                      <input
                        type="text"
                        value={upgradeTinNumber}
                        onChange={(e) => setUpgradeTinNumber(e.target.value)}
                        placeholder="305412899"
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono-num min-h-[44px] outline-none ${theme.inputBg}`}
                      />
                    </div>
                    <div className={`rounded-xl p-3 text-xs flex items-center justify-between gap-2 ${theme.subtleBg}`}>
                      <span className="flex items-center gap-2 font-bold">
                        <Shield className={`h-4 w-4 ${theme.accentText}`} />
                        <span>{lang === 'ru' ? 'Защита аккаунта (PIN + 2FA)' : 'Akkaunt xavfsizligi (PIN + 2FA)'}</span>
                      </span>
                      <span className="text-[11px] font-extrabold text-[#059669] dark:text-emerald-400">
                        {lang === 'ru' ? 'Активно' : 'Faol himoya'}
                      </span>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleSubmitRoleUpgrade}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-extrabold min-h-[48px] cursor-pointer ${theme.accentBtn}`}
                >
                  {lang === 'ru' ? 'Подтвердить статус' : lang === 'uz_cyr' ? 'Мақомни тасдиқлаш' : 'Maqomni tasdiqlash'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================== MODAL: EDIT PROFILE BIO & UNIQUE @USERNAME ======================== */}
      {editProfileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setEditProfileOpen(false)}
        >
          <div
            className={`w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setEditProfileOpen(false)}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <h2 className="text-base sm:text-lg font-extrabold">
                  {lang === 'ru' ? 'Редактировать профиль' : lang === 'uz_cyr' ? 'Профилни таҳрирлаш' : 'Profilni tahrirlash'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditProfileOpen(false)}
                aria-label="Close"
                className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-bold block">
                  {lang === 'ru' ? 'Имя или название *' : 'Ism yoki profil nomi *'}
                </label>
                <input
                  type="text"
                  value={editNameInput}
                  onChange={(e) => setEditNameInput(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                />
                {findProtectedBrandMatch(editNameInput) && profileTier !== 'brand' && (
                  <p className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                    {lang === 'ru'
                      ? 'Это имя защищено. Для него нужен статус «Основной бренд».'
                      : 'Bu nom himoyalangan brendlar ro‘yxatida. Avval Asosiy Brend tasdig‘idan o‘ting.'}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold block">
                  {lang === 'ru' ? 'Уникальный @username *' : 'Yagona @username *'}
                </label>
                <div className="relative">
                  <span className={`absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold ${theme.mutedText}`}>@</span>
                  <input
                    type="text"
                    value={editUsernameInput}
                    onChange={(e) => setEditUsernameInput(e.target.value)}
                    className={`w-full pl-8 pr-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                  />
                </div>
                {isUsernameTaken(editUsernameInput, profileUsername) && (
                  <p className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                    {lang === 'ru' ? 'Этот @username уже занят!' : 'Bu @username band qilingan! Boshqa nom tanlang.'}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold block">Bio / Tavsif</label>
                <textarea
                  rows={2}
                  value={editBioInput}
                  onChange={(e) => setEditBioInput(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm outline-none ${theme.inputBg}`}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold block">
                  {lang === 'ru' ? 'Вилоят / Республика' : lang === 'uz_cyr' ? 'Вилоят / Республика' : 'Viloyat / Respublika'}
                </label>
                <select
                  value={editRegionInput}
                  onChange={(e) => setEditRegionInput(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                >
                  {UZBEKISTAN_REGIONS.map((reg) => (
                    <option key={reg.id} value={reg.id}>
                      {reg.label[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold block">
                  {lang === 'ru' ? 'Район и махалля' : 'Tuman / Mahalla'}
                </label>
                <input
                  type="text"
                  value={editDistrictInput}
                  onChange={(e) => setEditDistrictInput(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold block">
                  {lang === 'ru' ? 'Статус работы' : 'Ish holati'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEditStatusInput('available')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold min-h-[42px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                      editStatusInput === 'available' ? theme.activePill : theme.inactivePill
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-[#059669]" />
                    <span>{lang === 'ru' ? 'Принимаю заказы' : 'Hozir buyurtma olaman'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditStatusInput('busy')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold min-h-[42px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                      editStatusInput === 'busy' ? theme.activePill : theme.inactivePill
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <span>{lang === 'ru' ? 'Занят' : 'Bandman'}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-xs font-bold block">Telefon</label>
                  <input
                    type="text"
                    value={editPhoneInput}
                    onChange={(e) => setEditPhoneInput(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl text-xs font-mono-num min-h-[40px] outline-none ${theme.inputBg}`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold block">Telegram</label>
                  <input
                    type="text"
                    value={editTelegramInput}
                    onChange={(e) => setEditTelegramInput(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl text-xs min-h-[40px] outline-none ${theme.inputBg}`}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSaveProfileEdit}
              className={`w-full py-3 px-4 rounded-xl text-sm font-extrabold min-h-[48px] cursor-pointer ${theme.accentBtn}`}
            >
              {lang === 'ru' ? 'Сохранить изменения' : lang === 'uz_cyr' ? 'Сақлаш' : 'O‘zgarishlarni saqlash'}
            </button>
          </div>
        </div>
      )}

      {/* ======================== MODAL: FULL POST MANAGEMENT & ANALYTICS ("Boshqarish va Tahlil") ======================== */}
      {editingListing && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setEditingListing(null)}
        >
          <div
            className={`w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setEditingListing(null)}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-extrabold truncate">
                    {lang === 'ru'
                      ? 'Управление и аналитика'
                      : lang === 'uz_cyr'
                        ? 'Бошқариш ва Таҳлил'
                        : 'Boshqarish va Tahlil'}
                  </h2>
                  <p className={`text-xs truncate ${theme.mutedText}`}>{editingListing.name[lang]}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingListing(null)}
                aria-label="Close"
                className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Sub-Tabs: Tahrirlash vs Tahlil */}
            <div className={`grid grid-cols-2 gap-1.5 p-1 rounded-2xl ${theme.subtleBg}`}>
              <button
                type="button"
                onClick={() => setManageModalTab('edit')}
                className={`py-2 px-3 rounded-xl text-xs font-extrabold min-h-[40px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                  manageModalTab === 'edit' ? theme.activePill : 'opacity-75 hover:opacity-100'
                }`}
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>{lang === 'ru' ? 'Редактировать' : lang === 'uz_cyr' ? 'Таҳрирлаш' : 'Tahrirlash'}</span>
              </button>
              <button
                type="button"
                onClick={() => setManageModalTab('analytics')}
                className={`py-2 px-3 rounded-xl text-xs font-extrabold min-h-[40px] cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                  manageModalTab === 'analytics' ? theme.activePill : 'opacity-75 hover:opacity-100'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" />
                <span>{lang === 'ru' ? 'Аналитика поста' : lang === 'uz_cyr' ? 'Таҳлил' : 'Post Tahlili'}</span>
              </button>
            </div>

            {manageModalTab === 'edit' ? (
              <div className="space-y-3.5">
                {/* Multi-Photo Manager */}
                <div className={`rounded-2xl p-3 space-y-2.5 ${theme.subtleBg}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold">
                      {lang === 'ru'
                        ? `Фотографии (${editListingPhotos.length}/6)`
                        : lang === 'uz_cyr'
                          ? `Расмлар (${editListingPhotos.length}/6)`
                          : `Rasmlar (${editListingPhotos.length}/6)`}
                    </span>
                    <label
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer inline-flex items-center gap-1 ${
                        editListingPhotos.length >= 6 ? 'opacity-50 pointer-events-none ' : ''
                      }${theme.secondaryBtn}`}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        disabled={editListingPhotos.length >= 6}
                        onChange={handleEditPhotosUpload}
                        className="hidden"
                      />
                      <ImagePlus className="h-3.5 w-3.5" />
                      <span>{lang === 'ru' ? '+ Добавить' : '+ Rasm qo‘shish'}</span>
                    </label>
                  </div>

                  {editListingPhotos.length > 0 && (
                    <div className="grid grid-cols-3 gap-2">
                      {editListingPhotos.map((src, idx) => {
                        const sizeBadge = getOptimizedImageBadge(src);
                        return (
                          <div key={`ed-ph-${idx}`} className={`rounded-xl overflow-hidden flex flex-col ${theme.cardBg}`}>
                            <div className="relative aspect-square bg-slate-900/10">
                              {src.startsWith('svg:') || src.startsWith('blob:') ? (
                                <div className="w-full h-full flex items-center justify-center text-[10px] font-bold">
                                  {src.startsWith('svg:') ? src : 'Rasm'}
                                </div>
                              ) : (
                                <img
                                  src={src}
                                  alt={`Edit ${idx + 1}`}
                                  onError={() =>
                                    setEditListingPhotos((prev) =>
                                      prev.map((p, pIdx) => (pIdx === idx ? 'svg:elektronika' : p)),
                                    )
                                  }
                                  className="w-full h-full object-cover"
                                />
                              )}
                              {idx === 0 && (
                                <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-[#059669] text-white">
                                  {lang === 'ru' ? 'Главн.' : 'Asosiy'}
                                </span>
                              )}
                              {sizeBadge && (
                                <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md text-[8px] font-bold font-mono-num bg-black/75 text-emerald-300 backdrop-blur-xs">
                                  {sizeBadge}
                                </span>
                              )}
                            </div>
                          <div className="p-1.5 flex items-center gap-1">
                            {idx > 0 && (
                              <button
                                type="button"
                                onClick={() => handleSetMainEditPhoto(idx)}
                                className={`flex-1 py-1 rounded-md text-[9px] font-bold cursor-pointer ${theme.secondaryBtn}`}
                              >
                                ★
                              </button>
                            )}
                            <label className={`flex-1 py-1 rounded-md text-[9px] font-bold text-center cursor-pointer ${theme.secondaryBtn}`}>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleReplaceEditPhoto(idx, e)}
                                className="hidden"
                              />
                              ↻
                            </label>
                            <button
                              type="button"
                              onClick={() => handleDeleteEditPhoto(idx)}
                              aria-label="Delete photo"
                              className={`py-1 px-1.5 rounded-md text-[9px] font-bold text-rose-600 dark:text-rose-400 cursor-pointer ${theme.secondaryBtn}`}
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold block">
                    {lang === 'ru' ? 'Название *' : 'Sarlavha *'}
                  </label>
                  <input
                    type="text"
                    value={editListingTitle}
                    onChange={(e) => setEditListingTitle(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm min-h-[44px] outline-none ${theme.inputBg}`}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold block">
                    {lang === 'ru' ? 'Подробное описание / Специализация' : 'Batafsil tavsif'}
                  </label>
                  <textarea
                    rows={3}
                    value={editListingSpecialty}
                    onChange={(e) => setEditListingSpecialty(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm outline-none resize-y ${theme.inputBg}`}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold block">
                    {lang === 'ru' ? `Цена (${currency})` : `Narxi (${currency})`}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={editListingPrice}
                    onChange={(e) => setEditListingPrice(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono-num min-h-[44px] outline-none ${theme.inputBg}`}
                  />
                  {(() => {
                    const parsed = parseFloat(editListingPrice) || 0;
                    const candidateUzs = currency === 'USD' ? Math.round(parsed * USD_RATE) : Math.round(parsed);
                    const willDrop = candidateUzs > 0 && candidateUzs < editingListing.startingPrice;
                    return (
                      <p className={`text-[11px] font-semibold ${willDrop ? 'text-[#059669] dark:text-emerald-400' : theme.mutedText}`}>
                        {willDrop
                          ? lang === 'ru'
                            ? '✓ Отлично! Появится зелёная метка «Цена снижена».'
                            : '✓ Ajoyib! Kartochkada avtomatik yashil «Narx tushdi» belgisi chiqadi.'
                          : lang === 'ru'
                            ? 'Если снизить цену ниже прежней, появится зелёная метка «Цена снижена».'
                            : 'Narxni avvalgidan tushirsangiz, kartochkada avtomatik yashil «Narx tushdi» belgisi chiqadi.'}
                      </p>
                    );
                  })()}
                </div>

                {/* Status Toggle: Faol vs Sotildi / Band */}
                <div className="space-y-1.5">
                  <div className="text-xs font-bold">
                    {lang === 'ru' ? 'Статус объявления' : lang === 'uz_cyr' ? 'Эълон ҳолати' : 'E’lon holati'}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setEditListingSoldOut(false)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold min-h-[42px] cursor-pointer ${
                        !editListingSoldOut ? theme.activePill : theme.secondaryBtn
                      }`}
                    >
                      ✓ {lang === 'ru' ? 'Активно' : lang === 'uz_cyr' ? 'Фаол' : 'Faol'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditListingSoldOut(true)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold min-h-[42px] cursor-pointer ${
                        editListingSoldOut ? theme.activePill : theme.secondaryBtn
                      }`}
                    >
                      {lang === 'ru' ? 'Продано / Занято' : lang === 'uz_cyr' ? 'Сотилди / Банд' : 'Sotildi / Band'}
                    </button>
                  </div>
                </div>

                {/* Explicit 2-Step Delete Confirmation + Save */}
                {confirmDeleteId === editingListing.id ? (
                  <div className={`rounded-2xl p-3.5 space-y-2.5 border border-rose-500/40 bg-rose-500/10`}>
                    <div className="text-xs font-extrabold text-rose-600 dark:text-rose-400">
                      {lang === 'ru'
                        ? 'Точно удалить это объявление? Действие нельзя отменить.'
                        : lang === 'uz_cyr'
                          ? 'Бу эълонни ростдан ҳам ўчирмоқчимисиз?'
                          : 'Ushbu e’lonni rostdan ham o‘chirmoqchimisiz?'}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className={`py-2.5 rounded-xl text-xs font-bold min-h-[40px] cursor-pointer ${theme.secondaryBtn}`}
                      >
                        {lang === 'ru' ? 'Отмена' : 'Bekor qilish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteOwnListing(editingListing.id)}
                        className="py-2.5 rounded-xl text-xs font-extrabold min-h-[40px] bg-rose-600 text-white hover:bg-rose-700 cursor-pointer"
                      >
                        {lang === 'ru' ? 'Да, удалить' : 'Ha, o‘chirish'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(editingListing.id)}
                      className={`col-span-1 py-3 px-3 rounded-xl text-xs font-bold min-h-[48px] inline-flex items-center justify-center gap-1.5 text-rose-600 dark:text-rose-400 cursor-pointer ${theme.secondaryBtn}`}
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>{lang === 'ru' ? 'Удалить' : 'O‘chirish'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveListingEdit}
                      className={`col-span-2 py-3 px-4 rounded-xl text-sm font-extrabold min-h-[48px] cursor-pointer ${theme.accentBtn}`}
                    >
                      {lang === 'ru' ? 'Сохранить' : 'Saqlash'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Post Analytics ("Tahlil") View */
              (() => {
                const views = getListingViews(editingListing);
                const likes = getListingLikes(editingListing);
                const saves = getListingSavesCount(editingListing);
                const inquiries = getListingInquiries(editingListing);
                const engagementRate = views > 0 ? Math.min(100, Math.round(((likes + saves + inquiries) / views) * 100)) : 0;
                return (
                  <div className="space-y-4">
                    <div className={`rounded-2xl p-3.5 flex items-center gap-3 ${theme.subtleBg}`}>
                      <div className="h-14 w-14 rounded-xl overflow-hidden shrink-0">
                        {renderListingVisual(editingListing, 'w-full h-full object-cover', true)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-extrabold truncate">{editingListing.name[lang]}</div>
                        <div className={`text-xs font-mono-num mt-0.5 ${theme.accentText}`}>
                          {formatMoney(editingListing.startingPrice, currency, lang)}
                        </div>
                        <div className="mt-1">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${editingListing.isSoldOut ? 'bg-slate-800 text-white' : theme.emeraldBadge}`}>
                            {editingListing.isSoldOut
                              ? lang === 'ru'
                                ? 'Продано / Занято'
                                : 'Sotildi / Band'
                              : lang === 'ru'
                                ? 'Активно в каталоге'
                                : 'Faol'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className={`rounded-2xl p-4 space-y-1 ${theme.subtleBg}`}>
                        <div className={`text-xs font-bold flex items-center gap-1.5 ${theme.mutedText}`}>
                          <Eye className={`h-4 w-4 ${theme.accentText}`} />
                          <span>{lang === 'ru' ? 'Просмотры' : lang === 'uz_cyr' ? 'Кўришлар' : 'Ko‘rishlar'}</span>
                        </div>
                        <div className="text-2xl font-extrabold font-mono-num">{views}</div>
                      </div>

                      <div className={`rounded-2xl p-4 space-y-1 ${theme.subtleBg}`}>
                        <div className={`text-xs font-bold flex items-center gap-1.5 ${theme.mutedText}`}>
                          <Heart className="h-4 w-4 text-rose-500" />
                          <span>{lang === 'ru' ? 'Лайки' : lang === 'uz_cyr' ? 'Ёқтиришлар' : 'Layklar'}</span>
                        </div>
                        <div className="text-2xl font-extrabold font-mono-num text-rose-500">{likes}</div>
                      </div>

                      <div className={`rounded-2xl p-4 space-y-1 ${theme.subtleBg}`}>
                        <div className={`text-xs font-bold flex items-center gap-1.5 ${theme.mutedText}`}>
                          <Bookmark className="h-4 w-4 text-amber-500" />
                          <span>{lang === 'ru' ? 'Сохранения' : lang === 'uz_cyr' ? 'Сақланганлар' : 'Saqlanganlar'}</span>
                        </div>
                        <div className="text-2xl font-extrabold font-mono-num text-amber-500">{saves}</div>
                      </div>

                      <div className={`rounded-2xl p-4 space-y-1 ${theme.subtleBg}`}>
                        <div className={`text-xs font-bold flex items-center gap-1.5 ${theme.mutedText}`}>
                          <MessageCircle className="h-4 w-4 text-emerald-500" />
                          <span>{lang === 'ru' ? 'Обращения в чат' : lang === 'uz_cyr' ? 'Чат мурожаатлари' : 'Chat murojaatlari'}</span>
                        </div>
                        <div className="text-2xl font-extrabold font-mono-num text-emerald-600 dark:text-emerald-400">
                          {inquiries}
                        </div>
                      </div>
                    </div>

                    <div className={`rounded-2xl p-4 space-y-2 ${theme.subtleBg}`}>
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span>
                          {lang === 'ru'
                            ? 'Вовлечённость покупателей'
                            : lang === 'uz_cyr'
                              ? 'Харидорлар қизиқиши'
                              : 'Xaridorlar faolligi'}
                        </span>
                        <span className={`font-mono-num ${theme.accentText}`}>{engagementRate}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-stone-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#1D4ED8] to-emerald-500 transition-all duration-300"
                          style={{ width: `${Math.max(8, engagementRate)}%` }}
                        />
                      </div>
                      <p className={`text-[11px] ${theme.mutedText}`}>
                        {lang === 'ru'
                          ? 'Живые фото и точное описание увеличивают переходы в чат.'
                          : 'Ko‘proq jonli rasmlar va aniq tavsif chat murojaatlarini oshiradi.'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setManageModalTab('edit')}
                      className={`w-full py-3 rounded-xl text-xs font-extrabold min-h-[46px] cursor-pointer ${theme.accentBtn}`}
                    >
                      {lang === 'ru' ? 'Перейти к редактированию' : 'Tahrirlash bo‘limiga o‘tish'}
                    </button>
                  </div>
                );
              })()
            )}
          </div>
        </div>
      )}

      {/* ======================== MODAL: IMPERSONATION / BRAND PROTECTION REPORT ======================== */}
      {reportTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setReportTarget(null)}
        >
          <div
            className={`w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setReportTarget(null)}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0">
                  <h2 className="text-base font-extrabold leading-snug">
                    {lang === 'ru' ? 'Жалоба на подделку / клон' : 'Soxta profil / Nom himoyasi'}
                  </h2>
                  <p className={`text-xs truncate ${theme.mutedText}`}>
                    {reportTarget.name} {reportTarget.handle ? `(${reportTarget.handle})` : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setReportTarget(null)}
                aria-label="Close"
                className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {([
                { id: 'brand_squat', uz: 'Brend nomini egallagan', ru: 'Захват имени бренда' },
                { id: 'impersonation', uz: 'Shaxsiy nom / @username o‘g‘irligi', ru: 'Подделка под меня' },
                { id: 'fake_price', uz: 'Chalg‘ituvchi ma’lumot', ru: 'Неверные данные' },
              ] as const).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setReportReason(r.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold min-h-[36px] cursor-pointer ${
                    reportReason === r.id ? theme.activePill : theme.inactivePill
                  }`}
                >
                  {lang === 'ru' ? r.ru : r.uz}
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={reportDetail}
              onChange={(e) => setReportDetail(e.target.value)}
              placeholder={
                lang === 'ru'
                  ? 'Укажите, почему профиль принадлежит вам (STIR, ссылка или телефон)...'
                  : 'Asosiy dalilni yozing (masalan, asl do‘kon manzili, STIR yoki telefon)...'
              }
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm outline-none ${theme.inputBg}`}
            />

            <button
              type="button"
              onClick={handleSubmitImpersonationReport}
              className={`w-full py-3 px-4 rounded-xl text-sm font-extrabold min-h-[48px] cursor-pointer inline-flex items-center justify-center gap-2 ${theme.accentBtn}`}
            >
              <Flag className="h-4 w-4" />
              <span>{lang === 'ru' ? 'Отправить в службу защиты' : 'Tekshiruvga yuborish'}</span>
            </button>
          </div>
        </div>
      )}

      {/* ======================== MODAL: PROFILE STORY HIGHLIGHT VIEWER ======================== */}
      {activeHighlight && (() => {
        const idx = STORY_HIGHLIGHTS_META.findIndex((h) => h.id === activeHighlight);
        const hl = STORY_HIGHLIGHTS_META[idx] || STORY_HIGHLIGHTS_META[0];
        const prevHl = STORY_HIGHLIGHTS_META[(idx - 1 + STORY_HIGHLIGHTS_META.length) % STORY_HIGHLIGHTS_META.length];
        const nextHl = STORY_HIGHLIGHTS_META[(idx + 1) % STORY_HIGHLIGHTS_META.length];
        return (
          <div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setActiveHighlight(null)}
          >
            <div
              className={`w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 ${theme.modalBg}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid grid-cols-4 gap-1.5">
                {STORY_HIGHLIGHTS_META.map((bar) => (
                  <button
                    key={bar.id}
                    type="button"
                    onClick={() => setActiveHighlight(bar.id)}
                    aria-label={bar.label[lang]}
                    className={`h-1.5 rounded-full cursor-pointer ${
                      bar.id === hl.id ? 'bg-[#1D4ED8]' : 'bg-stone-300 dark:bg-slate-700'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => setActiveHighlight(null)}
                    aria-label="Back"
                    className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                  <div className="min-w-0">
                    <div className={`text-xs font-bold ${theme.accentText}`}>{hl.label[lang]}</div>
                    <h2 className="text-base font-extrabold leading-snug">{hl.title[lang]}</h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveHighlight(null)}
                  aria-label="Close"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className={`rounded-2xl p-4 bg-gradient-to-br ${hl.gradient} text-white space-y-3`}>
                <p className="text-xs leading-relaxed opacity-95">{hl.summary[lang]}</p>
                <div className="space-y-1.5">
                  {hl.bullets.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-2 text-xs font-semibold">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{b[lang]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setActiveHighlight(prevHl.id)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold min-h-[44px] cursor-pointer ${theme.secondaryBtn}`}
                >
                  ← {prevHl.label[lang]}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveHighlight(nextHl.id)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold min-h-[44px] cursor-pointer ${theme.accentBtn}`}
                >
                  {nextHl.label[lang]} →
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ======================== MODAL: ACTIVITY NOTIFICATION BELL ======================== */}
      {notificationsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setNotificationsOpen(false)}
        >
          <div
            className={`w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 max-h-[88vh] overflow-y-auto ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setNotificationsOpen(false)}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
                    <Bell className={`h-4 w-4 ${theme.accentText}`} />
                    <span>{lang === 'ru' ? 'Уведомления' : lang === 'uz_cyr' ? 'Билдиришномалар' : 'Bildirishnomalar'}</span>
                  </h2>
                  <p className={`text-xs ${theme.mutedText}`}>
                    {unreadNotifCount > 0
                      ? lang === 'ru'
                        ? `Новых: ${unreadNotifCount}`
                        : `O‘qilmagan: ${unreadNotifCount}`
                      : lang === 'ru'
                        ? 'Все прочитано'
                        : 'Barchasi o‘qilgan'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setNotificationsOpen(false)}
                aria-label="Close"
                className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {unreadNotifCount > 0 && (
              <button
                type="button"
                onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
                className={`w-full py-2 px-3 rounded-xl text-xs font-bold min-h-[38px] cursor-pointer ${theme.secondaryBtn}`}
              >
                {lang === 'ru' ? 'Отметить всё прочитанным' : 'Barchasini o‘qilgan deb belgilash'}
              </button>
            )}

            <div className="space-y-2.5">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() =>
                    setNotifications((prev) =>
                      prev.map((item) => (item.id === n.id ? { ...item, read: true } : item)),
                    )
                  }
                  className={`w-full rounded-2xl p-3.5 text-left space-y-1 cursor-pointer transition-colors ${
                    n.read ? theme.subtleBg : 'bg-blue-50/80 dark:bg-blue-950/40 ring-1 ring-[#1D4ED8]/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold flex items-center gap-1.5">
                      {!n.read && <span className="h-2 w-2 rounded-full bg-[#059669] shrink-0" />}
                      <span>{n.title[lang]}</span>
                    </span>
                    <span className={`text-[10px] font-mono-num ${theme.mutedText}`}>{n.time}</span>
                  </div>
                  <p className={`text-xs leading-relaxed ${theme.mutedText}`}>{n.body[lang]}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ======================== MODAL: OFFICIAL ANTI-FRAUD PAYMENT, CLICK & DONATION QR ======================== */}
      {paymentDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setPaymentDrawerOpen(false)}
        >
          <div
            className={`w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setPaymentDrawerOpen(false)}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0">
                  <h2 className="text-lg font-extrabold flex items-center gap-2">
                    <Wallet className={`h-5 w-5 ${theme.accentText} shrink-0`} />
                    <span>
                      {lang === 'ru'
                        ? 'Официальная оплата / Click / Донат'
                        : lang === 'uz_cyr'
                          ? 'Тўлов / Click / Донат'
                          : 'To‘lov / Click / Donat'}
                    </span>
                  </h2>
                  <p className={`text-xs mt-0.5 ${theme.mutedText}`}>
                    {OFFICIAL_PLATFORM_PAYMENT.ownerAccountLabel[lang]}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {renderInfoBtn('officialpay')}
                <button
                  type="button"
                  onClick={() => setPaymentDrawerOpen(false)}
                  aria-label="Close"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer ${theme.secondaryBtn}`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Mode Switcher: Plan vs Donation */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMode('plan')}
                className={`py-2.5 px-3 rounded-xl text-xs font-extrabold min-h-[42px] cursor-pointer ${
                  paymentMode === 'plan' ? theme.activePill : theme.inactivePill
                }`}
              >
                {lang === 'ru' ? 'Оплата тарифа' : lang === 'uz_cyr' ? 'Тариф тўлови' : 'Tarif to‘lovi'}
              </button>
              <button
                type="button"
                onClick={() => setPaymentMode('donate')}
                className={`py-2.5 px-3 rounded-xl text-xs font-extrabold min-h-[42px] cursor-pointer ${
                  paymentMode === 'donate' ? theme.activePill : theme.inactivePill
                }`}
              >
                {lang === 'ru' ? 'Донат проекту' : lang === 'uz_cyr' ? 'Лойиҳага донат' : 'Loyihaga Donat'}
              </button>
            </div>

            {/* Read-only Official Owner Card & QR Block */}
            <div className={`rounded-2xl p-4 space-y-3 ${theme.subtleBg}`}>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className={`font-bold px-2.5 py-0.5 rounded-full ${theme.emeraldBadge}`}>
                  ✓ {lang === 'ru' ? 'Только официальный канал' : 'Faqat rasmiy platforma hisobi'}
                </span>
                <span className={`font-mono-num font-bold ${theme.mutedText}`}>
                  {OFFICIAL_PLATFORM_PAYMENT.merchantCode}
                </span>
              </div>

              <div className={`rounded-xl p-3 flex items-center justify-between gap-2 ${theme.cardBg}`}>
                <div className="min-w-0">
                  <div className={`text-[11px] font-bold ${theme.mutedText}`}>
                    {OFFICIAL_PLATFORM_PAYMENT.recipientName}
                  </div>
                  <div className="text-base font-mono-num font-extrabold tracking-wide mt-0.5">
                    {OFFICIAL_PLATFORM_PAYMENT.ownerCardNumber}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyText(OFFICIAL_PLATFORM_PAYMENT.ownerCardNumber)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold min-h-[40px] cursor-pointer inline-flex items-center gap-1.5 shrink-0 ${theme.secondaryBtn}`}
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{UI_TEXT.contactModal.copy[lang]}</span>
                </button>
              </div>

              {/* Clean Deterministic Official QR Matrix */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-1">
                <div className="bg-white p-3 rounded-2xl border border-stone-200 shadow-xs shrink-0">
                  <svg
                    viewBox="0 0 21 21"
                    className="w-28 h-28 text-slate-900"
                    role="img"
                    aria-label="Mahalla Katalogi Official Payment QR"
                  >
                    <rect width="21" height="21" fill="#ffffff" />
                    <path
                      fill="currentColor"
                      d="M1 1h7v7H1V1zm1 1v5h5V2H2zm1 1h3v3H3V3zm10-2h7v7h-7V1zm1 1v5h5V2h-5zm1 1h3v3h-3V3zM1 13h7v7H1v-7zm1 1v5h5v-5H2zm1 1h3v3H3v-3zm7-13h2v2h-2V2zm0 4h1v2h-1V6zm2 2h2v1h-2V8zM2 10h2v1H2v-1zm4 0h3v2H6v-2zm4 0h2v2h-2v-2zm4 0h2v1h-2v-1zm3 1h3v2h-3v-2zm-7 2h2v2h-2v-2zm3 1h2v2h-2v-2zm3 2h3v3h-3v-3zm-5 2h2v2h-2v-2zm3 1h2v2h-2v-2z"
                    />
                  </svg>
                </div>
                <div className="flex-1 space-y-2 text-xs">
                  <div className="font-extrabold">
                    {lang === 'ru'
                      ? 'Сканируйте QR в Click / Payme или откройте приложение'
                      : lang === 'uz_cyr'
                        ? 'Click / Payme иловасида QR сканерланг ёки тўғридан-тўғри очинг'
                        : 'Click / Payme ilovasida QR skanerlang yoki ilovani oching'}
                  </div>
                  <p className={`leading-relaxed ${theme.mutedText}`}>
                    {lang === 'ru'
                      ? 'Реквизиты защищены от подмены: продавцы и объявления не могут подставлять чужие карты.'
                      : 'Rekvizitlar almashtirishdan himoyalangan: e’lonlar begona karta qo‘ya olmaydi.'}
                  </p>
                  {donationHistoryCount > 0 && (
                    <div className={`text-[11px] font-bold ${theme.accentText}`}>
                      ✓ {lang === 'ru' ? 'Поддержано раз:' : 'Qo‘llab-quvvatlandi:'} {donationHistoryCount}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Amount Selector (Plan vs Donation) */}
            {paymentMode === 'plan' ? (
              <div className={`rounded-2xl p-3.5 flex items-center justify-between gap-2 text-xs ${theme.cardBg}`}>
                <div>
                  <div className={`font-bold ${theme.mutedText}`}>
                    {lang === 'ru' ? 'Выбранный тариф:' : 'Tanlangan tarif:'}
                  </div>
                  <div className="text-sm font-extrabold">{PLAN_CATALOG[selectedPlan].label[lang]}</div>
                </div>
                <div className="text-right font-mono-num">
                  <div className={`text-base font-extrabold ${theme.accentText}`}>
                    {formatMoney(getDiscountedPlanPrice(selectedPlan), currency, lang)}
                  </div>
                  {promoApplied && <div className="text-[10px] font-bold text-[#059669]">MAHALLA24 -24%</div>}
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="text-xs font-extrabold">
                  {lang === 'ru' ? 'Выберите сумму поддержки:' : lang === 'uz_cyr' ? 'Донат миқдорини танланг:' : 'Donat miqdorini tanlang:'}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {OFFICIAL_PLATFORM_PAYMENT.donationAmountsUzs.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setDonationAmountUzs(amt)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-mono-num font-extrabold min-h-[42px] cursor-pointer ${
                        donationAmountUzs === amt ? theme.activePill : theme.inactivePill
                      }`}
                    >
                      {formatMoney(amt, currency, lang)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Direct Click App Launch + Official Confirmation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={OFFICIAL_PLATFORM_PAYMENT.clickPayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`py-3 px-4 rounded-xl text-xs font-extrabold min-h-[46px] inline-flex items-center justify-center gap-2 ${theme.secondaryBtn}`}
              >
                <ExternalLink className="h-4 w-4" />
                <span>{lang === 'ru' ? 'Открыть Click' : 'Click ilovasini ochish'}</span>
              </a>
              <button
                type="button"
                onClick={handleConfirmOfficialPayment}
                className={`py-3 px-4 rounded-xl text-xs font-extrabold min-h-[46px] cursor-pointer inline-flex items-center justify-center gap-2 ${theme.accentBtn}`}
              >
                <Check className="h-4 w-4" />
                <span>
                  {paymentMode === 'plan'
                    ? lang === 'ru'
                      ? 'Подтвердить и активировать'
                      : 'Tasdiqlash va yoqish'
                    : lang === 'ru'
                      ? 'Подтвердить донат'
                      : 'Donatni tasdiqlash'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================== MODAL: PARTIAL AREA ZONE MAP, GEOLOCATION & MANUAL INPUT ======================== */}
      {areaMapOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setAreaMapOpen(false)}
        >
          <div
            className={`w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setAreaMapOpen(false)}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0">
                  <h2 className="text-lg font-extrabold flex items-center gap-2">
                    <Compass className={`h-5 w-5 ${theme.accentText} shrink-0`} />
                    <span>
                      {lang === 'ru'
                        ? 'Общая зона района (без адреса)'
                        : lang === 'uz_cyr'
                          ? 'Тахминий ҳудуд харитаси'
                          : 'Taxminiy hudud xaritasi'}
                    </span>
                  </h2>
                  <p className={`text-xs mt-0.5 ${theme.mutedText}`}>
                    {lang === 'ru'
                      ? 'Показывает только радиус района (3–6 км), без точной точки дома или доставки.'
                      : 'Aniq uy manzilisiz, faqat 3–6 km radiusdagi umumiy mahalla hududini ko‘rsatadi.'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {renderInfoBtn('areazone')}
                <button
                  type="button"
                  onClick={() => setAreaMapOpen(false)}
                  aria-label="Close"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer ${theme.secondaryBtn}`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {renderPartialZoneMap(false)}

            <button
              type="button"
              onClick={handleDetectGeolocation}
              disabled={geoLoading}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-extrabold min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-2 ${theme.secondaryBtn}`}
            >
              <LocateFixed className="h-4 w-4 shrink-0" />
              <span>
                {geoLoading
                  ? lang === 'ru'
                    ? 'Определение зоны...'
                    : 'Hudud aniqlanmoqda...'
                  : lang === 'ru'
                    ? 'Автоопределение (Геолокация)'
                    : lang === 'uz_cyr'
                      ? 'Автоматик аниқлаш (Геолокация)'
                      : 'Avtomatik aniqlash (Geolokatsiya)'}
              </span>
            </button>

            {geoStatusNote && (
              <div className={`rounded-xl p-3 text-xs font-semibold flex items-start gap-2 ${theme.warnBg}`}>
                <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#1D4ED8]" />
                <span>{geoStatusNote}</span>
              </div>
            )}

            <div className="space-y-2">
              <div className="text-xs font-extrabold">
                {lang === 'ru' ? 'Быстрый выбор зоны:' : 'Tezkor hudud tanlash:'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {AREA_ZONES.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => handleSelectAreaZone(z)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold min-h-[36px] cursor-pointer ${
                      areaZoneId === z.id ? theme.activePill : theme.inactivePill
                    }`}
                  >
                    {z.shortLabel[lang]} (~{z.radiusKm} km)
                  </button>
                ))}
              </div>
            </div>

            <div className={`rounded-2xl p-3.5 space-y-2.5 ${theme.subtleBg}`}>
              <label className="block text-xs font-extrabold">
                {lang === 'ru'
                  ? 'Или введите район / махаллю вручную:'
                  : lang === 'uz_cyr'
                    ? 'Ёки туман / маҳалла номини қўлда ёзинг:'
                    : 'Yoki tuman / mahallani qo‘lda kiriting:'}
              </label>
              <input
                type="text"
                value={areaCustomText}
                onChange={(e) => setAreaCustomText(e.target.value)}
                placeholder={activeAreaZone.label[lang]}
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs min-h-[42px] outline-none ${theme.inputBg}`}
              />
              <button
                type="button"
                onClick={handleSaveManualArea}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-extrabold min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-2 ${theme.accentBtn}`}
              >
                <Check className="h-4 w-4" />
                <span>{lang === 'ru' ? 'Сохранить приблизительную зону' : 'Taxminiy hududni saqlash'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================== MODAL: PWA INSTALL GUIDE (ANDROID / IOS / DESKTOP) ======================== */}
      {installGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setInstallGuideOpen(false)}
        >
          <div
            className={`w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setInstallGuideOpen(false)}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${theme.activePill}`}>
                  <Download className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-extrabold leading-snug">
                    {lang === 'ru'
                      ? 'Установить как приложение (PWA)'
                      : lang === 'uz_cyr'
                        ? 'Иловани қурилмага ўрнатиш'
                        : 'Ilovani telefonga / kompyuterga o‘rnatish'}
                  </h2>
                  <p className={`text-xs ${theme.mutedText}`}>
                    {lang === 'ru'
                      ? 'Работает быстро и офлайн без лишней памяти'
                      : 'Tezkor ishlaydi va internet o‘chganda ham ochiladi'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInstallGuideOpen(false)}
                aria-label="Close"
                className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {deferredInstallPrompt && (
              <button
                type="button"
                onClick={() => void handleTriggerPwaInstall()}
                className={`w-full py-3 px-4 rounded-2xl text-sm font-extrabold min-h-[48px] cursor-pointer inline-flex items-center justify-center gap-2 ${theme.accentBtn}`}
              >
                <Download className="h-4 w-4" />
                <span>
                  {lang === 'ru' ? 'Установить в один клик' : 'Bir tegishda hoziroq o‘rnatish'}
                </span>
              </button>
            )}

            <div className="grid grid-cols-3 gap-1.5">
              {([
                { id: 'android', label: 'Android' },
                { id: 'ios', label: 'iPhone / iOS' },
                { id: 'desktop', label: lang === 'ru' ? 'Компьютер' : 'Kompyuter' },
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setInstallGuideTab(tab.id)}
                  className={`py-2 px-2.5 rounded-xl text-xs font-extrabold min-h-[38px] cursor-pointer ${
                    installGuideTab === tab.id ? theme.activePill : theme.inactivePill
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className={`rounded-2xl p-4 space-y-2.5 text-xs leading-relaxed ${theme.subtleBg}`}>
              {installGuideTab === 'android' && (
                <>
                  <div className="font-extrabold text-sm">Android (Google Chrome)</div>
                  <p>
                    {lang === 'ru'
                      ? '1. Нажмите значок меню ⋮ в правом верхнем углу браузера Chrome.'
                      : '1. Chrome brauzerining yuqori o‘ng burchagidagi ⋮ menyu tugmasini bosing.'}
                  </p>
                  <p>
                    {lang === 'ru'
                      ? '2. Выберите «Добавить на главный экран» или «Установить приложение».'
                      : '2. «Bosh ekranga qo‘shish» (Add to Home Screen) yoki «Ilovani o‘rnatish» bandini tanlang.'}
                  </p>
                </>
              )}
              {installGuideTab === 'ios' && (
                <>
                  <div className="font-extrabold text-sm">iPhone / iPad (Safari)</div>
                  <p>
                    {lang === 'ru'
                      ? '1. Нажмите кнопку «Поделиться» (квадрат со стрелкой вверх) на нижней панели Safari.'
                      : '1. Safari pastki panelidagi «Ulashish» (Share — yuqoriga strelkali kvadrat) tugmasini bosing.'}
                  </p>
                  <p>
                    {lang === 'ru'
                      ? '2. Пролистайте вниз и выберите «На экран «Домой»» (Add to Home Screen).'
                      : '2. Pastga surib «Asosiy ekranga qo‘shish» (Add to Home Screen) tugmasini tanlang.'}
                  </p>
                </>
              )}
              {installGuideTab === 'desktop' && (
                <>
                  <div className="font-extrabold text-sm">Windows / macOS (Chrome / Edge)</div>
                  <p>
                    {lang === 'ru'
                      ? '1. Нажмите на значок установки в правой части адресной строки браузера.'
                      : '1. Brauzer manzil satrining o‘ng tomonidagi o‘rnatish belgisini (⊕ / kompyuter belgisi) bosing.'}
                  </p>
                  <p>
                    {lang === 'ru'
                      ? '2. Подтвердите «Установить» — ярлык появится на рабочем столе и в меню приложений.'
                      : '2. «O‘rnatish»ni tasdiqlang — ilova alohida oyna sifatida ish stoliga qo‘shiladi.'}
                  </p>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setInstallGuideOpen(false)}
              className={`w-full py-2.5 px-4 rounded-xl text-sm font-bold min-h-[44px] cursor-pointer ${theme.secondaryBtn}`}
            >
              {lang === 'ru' ? 'Закрыть' : lang === 'uz_cyr' ? 'Ёпиш' : 'Yopish'}
            </button>
          </div>
        </div>
      )}

      {/* ======================== MODAL: FRIENDLY "i" EXPLANATORY INFO ======================== */}
      {infoTopic && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setInfoTopic(null)}
        >
          <div
            className={`w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 ${theme.modalBg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setInfoTopic(null)}
                  aria-label="Back"
                  className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <span className="h-9 w-9 rounded-full bg-indigo-600 text-white font-extrabold flex items-center justify-center shrink-0">
                  <Info className="h-5 w-5" />
                </span>
                <h2 className="text-base sm:text-lg font-extrabold leading-snug">
                  {UI_TEXT.infoModals[infoTopic].title[lang]}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setInfoTopic(null)}
                aria-label="Close"
                className={`h-11 w-11 rounded-full flex items-center justify-center cursor-pointer shrink-0 ${theme.secondaryBtn}`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className={`text-sm leading-relaxed whitespace-pre-line ${theme.mutedText}`}>
              {UI_TEXT.infoModals[infoTopic].body[lang]}
            </p>

            <button
              type="button"
              onClick={() => setInfoTopic(null)}
              className={`w-full py-2.5 px-4 rounded-xl text-sm font-bold min-h-[44px] cursor-pointer ${theme.accentBtn}`}
            >
              {lang === 'ru' ? 'Понятно' : lang === 'uz_cyr' ? 'Тушунарли' : 'Tushunarli'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__MK_UI_PATCH__ = {
    theme: 'light' as ScreenMode,
    hideHeaderLangAfterOnboarding: true,
    preventCatalogReload: true,
    wired: true,
  };
}

/* data-mk-ui-wired */

if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__MK_STEP3_PATCH__ = {
    maxImages: MAX_LISTING_IMAGES,
    regions: MK_REGIONS,
    giftOptions: GIFT_OPTIONS,
    postalCodeOptional: true,
    formMessages: FORM_MESSAGES,
    wired: true,
  };
}

/* data-mk-step3-wired */

if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__MK_STEP4_PATCH__ = {
    roleRules: ROLE_RULES,
    verificationRequirements: VERIFICATION_REQUIREMENTS,
    uiAccents: UI_ACCENTS,
    swipeRules: SWIPE_RULES,
    wired: true,
  };
}

/* data-mk-step4-wired */
export const MK_HIDE_SOLAR_UI = true;
export const MK_RUNTIME_META = {
  rulesCount: Object.keys(ROLE_RULES).length,
  verificationRulesCount: VERIFICATION_REQUIREMENTS.length,
  regionsCount: MK_REGIONS.length,
  giftOptionsCount: GIFT_OPTIONS.length,
  maxImages: MAX_LISTING_IMAGES,
  formMessages: FORM_MESSAGES,
  themeConfig: THEME_CONFIG,
  uiAccents: UI_ACCENTS,
  swipeRules: SWIPE_RULES,
  normalizeUsername,
} as const;
