
import { Asset, ParcelBlock } from '@/types/asset';

export const initialAssets: Asset[] = [
  {
    id: 1,
    plot: 3210,
    block: 6896,
    parcel: 14,
    percentOfParcel: 26.11,
    plotArea: 278,
    owner: 'יוסי כהן',
    pastOwners: ['דוד לוי', 'שרה אברהם'],
    askers: ['מיכאל רוזן', 'רחל גולד'],
    bidders: ['אבי דהן'],
    apartmentUnits: 4,
    designation: 'מגורים',
    rightsOwner: 'יוסי כהן',
    location: 'תל אביב, רחוב הרצל 15'
  },
  {
    id: 2,
    plot: 3210,
    block: 6896,
    parcel: 78,
    percentOfParcel: 100,
    plotArea: 278,
    owner: 'נעמי גרין',
    pastOwners: ['משה כץ'],
    askers: ['דני שמיר'],
    bidders: ['לירון בן דוד', 'עדי מור'],
    apartmentUnits: 6,
    designation: 'מגורים ומסחר',
    rightsOwner: 'נעמי גרין',
    location: 'תל אביב, שדרות רוטשילד 45'
  },
  {
    id: 3,
    plot: 3210,
    block: 6632,
    parcel: 105,
    percentOfParcel: 100,
    plotArea: 278,
    owner: 'אליהו דוד',
    pastOwners: ['יעקב שטרן', 'מרים ברק', 'אהרון כהן'],
    askers: ['רון גבאי'],
    bidders: [],
    apartmentUnits: 8,
    designation: 'מגורים',
    rightsOwner: 'אליהו דוד',
    location: 'רמת גן, רחוב ביאליק 22'
  },
  {
    id: 4,
    plot: 3207,
    block: 6896,
    parcel: 204,
    percentOfParcel: 13.44,
    plotArea: 4223,
    owner: 'תמר לוי',
    pastOwners: ['אברהם יוסף'],
    askers: ['גיל אור', 'מאיה כהן'],
    bidders: ['נתן דוד', 'לילי רוזן'],
    apartmentUnits: 12,
    designation: 'מסחר ומשרדים',
    rightsOwner: 'תמר לוי',
    location: 'פתח תקווה, רחוב ההגנה 8'
  },
  {
    id: 5,
    plot: 3106,
    block: 6896,
    parcel: 15,
    percentOfParcel: 47.75,
    plotArea: 720,
    owner: 'רונית שמש',
    pastOwners: ['זיו ברק'],
    askers: ['אופיר גל'],
    bidders: ['שי מזרחי'],
    apartmentUnits: 10,
    designation: 'מגורים',
    rightsOwner: 'רונית שמש',
    location: 'חולון, רחוב סוקולוב 33'
  }
];

export const parcelsBlocks: Record<string, ParcelBlock> = {
  '6896/14': {
    percentageFromPlot: 26.11,
    correspondingPlotIndex: 0,
    block: 6896,
    parcel: 14,
    owners: ['יוסי כהן'],
    area: 278,
    location: 'תל אביב, רחוב הרצל 15'
  },
  '6896/78': {
    percentageFromPlot: 100,
    correspondingPlotIndex: 1,
    block: 6896,
    parcel: 78,
    owners: ['נעמי גרין'],
    area: 278,
    location: 'תל אביב, שדרות רוטשילד 45'
  },
  '6632/105': {
    percentageFromPlot: 100,
    correspondingPlotIndex: 2,
    block: 6632,
    parcel: 105,
    owners: ['אליהו דוד'],
    area: 278,
    location: 'רמת גן, רחוב ביאליק 22'
  },
  '6896/204': {
    percentageFromPlot: 13.44,
    correspondingPlotIndex: 3,
    block: 6896,
    parcel: 204,
    owners: ['תמר לוי'],
    area: 4223,
    location: 'פתח תקווה, רחוב ההגנה 8'
  },
  '6896/15': {
    percentageFromPlot: 47.75,
    correspondingPlotIndex: 4,
    block: 6896,
    parcel: 15,
    owners: ['רונית שמש'],
    area: 720,
    location: 'חולון, רחוב סוקולוב 33'
  }
};
