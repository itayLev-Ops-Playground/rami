
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Coins, AlertTriangle } from 'lucide-react';
import { Asset } from '@/types/asset';
import { useNFT } from '@/hooks/useNFT';
import { useToast } from '@/hooks/use-toast';

interface TokenizeAssetDialogProps {
  asset: Asset | null;
  isOpen: boolean;
  onClose: () => void;
}

const TokenizeAssetDialog = ({ asset, isOpen, onClose }: TokenizeAssetDialogProps) => {
  const [isTokenizing, setIsTokenizing] = useState(false);
  const { tokenizeAsset, tokens, isGanacheConnected } = useNFT();
  const { toast } = useToast();

  if (!asset) return null;

  const parcelBlockKey = `${asset.parcel}/${asset.block}`;
  const isAlreadyTokenized = tokens.some(t => t.assetKey === parcelBlockKey);

  const handleTokenize = async () => {
    setIsTokenizing(true);
    
    try {
      const result = await tokenizeAsset(asset, parcelBlockKey);
      
      if (result.success) {
        toast({
          title: "טוקניזציה הושלמה",
          description: `הנכס ${parcelBlockKey} הומר בהצלחה ל-NFT`,
          variant: "default"
        });
        onClose();
      } else {
        toast({
          title: "שגיאה בטוקניזציה",
          description: result.error || "אירעה שגיאה לא צפויה",
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "שגיאה בטוקניזציה",
        description: "אירעה שגיאה לא צפויה",
        variant: "destructive"
      });
    } finally {
      setIsTokenizing(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Coins className="h-5 w-5" />
            טוקניזציה של נכס
          </DialogTitle>
          <DialogDescription>
            המרת הנכס ל-NFT על הבלוקצ'יין
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium mb-2">פרטי הנכס</h4>
            <div className="space-y-2 text-sm">
              <div><strong>מגרש:</strong> {asset.plot}</div>
              <div><strong>גוש:</strong> {asset.block}</div>
              <div><strong>חלקה:</strong> {asset.parcel}</div>
              <div><strong>בעלים:</strong> {asset.owner}</div>
              <div><strong>מפתח NFT:</strong> <code>{parcelBlockKey}</code></div>
            </div>
          </div>

          {!isGanacheConnected && (
            <div className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <p className="text-sm text-yellow-700">
                Ganache לא מחובר. יש להפעיל את Ganache על פורט 7545
              </p>
            </div>
          )}

          {isAlreadyTokenized && (
            <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
              <Badge variant="success">כבר טוקנייז</Badge>
              <p className="text-sm text-green-700">
                הנכס כבר הומר ל-NFT
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            ביטול
          </Button>
          <Button
            onClick={handleTokenize}
            disabled={isTokenizing || !isGanacheConnected || isAlreadyTokenized}
          >
            {isTokenizing ? 'מטוקנייז...' : 'טוקנייז נכס'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TokenizeAssetDialog;
