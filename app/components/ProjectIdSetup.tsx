'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';
import { ExternalLink, Key, AlertTriangle } from 'lucide-react';

export function ProjectIdSetup() {
  const openReownDashboard = () => {
    window.open('https://dashboard.reown.com/', '_blank');
  };

  return (
    <Card className="wallet-card border-amber-200/20 bg-amber-50/5">
      <CardHeader>
        <CardTitle className="flex items-center text-amber-600">
          <Key className="w-5 h-5 mr-2" />
          Setup Required
        </CardTitle>
        <CardDescription>
          Configure your Reown Project ID to enable WalletConnect functionality
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <Alert className="border-amber-200/30 bg-amber-50/10">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          <AlertDescription className="text-amber-700">
            This demo uses a placeholder Project ID. To connect real wallets, you need to set up your own Reown project.
          </AlertDescription>
        </Alert>

        <div className="space-y-3">
          <h4 className="font-semibold">Setup Steps:</h4>
          <ol className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start">
              <Badge variant="outline" className="mr-3 mt-0.5 w-6 h-6 p-0 flex items-center justify-center text-xs">
                1
              </Badge>
              <div>
                Visit the Reown Dashboard and create a new project
              </div>
            </li>
            <li className="flex items-start">
              <Badge variant="outline" className="mr-3 mt-0.5 w-6 h-6 p-0 flex items-center justify-center text-xs">
                2
              </Badge>
              <div>
                Copy your Project ID from the dashboard
              </div>
            </li>
            <li className="flex items-start">
              <Badge variant="outline" className="mr-3 mt-0.5 w-6 h-6 p-0 flex items-center justify-center text-xs">
                3
              </Badge>
              <div>
                Replace the placeholder in <code className="px-1 py-0.5 bg-muted rounded text-xs">src/lib/walletConnect.ts</code>
              </div>
            </li>
          </ol>
        </div>

        <Button 
          onClick={openReownDashboard}
          className="w-full btn-connect"
        >
          <ExternalLink className="w-4 h-4 mr-2" />
          Open Reown Dashboard
        </Button>
        
        <p className="text-xs text-muted-foreground text-center">
          Free tier includes 1,000 monthly requests - perfect for testing and small projects
        </p>
      </CardContent>
    </Card>
  );
}
