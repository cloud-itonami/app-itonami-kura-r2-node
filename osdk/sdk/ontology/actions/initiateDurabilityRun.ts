import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateDurabilityRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runStatus: {
      displayName: 'RunStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shardsCorrupted: {
      displayName: 'ShardsCorrupted';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    shardsVerified: {
      displayName: 'ShardsVerified';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Start a durability verification pass that reads shards from R2 and validates checksums across the fleet.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly runStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly shardsCorrupted?: ActionParam.PrimitiveType<'integer'> | null;

    readonly shardsVerified: ActionParam.PrimitiveType<'integer'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Start a durability verification pass that reads shards from R2 and validates checksums across the fleet.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateDurabilityRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateDurabilityRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Start a durability verification pass that reads shards from R2 and validates checksums across the fleet.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"string">} [runStatus]
 * @param {ActionParam.PrimitiveType<"integer">} [shardsCorrupted]
 * @param {ActionParam.PrimitiveType<"integer">} shardsVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateDurabilityRun extends ActionDefinition<initiateDurabilityRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateDurabilityRun';
    description: 'Start a durability verification pass that reads shards from R2 and validates checksums across the fleet.';
    displayName: 'Initiate Durability Run';
    modifiedEntities: {
      DurabilityRun: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateDurabilityRun.ParamsDefinition;
    rid: 'ri.action.initiate-durability-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-durability-run';

    signatures: initiateDurabilityRun.Signatures;
  };
  apiName: 'initiateDurabilityRun';
  type: 'action';
  unsanitizedApiName: 'initiate-durability-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateDurabilityRun: initiateDurabilityRun = {
  apiName: 'initiateDurabilityRun',
  type: 'action',
  unsanitizedApiName: 'initiate-durability-run',
  osdkMetadata: $osdkMetadata,
};
