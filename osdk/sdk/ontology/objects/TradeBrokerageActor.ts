import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShipmentDocument } from './ShipmentDocument.js';
import type { DealRecord } from './DealRecord.js';
import type { TradeBrokerageGovernor } from './TradeBrokerageGovernor.js';
import type { ApprovalRequest } from './ApprovalRequest.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TradeBrokerageActor {
  export type PropertyKeys =
    | 'actorId'
    | 'createdAt'
    | 'currentState'
    | 'egressPermitted'
    | 'escalationCount'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorId'
    | 'isActive'
    | 'lastTransition'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly advisedDeals: DealRecord.ObjectSet;
    readonly approvalRequests: ApprovalRequest.ObjectSet;
    readonly governingGovernor: $SingleLinkAccessor<TradeBrokerageGovernor>;
    readonly managedDocuments: ShipmentDocument.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentState'
     */
    readonly currentState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EscalationCount'
     */
    readonly escalationCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorId'
     */
    readonly governorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastTransition'
     */
    readonly lastTransition: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TradeBrokerageActor, TradeBrokerageActor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TradeBrokerageActor.Props = keyof TradeBrokerageActor.Props,
  > = $Osdk.Instance<TradeBrokerageActor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TradeBrokerageActor.Props = keyof TradeBrokerageActor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TradeBrokerageActor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TradeBrokerageActor';
  primaryKeyApiName: 'actorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TradeBrokerageActor.ObjectSet;
    props: TradeBrokerageActor.Props;
    linksType: TradeBrokerageActor.Links;
    strictProps: TradeBrokerageActor.StrictProps;
    requiredProps: 'actorId';
    apiName: 'TradeBrokerageActor';
    description: 'The state-graph actor that orchestrates the trade brokerage workflow from intake through commit or hold.';
    displayName: 'Trade Brokerage Actor';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      advisedDeals: $ObjectMetadata.Link<DealRecord, true>;
      approvalRequests: $ObjectMetadata.Link<ApprovalRequest, true>;
      governingGovernor: $ObjectMetadata.Link<TradeBrokerageGovernor, false>;
      managedDocuments: $ObjectMetadata.Link<ShipmentDocument, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'actorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentState'
       */
      currentState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EscalationCount'
       */
      escalationCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorId'
       */
      governorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastTransition'
       */
      lastTransition: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TradeBrokerageActor';
    status: 'ACTIVE';
    titleProperty: 'actorId';
    type: 'object';
    visibility: undefined;
  };
}

export const TradeBrokerageActor = {
  type: 'object',
  apiName: 'TradeBrokerageActor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'actorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TradeBrokerageActor',
  },
} satisfies TradeBrokerageActor & { internalDoNotUseMetadata: { rid: string } } as TradeBrokerageActor;
