import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerStorageNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    failureDomain: {
      displayName: 'FailureDomain';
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
    hostname: {
      displayName: 'Hostname';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isWorkerBacked: {
      displayName: 'IsWorkerBacked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nodeTokenHash: {
      displayName: 'NodeTokenHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    placementId: {
      displayName: 'PlacementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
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
   * Register a new storage node (physical or Worker-backed) into the fleet, assigning it to a failure domain and generating its bearer token.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly failureDomain: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostname: ActionParam.PrimitiveType<'string'>;

    readonly isWorkerBacked: ActionParam.PrimitiveType<'boolean'>;

    readonly lastHeartbeat?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeId: ActionParam.PrimitiveType<'string'>;

    readonly nodeTokenHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly placementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new storage node (physical or Worker-backed) into the fleet, assigning it to a failure domain and generating its bearer token.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerStorageNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerStorageNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new storage node (physical or Worker-backed) into the fleet, assigning it to a failure domain and generating its bearer token.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} failureDomain
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hostname
 * @param {ActionParam.PrimitiveType<"boolean">} isWorkerBacked
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeat]
 * @param {ActionParam.PrimitiveType<"string">} nodeId
 * @param {ActionParam.PrimitiveType<"string">} [nodeTokenHash]
 * @param {ActionParam.PrimitiveType<"string">} [placementId]
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerStorageNode extends ActionDefinition<registerStorageNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerStorageNode';
    description: 'Register a new storage node (physical or Worker-backed) into the fleet, assigning it to a failure domain and generating its bearer token.';
    displayName: 'Register Storage Node';
    modifiedEntities: {
      StorageNode: {
        created: true;
        modified: false;
      };
    };
    parameters: registerStorageNode.ParamsDefinition;
    rid: 'ri.action.register-storage-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-storage-node';

    signatures: registerStorageNode.Signatures;
  };
  apiName: 'registerStorageNode';
  type: 'action';
  unsanitizedApiName: 'register-storage-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerStorageNode: registerStorageNode = {
  apiName: 'registerStorageNode',
  type: 'action',
  unsanitizedApiName: 'register-storage-node',
  osdkMetadata: $osdkMetadata,
};
