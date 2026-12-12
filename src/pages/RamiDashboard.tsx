
import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useAssets } from '@/hooks/useAssets';
import AssetStatsCards from '@/components/assets/AssetStatsCards';
import AssetTable from '@/components/assets/AssetTable';
import AssetDetailsModal from '@/components/assets/AssetDetailsModal';
import NavigationBar from '@/components/navigation/NavigationBar';
import { Asset } from '@/types/asset';

const RamiDashboard = () => {
  const { assets, searchTerm, setSearchTerm, filteredAssets } = useAssets();
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const { toast } = useToast();

  const openDetailsModal = (asset: Asset) => {
    setSelectedAsset(asset);
    setIsDetailsModalOpen(true);
  };

  const openOwnerModal = (asset: Asset) => {
    setSelectedAsset(asset);
    toast({
      title: "פונקציה לא פעילה",
      description: "עדכון בעלים יהיה זמין בקרוב",
      variant: "destructive"
    });
  };

  const openTokenizeModal = (asset: Asset) => {
    setSelectedAsset(asset);
    toast({
      title: "פונקציה לא פעילה", 
      description: "טוקניזציה תהיה זמינה בקרוב",
      variant: "destructive"
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <NavigationBar />
      
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Search className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">ספר נכסים</h1>
          </div>
          <p className="text-gray-600">ניהול נכסים רמ"י</p>
        </div>

        {/* Search Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="חפש נכסים..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10 bg-white shadow-sm"
            />
          </div>
        </div>

        {/* Stats Cards */}
        <AssetStatsCards assets={assets} />

        {/* Assets Table */}
        <AssetTable 
          assets={filteredAssets}
          onViewDetails={openDetailsModal}
          onUpdateOwner={openOwnerModal}
          onTokenize={openTokenizeModal}
        />

        {/* Asset Details Modal */}
        <AssetDetailsModal
          asset={selectedAsset}
          isOpen={isDetailsModalOpen}
          onClose={() => setIsDetailsModalOpen(false)}
        />
      </div>
    </div>
  );
};

export default RamiDashboard;
