'use client'

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { useWalletConnect } from '../hooks/useWalletConnect';
import { Loader2, Link, QrCode, Wallet, Zap, Shield, Globe } from 'lucide-react';
import { cn } from '../lib/utils';

export function WalletConnectCard() {
  const [uri, setUri] = useState('');
  const { 
    initialize, 
    connectUri, 
    disconnectSession,
    isInitialized, 
    isLoading, 
    isConnected, 
    sessions, 
    error 
  } = useWalletConnect();

  const handleConnect = async () => {
    if (!uri.trim()) return;
    
    await connectUri(uri);
    setUri('');
  };

  const activeSessions = Object.entries(sessions) as Array<[string, { peer: { metadata: { name: string; url: string } } }]>;

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Main Wallet Card */}
      <Card className="wallet-card">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center animate-pulse-glow">
                <Wallet className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Bifrost Wallet Connect
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Connect to XRPL dApps using WalletConnect protocol
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Status Section */}
          <div className="flex items-center justify-center space-x-4">
            <Badge 
              variant={isInitialized ? "default" : "secondary"}
              className={cn(
                "px-4 py-2 font-medium",
                isInitialized && "bg-primary text-primary-foreground"
              )}
            >
              <Shield className="w-4 h-4 mr-2" />
              {isInitialized ? "Initialized" : "Not Initialized"}
            </Badge>
            
            <Badge 
              variant={isConnected ? "default" : "secondary"}
              className={cn(
                "px-4 py-2 font-medium",
                isConnected && "bg-accent text-accent-foreground"
              )}
            >
              <Globe className="w-4 h-4 mr-2" />
              {isConnected ? "Connected" : "Disconnected"}
            </Badge>
          </div>

          {error && (
            <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-center">
              <p className="text-destructive text-sm">{error}</p>
            </div>
          )}

          {/* Initialize Button */}
          {!isInitialized && (
            <Button 
              onClick={initialize}
              disabled={isLoading}
              className="btn-connect w-full py-6 text-lg font-semibold"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Initializing...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5 mr-2" />
                  Initialize Wallet
                </>
              )}
            </Button>
          )}

          {/* Connection Section */}
          {isInitialized && (
            <div className="space-y-4">
              <Separator />
              
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <QrCode className="w-5 h-5 mr-2 text-primary" />
                  Connect to dApp
                </h3>
                
                <div className="flex space-x-2">
                  <Input
                    placeholder="Paste WalletConnect URI here..."
                    value={uri}
                    onChange={(e) => setUri(e.target.value)}
                    className="flex-1"
                    disabled={isLoading}
                  />
                  <Button 
                    onClick={handleConnect}
                    disabled={!uri.trim() || isLoading}
                    className="btn-connect px-6"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <Link className="w-4 h-4 mr-2" />
                        Connect
                      </>
                    )}
                  </Button>
                </div>
                
                <p className="text-xs text-muted-foreground mt-2">
                  Copy the WalletConnect URI from any compatible dApp and paste it above
                </p>
              </div>
            </div>
          )}

          {/* Active Sessions */}
          {activeSessions.length > 0 && (
            <div className="space-y-3">
              <Separator />
              
              <h3 className="text-lg font-semibold flex items-center">
                <Globe className="w-5 h-5 mr-2 text-accent" />
                Active Sessions ({activeSessions.length})
              </h3>
              
              <div className="space-y-2">
                {activeSessions.map(([topic, session]) => (
                  <div key={topic} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border">
                    <div>
                      <p className="font-medium text-sm">{session.peer.metadata.name}</p>
                      <p className="text-xs text-muted-foreground">{session.peer.metadata.url}</p>
                    </div>
                    <Button
                      onClick={() => disconnectSession(topic)}
                      variant="outline"
                      size="sm"
                      disabled={isLoading}
                    >
                      Disconnect
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* XRPL Info Card */}
      <Card className="wallet-card">
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 mr-3"></div>
            XRP Ledger Integration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold text-primary mb-2">Supported Methods</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Sign Transactions</li>
                <li>• Sign Messages</li>
                <li>• Get Account Info</li>
                <li>• Submit Transactions</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-accent mb-2">Network</h4>
              <div className="space-y-2">
                <Badge variant="outline" className="mr-2">XRPL Mainnet</Badge>
                <p className="text-muted-foreground text-xs">
                  Connected to XRP Ledger mainnet for production dApps
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
