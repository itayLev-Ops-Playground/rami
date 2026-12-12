
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Coins, ExternalLink } from 'lucide-react';
import { useNFT } from '@/hooks/useNFT';

const TokenizedAssetsView = () => {
  const { tokens, isGanacheConnected } = useNFT();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">נכסים מטוקניים</h2>
          <p className="text-gray-600">NFTs שנוצרו מנכסים במערכת</p>
        </div>
        <Badge variant={isGanacheConnected ? "success" : "destructive"}>
          {isGanacheConnected ? "מחובר ל-Ganache" : "לא מחובר ל-Ganache"}
        </Badge>
      </div>

      {!isGanacheConnected && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-yellow-800">
              <Coins className="h-5 w-5" />
              <p className="font-medium">Ganache לא מחובר</p>
            </div>
            <p className="text-sm text-yellow-700 mt-2">
              יש להפעיל את Ganache על פורט 7545 כדי לראות NFTs
            </p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Coins className="h-5 w-5" />
            רשימת NFTs ({tokens.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {tokens.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Coins className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>אין נכסים מטוקניים עדיין</p>
              <p className="text-sm">השתמש בכפתור "טוקנייז" בעמוד ניהול הנכסים</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Token ID</TableHead>
                  <TableHead>שם NFT</TableHead>
                  <TableHead>מפתח נכס</TableHead>
                  <TableHead>בעלים</TableHead>
                  <TableHead>תאריך יצירה</TableHead>
                  <TableHead>פעולות</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tokens.map((token) => (
                  <TableRow key={token.tokenId}>
                    <TableCell>
                      <code className="bg-gray-100 px-2 py-1 rounded text-xs">
                        #{token.tokenId}
                      </code>
                    </TableCell>
                    <TableCell className="font-medium">{token.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{token.assetKey}</Badge>
                    </TableCell>
                    <TableCell>
                      <code className="bg-blue-50 px-2 py-1 rounded text-xs">
                        {token.owner.slice(0, 8)}...{token.owner.slice(-6)}
                      </code>
                    </TableCell>
                    <TableCell>
                      {token.createdAt.toLocaleDateString('he-IL')}
                    </TableCell>
                    <TableCell>
                      {token.transactionHash && (
                        <a
                          href={`https://etherscan.io/tx/${token.transactionHash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm"
                        >
                          <ExternalLink className="h-3 w-3" />
                          צפה בטרנזקציה
                        </a>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TokenizedAssetsView;
