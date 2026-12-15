import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TradeBrokerageActor } from './TradeBrokerageActor.js';
import type { TradeAdvisor } from './TradeAdvisor.js';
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

export namespace DealRecord {
  export type PropertyKeys =
    | 'actorId'
    | 'advisorId'
    | 'committedAt'
    | 'createdAt'
    | 'dealId'
    | 'dealStatus'
    | 'dealValue'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'principalProvenance'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly advisingActor: $SingleLinkAccessor<TradeBrokerageActor>;
    readonly evaluatingAdvisor: $SingleLinkAccessor<TradeAdvisor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AdvisorId'
     */
    readonly advisorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommittedAt'
     */
    readonly committedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DealId'
     */
    readonly dealId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DealStatus'
     */
    readonly dealStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DealValue'
     */
    readonly dealValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'PrincipalProvenance'
     */
    readonly principalProvenance: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DealRecord, DealRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DealRecord.Props = keyof DealRecord.Props,
  > = $Osdk.Instance<DealRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DealRecord.Props = keyof DealRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DealRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DealRecord';
  primaryKeyApiName: 'dealId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DealRecord.ObjectSet;
    props: DealRecord.Props;
    linksType: DealRecord.Links;
    strictProps: DealRecord.StrictProps;
    requiredProps: 'dealId';
    apiName: 'DealRecord';
    description: 'A trade deal managed by the practice, retaining independent deal history rather than relying on external platforms.';
    displayName: 'Deal Record';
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
      advisingActor: $ObjectMetadata.Link<TradeBrokerageActor, false>;
      evaluatingAdvisor: $ObjectMetadata.Link<TradeAdvisor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'dealId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdvisorId'
       */
      advisorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommittedAt'
       */
      committedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DealId'
       */
      dealId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DealStatus'
       */
      dealStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DealValue'
       */
      dealValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'PrincipalProvenance'
       */
      principalProvenance: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DealRecord';
    status: 'ACTIVE';
    titleProperty: 'dealId';
    type: 'object';
    visibility: undefined;
  };
}

export const DealRecord = {
  type: 'object',
  apiName: 'DealRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'dealId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DealRecord',
  },
} satisfies DealRecord & { internalDoNotUseMetadata: { rid: string } } as DealRecord;
