
import React from 'react';
import { Hammer, FileText, Calendar, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const ContractorDashboard = () => {
  const projects = [
    { id: 1, name: 'שיפוץ משרדים', status: 'בתהליך', deadline: '2024-01-15', budget: '₪200,000' },
    { id: 2, name: 'שיפוץ מטבח', status: 'תכנון', deadline: '2024-02-01', budget: '₪100,000' },
    { id: 3, name: 'שדרוג חדר אמבטיה', status: 'הושלם', deadline: '2023-12-15', budget: '₪60,000' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-orange-600 rounded-lg">
              <Hammer className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">לוח הבקרה של הקבלן</h1>
          </div>
          <p className="text-gray-600">נהל את פרויקטי הבנייה והחוזים שלך</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-white shadow-sm border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">פרויקטים פעילים</p>
                  <p className="text-2xl font-bold text-gray-900">3</p>
                </div>
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Hammer className="h-5 w-5 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-sm border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">סך התקציב</p>
                  <p className="text-2xl font-bold text-gray-900">₪360K</p>
                </div>
                <div className="p-2 bg-green-100 rounded-lg">
                  <DollarSign className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-sm border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">חוזים</p>
                  <p className="text-2xl font-bold text-gray-900">8</p>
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
                  <p className="text-sm text-gray-600">מתוכננים</p>
                  <p className="text-2xl font-bold text-gray-900">2</p>
                </div>
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Calendar className="h-5 w-5 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-white shadow-sm border-0">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">פרויקטים נוכחיים</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-900">{project.name}</h3>
                    <Badge 
                      variant={project.status === 'הושלם' ? 'default' : 'secondary'}
                      className={project.status === 'הושלם' 
                        ? 'bg-green-100 text-green-800' 
                        : project.status === 'בתהליך'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                      }
                    >
                      {project.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                      <span>מועד סיום: {new Date(project.deadline).toLocaleDateString('he-IL')}</span>
                      <span className="mr-4">תקציב: {project.budget}</span>
                    </div>
                    <Button variant="outline" size="sm">
                      צפה בפרטים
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

export default ContractorDashboard;
