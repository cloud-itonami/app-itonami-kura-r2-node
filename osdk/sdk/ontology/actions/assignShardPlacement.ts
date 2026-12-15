import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignShardPlacement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedNode: {
      displayName: 'AssignedNode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    domainId: {
      displayName: 'DomainId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    placementId: {
      displayName: 'PlacementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    placementTimestamp: {
      displayName: 'PlacementTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    replicationFactor: {
      displayName: 'ReplicationFactor';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shardIndex: {
      displayName: 'ShardIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Assign a logical shard to a storage node, enforcing the n=26 / tolerance-7 layout across failure domains.
   */
  export interface Params {
    readonly assignedNode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly placementId: ActionParam.PrimitiveType<'string'>;

    readonly placementTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly replicationFactor: ActionParam.PrimitiveType<'integer'>;

    readonly shardIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign a logical shard to a storage node, enforcing the n=26 / tolerance-7 layout across failure domains.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignShardPlacement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignShardPlacement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign a logical shard to a storage node, enforcing the n=26 / tolerance-7 layout across failure domains.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedNode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [domainId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} placementId
 * @param {ActionParam.PrimitiveType<"timestamp">} [placementTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} replicationFactor
 * @param {ActionParam.PrimitiveType<"integer">} shardIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignShardPlacement extends ActionDefinition<assignShardPlacement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignShardPlacement';
    description: 'Assign a logical shard to a storage node, enforcing the n=26 / tolerance-7 layout across failure domains.';
    displayName: 'Assign Shard Placement';
    modifiedEntities: {
      ShardPlacement: {
        created: true;
        modified: false;
      };
    };
    parameters: assignShardPlacement.ParamsDefinition;
    rid: 'ri.action.assign-shard-placement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-shard-placement';

    signatures: assignShardPlacement.Signatures;
  };
  apiName: 'assignShardPlacement';
  type: 'action';
  unsanitizedApiName: 'assign-shard-placement';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignShardPlacement: assignShardPlacement = {
  apiName: 'assignShardPlacement',
  type: 'action',
  unsanitizedApiName: 'assign-shard-placement',
  osdkMetadata: $osdkMetadata,
};
