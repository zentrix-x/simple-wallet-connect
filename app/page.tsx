'use client'

import dynamic from 'next/dynamic';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { ExternalLink, Book, TestTube } from 'lucide-react';

// Dynamic imports for client-side components
const WalletConnectCard = dynamic(() => import('./components/WalletConnectCard').then(mod => ({ default: mod.WalletConnectCard })), { ssr: false });
const WalletStatus = dynamic(() => import('./components/WalletStatus').then(mod => ({ default: mod.WalletStatus })), { ssr: false });
const ProjectIdSetup = dynamic(() => import('./components/ProjectIdSetup').then(mod => ({ default: mod.ProjectIdSetup })), { ssr: false });
const DemoInstructions = dynamic(() => import('./components/DemoInstructions').then(mod => ({ default: mod.DemoInstructions })), { ssr: false });

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/6"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/15 to-accent/15 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-l from-accent/12 to-primary/12 rounded-full blur-2xl animate-pulse-glow"></div>
      <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-gradient-to-tr from-destructive/8 to-primary/8 rounded-full blur-xl opacity-60 animate-float"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            XRPL Wallet Connect
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-6 max-w-2xl mx-auto">
            Connect your Bifrost wallet to XRPL decentralized applications using WalletConnect protocol
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Badge variant="outline" className="px-4 py-2">
              <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
              XRPL Native
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              <span className="w-2 h-2 bg-accent rounded-full mr-2"></span>
              WalletConnect v2
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Bifrost Ready
            </Badge>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-12">
          {/* Wallet Status - Sidebar */}
          <div className="xl:col-span-1 space-y-6">
            <WalletStatus />
            
            {/* Demo Instructions */}
            <DemoInstructions />
            
            {/* Project ID Setup Notice */}
            <ProjectIdSetup />
            
            {/* Quick Info Card */}
            <Card className="wallet-card">
              <CardHeader>
                <CardTitle className="text-lg">How it Works</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-primary">1</span>
                  </div>
                  <p>Initialize your Bifrost wallet connection</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-primary">2</span>
                  </div>
                  <p>Scan QR code or copy WalletConnect URI</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-primary">3</span>
                  </div>
                  <p>Approve connection in your Bifrost wallet</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-accent">4</span>
                  </div>
                  <p>Start interacting with XRPL dApps securely</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Wallet Interface */}
          <div className="xl:col-span-2">
            <WalletConnectCard />
          </div>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          <a 
            href="https://appkit-lab.reown.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center hover:text-primary transition-colors"
          >
            <TestTube className="w-4 h-4 mr-2" />
            Test with AppKit Lab
          </a>
          <a 
            href="https://bifrostwallet.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center hover:text-primary transition-colors"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Bifrost Wallet
          </a>
          <a 
            href="https://docs.reown.com/walletkit/web/usage" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center hover:text-accent transition-colors"
          >
            <Book className="w-4 h-4 mr-2" />
            WalletConnect Docs
          </a>
          <a 
            href="https://xrpl.org" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center hover:text-primary transition-colors"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            XRPL.org
          </a>
        </div>
      </div>
    </div>
  );
}