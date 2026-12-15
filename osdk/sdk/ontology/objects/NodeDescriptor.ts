import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StorageNode } from './StorageNode.js';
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

export namespace NodeDescriptor {
  export type PropertyKeys =
    | 'advertisedAt'
    | 'createdAt'
    | 'descriptorId'
    | 'egressPermitted'
    | 'endpointUrl'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReachable'
    | 'nodeId'
    | 'protocolVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly advertisingNode: $SingleLinkAccessor<StorageNode>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvertisedAt'
     */
    readonly advertisedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DescriptorId'
     */
    readonly descriptorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndpointUrl'
     */
    readonly endpointUrl: $PropType['string'] | undefined;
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
     *   display name: 'IsReachable'
     */
    readonly isReachable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeId'
     */
    readonly nodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProtocolVersion'
     */
    readonly protocolVersion: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<NodeDescriptor, NodeDescriptor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NodeDescriptor.Props = keyof NodeDescriptor.Props,
  > = $Osdk.Instance<NodeDescriptor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NodeDescriptor.Props = keyof NodeDescriptor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NodeDescriptor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NodeDescriptor';
  primaryKeyApiName: 'descriptorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NodeDescriptor.ObjectSet;
    props: NodeDescriptor.Props;
    linksType: NodeDescriptor.Links;
    strictProps: NodeDescriptor.StrictProps;
    requiredProps: 'descriptorId';
    apiName: 'NodeDescriptor';
    description: 'The public descriptor document served at /descriptor without authentication, advertising node capabilities and endpoint.';
    displayName: 'Node Descriptor';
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
      advertisingNode: $ObjectMetadata.Link<StorageNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'descriptorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvertisedAt'
       */
      advertisedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DescriptorId'
       */
      descriptorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndpointUrl'
       */
      endpointUrl: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsReachable'
       */
      isReachable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeId'
       */
      nodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProtocolVersion'
       */
      protocolVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.NodeDescriptor';
    status: 'ACTIVE';
    titleProperty: 'descriptorId';
    type: 'object';
    visibility: undefined;
  };
}

export const NodeDescriptor = {
  type: 'object',
  apiName: 'NodeDescriptor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'descriptorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NodeDescriptor',
  },
} satisfies NodeDescriptor & { internalDoNotUseMetadata: { rid: string } } as NodeDescriptor;
