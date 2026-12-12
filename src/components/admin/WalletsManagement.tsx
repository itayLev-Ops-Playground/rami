
import React, { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Copy, RefreshCw, Wallet } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNFT } from '@/hooks/useNFT';
import { useAuth } from '@/hooks/useAuth';

const WalletsManagement = () => {
  const { wallets, updateWalletBalance, isGanacheConnected } = useNFT();
  const { allUsers } = useAuth();
  const { toast } = useToast();

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "הועתק בהצלחה",
      description: `${type} הועתק ללוח`,
    });
  };

  const handleRefreshBalance = (wallet: any) => {
    updateWalletBalance(wallet);
    toast({
      title: "מעדכן יתרה",
      description: "היתרה מתעדכנת...",
    });
  };

  const getUserByWallet = (userId: string) => {
    return allUsers.find(user => user.id === userId);
  };

  useEffect(() => {
    // Update all wallet balances on component mount
    wallets.forEach(wallet => {
      updateWalletBalance(wallet);
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">ניהול ארנקים</h2>
          <p className="text-gray-600">ארנקי Ethereum של המשתמשים במערכת</p>
        </div>
        <Badge variant={isGanacheConnected ? "success" : "destructive"}>
          {isGanacheConnected ? "מחובר ל-Ganache" : "לא מחובר ל-Ganache"}
        </Badge>
      </div>

      {!isGanacheConnected && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-yellow-800">
              <Wallet className="h-5 w-5" />
              <p className="font-medium">Ganache לא מחובר</p>
            </div>
            <p className="text-sm text-yellow-700 mt-2">
              יש להפעיל את Ganache על פורט 7545 כדי לאפשר פונקציונליות blockchain
            </p>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {wallets.map((wallet) => {
          const user = getUserByWallet(wallet.userId);
          return (
            <Card key={wallet.userId}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Wallet className="h-5 w-5" />
                    {user?.name || 'משתמש לא ידוע'}
                  </div>
                  <Badge variant="secondary">{user?.title}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">כתובת ארנק</label>
                  <div className="flex items-center gap-2 mt-1">
                    <code className="flex-1 p-2 bg-gray-100 rounded text-xs font-mono break-all">
                      {wallet.address}
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(wallet.address, 'כתובת')}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">מפתח פרטי</label>
                  <div className="flex items-center gap-2 mt-1">
                    <code className="flex-1 p-2 bg-red-50 border border-red-200 rounded text-xs font-mono break-all">
                      {wallet.privateKey}
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(wallet.privateKey, 'מפתח פרטי')}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-red-600 mt-1">
                    ⚠️ אל תשתף את המפתח הפרטי עם אף אחד
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-sm font-medium text-gray-700">יתרה</label>
                    <p className="text-lg font-bold">{wallet.balance} ETH</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleRefreshBalance(wallet)}
                    disabled={!isGanacheConnected}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    רענן
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default WalletsManagement;
