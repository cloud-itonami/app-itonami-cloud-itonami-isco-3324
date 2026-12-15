import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DealRecord } from './DealRecord.js';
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

export namespace TradeAdvisor {
  export type PropertyKeys =
    | 'advisorId'
    | 'advisoryNotes'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastEvaluated'
    | 'recommendationScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evaluatedDeals: DealRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvisorId'
     */
    readonly advisorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AdvisoryNotes'
     */
    readonly advisoryNotes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'LastEvaluated'
     */
    readonly lastEvaluated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecommendationScore'
     */
    readonly recommendationScore: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TradeAdvisor, TradeAdvisor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TradeAdvisor.Props = keyof TradeAdvisor.Props,
  > = $Osdk.Instance<TradeAdvisor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TradeAdvisor.Props = keyof TradeAdvisor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TradeAdvisor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TradeAdvisor';
  primaryKeyApiName: 'advisorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TradeAdvisor.ObjectSet;
    props: TradeAdvisor.Props;
    linksType: TradeAdvisor.Links;
    strictProps: TradeAdvisor.StrictProps;
    requiredProps: 'advisorId';
    apiName: 'TradeAdvisor';
    description: 'Advisory node that evaluates trade documentation and suggests deal terms within governor constraints.';
    displayName: 'Trade Advisor';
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
      evaluatedDeals: $ObjectMetadata.Link<DealRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'advisorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvisorId'
       */
      advisorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdvisoryNotes'
       */
      advisoryNotes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'LastEvaluated'
       */
      lastEvaluated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecommendationScore'
       */
      recommendationScore: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.TradeAdvisor';
    status: 'ACTIVE';
    titleProperty: 'advisorId';
    type: 'object';
    visibility: undefined;
  };
}

export const TradeAdvisor = {
  type: 'object',
  apiName: 'TradeAdvisor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'advisorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TradeAdvisor',
  },
} satisfies TradeAdvisor & { internalDoNotUseMetadata: { rid: string } } as TradeAdvisor;
