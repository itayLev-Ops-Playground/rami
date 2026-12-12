
import React from 'react';
import { Building2, CreditCard, TrendingUp, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const BankDashboard = () => {
  const accounts = [
    { id: 1, name: 'John Smith', type: 'Savings', balance: '$25,340', status: 'Active' },
    { id: 2, name: 'ABC Corp', type: 'Business', balance: '$145,780', status: 'Active' },
    { id: 3, name: 'Jane Doe', type: 'Checking', balance: '$8,920', status: 'Active' },
  ];

  const loans = [
    { id: 1, borrower: 'Mike Johnson', amount: '$250,000', type: 'Mortgage', status: 'Approved' },
    { id: 2, borrower: 'Tech Startup LLC', amount: '$50,000', type: 'Business', status: 'Under Review' },
    { id: 3, borrower: 'Sarah Wilson', amount: '$15,000', type: 'Personal', status: 'Pending' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-600 rounded-lg">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Bank Dashboard</h1>
          </div>
          <p className="text-gray-600">Manage accounts, loans, and financial services</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-white shadow-sm border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Accounts</p>
                  <p className="text-2xl font-bold text-gray-900">1,247</p>
                </div>
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Users className="h-5 w-5 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-sm border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Deposits</p>
                  <p className="text-2xl font-bold text-gray-900">$5.2M</p>
                </div>
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-sm border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Loans</p>
                  <p className="text-2xl font-bold text-gray-900">89</p>
                </div>
                <div className="p-2 bg-blue-100 rounded-lg">
                  <CreditCard className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-sm border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Branches</p>
                  <p className="text-2xl font-bold text-gray-900">12</p>
                </div>
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Building2 className="h-5 w-5 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="text-xl text-gray-900">Recent Accounts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {accounts.map((account) => (
                  <div key={account.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{account.name}</h3>
                        <p className="text-sm text-gray-600">{account.type} Account</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        {account.status}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {account.balance}
                      </div>
                      <Button variant="outline" size="sm">
                        View Account
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="text-xl text-gray-900">Loan Applications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {loans.map((loan) => (
                  <div key={loan.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{loan.borrower}</h3>
                        <p className="text-sm text-gray-600">{loan.type} Loan</p>
                      </div>
                      <Badge 
                        className={loan.status === 'Approved' 
                          ? 'bg-green-100 text-green-800' 
                          : loan.status === 'Under Review'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-blue-100 text-blue-800'
                        }
                      >
                        {loan.status}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="text-lg font-semibold text-gray-900">
                        {loan.amount}
                      </div>
                      <Button variant="outline" size="sm">
                        Review
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BankDashboard;
