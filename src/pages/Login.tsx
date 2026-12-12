
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    if (!email || !password) {
      toast({
        title: "פרטי התחברות חסרים",
        description: "אנא הזן גם אימייל וגם סיסמה.",
        variant: "destructive"
      });
      setIsLoading(false);
      return;
    }

    const result = login(email, password);
    
    if (result.success && result.user) {
      toast({
        title: "התחברות בוצעה בהצלחה",
        description: `ברוך הבא ${result.user.name}!`,
      });

      // Navigate based on user role
      switch (result.user.role) {
        case 'system-admin':
          navigate('/admin');
          break;
        case 'private':
          navigate('/rami');
          break;
        case 'contractor':
          navigate('/contractor');
          break;
        case 'lawyer':
          navigate('/lawyer');
          break;
        case 'bank':
          navigate('/bank');
          break;
        default:
          navigate('/');
      }
    } else {
      toast({
        title: "התחברות נכשלה",
        description: result.error || "אנא בדוק את פרטי ההתחברות שלך.",
        variant: "destructive"
      });
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-md bg-white shadow-xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-blue-600 rounded-full">
              <LogIn className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            התחברות למערכת
          </CardTitle>
          <p className="text-gray-600">מערכת טוקניזציה רמ"י</p>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                אימייל
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1"
                placeholder="הזן את האימייל שלך"
                required
                disabled={isLoading}
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                סיסמה
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1"
                placeholder="הזן את הסיסמה שלך"
                required
                disabled={isLoading}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={isLoading}
            >
              {isLoading ? 'מתחבר...' : 'התחבר'}
            </Button>
          </form>

          {/* Demo credentials helper */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-700 mb-2">פרטי התחברות לדמו:</h4>
            <div className="text-xs text-gray-600 space-y-1">
              <div><strong>מנהל מערכת:</strong> admin@demo.com / admin123</div>
              <div><strong>בעל נכסים:</strong> rami@demo.com / rami123</div>
              <div><strong>קבלן:</strong> contractor@demo.com / contractor123</div>
              <div><strong>עו"ד:</strong> lawyer@demo.com / lawyer123</div>
              <div><strong>בנק:</strong> bank@demo.com / bank123</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
