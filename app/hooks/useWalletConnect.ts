'use client'

import { useState, useEffect, useCallback } from 'react';
import { walletConnectService } from '../lib/walletConnect';
import { useToast } from './use-toast';

interface WalletConnectState {
  isConnected: boolean;
  isInitialized: boolean;
  isLoading: boolean;
  sessions: Record<string, unknown>;
  pairings: unknown[];
  error: string | null;
}

export function useWalletConnect() {
  const { toast } = useToast();
  
  const [state, setState] = useState<WalletConnectState>({
    isConnected: false,
    isInitialized: false,
    isLoading: false,
    sessions: {},
    pairings: [],
    error: null,
  });

  // Initialize WalletConnect
  const initialize = useCallback(async () => {
    if (state.isInitialized || state.isLoading) return;
    
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      await walletConnectService.initialize();
      const sessions = walletConnectService.getActiveSessions();
      const pairings = walletConnectService.getPairings();
      
      setState(prev => ({
        ...prev,
        isInitialized: true,
        isLoading: false,
        sessions,
        pairings,
        isConnected: Object.keys(sessions).length > 0,
      }));
      
      toast({
        title: "Wallet Ready",
        description: "WalletConnect initialized successfully",
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to initialize';
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
      
      toast({
        title: "Initialization Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  }, [state.isInitialized, state.isLoading, toast]);

  // Connect with URI
  const connectUri = useCallback(async (uri: string) => {
    if (!state.isInitialized) {
      toast({
        title: "Not Initialized",
        description: "Please initialize WalletConnect first",
        variant: "destructive",
      });
      return;
    }

    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      await walletConnectService.connectUri(uri);
      
      toast({
        title: "Connection Initiated",
        description: "Pairing with dApp...",
      });
      
      setState(prev => ({ ...prev, isLoading: false }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Connection failed';
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
      
      toast({
        title: "Connection Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  }, [state.isInitialized, toast]);

  // Disconnect session
  const disconnectSession = useCallback(async (topic: string) => {
    setState(prev => ({ ...prev, isLoading: true }));
    
    try {
      await walletConnectService.disconnectSession(topic);
      const sessions = walletConnectService.getActiveSessions();
      
      setState(prev => ({
        ...prev,
        isLoading: false,
        sessions,
        isConnected: Object.keys(sessions).length > 0,
      }));
      
      toast({
        title: "Session Disconnected",
        description: "Successfully disconnected from dApp",
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Disconnect failed';
      setState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
      
      toast({
        title: "Disconnect Failed", 
        description: errorMessage,
        variant: "destructive",
      });
    }
  }, [toast]);

  // Listen for WalletConnect events
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleSessionApproved = () => {
      const sessions = walletConnectService.getActiveSessions();
      setState(prev => ({
        ...prev,
        sessions,
        isConnected: true,
      }));
      
      toast({
        title: "Connected!",
        description: "Successfully connected to dApp",
      });
    };

    const handleRequestHandled = () => {
      toast({
        title: "Request Processed",
        description: "Transaction request handled successfully",
      });
    };

    window.addEventListener('wallet-session-approved', handleSessionApproved as EventListener);
    window.addEventListener('wallet-request-handled', handleRequestHandled as EventListener);

    return () => {
      window.removeEventListener('wallet-session-approved', handleSessionApproved as EventListener);
      window.removeEventListener('wallet-request-handled', handleRequestHandled as EventListener);
    };
  }, [toast]);

  return {
    ...state,
    initialize,
    connectUri,
    disconnectSession,
  };
}