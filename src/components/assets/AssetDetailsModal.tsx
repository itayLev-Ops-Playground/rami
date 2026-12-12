
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Asset } from '@/types/asset';

interface AssetDetailsModalProps {
  asset: Asset | null;
  isOpen: boolean;
  onClose: () => void;
}

const AssetDetailsModal = ({ asset, isOpen, onClose }: AssetDetailsModalProps) => {
  if (!asset) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>פרטי הנכס</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">מגרש</label>
              <p className="text-lg font-semibold">{asset.plot}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">גוש</label>
              <p className="text-lg font-semibold">{asset.block}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">חלקה</label>
              <p className="text-lg font-semibold">{asset.parcel}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">אחוז חלקה</label>
              <p className="text-lg font-semibold">{asset.percentOfParcel}%</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">שטח מגרש</label>
              <p className="text-lg font-semibold">{asset.plotArea} מ"ר</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">בעלים נוכחי</label>
              <p className="text-lg font-semibold">{asset.owner}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">יחידות דיור</label>
              <p className="text-lg font-semibold">{asset.apartmentUnits}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ייעוד</label>
              <p className="text-lg font-semibold">{asset.designation}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">בעל זכויות</label>
              <p className="text-lg font-semibold">{asset.rightsOwner}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">מיקום</label>
              <p className="text-lg font-semibold">{asset.location}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">בעלים קודמים</label>
            <div className="flex flex-wrap gap-2">
              {asset.pastOwners.map((owner, index) => (
                <Badge key={index} variant="outline" className="text-gray-600">
                  {owner}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">מבקשים</label>
            <div className="flex flex-wrap gap-2">
              {asset.askers.map((asker, index) => (
                <Badge key={index} variant="secondary" className="bg-yellow-100 text-yellow-800">
                  {asker}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">מציעים</label>
            <div className="flex flex-wrap gap-2">
              {asset.bidders.length > 0 ? (
                asset.bidders.map((bidder, index) => (
                  <Badge key={index} variant="secondary" className="bg-green-100 text-green-800">
                    {bidder}
                  </Badge>
                ))
              ) : (
                <p className="text-gray-500 text-sm">אין מציעים</p>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AssetDetailsModal;
