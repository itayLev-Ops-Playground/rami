
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, Edit2, Coins, Search } from 'lucide-react';
import { Asset } from '@/types/asset';

interface AssetTableProps {
  assets: Asset[];
  onViewDetails: (asset: Asset) => void;
  onUpdateOwner: (asset: Asset) => void;
  onTokenize: (asset: Asset) => void;
}

const AssetTable = ({ assets, onViewDetails, onUpdateOwner, onTokenize }: AssetTableProps) => {
  if (assets.length === 0) {
    return (
      <Card className="bg-white shadow-sm border-0 shadow-gray-100/50">
        <CardContent className="p-0">
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">לא נמצאו נכסים התואמים לחיפוש שלך.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white shadow-sm border-0 shadow-gray-100/50">
      <CardHeader>
        <CardTitle className="text-xl text-gray-900">
          נכסים ({assets.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-right p-4 font-semibold text-gray-700">מגרש</th>
                <th className="text-right p-4 font-semibold text-gray-700">גוש</th>
                <th className="text-right p-4 font-semibold text-gray-700">חלקה</th>
                <th className="text-right p-4 font-semibold text-gray-700">אחוז חלקה</th>
                <th className="text-right p-4 font-semibold text-gray-700">שטח מגרש</th>
                <th className="text-right p-4 font-semibold text-gray-700">בעלים</th>
                <th className="text-right p-4 font-semibold text-gray-700">יחידות דיור</th>
                <th className="text-right p-4 font-semibold text-gray-700">ייעוד</th>
                <th className="text-right p-4 font-semibold text-gray-700">מיקום</th>
                <th className="text-right p-4 font-semibold text-gray-700">פעולות</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((asset, index) => (
                <tr 
                  key={asset.id} 
                  className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'
                  }`}
                >
                  <td className="p-4 text-gray-700 font-medium">{asset.plot}</td>
                  <td className="p-4 text-gray-700">{asset.block}</td>
                  <td className="p-4 text-gray-700">{asset.parcel}</td>
                  <td className="p-4 text-gray-700">{asset.percentOfParcel}%</td>
                  <td className="p-4 text-gray-700">{asset.plotArea} מ"ר</td>
                  <td className="p-4">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      {asset.owner}
                    </Badge>
                  </td>
                  <td className="p-4 text-gray-700">{asset.apartmentUnits}</td>
                  <td className="p-4 text-gray-700">{asset.designation}</td>
                  <td className="p-4 text-gray-700 text-sm max-w-32 truncate" title={asset.location}>
                    {asset.location}
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onViewDetails(asset)}
                        className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                        title="צפה בפרטים"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onUpdateOwner(asset)}
                        className="text-green-600 hover:text-green-800 hover:bg-green-50"
                        title="עדכן בעלים"
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onTokenize(asset)}
                        className="text-purple-600 hover:text-purple-800 hover:bg-purple-50"
                        title="טוקניזציה"
                      >
                        <Coins className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default AssetTable;
