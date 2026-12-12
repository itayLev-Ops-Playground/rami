
import { useState, useMemo, useEffect } from 'react';
import { Asset, ParcelBlock } from '@/types/asset';
import { initialAssets } from '@/data/assetsData';

export const useAssets = () => {
  const [assets, setAssets] = useState<Asset[]>(initialAssets);
  const [searchTerm, setSearchTerm] = useState('');
  const [parcelBlocks, setParcelBlocks] = useState<Record<string, ParcelBlock>>({});

  // Auto-update parcel-blocks when assets change
  useEffect(() => {
    const updateParcelBlocks = () => {
      const newParcelBlocks: Record<string, ParcelBlock> = {};
      
      assets.forEach((asset, index) => {
        const key = `${asset.parcel}/${asset.block}`;
        newParcelBlocks[key] = {
          percentageFromPlot: asset.percentOfParcel,
          correspondingPlotIndex: index,
          block: asset.block,
          parcel: asset.parcel,
          owners: [asset.owner, ...asset.pastOwners],
          area: asset.plotArea,
          location: asset.location,
        };
      });
      
      setParcelBlocks(newParcelBlocks);
      console.log('Parcel-blocks updated:', newParcelBlocks);
    };

    updateParcelBlocks();
  }, [assets]);

  const filteredAssets = useMemo(() => {
    return assets.filter(asset => 
      asset.plot.toString().includes(searchTerm) ||
      asset.block.toString().includes(searchTerm) ||
      asset.parcel.toString().includes(searchTerm) ||
      asset.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.location.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [assets, searchTerm]);

  return {
    assets,
    setAssets,
    searchTerm,
    setSearchTerm,
    filteredAssets,
    parcelBlocks,
  };
};
