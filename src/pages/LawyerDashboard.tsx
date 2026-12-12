
import React from 'react';
import { Scale, FileText, Clock, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const LawyerDashboard = () => {
  const cases = [
    { id: 1, title: 'Property Dispute', client: 'John Smith', status: 'Active', priority: 'High', nextHearing: '2024-01-20' },
    { id: 2, title: 'Contract Review', client: 'ABC Corp', status: 'Pending', priority: 'Medium', nextHearing: '2024-01-25' },
    { id: 3, title: 'Employment Case', client: 'Jane Doe', status: 'Closed', priority: 'Low', nextHearing: 'N/A' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <Scale className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Lawyer Dashboard</h1>
          </div>
          <p className="text-gray-600">Manage your legal cases and client matters</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-white shadow-sm border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Cases</p>
                  <p className="text-2xl font-bold text-gray-900">12</p>
                </div>
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Scale className="h-5 w-5 text-indigo-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-sm border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Clients</p>
                  <p className="text-2xl font-bold text-gray-900">45</p>
                </div>
                <div className="p-2 bg-green-100 rounded-lg">
                  <Users className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-sm border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Documents</p>
                  <p className="text-2xl font-bold text-gray-900">156</p>
                </div>
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-sm border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Hours Billed</p>
                  <p className="text-2xl font-bold text-gray-900">240</p>
                </div>
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Clock className="h-5 w-5 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-white shadow-sm border-0">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">Current Cases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cases.map((case_) => (
                <div key={case_.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{case_.title}</h3>
                      <p className="text-sm text-gray-600">Client: {case_.client}</p>
                    </div>
                    <div className="flex gap-2">
                      <Badge 
                        variant={case_.status === 'Active' ? 'default' : case_.status === 'Pending' ? 'secondary' : 'outline'}
                        className={case_.status === 'Active' 
                          ? 'bg-green-100 text-green-800' 
                          : case_.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                        }
                      >
                        {case_.status}
                      </Badge>
                      <Badge 
                        variant="outline"
                        className={case_.priority === 'High' 
                          ? 'border-red-200 text-red-800' 
                          : case_.priority === 'Medium'
                          ? 'border-yellow-200 text-yellow-800'
                          : 'border-green-200 text-green-800'
                        }
                      >
                        {case_.priority}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                      Next Hearing: {case_.nextHearing}
                    </div>
                    <Button variant="outline" size="sm">
                      View Case
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LawyerDashboard;
