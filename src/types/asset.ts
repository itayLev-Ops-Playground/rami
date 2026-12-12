
export interface Asset {
  id: number;
  plot: number;
  block: number;
  parcel: number;
  percentOfParcel: number;
  plotArea: number;
  owner: string;
  pastOwners: string[];
  askers: string[];
  bidders: string[];
  apartmentUnits: number;
  designation: string;
  rightsOwner: string;
  location: string;
}

export interface ParcelBlock {
  percentageFromPlot: number;
  correspondingPlotIndex: number;
  block: number;
  parcel: number;
  owners: string[];
  area: number;
  location: string;
}
