'use client'

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Smartphone, QrCode, ExternalLink, Download, Play } from "lucide-react";

export function DemoInstructions() {
  return (
    <Card className="wallet-card border-blue-200/20 bg-blue-50/5">
      <CardHeader>
        <CardTitle className="flex items-center text-blue-600">
          <Play className="w-5 h-5 mr-2" />
          How to Test WalletConnect
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <h4 className="font-semibold">Step-by-Step Demo:</h4>
          <ol className="space-y-3 text-sm">
            <li className="flex items-start">
              <Badge variant="outline" className="mr-3 mt-0.5 w-6 h-6 p-0 flex items-center justify-center text-xs">
                1
              </Badge>
              <div>
                <strong>Download Bifrost Wallet</strong>
                <p className="text-muted-foreground text-xs mt-1">
                  Install Bifrost wallet on your mobile device
                </p>
                <a 
                  href="https://bifrostwallet.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs text-blue-600 hover:text-blue-800 mt-1"
                >
                  <Download className="w-3 h-3 mr-1" />
                  Download Bifrost
                </a>
              </div>
            </li>
            
            <li className="flex items-start">
              <Badge variant="outline" className="mr-3 mt-0.5 w-6 h-6 p-0 flex items-center justify-center text-xs">
                2
              </Badge>
              <div>
                <strong>Initialize the Demo</strong>
                <p className="text-muted-foreground text-xs mt-1">
                  Click "Initialize Wallet" button above
                </p>
              </div>
            </li>
            
            <li className="flex items-start">
              <Badge variant="outline" className="mr-3 mt-0.5 w-6 h-6 p-0 flex items-center justify-center text-xs">
                3
              </Badge>
              <div>
                <strong>Scan QR Code</strong>
                <p className="text-muted-foreground text-xs mt-1">
                  Open Bifrost wallet and scan the QR code that appears
                </p>
                <div className="flex items-center mt-1 text-xs text-muted-foreground">
                  <Smartphone className="w-3 h-3 mr-1" />
                  Bifrost → Scan QR Code
                </div>
              </div>
            </li>
            
            <li className="flex items-start">
              <Badge variant="outline" className="mr-3 mt-0.5 w-6 h-6 p-0 flex items-center justify-center text-xs">
                4
              </Badge>
              <div>
                <strong>Approve Connection</strong>
                <p className="text-muted-foreground text-xs mt-1">
                  In Bifrost wallet, approve the connection request
                </p>
              </div>
            </li>
          </ol>
        </div>

        <div className="pt-4 border-t border-border">
          <h4 className="font-semibold text-sm mb-2">What is WalletConnect URI?</h4>
          <p className="text-xs text-muted-foreground mb-3">
            A WalletConnect URI is a special link that contains connection information. 
            It looks like: <code className="bg-muted px-1 rounded text-xs">wc:1234...@2?relay-protocol=irn</code>
          </p>
          
          <div className="space-y-2">
            <div className="flex items-center text-xs">
              <QrCode className="w-3 h-3 mr-2 text-primary" />
              <span>QR Code = Visual representation of the URI</span>
            </div>
            <div className="flex items-center text-xs">
              <ExternalLink className="w-3 h-3 mr-2 text-accent" />
              <span>URI = Direct link for programmatic connections</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
