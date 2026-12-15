export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3324" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-332-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tradebrokerageisco3324" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3324" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Trade Brokerage Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an ISCO-08 3324 trade brokerage practice where a governor-gated actor manages shipment documentation, deal records, and approval workflows under principal-provenance invariants." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/trade-brokerage-isco-3324-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TradeBrokerageActor": "actorId",
  "TradeAdvisor": "advisorId",
  "TradeBrokerageGovernor": "governorId",
  "ShipmentDocument": "documentId",
  "DealRecord": "dealId",
  "ApprovalRequest": "requestId"
} as const;
export const ACTION_BINDINGS = {
  "advance-actor-state": {
    "objectType": "TradeBrokerageActor",
    "primaryKey": "actorId"
  },
  "commit-deal": {
    "objectType": "DealRecord",
    "primaryKey": "dealId"
  },
  "escalate-for-approval": {
    "objectType": "ApprovalRequest",
    "primaryKey": "requestId"
  },
  "verify-shipment-document": {
    "objectType": "ShipmentDocument",
    "primaryKey": "documentId"
  },
  "hold-actor": {
    "objectType": "TradeBrokerageActor",
    "primaryKey": "actorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
