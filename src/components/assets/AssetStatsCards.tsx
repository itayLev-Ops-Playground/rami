
import { Card, CardContent } from '@/components/ui/card';
import { Search } from 'lucide-react';
import { Asset } from '@/types/asset';

interface AssetStatsCardsProps {
  assets: Asset[];
}

const AssetStatsCards = ({ assets }: AssetStatsCardsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <Card className="bg-white shadow-sm border-0 shadow-blue-100/50">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">סך הנכסים</p>
              <p className="text-2xl font-bold text-gray-900">{assets.length}</p>
            </div>
            <div className="p-2 bg-blue-100 rounded-lg">
              <Search className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="bg-white shadow-sm border-0 shadow-green-100/50">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">סך שטח המגרשים</p>
              <p className="text-2xl font-bold text-gray-900">
                {assets.reduce((sum, asset) => sum + asset.plotArea, 0)} מ"ר
              </p>
            </div>
            <div className="p-2 bg-green-100 rounded-lg">
              <div className="h-5 w-5 bg-green-500 rounded-full" />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="bg-white shadow-sm border-0 shadow-purple-100/50">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">מספר בעלים</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Set(assets.map(asset => asset.owner)).size}
              </p>
            </div>
            <div className="p-2 bg-purple-100 rounded-lg">
              <div className="h-5 w-5 bg-purple-500 rounded" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AssetStatsCards;
