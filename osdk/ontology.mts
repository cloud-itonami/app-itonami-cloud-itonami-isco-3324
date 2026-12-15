import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3324 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTradeBrokerageActor = defineObject({
  apiName: "TradeBrokerageActor",
  displayName: "Trade Brokerage Actor",
  pluralDisplayName: "Trade Brokerage Actors",
  description: "The state-graph actor that orchestrates the trade brokerage workflow from intake through commit or hold.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    currentState: str(),
    isActive: bool(),
    lastTransition: ts(),
    escalationCount: int(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradeAdvisor = defineObject({
  apiName: "TradeAdvisor",
  displayName: "Trade Advisor",
  pluralDisplayName: "Trade Advisors",
  description: "Advisory node that evaluates trade documentation and suggests deal terms within governor constraints.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    recommendationScore: dbl(),
    advisoryNotes: str(),
    lastEvaluated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradeBrokerageGovernor = defineObject({
  apiName: "TradeBrokerageGovernor",
  displayName: "Trade Brokerage Governor",
  pluralDisplayName: "Trade Brokerage Governors",
  description: "Independent governance node that enforces hard invariants and gates actor decisions.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    hardInvariantCount: int(),
    isEnforcing: bool(),
    lastPolicyUpdate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentDocument = defineObject({
  apiName: "ShipmentDocument",
  displayName: "Shipment Document",
  pluralDisplayName: "Shipment Documents",
  description: "Trade documentation record managed by the brokerage actor, covering customs, bills of lading, and certificates.",
  primaryKeyPropertyApiName: "documentId",
  titlePropertyApiName: "documentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    documentId: str(),
    documentType: str(),
    shipmentRef: str(),
    isVerified: bool(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDealRecord = defineObject({
  apiName: "DealRecord",
  displayName: "Deal Record",
  pluralDisplayName: "Deal Records",
  description: "A trade deal managed by the practice, retaining independent deal history rather than relying on external platforms.",
  primaryKeyPropertyApiName: "dealId",
  titlePropertyApiName: "dealId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dealId: str(),
    dealValue: dbl(),
    dealStatus: str(),
    principalProvenance: str(),
    committedAt: ts(),
    actorId: str(),
    advisorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovalRequest = defineObject({
  apiName: "ApprovalRequest",
  displayName: "Approval Request",
  pluralDisplayName: "Approval Requests",
  description: "Human-in-the-loop escalation record created when the governor requires explicit approval before commit.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    requestedBy: str(),
    reason: str(),
    isApproved: bool(),
    requestedAt: ts(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorManagesDocument = defineLink({
  apiName: "actorManagesDocument",
  one: {
    object: objTradeBrokerageActor,
    metadata: {
      apiName: "managedDocuments",
      displayName: "managedDocuments",
      pluralDisplayName: "managedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentDocument,
    metadata: {
      apiName: "managingActor",
      displayName: "managingActor",
      pluralDisplayName: "managingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkActorAdvisesDeal = defineLink({
  apiName: "actorAdvisesDeal",
  one: {
    object: objTradeBrokerageActor,
    metadata: {
      apiName: "advisedDeals",
      displayName: "advisedDeals",
      pluralDisplayName: "advisedDeals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDealRecord,
    metadata: {
      apiName: "advisingActor",
      displayName: "advisingActor",
      pluralDisplayName: "advisingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkGovernorGatesActor = defineLink({
  apiName: "governorGatesActor",
  one: {
    object: objTradeBrokerageGovernor,
    metadata: {
      apiName: "governedActors",
      displayName: "governedActors",
      pluralDisplayName: "governedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeBrokerageActor,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkActorRequestsApproval = defineLink({
  apiName: "actorRequestsApproval",
  one: {
    object: objTradeBrokerageActor,
    metadata: {
      apiName: "approvalRequests",
      displayName: "approvalRequests",
      pluralDisplayName: "approvalRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovalRequest,
    metadata: {
      apiName: "requestingActor",
      displayName: "requestingActor",
      pluralDisplayName: "requestingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkAdvisorEvaluatesDeal = defineLink({
  apiName: "advisorEvaluatesDeal",
  one: {
    object: objTradeAdvisor,
    metadata: {
      apiName: "evaluatedDeals",
      displayName: "evaluatedDeals",
      pluralDisplayName: "evaluatedDeals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDealRecord,
    metadata: {
      apiName: "evaluatingAdvisor",
      displayName: "evaluatingAdvisor",
      pluralDisplayName: "evaluatingAdvisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "advisorId",
});

export const actionAdvanceActorState = defineCreateObjectAction({
  objectType: objTradeBrokerageActor,
  apiName: "advance-actor-state",
  displayName: "Advance Actor State",
  description: "Transition the trade brokerage actor to the next state in the state graph (intake → advise → govern → decide).",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    currentState: reqStr(),
    isActive: reqBool(),
    lastTransition: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitDeal = defineCreateObjectAction({
  objectType: objDealRecord,
  apiName: "commit-deal",
  displayName: "Commit Deal",
  description: "Commit a deal record after governor approval, recording the principal provenance chain.",
  status: "active",
  parameterConfiguration: {
    dealId: reqStr(),
    dealValue: reqDbl(),
    dealStatus: reqStr(),
    principalProvenance: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateForApproval = defineCreateObjectAction({
  objectType: objApprovalRequest,
  apiName: "escalate-for-approval",
  displayName: "Escalate for Approval",
  description: "Create a human-in-the-loop approval request when the governor flags a hard invariant concern.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    requestedBy: reqStr(),
    reason: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyShipmentDocument = defineCreateObjectAction({
  objectType: objShipmentDocument,
  apiName: "verify-shipment-document",
  displayName: "Verify Shipment Document",
  description: "Mark a shipment document as verified by the governor after compliance check.",
  status: "active",
  parameterConfiguration: {
    documentId: reqStr(),
    documentType: reqStr(),
    shipmentRef: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldActor = defineCreateObjectAction({
  objectType: objTradeBrokerageActor,
  apiName: "hold-actor",
  displayName: "Hold Actor",
  description: "Place the actor in a hold state when a hard invariant violation is detected, preventing further transitions.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    currentState: reqStr(),
    isActive: reqBool(),
    lastTransition: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
