'use client'

import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { useWalletConnect } from '../hooks/useWalletConnect';
import { Wallet, Zap, Globe, Shield, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

export function WalletStatus() {
  const { isInitialized, isConnected, isLoading, sessions } = useWalletConnect();
  
  const sessionCount = Object.keys(sessions).length;
  
  return (
    <Card className="wallet-card">
      <CardContent className="p-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center transition-all",
              isConnected 
                ? "bg-gradient-to-r from-primary to-accent animate-pulse-glow" 
                : "bg-muted"
            )}>
              <Wallet className={cn(
                "w-6 h-6",
                isConnected ? "text-primary-foreground" : "text-muted-foreground"
              )} />
            </div>
            {isLoading && (
              <div className="absolute -top-1 -right-1">
                <Activity className="w-4 h-4 text-primary animate-pulse" />
              </div>
            )}
          </div>
          
          <div className="flex-1">
            <h3 className="font-semibold text-lg">Bifrost Wallet</h3>
            <p className="text-sm text-muted-foreground">XRPL WalletConnect Integration</p>
          </div>
          
          <div className="flex flex-col space-y-2">
            <Badge 
              variant={isInitialized ? "default" : "secondary"}
              className={cn(
                "flex items-center space-x-1 justify-center",
                isInitialized && "bg-primary text-primary-foreground"
              )}
            >
              <Shield className="w-3 h-3" />
              <span>{isInitialized ? "Ready" : "Inactive"}</span>
            </Badge>
            
            {sessionCount > 0 && (
              <Badge 
                variant="outline" 
                className="flex items-center space-x-1 justify-center bg-accent/10 text-accent border-accent/20"
              >
                <Globe className="w-3 h-3" />
                <span>{sessionCount} Session{sessionCount !== 1 ? 's' : ''}</span>
              </Badge>
            )}
          </div>
        </div>
        
        {isConnected && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Zap className="w-4 h-4 text-primary" />
              <span>Ready to process XRPL transactions</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
