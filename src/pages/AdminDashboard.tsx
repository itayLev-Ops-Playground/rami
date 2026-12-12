import React, { useState } from 'react';
import { Users, Home, Settings, BarChart3, Plus, Search, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';
import { useAssets } from '@/hooks/useAssets';
import { Asset } from '@/types/asset';
import NavigationBar from '@/components/navigation/NavigationBar';
import WalletsManagement from '@/components/admin/WalletsManagement';
import TokenizeAssetDialog from '@/components/admin/TokenizeAssetDialog';
import TokenizedAssetsView from '@/components/admin/TokenizedAssetsView';

const AdminDashboard = () => {
  const { allUsers } = useAuth();
  const { assets } = useAssets();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [isTokenizeDialogOpen, setIsTokenizeDialogOpen] = useState(false);

  const filteredUsers = allUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'system-admin':
        return 'bg-red-100 text-red-800';
      case 'private':
        return 'bg-blue-100 text-blue-800';
      case 'contractor':
        return 'bg-orange-100 text-orange-800';
      case 'lawyer':
        return 'bg-purple-100 text-purple-800';
      case 'bank':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleTokenizeAsset = (asset: Asset) => {
    setSelectedAsset(asset);
    setIsTokenizeDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationBar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">לוח בקרה מנהל מערכת</h1>
          <p className="text-gray-600 mt-2">ניהול משתמשים ונכסים במערכת</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">סה"כ משתמשים</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{allUsers.length}</div>
              <p className="text-xs text-muted-foreground">
                {allUsers.filter(u => u.isActive).length} פעילים
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">סה"כ נכסים</CardTitle>
              <Home className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{assets.length}</div>
              <p className="text-xs text-muted-foreground">
                {assets.reduce((sum, asset) => sum + asset.plotArea, 0)} מ"ר
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">קבלנים</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {allUsers.filter(u => u.role === 'contractor').length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">בעלי נכסים</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {allUsers.filter(u => u.role === 'private').length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList>
            <TabsTrigger value="users">ניהול משתמשים</TabsTrigger>
            <TabsTrigger value="assets">ניהול נכסים</TabsTrigger>
            <TabsTrigger value="tokenized">נכסים מטוקניים</TabsTrigger>
            <TabsTrigger value="wallets">ניהול ארנקים</TabsTrigger>
            <TabsTrigger value="settings">הגדרות מערכת</TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>משתמשי המערכת</CardTitle>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    הוסף משתמש
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2 mb-4">
                  <Search className="h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="חפש משתמשים..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-sm"
                  />
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>משתמש</TableHead>
                      <TableHead>תפקיד</TableHead>
                      <TableHead>סטטוס</TableHead>
                      <TableHead>התחברות אחרונה</TableHead>
                      <TableHead>פעולות</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-blue-600 text-white">
                                {getInitials(user.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{user.name}</div>
                              <div className="text-sm text-gray-500">{user.email}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getRoleBadgeColor(user.role)}>
                            {user.title}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={user.isActive ? "success" : "secondary"}>
                            {user.isActive ? "פעיל" : "לא פעיל"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString('he-IL') : 'מעולם לא'}
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm">
                            עריכה
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="assets" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>ניהול נכסים ו-NFTs</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>מגרש</TableHead>
                      <TableHead>גוש</TableHead>
                      <TableHead>חלקה</TableHead>
                      <TableHead>בעלים</TableHead>
                      <TableHead>שטח</TableHead>
                      <TableHead>פעולות</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {assets.map((asset) => (
                      <TableRow key={asset.id}>
                        <TableCell>{asset.plot}</TableCell>
                        <TableCell>{asset.block}</TableCell>
                        <TableCell>{asset.parcel}</TableCell>
                        <TableCell>{asset.owner}</TableCell>
                        <TableCell>{asset.plotArea} מ"ר</TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleTokenizeAsset(asset)}
                          >
                            <Wallet className="h-4 w-4 mr-2" />
                            טוקנייז
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tokenized" className="space-y-6">
            <TokenizedAssetsView />
          </TabsContent>

          <TabsContent value="wallets" className="space-y-6">
            <WalletsManagement />
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>הגדרות מערכת</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">הגדרות מערכת יתווספו בקרוב...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <TokenizeAssetDialog
        asset={selectedAsset}
        isOpen={isTokenizeDialogOpen}
        onClose={() => setIsTokenizeDialogOpen(false)}
      />
    </div>
  );
};

export default AdminDashboard;
