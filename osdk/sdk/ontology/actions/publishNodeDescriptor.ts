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
    advertisedAt: {
      displayName: 'AdvertisedAt';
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
    descriptorId: {
      displayName: 'DescriptorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endpointUrl: {
      displayName: 'EndpointUrl';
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
    isReachable: {
      displayName: 'IsReachable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nodeId: {
      displayName: 'NodeId';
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
   * Publish or refresh the public descriptor document served at /descriptor for a storage node.
   */
  export interface Params {
    readonly advertisedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly descriptorId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointUrl: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReachable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly protocolVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish or refresh the public descriptor document served at /descriptor for a storage node.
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
 * Publish or refresh the public descriptor document served at /descriptor for a storage node.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} advertisedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} descriptorId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointUrl
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReachable]
 * @param {ActionParam.PrimitiveType<"string">} [nodeId]
 * @param {ActionParam.PrimitiveType<"string">} protocolVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishNodeDescriptor extends ActionDefinition<publishNodeDescriptor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishNodeDescriptor';
    description: 'Publish or refresh the public descriptor document served at /descriptor for a storage node.';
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
