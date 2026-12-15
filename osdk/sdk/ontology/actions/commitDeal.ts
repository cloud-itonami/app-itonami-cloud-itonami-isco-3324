import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitDeal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    advisorId: {
      displayName: 'AdvisorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    committedAt: {
      displayName: 'CommittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dealId: {
      displayName: 'DealId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dealStatus: {
      displayName: 'DealStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dealValue: {
      displayName: 'DealValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    principalProvenance: {
      displayName: 'PrincipalProvenance';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Commit a deal record after governor approval, recording the principal provenance chain.
   */
  export interface Params {
    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly advisorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly committedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dealId: ActionParam.PrimitiveType<'string'>;

    readonly dealStatus: ActionParam.PrimitiveType<'string'>;

    readonly dealValue: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly principalProvenance: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commit a deal record after governor approval, recording the principal provenance chain.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitDeal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitDeal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commit a deal record after governor approval, recording the principal provenance chain.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"string">} [advisorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [committedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dealId
 * @param {ActionParam.PrimitiveType<"string">} dealStatus
 * @param {ActionParam.PrimitiveType<"double">} dealValue
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} principalProvenance
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitDeal extends ActionDefinition<commitDeal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitDeal';
    description: 'Commit a deal record after governor approval, recording the principal provenance chain.';
    displayName: 'Commit Deal';
    modifiedEntities: {
      DealRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: commitDeal.ParamsDefinition;
    rid: 'ri.action.commit-deal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-deal';

    signatures: commitDeal.Signatures;
  };
  apiName: 'commitDeal';
  type: 'action';
  unsanitizedApiName: 'commit-deal';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitDeal: commitDeal = {
  apiName: 'commitDeal',
  type: 'action',
  unsanitizedApiName: 'commit-deal',
  osdkMetadata: $osdkMetadata,
};
