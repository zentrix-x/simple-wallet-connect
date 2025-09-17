/* eslint-disable @typescript-eslint/no-explicit-any */
import { Core } from "@walletconnect/core";
import { WalletKit } from "@reown/walletkit";
import { buildApprovedNamespaces, getSdkError } from "@walletconnect/utils";

// XRPL namespace configuration
export const XRPL_NAMESPACE = "xrpl";
export const XRPL_CHAINS = ["xrpl:0"]; // XRPL Mainnet
export const XRPL_METHODS = [
  "xrpl_signTransaction",
  "xrpl_signMessage", 
  "xrpl_getAccount",
  "xrpl_submitTransaction"
];
export const XRPL_EVENTS = ["chainChanged", "accountsChanged"];

// Bifrost Wallet specific configuration
export const BIFROST_METADATA = {
  name: "Bifrost Wallet Connect",
  description: "Connect to XRPL dApps with Bifrost Wallet",
  url: typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000',
  icons: ["https://bifrostwallet.com/favicon.ico"]
};

class WalletConnectService {
  public walletKit: InstanceType<typeof WalletKit> | null = null;
  public core: InstanceType<typeof Core> | null = null;
  public isInitialized = false;
  private projectId: string;

  constructor(projectId: string) {
    this.projectId = projectId;
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      // Initialize Core
      this.core = new Core({
        projectId: this.projectId,
      });

      // Initialize WalletKit
      this.walletKit = await WalletKit.init({
        core: this.core,
        metadata: BIFROST_METADATA,
      });

      this.setupEventListeners();
      this.isInitialized = true;
      console.log("✅ WalletKit initialized successfully");
    } catch (error) {
      console.error("❌ Failed to initialize WalletKit:", error);
      throw error;
    }
  }

  private setupEventListeners(): void {
    if (!this.walletKit) return;

    // Handle session proposals
    this.walletKit.on("session_proposal", async (event) => {
      console.log("📝 Session proposal received:", event);
      await this.handleSessionProposal(event);
    });

    // Handle session requests
    this.walletKit.on("session_request", async (event) => {
      console.log("🔄 Session request received:", event);
      await this.handleSessionRequest(event);
    });

    // Handle session deletions
    this.walletKit.on("session_delete", (event) => {
      console.log("🗑️ Session deleted:", event);
    });
  }

  private async handleSessionProposal(event: { id: number; params: any }): Promise<void> {
    try {
      const { id, params } = event;
      
      // Define supported namespaces for XRPL
      const supportedNamespaces = {
        [XRPL_NAMESPACE]: {
          chains: XRPL_CHAINS,
          methods: XRPL_METHODS,
          events: XRPL_EVENTS,
          accounts: ["xrpl:0:rExampleXRPLAddress123456789"] // Demo account
        }
      };

      // Build approved namespaces
      const approvedNamespaces = buildApprovedNamespaces({
        proposal: params,
        supportedNamespaces
      });

      // Approve the session
      const session = await this.walletKit!.approveSession({
        id,
        namespaces: approvedNamespaces,
      });

      console.log("✅ Session approved:", session);
      
      // Trigger custom event for UI updates
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent("wallet-session-approved", { detail: session }));
      }
      
    } catch (error) {
      console.error("❌ Failed to approve session:", error);
      
      // Reject the session
      await this.walletKit!.rejectSession({
        id: event.id,
        reason: getSdkError("USER_REJECTED"),
      });
    }
  }

  private async handleSessionRequest(event: { topic: string; id: number }): Promise<void> {
    try {
      const { topic, id } = event;
      
      // Mock response for demo - in a real implementation, 
      // this would interact with the actual XRPL wallet
      const mockResponse = {
        id,
        result: "0x" + "demo_transaction_hash".repeat(2),
        jsonrpc: "2.0",
      };

      await this.walletKit!.respondSessionRequest({
        topic,
        response: mockResponse,
      });

      console.log("✅ Session request handled:", mockResponse);
      
      // Trigger custom event for UI updates
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent("wallet-request-handled", { detail: event }));
      }
      
    } catch (error) {
      console.error("❌ Failed to handle session request:", error);
      
      // Send error response
      await this.walletKit!.respondSessionRequest({
        topic: event.topic,
        response: {
          id: event.id,
          jsonrpc: "2.0",
          error: {
            code: 5000,
            message: "User rejected request",
          },
        },
      });
    }
  }

  async connectUri(uri: string): Promise<void> {
    if (!this.walletKit) {
      throw new Error("WalletKit not initialized");
    }

    try {
      await this.walletKit.core.pairing.pair({ uri });
      console.log("🔗 Pairing initiated with URI:", uri);
    } catch (error) {
      console.error("❌ Failed to pair with URI:", error);
      throw error;
    }
  }

  async disconnectSession(topic: string): Promise<void> {
    if (!this.walletKit) {
      throw new Error("WalletKit not initialized");
    }

    try {
      await this.walletKit.disconnectSession({
        topic,
        reason: getSdkError("USER_DISCONNECTED"),
      });
      console.log("🔌 Session disconnected:", topic);
    } catch (error) {
      console.error("❌ Failed to disconnect session:", error);
      throw error;
    }
  }

  getActiveSessions() {
    if (!this.walletKit) return {};
    return this.walletKit.getActiveSessions();
  }

  getPairings() {
    if (!this.walletKit) return [];
    return this.walletKit.core.pairing.getPairings();
  }
}

// Export a singleton instance
// In production, get this from environment variables or secure storage
const PROJECT_ID = "your-reown-project-id-here";
export const walletConnectService = new WalletConnectService(PROJECT_ID);