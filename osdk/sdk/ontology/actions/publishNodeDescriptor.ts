import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishNodeDescriptor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capacityBytes: {
      displayName: 'CapacityBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    descriptorVersion: {
      displayName: 'DescriptorVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isCurrent: {
      displayName: 'IsCurrent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    protocolVersion: {
      displayName: 'ProtocolVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Publishes or updates the descriptor for a storage node, advertising its capabilities and protocol version.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capacityBytes: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly descriptorVersion: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly protocolVersion: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes or updates the descriptor for a storage node, advertising its capabilities and protocol version.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishNodeDescriptor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishNodeDescriptor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes or updates the descriptor for a storage node, advertising its capabilities and protocol version.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} capacityBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} descriptorVersion
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrent]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} protocolVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishNodeDescriptor extends ActionDefinition<publishNodeDescriptor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishNodeDescriptor';
    description: 'Publishes or updates the descriptor for a storage node, advertising its capabilities and protocol version.';
    displayName: 'Publish Node Descriptor';
    modifiedEntities: {
      NodeDescriptor: {
        created: true;
        modified: false;
      };
    };
    parameters: publishNodeDescriptor.ParamsDefinition;
    rid: 'ri.action.publish-node-descriptor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-node-descriptor';

    signatures: publishNodeDescriptor.Signatures;
  };
  apiName: 'publishNodeDescriptor';
  type: 'action';
  unsanitizedApiName: 'publish-node-descriptor';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishNodeDescriptor: publishNodeDescriptor = {
  apiName: 'publishNodeDescriptor',
  type: 'action',
  unsanitizedApiName: 'publish-node-descriptor',
  osdkMetadata: $osdkMetadata,
};
